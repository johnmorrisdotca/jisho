/** The one folding of kana, on its own so that the main entry can read it without the rest of the text tools. */

/**
 * A text folded to hiragana: the katakana move down, ー and everything else stay. The reading of a loanword is found by either.
 *
 * @param text - Any text.
 * @returns The text with each katakana changed to the hiragana of the same sound.
 * @example
 * ```ts
 * import { foldKana } from "@johnmorrisdotca/jisho/words";
 *
 * console.log(foldKana("カミ")); // かみ
 * ```
 */
export function foldKana(text: string): string {
  return text.replace(/[ァ-ヶ]/g, (one) => String.fromCharCode(one.charCodeAt(0) - 0x60));
}
