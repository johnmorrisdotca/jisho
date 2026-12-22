// Writes src/data/words/ from JMdict, so that every row of the words is machine output anybody can make again and none is typed
// by hand.
//
//   node scripts/build-words.ts                  fetches JMdict_e from the EDRDG
//   node scripts/build-words.ts JMdict_e.gz      reads a copy already here
//
// It writes the default words, which hold only what safe mode keeps: the common words (about 26,000 rows, one file), then the
// whole dictionary twice over, in pieces small enough for one lookup to fetch one: the rows by reading, and an index from each
// written form to its readings. Both are cut where a reading or a form changes, so that no key is split across two pieces, and the
// first key of each piece is in the manifest. Everything the default words leave out goes in files of their own, which a lookup
// fetches only in unfiltered mode. See docs/guides/words.md.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";
import { gunzipSync } from "node:zlib";
import { cleanEntry, entriesOfDictionary, entryKey, packEntry } from "./words-entries.ts";
import { entriesOf, packRow, releaseOf, rowsOfDictionary } from "./words-parse.ts";
import { indexesOf, patched, tablesOf } from "./words-tables.ts";
import { writeWordTags } from "./words-tags.ts";

const JMDICT_URL = "http://ftp.edrdg.org/pub/Nihongo/JMdict_e.gz";
const OUT = "src/data/words";
/** About this many bytes of rows to a piece of the rows by reading: one guess fetches one, gzipped to a third of it. */
const READING_PIECE_BYTES = 64_000;
/** About this many to a piece of what safe mode leaves out. */
const EXTRA_PIECE_BYTES = 48_000;
/** About this many to a piece of the index of written forms. */
const FORM_PIECE_BYTES = 96_000;
/** About this many to a piece of the index by meaning, and of the index by kanji. */
const INDEX_PIECE_BYTES = 48_000;
/** About this many to a piece of the whole entries (they are longer than rows, and one lookup of an entry fetches one piece). */
const ENTRY_PIECE_BYTES = 96_000;
/** Readings that are not all kana (a middle dot is kana here, as it is in loanwords): they are looked up like a written form. */
export const KANA_TEXT = /^[ぁ-ゖゝ-ゟァ-ヺ・-ヿ]+$/;

