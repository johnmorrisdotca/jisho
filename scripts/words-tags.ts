// Derive tags from the packed entries of the same JMdict release. Those entries
// preserve every sense's POS, usage and field marks in separate safe and full sets.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TAGS, type WordTagId } from "../src/word-tags.ts";
import type { EntrySense } from "../src/words.types.ts";
import { readEntry } from "../src/words-entry.ts";
import { priorityTags, rankOfTags } from "../src/words-rows.ts";
import { packSenseTags, tagsOfSenses } from "../src/words-tagging.ts";
import { EDRDG, readingKey, shortGlosses } from "./words-parse.ts";

const TAG_CHUNK = 128;
const TAG_CANDIDATES = 60;

function dataLines(source: string): string[] {
  const data = source.split("\n  senseTags: [", 1)[0] ?? "";
  return Array.from(data.matchAll(/^ {4}("(?:[^"\\]|\\.)*"),$/gm), ([, json]) => JSON.parse(json!) as string);
}

const compactSense = (sense: EntrySense) =>
  [
    sense.marks.join(","),
    ...shortGlosses(sense.glosses.map(({ text, kind }) => ({ text, typed: kind !== null }))).slice(0, 3),
  ].join("¦");

type TaggedRow = {
  readonly reading: string;
  readonly id: number;
  readonly rank: number;
  readonly tags: readonly WordTagId[];
};

function rowsOf(source: string, entries: Map<number, readonly EntrySense[]>, safe: boolean, patch: boolean) {
  return dataLines(source).map((line) => {
    const [reading = "", , flags = "", ...senses] = line.split("\t").slice(patch ? 2 : 0);
    const [priorityFlags = "", entryId = ""] = flags.split("#");
    const id = Number.parseInt(entryId, 36);
    const eligible = entries
      .get(id)
      ?.filter((sense) => !safe || sense.onlyReadings.length === 0 || sense.onlyReadings.includes(reading));
    const matches = senses.map((sense, at) => {
      const entrySense = eligible?.[at];
      if (entrySense === undefined || compactSense(entrySense) !== sense) {
        throw new Error(`The compact sense ${at + 1} of ${id} (${reading}) does not match its entry.`);
      }
      return entrySense;
    });
    return {
      reading,
      id,
      rank: rankOfTags(priorityTags(priorityFlags.split("~")[1] ?? "")),
      tags: tagsOfSenses(matches),
      packed: matches.map((sense) => packSenseTags(sense.tags ?? [])).join(","),
    };
  });
}

function indexOf(rows: readonly TaggedRow[]): Record<string, string[]> {
  const ranked = [...rows].sort((a, b) => a.rank - b.rank || a.id - b.id);
  const buckets = new Map(TAGS.map(({ id }) => [id, { seen: new Set<number>(), readings: new Set<string>() }]));
  for (const row of ranked) {
    for (const id of row.tags) {
      const bucket = buckets.get(id)!;
      if (bucket.readings.size >= TAG_CANDIDATES || bucket.seen.has(row.id)) continue;
      bucket.seen.add(row.id);
      bucket.readings.add(row.reading);
    }
  }
  return Object.fromEntries([...buckets].map(([id, { readings }]) => [id, [...readings]]));
}

/** Update the reading and common tables and the lazy tag indexes, without changing any packed row. */
export function writeWordTags(folder: string, expectedRelease?: string): void {
  const read = (file: string) => readFileSync(join(folder, file), "utf8");
  const files: string[] = readdirSync(folder).sort();
  const releaseOf = (file: string) => /release: "([^"]+)"/.exec(read(file))?.[1];
  const release = releaseOf("manifest.data.ts");
  for (const file of [
    "extra-manifest.data.ts",
    "entry-manifest.data.ts",
    "entry-extra-manifest.data.ts",
    "common.data.ts",
    "common-extra.data.ts",
  ]) {
    if (release === undefined || releaseOf(file) !== release || (expectedRelease && expectedRelease !== release)) {
      throw new Error(`Mismatched JMdict release in ${file}.`);
    }
  }

  const entries = new Map<number, readonly EntrySense[]>();
  const readEntries = (pattern: RegExp) => {
    for (const file of files.filter((name) => pattern.test(name))) {
      for (const line of dataLines(read(file))) {
        const entry = readEntry(line);
        entries.set(entry.id, entry.senses);
      }
    }
  };
  const changes = new Map<string, string>();
  const tagFiles = (pattern: RegExp, safe: boolean): TaggedRow[] =>
    files
      .filter((name) => pattern.test(name))
      .flatMap((file) => {
        const source = read(file);
        const rows = rowsOf(source, entries, safe, file === "common-extra.data.ts");
        const chunks = [];
        for (let at = 0; at < rows.length; at += TAG_CHUNK) {
          chunks.push(
            rows
              .slice(at, at + TAG_CHUNK)
              .map((row) => row.packed)
              .join(" "),
          );
        }
        const body = source
          .replace(/ {2}senseTags: \[\n[\s\S]*?\n {2}\],\n/, "")
          .replace(
            /\n};\n$/,
            `\n  senseTags: [\n${chunks.map((chunk) => `    ${JSON.stringify(chunk)},`).join("\n")}\n  ],\n};\n`,
          );
        changes.set(file, body);
        return rows;
      });
  // Only the safe entry table is in scope when assigning tags to safe rows.
  readEntries(/^e\d+\.data\.ts$/);
  const safe = tagFiles(/^r\d+\.data\.ts$/, true);
  const common = tagFiles(/^common\.data\.ts$/, true);
  readEntries(/^xe\d+\.data\.ts$/);
  const extra = tagFiles(/^xr\d+\.data\.ts$/, false);
  tagFiles(/^common-extra\.data\.ts$/, false);
  const replaced = new Set(extra.map(({ reading }) => readingKey(reading)));
  const full = [...safe.filter(({ reading }) => !replaced.has(readingKey(reading))), ...extra];

  for (const [file, rows] of [
    ["tag-index.data.ts", safe],
    ["tag-extra-index.data.ts", full],
  ] as const) {
    const index = indexOf(rows);
    changes.set(
      file,
      `/**\n * Tag readings derived from JMdict. Written by \`scripts/build-words.ts\`, never edited by hand.\n *\n${EDRDG}\n */\n` +
        `export const TAG_READINGS: Readonly<Record<string, readonly string[]>> = ${JSON.stringify(index, null, 2)};\n`,
    );
  }
  for (const [file, source] of changes) writeFileSync(join(folder, file), source);
  for (const [mode, rows] of [
    ["safe", safe],
    ["unfiltered", full],
    ["common safe", common],
  ] as const) {
    const counts = new Map<WordTagId, number>();
    for (const row of rows) for (const id of row.tags) counts.set(id, (counts.get(id) ?? 0) + 1);
    console.log(mode, rows.length, JSON.stringify(Object.fromEntries(TAGS.map(({ id }) => [id, counts.get(id) ?? 0]))));
  }
}
