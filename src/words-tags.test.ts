import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMMON_WORDS } from "./data/words/common.data.ts";
import { COMMON_EXTRA } from "./data/words/common-extra.data.ts";
import { MANIFEST } from "./data/words/manifest.data.ts";
import { loadEntry } from "./entries.ts";
import {
  allWords,
  findByMeaning,
  loadWords,
  readCommonWords,
  readRow,
  searchMeanings,
  TAGS,
  type WordTag,
  type WordTagId,
  withoutMarks,
  wordsOf,
} from "./words.ts";
import { packSenseTags, rowsWithTags } from "./words-tagging.ts";

const tagsById = new Map<string, WordTag>(TAGS.map((tag) => [tag.id, tag]));

describe("dictionary kind tags", () => {
  it("names every tag in English, Japanese and French and has valid parents", () => {
    expect(tagsById.size).toBe(TAGS.length);
    for (const tag of tagsById.values()) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[ぁ-ゖー]+$/);
      for (const locale of ["en", "ja", "fr"] as const) {
        expect(tag[locale].trim()).not.toBe("");
        expect(tag.search[locale].length).toBeGreaterThan(0);
        expect(tag.search[locale].every((term) => term.trim() !== "")).toBe(true);
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = tagsById.get(parent)?.parent) {
        expect(tagsById.has(parent), parent).toBe(true);
        expect(seen.has(parent), parent).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("tags every published reading row and uses every kind in safe mode", () => {
    const folder = "src/data/words";
    const seen = new Set<string>();
    let safeCount = 0;
    for (const name of readdirSync(folder).filter((name: string) => /^x?r\d+\.data\.ts$/.test(name))) {
      const [body = "", packed = ""] = readFileSync(`${folder}/${name}`, "utf8").split("\n  senseTags: [");
      const data = (source: string) =>
        Array.from(source.matchAll(/^ {4}("(?:[^"\\]|\\.)*"),$/gm), ([, json]) => JSON.parse(json!) as string);
      const rows = data(body);
      const chunks = data(packed);
      expect(
        chunks.reduce((count, chunk) => count + chunk.split(" ").length, 0),
        name,
      ).toBe(rows.length);
      for (const line of rowsWithTags(rows, chunks)) {
        const row = readRow(line);
        if (row.senses.length === 0) throw new Error(`Missing senses in ${name}: ${line}`);
        for (const { tags = [] } of row.senses) {
          if (
            tags.length === 0 ||
            tags.join(",") !== [...new Set(tags)].sort().join(",") ||
            tags.some((id) => {
              const tag = tagsById.get(id);
              return tag === undefined || (tag.parent !== undefined && !tags.includes(tag.parent as WordTagId));
            })
          ) {
            throw new Error(`Invalid sense tags in ${name}: ${line}`);
          }
          if (name.startsWith("r")) for (const id of tags) seen.add(id);
        }
      }
      if (name.startsWith("r")) safeCount += rows.length;
    }
    expect(safeCount).toBe(MANIFEST.rowCount);
    expect(seen).toEqual(new Set(tagsById.keys()));
  });

  it.each([
    ["transitive verbs", "transitive"],
    ["transitive", "transitive"],
    ["honorific expressions", "honorific"],
    ["擬音語", "onomatopoeia"],
    ["ギオンゴ", "onomatopoeia"],
    ["オノマトペ", "onomatopoeia"],
    ["giongo", "onomatopoeia"],
    ["Verbes transitifs", "transitive"],
    ["ONOMATOPÉE", "onomatopoeia"],
  ] as const)("finds %s through the ordinary meaning search", async (query, id) => {
    const words = await findByMeaning(query);
    const hits = words.filter((word) => word.matchingSenses?.length);
    expect(hits.length).toBeGreaterThan(0);
    for (const hit of hits) {
      expect(hit.tags).toContain(id);
      expect(hit.matchingSenses?.every((sense) => sense.tags?.includes(id) && hit.senses.includes(sense))).toBe(true);
    }
  });

  it("finds every ID and nothing for an empty or unknown query", async () => {
    const common = readCommonWords(COMMON_WORDS);
    for (const { id } of TAGS) {
      expect(
        searchMeanings(common, id).some((word) => word.matchingSenses?.length),
        id,
      ).toBe(true);
    }
    for (const query of ["", "wugglifyzzq"]) {
      expect(searchMeanings(common, query)).toEqual([]);
      expect(await findByMeaning(query)).toEqual([]);
    }
  });

  it("keeps the ordinary gloss ranking and matches a tag and gloss on the same sense", async () => {
    const words = await findByMeaning("eat");
    expect(words.slice(0, 3).map((word) => word.written)).toContain("食べる");
    const tagged = await findByMeaning("transitive verbs eat");
    expect(tagged.find((word) => word.written === "食べる")?.matchingSenses?.[0]?.tags).toContain("transitive");

    const mixed = readCommonWords({
      source: "test",
      release: "test",
      rows: ["example\texample\tC\t¦verb\t¦to walk\t¦to march", "variant\tvariant\tC\t¦to walk"],
      senseTags: [
        `${packSenseTags(["noun"])},${packSenseTags(["noun"])},${packSenseTags(["verb"])} ${packSenseTags(["verb"])}`,
      ],
    });
    expect(searchMeanings(mixed, "verb")[0]?.written).toBe("example");
    expect(searchMeanings(mixed, "verb walk").map((word) => word.written)).toEqual(["variant"]);
  });

  it("honours limits, allow and block lists in either mode", async () => {
    for (const mode of ["safe", "unfiltered"] as const) {
      const one = await findByMeaning("honorific expressions", { mode, limit: 1 });
      expect(one).toHaveLength(1);
      const [word] = one;
      expect(await findByMeaning("honorific expressions", { mode, allow: [] })).toEqual([]);
      const blocked = await findByMeaning("honorific expressions", { mode, block: [word!.reading] });
      expect(blocked.some((hit) => hit.reading === word?.reading)).toBe(false);
    }
  });

  it("keeps tags with the same senses in ordinary lookups, common tables and full entries", async () => {
    const common = readCommonWords(COMMON_WORDS, { mode: "unfiltered", extra: COMMON_EXTRA });
    expect(allWords(common).every((word) => word.tags?.length)).toBe(true);
    const words = await loadWords("食べる");
    const [one] = wordsOf(words, "食べる");
    expect(one?.tags).toContain("verb");
    expect(one?.tags).toContain("transitive");
    expect(wordsOf(common, "食べる")[0]?.tags).toEqual(one?.tags);
    expect((await loadEntry(one!))?.senses[0]?.tags).toEqual(one?.senses[0]?.tags);
  });

  it("uses only visible senses for row tags and refreshes tags if a sense is removed", async () => {
    const reading = "ピザ";
    const [safe, full] = await Promise.all([loadWords(reading), loadWords(reading, { mode: "unfiltered" })]);
    const safeWord = wordsOf(safe, reading)[0]!;
    const fullWord = wordsOf(full, reading)[0]!;
    expect(fullWord.senses.length).toBeGreaterThan(safeWord.senses.length);
    expect(safeWord.tags).not.toContain("colloquial");
    expect(fullWord.tags).toContain("colloquial");
    expect(searchMeanings(safe, "colloquial").some((word) => word.id === safeWord.id)).toBe(false);
    expect(searchMeanings(full, "colloquial").some((word) => word.id === fullWord.id)).toBe(true);
    for (const word of [safeWord, fullWord]) {
      const expected = [...new Set(word.senses.flatMap((sense) => sense.tags ?? []))].sort();
      expect(word.tags).toEqual(expected);
    }
    const [filtered] = withoutMarks([fullWord], ["derog"]);
    expect(filtered?.tags).toEqual(safeWord.tags);
  });
});
