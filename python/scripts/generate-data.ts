// Writes the data the Python package reads, from the TypeScript source, and copies the licence notes beside it.
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import { GRADES } from "../../src/data/grades.data.ts";
import { JLPT } from "../../src/data/jlpt.data.ts";
import { KANJI } from "../../src/data/kanji.data.ts";
import { EXTRA_MANIFEST } from "../../src/data/words/extra-manifest.data.ts";
import { EXTRA_INDEX_MANIFEST } from "../../src/data/words/index-extra-manifest.data.ts";
import { INDEX_MANIFEST } from "../../src/data/words/index-manifest.data.ts";
import { MANIFEST } from "../../src/data/words/manifest.data.ts";
import { TAG_READINGS as FULL_TAGS } from "../../src/data/words/tag-extra-index.data.ts";
import { TAG_READINGS as SAFE_TAGS } from "../../src/data/words/tag-index.data.ts";
import { TAGS } from "../../src/word-tags.ts";
import type { PieceSet } from "../../src/words.types.ts";
import { rowsWithTags } from "../../src/words-tagging.ts";

const root = new URL("../../", import.meta.url);
const out = new URL("../src/jisho_data/data/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

/** The code points a JavaScript class matches, as [first, last] pairs. */
function ranges(pattern: RegExp): [number, number][] {
  const found: [number, number][] = [];
  for (let code = 0; code <= 0x10ffff; code++) {
    if (!pattern.test(String.fromCodePoint(code))) continue;
    const last = found.at(-1);
    if (last && last[1] === code - 1) last[1] = code;
    else found.push([code, code]);
  }
  return found;
}

// JSON has no comments, so each data file says whose work it is made from in a field, or in a first line.
const licence =
  "used under CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/) and the conditions of the Electronic " +
  "Dictionary Research and Development Group (https://www.edrdg.org/edrdg/licence.html). This file is under the same " +
  "licence. See NOTICE.md.";
const jmdict = `Made from JMdict, the property of the Electronic Dictionary Research and Development Group, ${licence}`;
const kanjidic = `Made from KANJIDIC2, the property of the Electronic Dictionary Research and Development Group, ${licence}`;
const jlpt =
  "The JLPT levels are Jonathan Waller's lists, from his JLPT Resources at http://www.tanos.co.uk/jlpt/, under " +
  "Creative Commons BY (http://www.tanos.co.uk/jlpt/sharing/). See NOTICE.md.";
const packed = (name: string, text: string) =>
  writeFileSync(new URL(`${name}.z`, out), deflateSync(text, { level: 9 }));
const json = (name: string, notice: string, value: object) => packed(name, JSON.stringify({ notice, ...value }));

json("kanji", `${kanjidic} ${jlpt}`, KANJI);
json("grades", kanjidic, GRADES);
json("jlpt", jlpt, JLPT);

/* The pieces stay as they are, so a lookup reads only the ones it needs. */
const sets: Record<string, readonly string[]> = {};
async function pieces(name: string, set: PieceSet): Promise<void> {
  sets[name] = set.starts;
  for (const [at, load] of set.load.entries()) {
    const piece = await load();
    packed(`${name}-${at}`, [jmdict, ...rowsWithTags(piece.rows, piece.senseTags)].join("\n"));
  }
}
await pieces("readings", MANIFEST.readings);
await pieces("forms", MANIFEST.forms);
await pieces("meanings", INDEX_MANIFEST.meanings);
await pieces("kanji-index", INDEX_MANIFEST.kanji);
await pieces("extra-readings", EXTRA_MANIFEST.readings);
await pieces("extra-forms", EXTRA_MANIFEST.forms);
await pieces("extra-meanings", EXTRA_INDEX_MANIFEST.meanings);
await pieces("extra-kanji-index", EXTRA_INDEX_MANIFEST.kanji);
json("manifest", jmdict, { release: MANIFEST.release, sets });
json("tags", jmdict, {
  tags: TAGS,
  safe: SAFE_TAGS,
  unfiltered: FULL_TAGS,
  letters: ranges(/\p{L}/u),
  lettersAndNumbers: ranges(/[\p{L}\p{N}]/u),
  han: ranges(/\p{Script=Han}/u),
});
// NOTICE.md and LICENSES/ are this package's own and are not written here.
copyFileSync(new URL("LICENSE", root), new URL("../LICENSE", import.meta.url));
console.log("jisho data written");
