/**
 * Writes the cases the Python package must answer exactly as this TypeScript version does, into tests/cases/.
 * Each function with an input gets at least a thousand different ones, unusual ones among them. Run it from the
 * repository root: node python/scripts/generate-cases.ts
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { GRADES } from "../../src/data/grades.data.ts";
import { JLPT } from "../../src/data/jlpt.data.ts";
import { KANJI } from "../../src/data/kanji.data.ts";
import { EXTRA_MANIFEST } from "../../src/data/words/extra-manifest.data.ts";
import { MANIFEST } from "../../src/data/words/manifest.data.ts";
import * as index from "../../src/index.ts";
import { kanaFromRomaji, romajiToKana } from "../../src/romaji.ts";
import { TAGS } from "../../src/word-tags.ts";
import type { Word, WordsMode } from "../../src/words.types.ts";
import * as filter from "../../src/words-filter.ts";
import { loadWords } from "../../src/words-load.ts";
import { wordsOf } from "../../src/words-lookup.ts";
import { commonestFirst, priorityTags, rankOfTags, readRow } from "../../src/words-rows.ts";
import { findByMeaning, kanjiOfWord, wordsWithKanji } from "../../src/words-search.ts";
import { foldKana, normalizeText } from "../../src/words-text.ts";

const out = fileURLToPath(new URL("../tests/cases/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
let state = 20260101;
function random(): number {
  state = (state + 0x6d2b79f5) >>> 0;
  let value = state;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}
const int = (n: number) => Math.floor(random() * n);
const pick = <T>(list: readonly T[]): T => list[int(list.length)] as T;
const chance = (p: number) => random() < p;
const many = <T>(max: number, make: () => T, min = 0): T[] => Array.from({ length: min + int(max - min + 1) }, make);
/** Inputs until there are `count` different ones. */
function inputs(count: number, make: () => unknown[], first: unknown[][] = []): unknown[][] {
  const set = new Map(first.map((one) => [JSON.stringify(one), one]));
  for (let tries = 0; set.size < count; tries++) {
    if (tries > count * 200) throw new Error("too few different inputs");
    const one = make();
    set.set(JSON.stringify(one), one);
  }
  return [...set.values()];
}
async function save(name: string, cases: unknown[][], run: (...args: never[]) => unknown): Promise<void> {
  const lines: string[] = [];
  for (const args of cases) {
    let result: unknown;
    try {
      result = await run(...(args as never[]));
    } catch {
      result = "error";
    }
    lines.push(JSON.stringify({ a: args, r: result === undefined ? null : result }));
  }
  writeFileSync(`${out}${name}.jsonl.gz`, gzipSync(`${lines.join("\n")}\n`));
  console.log(`${name}: ${lines.length} cases`);
}

/** Rows from all over the dictionary, to ask about words that are in it. */
const rows = [];
for (const set of [MANIFEST.readings, EXTRA_MANIFEST.readings]) {
  const step = set === MANIFEST.readings ? 4 : 1;
  for (let at = 0; at < set.load.length; at += step) {
    const piece = await set.load[at]!();
    for (let n = 0; n < 30; n++) rows.push(readRow(pick(piece.rows)));
  }
}
const readings = rows.map((row) => row.reading);
const forms = rows.flatMap((row) => row.forms);
const glosses = rows.flatMap((row) => row.senses.flatMap((sense) => sense.glosses));
const kanji = index.readKanji(KANJI);

const ODD = [
  ..."aiueokstnhmyrwgzdbpfj'- AZāīūēōâîûêô１２Ａａ　。、！？・ー々〆ゝｶﾞﾊﾟ㍿①漢𠮷é.()|",
  "\u{2000b}",
  "\u{1f600}",
  "\t",
  "\n",
  "\ufeff",
  "\u200b",
  "\u3099",
  "\ufe0f",
  "\u{e0100}",
  "\u0085",
  "\u001c",
  "İ",
  "’",
];
const soup = (max: number) => many(max, () => pick(ODD)).join("");
const katakana = (text: string) => text.replace(/[ぁ-ゖ]/g, (one) => String.fromCharCode(one.charCodeAt(0) + 0x60));
const ROMAJI =
  "a i u e o ka ki shi si chi tsu tu fu hu ji zi kya sha ja n nn n' m b p kk ss tt tch - ' ā ō ū ē ī ô ye va thi dzu x l q".split(
    " ",
  );
