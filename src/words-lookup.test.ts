import { describe, expect, it } from "vitest";
import { USUAL_READINGS } from "../scripts/usual-readings.ts";
import { MANIFEST } from "./data/words/manifest.data.ts";
import {
  allWords,
  commonestFirst,
  findByMeaning,
  isLoaded,
  loadCommonWords,
  loadWords,
  meaningOf,
  onlyWords,
  readCommonWords,
  readText,
  searchMeanings,
  withoutMarks,
  withoutWords,
  wordsOf,
  wordsWithKanji,
} from "./words.ts";
import { keyOf, normalizeText } from "./words-text.ts";

function random(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}
const ODD = [
  "かみ",
  "カミ",
  "ｶﾐ",
  "紙",
  "山",
  "ー",
  "-",
  "a",
  "Ka",
  "ＡＢ",
  "１",
  "!",
  " ",
  "　",
  "\t",
  "\u0000",
  "\u200B",
  "\uFEFF",
  "゙",
  "😀",
  "👨‍👩‍👧",
  "\uD800",
  "\uDC00",
  "𠮟",
  "é",
  "é",
  "ﬁ",
  "㌔",
  "'",
  "\\",
  "|",
  "kōhī",
  "shi",
  "n",
];

describe("a lookup in Latin letters", () => {
  it("reads romaji when it is asked to, in both the load and the lookup", async () => {
    const words = await loadWords(["kami", "Tōkyō", "kōhī"], { romaji: true });
    expect(wordsOf(words, "kami", { romaji: true })[0]?.written).toBe("紙");
    expect(wordsOf(words, "Tōkyō", { romaji: true })[0]?.written).toBe("東京");
    expect(wordsOf(words, "kōhī", { romaji: true }).map((one) => one.reading)).toContain("コーヒー");
    expect(isLoaded(words, "kami", { romaji: true })).toBe(true);
    expect(isLoaded(words, "kami")).toBe(false);
    expect(() => wordsOf(words, "kami")).toThrow(RangeError);
    expect(meaningOf(words, "KAMI", { romaji: true })).toBe("paper");
  });

  it("does not read Latin letters as romaji unless asked: AI and CD are written forms too", async () => {
    const words = await loadWords(["CD", "AI"]);
    expect(wordsOf(words, "CD").length).toBeGreaterThan(0);
    expect(wordsOf(words, "CD")[0]?.written).toBe("ＣＤ");
    expect(wordsOf(words, "AI").length).toBeGreaterThan(0);
    const romaji = await loadWords("CD", { romaji: true });
    expect(wordsOf(romaji, "CD", { romaji: true })[0]?.written).toBe("ＣＤ");
  });
});

describe("a lookup of text that is spelled another way", () => {
  it("finds the same words in full-width and half-width, with stray spaces and invisible characters", async () => {
    const words = await loadWords(["ｶﾐ", " か み\u200B", "ＣＤ", "１人"]);
    expect(wordsOf(words, "かみ")[0]?.written).toBe("紙");
    expect(wordsOf(words, "ｶﾐ")[0]?.written).toBe("紙");
    expect(wordsOf(words, " か み\u200B")[0]?.written).toBe("紙");
    expect(wordsOf(words, "CD")[0]?.written).toBe("ＣＤ");
    expect(wordsOf(words, "ＣＤ")[0]?.written).toBe("ＣＤ");
  });

  it("finds a word JMdict writes in full-width characters by either spelling, and shows its own", async () => {
    const words = await loadWords(["1人", "１人"]);
    const found = wordsOf(words, "1人");
    expect(found.length).toBeGreaterThan(0);
    expect(found[0]?.written).toBe("１人");
    expect(wordsOf(words, "１人").map((one) => one.reading)).toEqual(found.map((one) => one.reading));
  });

  it("finds a long vowel written with any dash", async () => {
    const words = await loadWords(["コーヒー", "コ-ヒ-", "ｺｰﾋｰ", "こーひー"]);
    for (const text of ["コーヒー", "コ-ヒ-", "ｺｰﾋｰ", "こーひー"])
      expect(wordsOf(words, text)[0]?.reading, text).toBe("コーヒー");
  });
});

