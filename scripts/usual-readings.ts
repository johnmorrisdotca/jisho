// The reading a kanji written alone is to give first, where JMdict's priority tags and marks put another before it (本 is ほん
// before もと). Chosen by hand for this package, not taken from another dictionary. `markUsual` marks the row in the build, so
// that a lookup by the kanji gives it first; nothing else reads this list.
import type { WordRow } from "./words-parse.ts";

/** A kanji, the reading, and the JMdict entry number where the kanji has more than one word of that reading. */
export type UsualReading = readonly [kanji: string, reading: string, entry?: number];

export const USUAL_READINGS: readonly UsualReading[] = [
  ["一", "いち"],
  ["下", "した"],
  ["空", "そら"],
  ["字", "じ"],
  ["石", "いし"],
  ["文", "ぶん"],
  ["本", "ほん"],
  ["羽", "はね"],
  ["園", "えん"],
  ["古", "ふる"],
  ["交", "こう"],
  ["工", "こう"],
  ["市", "し"],
  ["社", "しゃ"],
  ["書", "しょ"],
  ["明", "めい"],
  ["里", "さと"],
  ["界", "かい"],
  ["漢", "かん"],
  ["重", "じゅう"],
  ["相", "そう"],
  ["代", "だい"],
  ["調", "ちょう"],
  ["定", "じょう"],
  ["都", "と"],
  ["面", "めん"],
  ["問", "とい"],
  ["様", "さま"],
  ["洋", "よう"],
  ["径", "けい"],
  ["景", "けい"],
  ["験", "げん"],
  ["功", "こう"],
  ["好", "こう"],
  ["香", "こう"],
  ["産", "さん"],
  ["側", "がわ"],
  ["帯", "おび"],
  ["伝", "でん"],
  ["徒", "と"],
  ["栃", "とち"],
  ["包", "ほう"],
  ["因", "いん"],
  ["序", "じょ"],
  ["象", "ぞう"],
  ["条", "じょう"],
  ["仏", "ほとけ"],
  ["領", "りょう"],
  ["簡", "かん"],
  ["貴", "き"],
  ["尊", "みこと"],
  ["背", "せ"],
  ["否", "いな"],
  ["優", "ゆう"],
  ["幼", "よう"],
  ["威", "い"],
  ["緯", "い"],
  ["縁", "えん"],
  ["韓", "かん"],
  ["忌", "き"],
  ["虚", "きょ"],
  ["鶏", "にわとり"],
  ["孤", "こ"],
  ["更", "さら"],
  ["項", "こう"],
  ["桟", "さん"],
  ["執", "しゅう"],
  ["朱", "しゅ", 2273400],
  ["旬", "しゅん"],
  ["槽", "そう"],
  ["荘", "そう"],
  ["徴", "ちょう"],
  ["邸", "てい"],
  ["罰", "ばつ"],
  ["碑", "ひ"],
  ["朴", "ほお"],
  ["翻", "ハン"],
  ["羅", "ら", 1690510],
];

/** The row's marks with "3" for one of its forms. */
function marked(forms: readonly string[], aside: string, kanji: string) {
  const marks = forms.map((form, at) => (form === kanji ? "3" : (aside[at] ?? "0").replace("b", "0")));
  return `${marks.join("")}${aside.endsWith("b") ? "b" : ""}`;
}

/**
 * Marks, in the rows themselves, the word each listed kanji gives first.
 *
 * @throws When a listed reading is not the reading of exactly one word the kanji writes, in the dictionary and in safe mode,
 *   naming every such kanji.
 */
export function markUsual(rows: readonly WordRow[], list: readonly UsualReading[] = USUAL_READINGS) {
  const wrong: string[] = [];
  for (const [kanji, reading, entry] of list) {
    const found = rows.filter(
      (row) => row.reading === reading && row.forms.includes(kanji) && (entry === undefined || row.id === entry),
    );
    const [row] = found;
    if (found.length !== 1 || !row?.clean?.forms.includes(kanji)) {
      wrong.push(`${kanji} ${reading} (${found.length} words)`);
      continue;
    }
    row.aside = marked(row.forms, row.aside, kanji);
    row.clean.aside = marked(row.clean.forms, row.clean.aside, kanji);
  }
  if (wrong.length > 0)
    throw new Error(`Read scripts/usual-readings.ts again, JMdict no longer has: ${wrong.join(", ")}.`);
}