const romaji = () =>
  chance(0.85)
    ? many(8, () => pick(ROMAJI)).join("")
    : chance(0.5)
      ? soup(6)
      : many(5, () => pick(ROMAJI))
          .join(pick([" ", "’"]))
          .toUpperCase();
const dress = (text: string) =>
  pick([
    text,
    text,
    text,
    ` ${text} `,
    `${text}\u3000`,
    katakana(text),
    text.normalize("NFD"),
    `${text}${pick(ODD)}`,
    [...text].join(" "),
    `\u200b${text}`,
    text.slice(0, 1 + int(3)),
  ]).toWellFormed();

const texts = () =>
  chance(0.7) ? dress(pick(chance(0.55) ? forms : readings)) : chance(0.5) ? soup(6) : pick(kanji).kanji;
await save(
  "normalize_text",
  inputs(3000, () => [texts()], [
    [""],
    ["a".repeat(100)],
    ["a".repeat(101)],
    ["あ ".repeat(150)],
    ["𠮷".repeat(100)],
    ["𠮷".repeat(201)],
  ]),
  normalizeText,
);
await save(
  "fold_kana",
  inputs(2000, () => [texts()]),
  foldKana,
);
await save(
  "kana_from_romaji",
  inputs(3000, () => [romaji()], [
    [""],
    ["toukyou"],
    ["tōkyō"],
    ["ōōōōōōōō"],
    ["matcha"],
    ["kon'ya"],
    ["shinbun"],
    ["shimbun"],
  ]),
  kanaFromRomaji,
);
await save(
  "romaji_to_kana",
  inputs(2000, () => [romaji()], [[""]]),
  romajiToKana,
);

const mode = (): WordsMode => (chance(0.75) ? "safe" : "unfiltered");
const list = () =>
  chance(0.75) ? null : many(4, () => (chance(0.8) ? pick(chance(0.5) ? forms : readings) : soup(3)));
const options = (how: WordsMode, block: string[] | null, allow: string[] | null) => ({
  mode: how,
  ...(block === null ? {} : { block }),
  ...(allow === null ? {} : { allow }),
});
/** Lists that name some of what was found, so that they leave something out. */
function lists(found: readonly string[]): [string[] | null, string[] | null] {
  const some = () => (found.length ? many(2, () => pick(found), 1) : ["x"]);
  return chance(0.8) ? [list(), null] : chance(0.5) ? [some(), null] : [null, some()];
}
function lookup(): unknown[] {
  if (chance(0.15))
    return [pick(["kami", "hashi", "tōkyō", "shinbun", "koukou", "ame", "Ame", "kiku"]), true, mode(), null, null];
  const row = pick(rows);
  const text = chance(0.85) ? dress(chance(0.5) && row.forms.length ? pick(row.forms) : row.reading) : soup(5);
  const [block, allow] = lists([row.reading, ...row.forms]);
  return [text, chance(0.05), mode(), block, allow];
}
const found = async (text: string, latin: boolean, how: WordsMode, block: string[] | null, allow: string[] | null) =>
  wordsOf(await loadWords(text, { ...options(how, block, allow), romaji: latin }), text, { romaji: latin });
await save(
  "words_of",
  inputs(3000, lookup, [
    ["", false, "safe", null, null],
    ["紙", false, "safe", null, null],
    ["kami", true, "safe", null, null],
  ]),
  found,
);

const limit = () => pick([10, 10, 1, 3, 20, 50, 0, -1, 2.7]);
const gloss = () => {
  const one = pick(glosses);
  const words = one.split(" ");
  return pick([
    one,
    one,
    one.toUpperCase(),
    pick(words),
    words.slice(0, 2).join(" "),
    words.slice(-2).join(" "),
    `to ${one}`,
    `${pick(TAGS).en} ${pick(words)}`,
    `${pick(words)} ${pick(TAGS).id}`,
  ]);
};
const meaningCase = () => {
  const tag = pick(TAGS);
  const text = chance(0.8)
    ? gloss()
    : chance(0.5)
      ? pick([tag.id, tag.en, tag.ja, tag.reading, ...tag.search.en, ...tag.search.ja])
      : soup(8);
  return [text, limit(), mode(), chance(0.9) ? null : list(), chance(0.97) ? null : list()];
};
await save(
  "find_by_meaning",
  inputs(1500, meaningCase, [
    ["", 10, "safe", null, null],
    ["paper", 10, "safe", null, null],
    ["the of", 5, "safe", null, null],
  ]),
  (text: string, most: number, how: WordsMode, block: string[] | null, allow: string[] | null) =>
    findByMeaning(text, { ...options(how, block, allow), limit: most }),
);
const allKanji = [...new Set(forms.flatMap((form) => index.kanjiIn(form)))];
await save(
  "words_with_kanji",
  inputs(
    1500,
    () => [
      chance(0.8) ? pick(allKanji) : chance(0.5) ? pick(forms) : soup(4),
      limit(),
      mode(),
      chance(0.9) ? null : list(),
      null,
    ],
    [
      ["", 10, "safe", null, null],
      ["紙", 10, "safe", null, null],
    ],
  ),
  (text: string, most: number, how: WordsMode, block: string[] | null, allow: string[] | null) =>
    wordsWithKanji(text, { ...options(how, block, allow), limit: most }),
);