describe("a lookup of what is odd", () => {
  it("is nothing to load and nothing found, never an error, however odd and however long", async () => {
    const next = random(1103);
    const texts: string[] = ["", " ", "\u200B", "a".repeat(100_000), "紙".repeat(100_000), "𐀀\uDC00", "x".repeat(101)];
    for (let at = 0; at < 150; at++) {
      let text = "";
      for (let n = Math.floor(next() * 12); n > 0; n--) text += ODD[Math.floor(next() * ODD.length)];
      texts.push(text);
    }
    const words = await loadWords(texts);
    for (const text of texts) expect(Array.isArray(wordsOf(words, text)), JSON.stringify(text)).toBe(true);
    expect(wordsOf(words, "a".repeat(100_000))).toEqual([]);
    for (const odd of [undefined, null, 5, {}]) {
      const loaded = await loadWords(odd as unknown as string);
      expect(loaded.entries.size).toBe(0);
    }
    const mixed = await loadWords([5, null, "かみ", undefined] as unknown as string[]);
    expect(wordsOf(mixed, "かみ").length).toBeGreaterThan(0);
  });

  it("is the same for the common table", async () => {
    const common = await loadCommonWords();
    for (const text of ["", "\u200B", "a".repeat(5000), "😀", "ｶﾐ"])
      expect(Array.isArray(wordsOf(common, text))).toBe(true);
    expect(wordsOf(common, "ｶﾐ")[0]?.written).toBe("紙");
  });
});

describe("every written form is found by itself", () => {
  it("is a key the lookup makes of the form: nothing the tables hold is out of reach of a text made plain", async () => {
    const odd: string[] = [];
    for (const [at, load] of MANIFEST.forms.load.entries()) {
      const piece = await load();
      for (const line of piece.rows) {
        const key = line.slice(0, line.indexOf("\t"));
        if (normalizeText(key) !== key) odd.push(`${at} ${JSON.stringify(key)}`);
      }
    }
    // A form the lookup would change before it looks: a space beside Japanese, a dash after a kana. JMdict has none; one is a form
    // nobody could ask for.
    expect(odd.slice(0, 20)).toEqual([]);
  }, 60_000);

  it("is a reading the lookup makes of the reading", async () => {
    const odd: string[] = [];
    for (const [at, load] of MANIFEST.readings.load.entries()) {
      const piece = await load();
      for (const line of piece.rows) {
        const reading = line.slice(0, line.indexOf("\t"));
        if (/^[ぁ-ゖゝ-ゟァ-ヺ・-ヿ]+$/.test(reading) && keyOf(reading) !== keyOf(normalizeText(reading)))
          odd.push(`${at} ${reading}`);
      }
    }
    expect(odd.slice(0, 20)).toEqual([]);
  }, 60_000);
});

describe("the rows a lookup keeps", () => {
  it("lists a row once when loaded by both reading and written form", async () => {
    const together = await loadWords(["日本", "にほん"]);
    const extended = await loadWords("にほん", { previous: await loadWords("日本") });
    const [japan] = wordsOf(together, "日本");
    expect(japan?.id).toBeDefined();
    for (const words of [together, extended]) {
      expect(
        allWords(words)
          .filter((word) => word.id === japan?.id)
          .map((word) => word.reading),
      ).toEqual(["にほん", "にっぽん"]);
      expect(searchMeanings(words, "Japan").filter((word) => word.id === japan?.id)).toHaveLength(2);
      expect(wordsOf(words, "にほん").map((word) => word.written)).toContain("二本");
    }
  });

  it("keeps distinct rows without entry numbers in an older common table", () => {
    const words = readCommonWords({
      source: "JMdict",
      release: "2026-11-02",
      rows: ["かみ\t紙\tC\t¦paper", "かみ\t神\tC\t¦god"],
    });
    expect(allWords(words).map((word) => word.written)).toEqual(["紙", "神"]);
  });

  it("cannot be changed by a caller: the next lookup of the word sees what the dictionary says", async () => {
    const words = await loadWords("かみ");
    const word = wordsOf(words, "かみ")[0];
    if (word === undefined) throw new Error("かみ has words");
    const glosses = word.senses[0]?.glosses as string[];
    const before = [...glosses];
    expect(Object.isFrozen(glosses)).toBe(true);
    expect(() => glosses.push("X")).toThrow(TypeError);
    expect(() => (word.forms as string[]).push("x")).toThrow(TypeError);
    expect(() => (word.senses as unknown[]).pop()).toThrow(TypeError);
    const marks = word.senses[0]?.marks as string[];
    expect(() => marks.push("vulg")).toThrow(TypeError);
    expect(() => ((words.entries.get("かみ") ?? []) as unknown[]).push({})).toThrow(TypeError);
    expect(wordsOf(words, "かみ")[0]?.senses[0]?.glosses).toEqual(before);
  });

  it("are frozen the same way in the common words, whole, and in a find", async () => {
    const common = await loadCommonWords();
    const word = wordsOf(common, "紙")[0];
    expect(Object.isFrozen(word?.senses)).toBe(true);
    expect(Object.isFrozen(word?.senses[0]?.glosses)).toBe(true);
    expect(Object.isFrozen(word?.forms)).toBe(true);
    expect(Object.isFrozen(word?.priority)).toBe(true);
    for (const rows of common.entries.values()) {
      expect(Object.isFrozen(rows)).toBe(true);
      break;
    }
    const found = await findByMeaning("water", { limit: 3 });
    expect(Object.isFrozen(found[0]?.senses[0]?.glosses)).toBe(true);
  });

  it("are still copied, never changed, by the tools that make new words", async () => {
    const words = await loadWords("かみ", { mode: "unfiltered" });
    const all = wordsOf(words, "かみ");
    const fewer = withoutMarks(all, ["vulg", "col"]);
    expect(fewer.length).toBeLessThanOrEqual(all.length);
    expect(commonestFirst(all)).not.toBe(all);
    expect(Object.isFrozen(all[0]?.senses)).toBe(true);
  });
});

