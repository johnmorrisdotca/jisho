import { expect, test } from "vitest";
import { ruby } from "../demo/ruby.js";
import { furiganaOf, furiganaOfSurface } from "../src/furigana.ts";

test("ruby keeps Jisho's alignments, whole-word readings and plain kana", () => {
  expect(ruby(furiganaOf("引っ越し", "ひっこし"))).toBe("<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>し");
  expect(ruby(furiganaOf("大人", "おとな"))).toBe("<ruby>大人<rt>おとな</rt></ruby>");
  expect(ruby(furiganaOfSurface("来なかった", "来る", "くる"))).toBe("<ruby>来<rt>こ</rt></ruby>なかった");
  expect(ruby(furiganaOf("ひらがな", "ひらがな"))).toBe("ひらがな");
});

test("ruby retains Jisho's annotated signs and escapes both the base and the reading", () => {
  expect(ruby(furiganaOf("〆", "しめ"))).toBe("<ruby>〆<rt>しめ</rt></ruby>");
  expect(ruby(furiganaOf("ヶ", "か"))).toBe("<ruby>ヶ<rt>か</rt></ruby>");
  expect(ruby([{ text: "<原>", reading: "&はら" }, { text: "<不明>" }])).toBe(
    "<ruby>&lt;原&gt;<rt>&amp;はら</rt></ruby>&lt;不明&gt;",
  );
  expect(ruby([{ text: "駅" }])).toBe("駅");
});
