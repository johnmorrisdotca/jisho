import { ruby as renderRuby } from "@johnmorrisdotca/kazoku-ui/ruby";

/** Render the pieces Jisho has already aligned with their readings. */
export function ruby(parts) {
  return parts
    .map(({ text, reading }) => {
      const html = renderRuby(text, reading);
      // Jisho also annotates signs such as 〆 and ヶ, which are outside the Han script.
      if (reading?.trim() && !html.startsWith("<ruby>")) return `<ruby>${html}<rt>${renderRuby(reading)}</rt></ruby>`;
      return html;
    })
    .join("");
}