async function jmdictBytes() {
  const given = process.argv[2];
  if (given !== undefined) {
    if (!existsSync(given)) throw new Error(`No such file: ${given}`);
    return readFileSync(given);
  }
  const response = await fetch(JMDICT_URL);
  if (!response.ok) throw new Error(`${JMDICT_URL} answered ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

/**
 * Cuts a sorted list of [key, line] into pieces of about `bytes`, never between two lines of one key. Returns [{ start, lines }],
 * where `start` is the shortest text that sorts after the last key of the piece before and not after the first key of this one:
 * a lookup finds a key's piece by comparing it with the starts, and the manifest stays small.
 */
export function cut(sorted: readonly (readonly [key: string, line: string])[], bytes: number) {
  const pieces = [];
  let current: { start: string; lines: string[] } | null = null;
  let size = 0;
  let last: string | null = null;
  for (const [key, line] of sorted) {
    if (current === null || (size >= bytes && key !== last)) {
      let start = "";
      if (current !== null) {
        const characters = [...key];
        let length = 1;
        while (characters.slice(0, length).join("") <= last!) length++;
        start = characters.slice(0, length).join("");
      }
      current = { start, lines: [] };
      pieces.push(current);
      size = 0;
    }
    current.lines.push(line);
    size += Buffer.byteLength(line) + 1;
    last = key;
  }
  return pieces;
}

const EDRDG = ` * JMdict is the property of the Electronic Dictionary Research and Development Group (EDRDG), used under the Creative
 * Commons Attribution-ShareAlike 4.0 licence and the Group's conditions: https://www.edrdg.org/edrdg/licence.html.
 * This table is derived from it and is under the same licence.`;

const rowsLiteral = (lines: readonly string[]) => lines.map((line) => `    ${JSON.stringify(line)},`).join("\n");

/** The text of a data file: its licence first, then the rows, one to a line so that a month's change reads row by row. */
function dataFile({
  summary,
  type,
  name,
  entry,
  body,
  imports,
}: {
  summary: string;
  type: string;
  name: string;
  entry?: string;
  body: string;
  imports: string;
}) {
  const example =
    entry === undefined
      ? ""
      : ` *
 * @example
 * \`\`\`ts
 * import { ${name} } from "@johnmorrisdotca/jisho/${entry}";
 *
 * console.log(Object.keys(${name}));
 * \`\`\`
`;
  return `${imports}
/**
 * ${summary} Written by \`scripts/build-words.mjs\` from JMdict, never edited by hand.
 *
${EDRDG}
${example} */
export const ${name}: ${type} = ${body};
`;
}

function main(zipped: Buffer) {
  const sha256 = createHash("sha256").update(zipped).digest("hex");
  const xml = gunzipSync(zipped).toString("utf8");
  const release = releaseOf(xml);
  if (release === null) throw new Error("No release date in JMdict.");

  const rows = rowsOfDictionary(xml);
  if (rows.length < 200_000) throw new Error(`JMdict gave ${rows.length} rows: far too few, read the source.`);
  const tables = tablesOf(rows);
  const { common, commonPatch, counts } = tables;
  const readingPieces = cut(tables.readings, READING_PIECE_BYTES);
  const formPieces = cut(tables.forms, FORM_PIECE_BYTES);
  // The patch must turn the default common words back into every common word as JMdict has it.
  const everyCommon = rows.filter((row) => row.common).map((row) => packRow(row));
  if (JSON.stringify(patched(common, commonPatch)) !== JSON.stringify(everyCommon))
    throw new Error("The patch of the common words does not make every common word again.");

  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const pieceName = (prefix: string, at: number, count: number) =>
    `${prefix}${String(at).padStart(String(count - 1).length, "0")}`;

  writeFileSync(
    `${OUT}/common.data.ts`,
    dataFile({
      imports: `import type { PackedWords } from "../../words.types.ts";\n`,
      summary: `The ${common.length.toLocaleString("en-US")} common words of JMdict that safe mode keeps, which tags a word common when any of its written forms or readings is in news1, ichi1, spec1, spec2 or gai1. Each row: reading, written forms joined by "|", flags, then one field for each sense: its marks, then its glosses. Nothing that safe mode leaves out is in it.`,
      type: "PackedWords",
      name: "COMMON_WORDS",
      entry: "words-common",
      body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
  rows: [
${rowsLiteral(common)}
  ],
}`,
    }),
  );

  writeFileSync(
    `${OUT}/common-extra.data.ts`,
    dataFile({
      imports: `import type { PackedPatch } from "../../words.types.ts";\n`,
      summary: `What to do to the common words to have every common word as JMdict has it: each line is a position, "r" to replace the row there or "i" to insert one before it, and the row. Only for unfiltered mode.`,
      type: "PackedPatch",
      name: "COMMON_EXTRA",
      entry: "words-common-extra",
      body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
  edits: [
${rowsLiteral(commonPatch)}
  ],
}`,
    }),
  );

  const loaders = (prefix: string, pieces: ReturnType<typeof cut>) =>
    pieces
      .map(
        (_piece, at) =>
          `      () => import("./${pieceName(prefix, at, pieces.length)}.data.ts").then((one) => one.PIECE),`,
      )
      .join("\n");
  const starts = (pieces: ReturnType<typeof cut>) => pieces.map((piece) => JSON.stringify(piece.start)).join(", ");
  const writePieces = (prefix: string, pieces: ReturnType<typeof cut>, summary: string) => {
    for (const [at, piece] of pieces.entries()) {
      writeFileSync(
        `${OUT}/${pieceName(prefix, at, pieces.length)}.data.ts`,
        dataFile({
          imports: `import type { WordsPiece } from "../../words.types.ts";\n`,
          summary: `${summary} Piece ${at + 1} of ${pieces.length}, from ${JSON.stringify(piece.start)}.`,
          type: "WordsPiece",
          name: "PIECE",
          body: `{
  rows: [
${rowsLiteral(piece.lines)}
  ],
}`,
        }),
      );
    }
  };
  writePieces(
    "r",
    readingPieces,
    'Rows of JMdict that safe mode keeps, by reading, each: reading, written forms joined by "|", flags, then one field for each sense.',
  );
  writePieces(
    "f",
    formPieces,
    'Written forms of JMdict that safe mode keeps, each: form, then the readings it has joined by "|".',
  );

  writeFileSync(
    `${OUT}/manifest.data.ts`,
    dataFile({
      imports: `import type { WordsManifest } from "../../words.types.ts";\n`,
      summary: `Where the pieces of JMdict are: the first key of each, and how to fetch it. ${readingPieces.length} pieces of rows by reading and ${formPieces.length} of written forms.`,
      type: "WordsManifest",
      name: "MANIFEST",
      body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
  rowCount: ${counts.cleanRows},
  readings: {
    starts: [${starts(readingPieces)}],
    load: [
${loaders("r", readingPieces)}
    ],
  },
  forms: {
    starts: [${starts(formPieces)}],
    load: [
${loaders("f", formPieces)}
    ],
  },
}`,
    }),
  );

  // Everything the pieces leave out, in pieces of its own with a manifest of its own, so that nothing a safe lookup fetches names it.
  const extraReadingPieces = cut(tables.extraReadings, EXTRA_PIECE_BYTES);
  const extraFormPieces = cut(tables.extraForms, EXTRA_PIECE_BYTES);
  writePieces(
    "xr",
    extraReadingPieces,
    'The whole answer, as JMdict has it, for each reading whose answer is not the same in safe mode, each row: reading, written forms joined by "|", flags, then one field for each sense. Only for a lookup that asks for everything.',
  );
  writePieces(
    "xf",
    extraFormPieces,
    'The whole list of readings, as JMdict has it, for each written form whose readings are not the same in safe mode, each: form, then its readings joined by "|". Only for a lookup that asks for everything.',
  );
  writeFileSync(
    `${OUT}/extra-manifest.data.ts`,
    dataFile({
      imports: `import type { WordsManifest } from "../../words.types.ts";\n`,
      summary: `Where the pieces are that hold what safe mode leaves out: the first key of each, and how to fetch it. ${extraReadingPieces.length} pieces of rows by reading and ${extraFormPieces.length} of written forms. ${counts.rows.toLocaleString("en-US")} rows in the dictionary in all.`,
      type: "WordsManifest",
      name: "EXTRA_MANIFEST",
      body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
  rowCount: ${counts.rows},
  readings: {
    starts: [${starts(extraReadingPieces)}],
    load: [
${loaders("xr", extraReadingPieces)}
    ],
  },
  forms: {
    starts: [${starts(extraFormPieces)}],
    load: [
${loaders("xf", extraFormPieces)}
    ],
  },
}`,
    }),
  );

  // The indexes that find words by meaning and by kanji, in pieces of their own with a manifest of their own, so that a lookup by
  // reading never fetches or names them. Each line says which readings to fetch, and the lookup then reads those rows as usual.
  const indexes = indexesOf(rows);
  const indexSources = [
    [
      "meanings",
      "m",
      INDEX_PIECE_BYTES,
      indexes.meanings,
      "Terms of the English meanings of JMdict that safe mode keeps",
    ],
    [
      "extraMeanings",
      "xm",
      INDEX_PIECE_BYTES,
      indexes.extraMeanings,
      "Terms of the English meanings, whole as JMdict has them, for each term whose words are not the same in safe mode. Only for a lookup that asks for everything",
    ],
    ["kanji", "k", INDEX_PIECE_BYTES, indexes.kanji, "Kanji in the written forms of JMdict that safe mode keeps"],
    [
      "extraKanji",
      "xk",
      INDEX_PIECE_BYTES,
      indexes.extraKanji,
      "Kanji in the written forms, whole as JMdict has them, for each kanji whose words are not the same in safe mode. Only for a lookup that asks for everything",
    ],
  ] as const;
  const indexSets = indexSources.map(([name, prefix, bytes, pairs, summary]) => ({
    name,
    prefix,
    pieces: cut(pairs, bytes),
    summary,
    count: pairs.length,
  }));
  for (const { prefix, pieces, summary } of indexSets)
    writePieces(
      prefix,
      pieces,
      `${summary}, each: the key, then the readings of the words that have it joined by "|", the commonest first.`,
    );
  const manifestOf = (file: string, name: string, sets: typeof indexSets, summary: string) =>
    writeFileSync(
      `${OUT}/${file}`,
      dataFile({
        imports: `import type { IndexManifest } from "../../words.types.ts";\n`,
        summary,
        type: "IndexManifest",
        name,
        body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
${sets
  .map(
    (one) => `  ${one.name}: {
    starts: [${starts(one.pieces)}],
    load: [
${loaders(one.prefix, one.pieces)}
    ],
  },`,
  )
  .join("\n")}
}`,
      }),
    );
  const [meanings, extraMeanings, kanji, extraKanji] = indexSets as [
    (typeof indexSets)[number],
    (typeof indexSets)[number],
    (typeof indexSets)[number],
    (typeof indexSets)[number],
  ];
  manifestOf(
    "index-manifest.data.ts",
    "INDEX_MANIFEST",
    [
      { ...meanings, name: "meanings" },
      { ...kanji, name: "kanji" },
    ],
    `Where the pieces of the indexes by meaning and by kanji are: the first key of each, and how to fetch it. ${meanings.pieces.length} pieces by meaning and ${kanji.pieces.length} by kanji.`,
  );
  manifestOf(
    "index-extra-manifest.data.ts",
    "EXTRA_INDEX_MANIFEST",
    [
      { ...extraMeanings, name: "meanings" },
      { ...extraKanji, name: "kanji" },
    ],
    `Where the pieces are of the indexes by meaning and by kanji that hold what safe mode leaves out: the first key of each, and how to fetch it. ${extraMeanings.pieces.length} pieces by meaning and ${extraKanji.pieces.length} by kanji. Only for a lookup that asks for everything.`,
  );

  // The whole entries, by number, in pieces of their own with manifests of their own: the entries as safe mode has them, and, for the
  // few that have a sense safe mode leaves out, the whole entry, which only an unfiltered lookup fetches.
  const wholeEntries = entriesOfDictionary(entriesOf(xml));
  const entryPieces = cut(
    wholeEntries.flatMap((one) => {
      const clean = cleanEntry(one);
      return clean === null ? [] : [[entryKey(one.id), packEntry(clean)]];
    }),
    ENTRY_PIECE_BYTES,
  );
  const extraEntries = wholeEntries.filter((one) => one.senses.some((sense) => sense.unfit));
  const extraEntryPieces = cut(
    extraEntries.map((one) => [entryKey(one.id), packEntry(one)]),
    EXTRA_PIECE_BYTES,
  );
  writePieces(
    "e",
    entryPieces,
    "The entries of JMdict as safe mode has them, each: its number in base 36, its written forms, its readings, then one field for each sense. Only for a lookup of a whole entry.",
  );
  writePieces(
    "xe",
    extraEntryPieces,
    "The whole entry, as JMdict has it, for each entry with a sense safe mode leaves out, in the same format. Only for a lookup of a whole entry that asks for everything.",
  );
  const entryManifest = (file: string, name: string, pieces: ReturnType<typeof cut>, prefix: string, summary: string) =>
    writeFileSync(
      `${OUT}/${file}`,
      dataFile({
        imports: `import type { EntryManifest } from "../../words.types.ts";\n`,
        summary,
        type: "EntryManifest",
        name,
        body: `{
  source: "JMdict",
  release: ${JSON.stringify(release)},
  entries: {
    starts: [${starts(pieces)}],
    load: [
${loaders(prefix, pieces)}
    ],
  },
}`,
      }),
    );
  entryManifest(
    "entry-manifest.data.ts",
    "ENTRY_MANIFEST",
    entryPieces,
    "e",
    `Where the pieces of the whole entries are: the first number of each, and how to fetch it. ${entryPieces.length} pieces.`,
  );
  entryManifest(
    "entry-extra-manifest.data.ts",
    "EXTRA_ENTRY_MANIFEST",
    extraEntryPieces,
    "xe",
    `Where the pieces are of the whole entries that safe mode cuts: the first number of each, and how to fetch it. ${extraEntryPieces.length} pieces. Only for a lookup of a whole entry that asks for everything.`,
  );

  writeWordTags(OUT, release);
  recordSource({ release, sha256 });
  const kb = (n: number) => `${(n / 1e3).toFixed(0)} kB`;
  const size = (pieces: ReturnType<typeof cut>) => pieces.map((piece) => Buffer.byteLength(piece.lines.join("\n")));
  const bytes = (lines: readonly string[]) => Buffer.byteLength(lines.join("\n"));
  console.log(`JMdict ${release}, SHA-256 ${sha256}`);
  for (const one of indexSets)
    console.log(
      `${one.pieces.length} pieces of ${one.name}: ${one.count} keys, the largest ${kb(Math.max(...size(one.pieces)))}`,
    );
  console.log(
    `${counts.rows} rows; ${counts.cleanRows} in safe mode, ${counts.rows - counts.cleanRows} left out whole; ${counts.common} common in safe mode of ${counts.commonAll}`,
  );
  console.log(
    `entries: ${entryPieces.length} pieces of ${wholeEntries.length} entries, the largest ${kb(Math.max(...size(entryPieces)))}; ${extraEntryPieces.length} pieces of ${extraEntries.length} whole entries that safe mode cuts`,
  );
  console.log(`${readingPieces.length} pieces by reading, the largest ${kb(Math.max(...size(readingPieces)))}`);
  console.log(`${formPieces.length} pieces of written forms, the largest ${kb(Math.max(...size(formPieces)))}`);
  console.log(
    `extra: ${extraReadingPieces.length} pieces of ${tables.extraReadings.length} rows ${kb(bytes(tables.extraReadings.map(([, line]) => line)))}, ${extraFormPieces.length} of ${tables.extraForms.length} forms ${kb(bytes(tables.extraForms.map(([, line]) => line)))}, ${commonPatch.length} common edits`,
  );
}

/** Notes the file used in data-sources/sources.json, beside the other sources: its address, date and SHA-256. */
function recordSource({ release, sha256 }: { release: string; sha256: string }) {
  const file = "data-sources/sources.json";
  const sources = JSON.parse(readFileSync(file, "utf8"));
  sources.jmdict = {
    address: JMDICT_URL,
    terms: "https://www.edrdg.org/edrdg/licence.html",
    licence: "CC BY-SA 4.0 and the Group's conditions",
    dateOfCreation: release,
    sha256,
    retrieved: new Date().toISOString().slice(0, 10),
  };
  writeFileSync(file, `${JSON.stringify(sources, null, 2)}\n`);
}

if (process.argv[1]?.endsWith("build-words.ts")) {
  if (process.argv[2] === "--tags-only") writeWordTags(OUT);
  else main(await jmdictBytes());
}
