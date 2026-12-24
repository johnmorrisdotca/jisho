// What the public functions answer for ordinary input, recorded so that a correction cannot change it by accident.
import { describe, expect, it } from "vitest";
import { LOOK_ALIKE } from "./data/look-alike.data.ts";
import { KANJI } from "./data/kanji.data.ts";
import { referenceOf, readEntry } from "./entries.ts";
import { furiganaOfExample } from "./examples.ts";
import { lookAlikes, readKanji, searchKanji } from "./index.ts";
import { loadStrokes, strokesOf } from "./strokes.ts";
import { findByMeaning, findInflected, furiganaOf, furiganaOfSurface, loadWords, readText, wordsOf } from "./words.ts";

describe("today's answers", () => {
  it("in the kanji table", () => {
    const kanji = readKanji(KANJI);
    const first = (text: string) =>
      searchKanji(kanji, text)
        .slice(0, 6)
        .map((one) => one.kanji)
        .join("");
    expect(["mountain", "ニチ", "日", "やま", "water", "eau"].map(first)).toMatchInlineSnapshot(`
      [
        "山岳尾峠渓峨",
        "日",
        "日",
        "山過病早謝敬",
        "水菱潮湯滝潤",
        "水社部新開表",
      ]
    `);
    expect(lookAlikes(LOOK_ALIKE, "土").map((one) => `${one.kanji}${one.score}`)).toMatchInlineSnapshot(`
      [
        "工100",
        "士100",
        "里78",
        "王75",
        "五75",
      ]
    `);
  });

  it("in furigana", () => {
    const pairs = [
      ["食べる", "たべる"],
      ["大人", "おとな"],
      ["取り扱い", "とりあつかい"],
      ["お金持ち", "おかねもち"],
      ["アメリカ人", "アメリカじん"],
      ["東京", "とうきょう"],
      ["行き来", "いきき"],
      ["𠮟る", "しかる"],
    ] as const;
    expect(pairs.map(([written, reading]) => furiganaOf(written, reading))).toMatchInlineSnapshot(`
      [
        [
          {
            "reading": "た",
            "text": "食",
          },
          {
            "text": "べる",
          },
        ],
        [
          {
            "reading": "おとな",
            "text": "大人",
          },
        ],
        [
          {
            "reading": "と",
            "text": "取",
          },
          {
            "text": "り",
          },
          {
            "reading": "あつか",
            "text": "扱",
          },
          {
            "text": "い",
          },
        ],
        [
          {
            "text": "お",
          },
          {
            "reading": "かねも",
            "text": "金持",
          },
          {
            "text": "ち",
          },
        ],
        [
          {
            "text": "アメリカ",
          },
          {
            "reading": "じん",
            "text": "人",
          },
        ],
        [
          {
            "reading": "とうきょう",
            "text": "東京",
          },
        ],
        [
          {
            "reading": "い",
            "text": "行",
          },
          {
            "text": "き",
          },
          {
            "reading": "き",
            "text": "来",
          },
        ],
        [
          {
            "reading": "しか",
            "text": "𠮟",
          },
          {
            "text": "る",
          },
        ],
      ]
    `);
    expect(furiganaOfSurface("来なかった", "来る", "くる")).toMatchInlineSnapshot(`
      [
        {
          "reading": "こ",
          "text": "来",
        },
        {
          "text": "なかった",
        },
      ]
    `);
    expect(furiganaOfExample("｜私《わたし》は｜走《はし》る。")).toMatchInlineSnapshot(`
      [
        {
          "reading": "わたし",
          "text": "私",
        },
        {
          "text": "は",
        },
        {
          "reading": "はし",
          "text": "走",
        },
        {
          "text": "る。",
        },
      ]
    `);
  });

  it("in the dictionary", async () => {
    const line = (word: { written: string; reading: string }) => `${word.written} ${word.reading}`;
    const words = await loadWords(["かみ", "紙"]);
    expect(wordsOf(words, "かみ").slice(0, 5).map(line)).toMatchInlineSnapshot(`
      [
        "紙 かみ",
        "神 かみ",
        "髪 かみ",
        "加味 かみ",
        "上 かみ",
      ]
    `);
    expect(wordsOf(words, "紙").map(line)).toMatchInlineSnapshot(`
      [
        "紙 かみ",
        "紙 し",
      ]
    `);
    expect((await findByMeaning("water", { limit: 5 })).map(line)).toMatchInlineSnapshot(`
      [
        "水 みず",
        "水分 すいぶん",
        "水上 すいじょう",
        "注ぐ そそぐ",
        "お水 おみず",
      ]
    `);
    expect((await findInflected("食べなかった")).map((one) => line(one.word))).toMatchInlineSnapshot(`
      [
        "食べる たべる",
      ]
    `);
    const read = await readText("私は寿司を食べなかった。ABC 123");
    expect(read.tokens.map((token) => `${token.text}/${token.kind}/${token.reading}`)).toMatchInlineSnapshot(`
      [
        "私/word/わたし",
        "は/word/は",
        "寿司/word/すし",
        "を/word/を",
        "食べなかった/word/たべなかった",
        "。ABC 123/other/",
      ]
    `);
  });

  it("in the entries and the strokes", async () => {
    expect(["神", "神・かみ・1", "天神・6"].map(referenceOf)).toMatchInlineSnapshot(`
      [
        {
          "reading": undefined,
          "sense": undefined,
          "written": "神",
        },
        {
          "reading": "かみ",
          "sense": 1,
          "written": "神",
        },
        {
          "reading": undefined,
          "sense": 6,
          "written": "天神",
        },
      ]
    `);
    expect(
      readEntry("0000z\t紙\tかみ\tn¦¦paper¦\uE006ger~Papier|engpw~paper").senses[0]?.sources,
    ).toMatchInlineSnapshot(`
      [
        {
          "lang": "ger",
          "partial": false,
          "text": "Papier",
          "wasei": false,
        },
        {
          "lang": "eng",
          "partial": true,
          "text": "paper",
          "wasei": true,
        },
      ]
    `);
    const table = await loadStrokes("日abc");
    expect([Object.keys(table.paths), strokesOf(table, "日").length]).toMatchInlineSnapshot(`
      [
        [
          "日",
        ],
        4,
      ]
    `);
  });
});
