// The plain functions over the kanji tables, asked for what they do not hold and for text typed another way.
import { describe, expect, it } from "vitest";

import { GRADES } from "./data/grades.data.ts";
import { JLPT } from "./data/jlpt.data.ts";
import { KANJI } from "./data/kanji.data.ts";
import { LOOK_ALIKE } from "./data/look-alike.data.ts";
import {
  type JlptLevel,
  kanjiOfGrade,
  kanjiOfLevel,
  lookAlikes,
  readKanji,
  type SchoolGrade,
  searchKanji,
} from "./index.ts";

describe("a grade or a level no table has", () => {
  it("has no kanji, whatever it is called", () => {
    for (const asked of ["constructor", "__proto__", "toString", "7"]) {
      expect(kanjiOfGrade(GRADES, asked as unknown as SchoolGrade)).toEqual([]);
      expect(kanjiOfLevel(JLPT, asked as unknown as JlptLevel)).toEqual([]);
    }
  });
});

describe("a search of the kanji table", () => {
  const kanji = readKanji(KANJI);
  const found = (text: string) => searchKanji(kanji, text).map((one) => one.kanji);

  it("finds a reading in either kana, however it was typed", () => {
    expect(found("ﾆﾁ")).toEqual(found("ニチ"));
    expect(found("にち")).toContain("日");
    expect(found("か\u3099く")).toEqual(found("がく"));
    expect(found("がく").length).toBeGreaterThan(0);
  });

  it("finds a kanji typed with a variation selector, and a compatibility ideograph as itself", () => {
    expect(found("葛\u{E0100}")[0]).toBe("葛");
    expect(found("\uFA19")[0]).toBe("\uFA19");
  });

  it("finds a meaning with a character NFKC would change", () => {
    expect(found("m²")).toContain("坪");
  });

  it("does not take the marks of a reading alone for every kanji", () => {
    expect(found("--")).toEqual([]);
  });
});

describe("look-alikes asked for fewer than none", () => {
  it("are none", () => {
    expect(lookAlikes(LOOK_ALIKE, "土", { max: -1 })).toEqual([]);
  });
});

describe("a reading typed in the other kana", () => {
  const kanji = readKanji(KANJI);
  const found = (text: string) => searchKanji(kanji, text).map((one) => one.kanji);

  it("finds a kun reading as it finds an on reading", () => {
    expect(found("カミ")).toEqual(found("かみ"));
    expect(found("めーとる")).toEqual(found("メートル"));
    expect(found("めーとる").length).toBeGreaterThan(0);
    expect(found("ー").length).toBeGreaterThan(0);
  });

  it("puts a kanji with that whole reading before one that only holds it", () => {
    expect(found("き").indexOf("木")).toBeLessThan(found("き").indexOf("大"));
    expect(found("キ").indexOf("気")).toBeLessThan(found("キ").indexOf("大"));
  });
});
