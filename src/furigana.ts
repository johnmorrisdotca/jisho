/** Furigana: which kana read which kanji of a written word, found by matching the kana in the word against its reading. */

import { foldKana } from "./words-text.ts";

/**
 * One piece of a written word: its text, and, for a piece of kanji, the kana that read it. A piece with no `reading` is kana that
 * needs none.
 *
 * @example
 * ```ts
 * import type { FuriganaPart } from "@johnmorrisdotca/jisho/words";
 *
 * const part: FuriganaPart = { text: "食", reading: "た" };
 * console.log(part.reading);
 * ```
 */
export type FuriganaPart = {
  /** The text of the piece, as written. */
  readonly text: string;
  /** The hiragana that read it, when the piece is kanji. */
  readonly reading?: string;
};

/** A variation selector picks a shape of the kanji before it, and stays with it. */
const SELECTOR = /[\uFE00-\uFE0F\u{E0100}-\u{E01EF}]/u;
const KANJI = /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF々〆ヶ]|[\u{20000}-\u{3FFFF}]/u;
/** Kana as they are matched: a voicing mark stored apart is one character with its kana, and katakana are hiragana. */
const composed = (kana: string) => foldKana(/[\u3099\u309A]/.test(kana) ? kana.normalize("NFC") : kana);

type Run = { text: string; kanji: boolean };

/**
 * The part of the reading each run of kanji takes, or null when the kana of the word are not in the reading in their order.
 * Runs of kanji and of kana take turns, so each kanji run takes the shortest stretch of at least one character before the kana
 * that follow it, and no choice is ever taken back.
 */
function aligned(runs: readonly Run[], reading: string): string[] | null {
  const groups: string[] = [];
  let at = 0;
  for (const [index, run] of runs.entries()) {
    const literal = composed(run.text);
    if (!run.kanji) {
      if (index === 0) {
        if (!reading.startsWith(literal)) return null;
        at = literal.length;
      }
      continue;
    }
    const next = runs[index + 1];
    const kana = next === undefined ? "" : composed(next.text);
    const last = index + 2 >= runs.length;
    const end = last ? reading.length - kana.length : reading.indexOf(kana, at + 1);
    if (end <= at || (last && !reading.endsWith(kana))) return null;
    groups.push(reading.slice(at, end));
    at = end + kana.length;
  }
  return groups;
}

/**
 * The pieces of a written word with the kana that read each kanji: 食べる read たべる is 食 (た) and べる. The kana of the word
 * are matched against the reading, and what lies between them is the reading of the kanji before; when they cannot be matched (大人
 * read おとな, whose reading belongs to the word as a whole), the whole word is one piece with the whole reading. A word with no
 * kanji is one piece with no reading. The reading may be in hiragana or katakana.
 *
 * @param written - A written form.
 * @param reading - Its reading.
 * @returns The pieces, which put together are `written`.
 * @example
 * ```ts
 * import { furiganaOf } from "@johnmorrisdotca/jisho/words";
 *
 * console.log(furiganaOf("食べる", "たべる")); // [{ text: "食", reading: "た" }, { text: "べる" }]
 * ```
 */
export function furiganaOf(written: string, reading: string): FuriganaPart[] {
  const characters = [...written];
  if (!characters.some((one) => KANJI.test(one))) return [{ text: written }];
  const runs: Run[] = [];
  for (const one of characters) {
    const last = runs.at(-1);
    const kanji = KANJI.test(one) || (last?.kanji === true && SELECTOR.test(one));
    if (last !== undefined && last.kanji === kanji) last.text += one;
    else runs.push({ text: one, kanji });
  }
  const found = aligned(runs, composed(reading));
  if (found === null) return [{ text: written, reading: foldKana(reading) }];
  let group = 0;
  return runs.map((run) => (run.kanji ? { text: run.text, reading: found[group++] ?? "" } : { text: run.text }));
}

/** 来's reading in a form: こ in 来い and before negative, passive, causative and volitional endings, く before る and れば, き otherwise. */
function kuruReading(rest: string): string {
  if (/^(?:い$|ない|なかっ|なく|なけれ|ず|ぬ|られ|させ|よう)/.test(rest)) return "こ";
  return /^(?:る|れ)/.test(rest) ? "く" : "き";
}

const unshaped = (text: string) => [...text].filter((one) => !SELECTOR.test(one)).join("");

/** The pieces with the text's own selectors back in them, each after the character it shapes. */
function reshaped(parts: readonly FuriganaPart[], text: string): FuriganaPart[] {
  const characters = [...text];
  let at = 0;
  const selectors = () => {
    let held = "";
    while (SELECTOR.test(characters[at] ?? "")) held += characters[at++];
    return held;
  };
  return parts.map((part) => {
    let held = selectors();
    for (const _ of part.text) held += `${characters[at++] ?? ""}${selectors()}`;
    return { ...part, text: held };
  });
}

/**
 * The pieces of a word as it is written in a text, which may be a conjugated form of the dictionary form it was found by: 食べなかった
 * from 食べる (たべる) is 食 (た) and べなかった. Conjugation changes the end of a word, so the pieces of the dictionary form hold as far
 * as the two spellings agree, and what follows is kana that needs no reading. 来 takes the reading its ending asks for.
 *
 * @param surface - The word as the text writes it.
 * @param base - The dictionary form it comes from, as spelled when it was looked up (the surface itself for a word that is not conjugated).
 * @param reading - The reading of the dictionary form.
 * @returns The pieces, which put together are `surface`.
 * @example
 * ```ts
 * import { furiganaOfSurface } from "@johnmorrisdotca/jisho/words";
 *
 * console.log(furiganaOfSurface("食べなかった", "食べる", "たべる")); // [{ text: "食", reading: "た" }, { text: "べなかった" }]
 * ```
 */
export function furiganaOfSurface(surface: string, base: string, reading: string): FuriganaPart[] {
  if (surface === base) return furiganaOf(base, reading);
  // A variation selector only picks a shape, so the two spellings are compared without theirs.
  if (SELECTOR.test(surface) || SELECTOR.test(base))
    return reshaped(furiganaOfSurface(unshaped(surface), unshaped(base), reading), surface);
  const characters = [...surface];
  const dictionary = [...base];
  const shared = characters.findIndex((one, at) => one !== dictionary[at]);
  const stem = shared === -1 ? characters.length : shared;
  const kept: FuriganaPart[] = [];
  let used = 0;
  for (const part of furiganaOf(base, reading)) {
    const size = [...part.text].length;
    if (used + size <= stem) {
      kept.push(
        part.text === "来" && part.reading !== undefined
          ? { text: "来", reading: kuruReading(characters.slice(1).join("")) }
          : part,
      );
      used += size;
    } else if (part.reading === undefined) {
      const rest = [...part.text].slice(0, stem - used).join("");
      if (rest !== "") kept.push({ text: rest });
      used = stem;
      break;
    } else {
      return [{ text: surface }];
    }
  }
  const tail = characters.slice(stem).join("");
  return tail === "" ? kept : [...kept, { text: tail }];
}
