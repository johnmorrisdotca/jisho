// The plain functions over the kanji tables, asked for what they do not hold and for text typed another way.
import { describe, expect, it } from "vitest";

import { GRADES } from "./data/grades.data.ts";
import { JLPT } from "./data/jlpt.data.ts";
import { type JlptLevel, kanjiOfGrade, kanjiOfLevel, type SchoolGrade } from "./index.ts";

describe("a grade or a level no table has", () => {
  it("has no kanji, whatever it is called", () => {
    for (const asked of ["constructor", "__proto__", "toString", "7"]) {
      expect(kanjiOfGrade(GRADES, asked as unknown as SchoolGrade)).toEqual([]);
      expect(kanjiOfLevel(JLPT, asked as unknown as JlptLevel)).toEqual([]);
    }
  });
});