const words: Word[] = [];
for (let n = 0; n < 1500; n++)
  words.push(...(await found(pick(chance(0.5) ? forms : readings), false, "unfiltered", null, null)));
/** A few words that were found, named by what a lookup for them takes. */
const some = () => many(3, () => pick(words), 1);
const MARKS = [...new Set(words.flatMap((word) => word.senses.flatMap((sense) => sense.marks))), "x"];
const marks = () => (chance(0.3) ? [...filter.SAFE_MARKS] : many(3, () => pick(MARKS)));
await save(
  "without_marks",
  inputs(1200, () => [some(), marks()]),
  filter.withoutMarks,
);
await save(
  "has_marks",
  inputs(1200, () => [pick(words), marks()]),
  filter.hasMarks,
);
const named = () => {
  const given = some();
  return [given, chance(0.7) ? [dress(pick(given).reading), ...(list() ?? [])] : (list() ?? [])];
};
await save("without_words", inputs(1200, named), filter.withoutWords);
await save("only_words", inputs(1200, named), filter.onlyWords);
await save(
  "commonest_first",
  inputs(1200, () => [some()]),
  commonestFirst,
);
await save(
  "meaning_from",
  inputs(1200, () => [pick(words).senses]),
  filter.meaningFrom,
);
await save(
  "kanji_of_word",
  inputs(1200, () => [pick(words)]),
  (word: Word) => kanjiOfWord(word, kanji).map((one) => one.kanji),
);

const STORED = [..."nmijstgh0123456789x"];
await save(
  "priority_tags",
  inputs(1500, () => [many(6, () => pick(STORED)).join("")], [[""], ["01"], ["n24"]]),
  priorityTags,
);
await save(
  "rank_of_tags",
  inputs(
    1500,
    () => [
      many(4, () =>
        pick([
          "news1",
          "news2",
          "ichi1",
          "ichi2",
          "spec1",
          "spec2",
          "gai1",
          "gai2",
          `nf${String(int(60)).padStart(2, "0")}`,
          "x",
          "nf1",
        ]),
      ),
    ],
    [[[]]],
  ),
  rankOfTags,
);

const said = () => {
  const one = pick(kanji);
  const term = pick([one.kanji, ...one.on, ...one.kun, ...one.meanings, ...one.meaningsFr, ""]);
  return chance(0.85)
    ? pick([
        term,
        term,
        term.replace(/[.-]/g, ""),
        term.toUpperCase(),
        ` ${term} `,
        term.slice(0, 1 + int(3)),
        katakana(term),
        term.normalize("NFD"),
        `${term}\ufe0f`,
      ])
    : soup(4);
};
await save(
  "search_kanji",
  inputs(1200, () => [said()], [[""], ["かみ"], ["a"], ["kami"], ["\uff76\uff90"]]),
  (text: string) => index.searchKanji(kanji, text).map((one) => one.kanji),
);
await save(
  "kanji_in",
  inputs(1500, () => [chance(0.6) ? pick(forms) + soup(3) : soup(8)]),
  index.kanjiIn,
);
const one = () => [chance(0.9) ? pick(kanji).kanji : soup(2)];
await save("grade_of", inputs(1500, one, [[""], ["constructor"]]), (text: string) => index.gradeOf(GRADES, text));
await save("level_of", inputs(1500, one, [[""], ["constructor"]]), (text: string) => index.levelOf(JLPT, text));

const whole = {
  release: MANIFEST.release,
  kanji,
  grades: Object.fromEntries(index.SCHOOL_GRADES.map((grade) => [grade, index.kanjiOfGrade(GRADES, grade)])),
  levels: Object.fromEntries(index.JLPT_LEVELS.map((level) => [level, index.kanjiOfLevel(JLPT, level)])),
};
writeFileSync(`${out}whole.json.gz`, gzipSync(JSON.stringify(whole)));