describe("the order of the readings of a written form", () => {
  it("is the usual ways first, then the commonest", async () => {
    const words = await loadWords(["陸", "さい"]);
    expect(wordsOf(words, "陸").map((one) => one.reading)).toEqual(["りく", "おか", "ろく", "む", "むう", "ろく"]);
    const ranks = wordsOf(words, "さい").map((one) => one.rank);
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });
});

describe("a list typed another way", () => {
  it("names the same words in half-width, with a separate voicing mark or with a space beside it", async () => {
    const words = wordsOf(await loadWords("かぎ"), "かぎ");
    for (const typed of ["ｶｷﾞ", "か\u304D\u3099", " かぎ "]) {
      expect(withoutWords(words, [typed])).toEqual([]);
      expect(onlyWords(words, [typed])).toEqual(words);
    }
  });
});

describe("a list typed in the other case", () => {
  it("names the same words", async () => {
    const words = wordsOf(await loadWords("ＳＭ", { mode: "unfiltered" }), "ＳＭ");
    expect(words.length).toBeGreaterThan(0);
    for (const typed of ["sm", "Sm", "ｓｍ"]) expect(withoutWords(words, [typed])).toEqual([]);
  });
});

describe("the usual word of a written form, in the dictionary itself", () => {
  const usual = { 米: "こめ", 人: "ひと", 風: "かぜ", 悪い: "わるい", 前: "まえ", 先: "さき", 中: "なか", 彼: "かれ" };

  it("comes first, not one that is seldom written so or only joins another", async () => {
    const words = await loadWords(Object.keys(usual));
    for (const [written, reading] of Object.entries(usual)) expect(wordsOf(words, written)[0]?.reading).toBe(reading);
  });

  it("comes first among the words with a kanji and in a text that is read", async () => {
    expect((await wordsWithKanji("米", { limit: 20 }))[0]?.reading).not.toBe("メートル");
    expect((await readText("彼は来た。")).tokens[0]?.reading).toBe("かれ");
    expect((await readText("風")).tokens[0]?.reading).toBe("かぜ");
    expect((await wordsWithKanji("詩"))[0]?.reading).toBe("し");
  });
});

describe("a kanji of the hand-made list, asked for alone", () => {
  it("gives the listed reading first, with the meaning asked for where several words have it", async () => {
    const words = await loadWords(USUAL_READINGS.map(([kanji]) => kanji));
    expect(USUAL_READINGS).toHaveLength(78);
    for (const [kanji, reading] of USUAL_READINGS)
      expect(`${kanji} ${wordsOf(words, kanji)[0]?.reading}`).toBe(`${kanji} ${reading}`);
    for (const [kanji, meaning] of Object.entries({
      石: "stone",
      背: "back",
      象: "elephant",
      相: "aspect",
      香: "incense",
      市: "city",
      朱: "vermil",
      羅: "gauze",
    }))
      expect(meaningOf(words, kanji)).toContain(meaning);
  });

  it("is first among the words with the kanji, in a text that is read and in the common words that hold it", async () => {
    expect((await wordsWithKanji("石"))[0]?.reading).toBe("いし");
    expect((await readText("本")).tokens[0]?.reading).toBe("ほん");
    expect(meaningOf(await loadCommonWords(), "下")).toContain("below");
    const common = await loadCommonWords();
    for (const [kanji, reading] of USUAL_READINGS)
      expect(`${kanji} ${wordsOf(common, kanji)[0]?.reading}`).toBe(`${kanji} ${reading}`);
    expect(wordsOf(common, "しゃ").map((word) => word.written)).not.toContain("社");
  });
});
