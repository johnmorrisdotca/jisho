---
title: "Features and more examples / 機能とそのほかの使用例"
section: how-to
order: 90
description: "Load the tables and look up words and kanji. / 表を読み込み、単語や漢字を調べます。"
---

## Features / 機能

- **[Words](#the-words)**: JMdict's rows, found by reading or written form, commonest first, each with a short English meaning and how common it is, in 316 pieces by reading and 70 of an index of written forms, so a lookup fetches about 25 kB gzipped.
- **[Find by meaning, by kanji, or in romaji](#find-words-by-what-they-mean-or-by-a-kanji)**: `findByMeaning("water")`, `wordsWithKanji("山")` and `loadWords("kami", { romaji: true })`, each with an index in small pieces of its own that a plain lookup never fetches.
- **[Find by kind](#find-words-by-kind)**: search for transitive verbs, honorific expressions and other kinds of words, in English, Japanese or French.
- **[The whole entry](#the-whole-entry)**: `loadEntry(word)` fetches every sense of a word with its part of speech, marks, cross-references, antonyms, notes and loanword sources, from an entry point of its own, in safe mode unless asked otherwise.
- **[Example sentences](#example-sentences)**: `loadExamples(word)` gives the Tatoeba sentences that show each sense of a word, with furigana, English, a JLPT level and a credit, safe by default.
- **[Stroke order, and a kanji found by drawing it](#stroke-order-and-drawing)**: `strokeOrderSvg` draws a kanji's strokes, from KanjiVG, as an SVG that writes itself in order, and `findByDrawing` finds the kanji nearest to strokes drawn on a pad.
- **[A typo finds a suggestion](#did-you-mean)**: `suggestWords("arigatuo")` gives the common words one slip away from romaji or kana that found nothing.
- **[Conjugated words](#a-word-as-a-sentence-writes-it)**: `findInflected("食べなかった")` finds 食べる and says how, `negative, past`, from a rule table of about 2.3 kB gzipped that works offline; the dictionary keeps only the proposals that are the right kind of word.
- **[Read a text](#read-a-text)**: `readText("私は寿司を食べなかった。")` cuts Japanese into words by the longest match on the dictionary and on conjugated forms, with the furigana, meaning, JLPT level and kanji grades of each, lists what it cannot find, and `studyList` takes the words away as rows, CSV or TSV. No tokenizer: Jisho's own pieces, fetched as the text needs them.
- **Odd input is nothing, never a crash**: full-width and half-width, stray spaces, invisible characters and far too much text are made plain or answered with no words, and a piece that cannot be fetched is asked for once more and then rejects with a `WordsLoadError` that names it.
- **Safe by default, unfiltered when asked**: `mode: "safe"` leaves out a sense JMdict marks vulgar, X-rated, sensitive or derogatory, or a sense whose gloss names a sex act, a sex organ or the sex trade, and a word with nothing else to say, and fetches only files that hold none of it. `mode: "unfiltered"` is everything JMdict has. Every sense carries its marks, and the consumer's own `block` and `allow` lists, and a few small tools, do the rest. Jisho keeps no list of words of its own.
- **[School grades](#the-school-grades)**: 2,999 kanji by grade, 1,026 of them taught in elementary school and 2,136 in all for everyday use.
- **[JLPT levels](#the-jlpt-levels)**: 2,211 kanji on Jonathan Waller's five lists, N5 to N1.
- **[A table of the kanji](#the-table)**: strokes, grade, level, newspaper rank, on and kun readings, and meanings in English and French.
- **[Look-alike pairs](#the-look-alike-pairs)**: 10,093 pairs, scored by strokes, by parts and by shape.
- **Plain functions**: which grade, which level, the kanji in a text, a search by reading or meaning.
- **Each table an entry point**: importing the grades loads 8 KB gzipped, not the table of 146 KB. The 26,014 common words that safe mode keeps are one table of their own.

## Use it in your project / プロジェクトで使う

### On a server or in a script / サーバーやスクリプトで使う

Import the tables you read. Nothing here needs a browser or a network.

```ts
import { kanjiOfGrade } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";

console.log(kanjiOfGrade(GRADES, 1).slice(0, 5));
```

### Words, about 25 kB at a time / 単語を約25 kBずつ取得する

`loadWords` fetches the pieces of the dictionary that the texts you give it are in, and `wordsOf` then reads them with no waiting. Fetch them when a page needs them, not when it opens:

```ts
const { loadWords, wordsOf } = await import("@johnmorrisdotca/jisho/words");
const words = await loadWords(["かみ", "紙"]);
console.log(wordsOf(words, "紙")[0]?.meaning); // paper
```

```ts no-check
// In a server, import it only where a lookup is made, and mark the package external:
// next.config.ts: serverExternalPackages: ["@johnmorrisdotca/jisho"]
const { loadWords } = await import("@johnmorrisdotca/jisho/words");
```

A bundler that follows `loadWords` reaches every piece, about 50 MB, so a server that imports `words` at the top of a page carries all of it. [Look words up](https://johnmorrisdotca.github.io/jisho/docs/guides/words.html) says how to keep it out of a server's bundle, and how to look many common words up in one table.

### In a page, when it is wanted / ページで必要になったときに取得する

The table of the kanji is the largest of the kanji, at 146 KB gzipped, so a page can fetch it when it is first needed:

```ts
import { readKanji } from "@johnmorrisdotca/jisho";

const { KANJI } = await import("@johnmorrisdotca/jisho/kanji");
console.log(readKanji(KANJI).length); // 2999
```

## Examples / 使用例

### What a guess means / 入力した答えの意味を調べる

A word game that takes any kana as a guess can say what it means. A reading shared by several words gives them commonest first, each with its written form.

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ");
for (const one of wordsOf(words, "かみ").slice(0, 3)) console.log(one.written, one.reading, one.meaning);
```

### Your own lists / 自分のリスト

A consumer decides what else to leave out. `block` names readings and written forms to leave out and `allow` the only ones to keep, in either kana, on top of the mode. Each is applied only when passed.

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ", { block: ["神"] });
console.log(wordsOf(words, "かみ").map((one) => one.written).slice(0, 3)); // ["紙", "髪", "加味"]
```

### Find words by kind / 語の種類から探す

`TAGS` lists the kinds of words in English, Japanese and French, with a hiragana reading and search words for each one. `findByMeaning` also accepts a tag ID, name, reading or search word. Try “transitive verbs”, “honorific expressions”, or “擬音語”. To combine a tag and an English gloss, try “transitive verbs eat”.

```ts
import { findByMeaning, TAGS } from "@johnmorrisdotca/jisho/words";

console.log(TAGS.find((tag) => tag.id === "transitive")?.fr); // Verbe transitif
for (const word of await findByMeaning("transitive verbs eat", { limit: 5 })) {
  console.log(word.written, word.matchingSenses?.flatMap((sense) => sense.glosses));
}
```

Each word's `tags` hold the kinds of its visible senses, including broader kinds such as `verb` for a `transitive` sense. `matchingSenses` identifies which senses answered a tag search. The search keeps exact English glosses first and takes the same `mode`, `block` and `allow` options as other word searches. It fetches the index for the chosen mode only when a tag is asked for. The demo's English meaning search uses the same finder. `searchMeanings` does the same search over words you already loaded.

語の種類は、英語・日本語・フランス語の名前や、ひらがなの読みで検索できます。たとえば「擬音語」で検索すると、その印が付いた語義が見つかります。

### Romaji / ローマ字

Ask `loadWords` and `wordsOf` for `romaji: true` and a text of Latin letters is read as modified Hepburn (or Kunrei): `kami` is かみ, `gakkō` is がっこう. A macron is a long vowel, which a reading writes more than one way, so every way is looked up (`kōhī` finds コーヒー). It is off unless asked, because `CD` and `AI` are written forms too. `romajiToKana` is the conversion alone.

```ts
import { loadWords, romajiToKana, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords(["kami", "Tōkyō"], { romaji: true });
console.log(wordsOf(words, "kami", { romaji: true })[0]?.written); // 紙
console.log(wordsOf(words, "Tōkyō", { romaji: true })[0]?.written); // 東京
console.log(romajiToKana("gakkō")); // がっこう
```

### How common a word is / どれくらいよく使う語か

Each word carries JMdict's priority tags (`news1`, `ichi1`, `spec2`, `gai1`, `nf05`…) and one `rank` made from them, lower being commoner and 100,000 for a word JMdict does not rank. A lookup already gives the commonest first; `commonestFirst` puts any list in that order.

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ");
console.log(wordsOf(words, "かみ").slice(0, 3).map((one) => [one.written, one.rank, one.priority.join(" ")]));
```

### A word as a sentence writes it / 活用した形の単語を引く

`findInflected` looks a text up as it is written, conjugated or not: 食べなかった finds 食べる, and says how the one comes from the other, `negative, past`. For many texts, load them with `inflected: true` and read each with `inflectedOf`; the rules alone, with no dictionary, are `deinflect` at `@johnmorrisdotca/jisho/deinflect` (about 2.3 kB gzipped). The rule table, the examples and what they print are in [A word as a sentence writes it](https://github.com/johnmorrisdotca/jisho/blob/main/docs/INFLECTED_WORDS.md).

### Leave out by mark / 印で絞り込む

Every sense carries the marks JMdict gives it: usage (`col`, `sl`, `arch`, `obs`, `uk`…), a field (`food`, `med`…) and a dialect (`ksb`…). A few small pure tools work on what a lookup returned, and apply nothing unless you call them: `hasMarks`, `withoutMarks`, `withoutWords` and `onlyWords`. `SAFE_MARKS` is the list safe mode leaves out, for reference.

```ts
import { loadWords, withoutMarks, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ", { mode: "unfiltered" });
const modern = withoutMarks(wordsOf(words, "かみ"), ["arch", "obs"]);
console.log(modern.length < wordsOf(words, "かみ").length); // true
```

### Add to what is loaded / 取得済みのものに足す

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const first = await loadWords("かみ");
const second = await loadWords("いぬ", { previous: first });
console.log(wordsOf(second, "いぬ")[0]?.written); // 犬
```

### Many common words at once / よく使う単語をまとめて取得する

The common words are one table of about 820 kB gzipped, for a page that looks up many and needs none of the rare ones.

```ts
import { loadCommonWords, meaningOf } from "@johnmorrisdotca/jisho/words";

const words = await loadCommonWords();
console.log(meaningOf(words, "山")); // mountain
```

### Every elementary-school kanji / 小学校で習う漢字すべて

`ELEMENTARY_GRADES` is grades 1 to 6, and `JOYO_GRADES` adds the rest of the everyday kanji.

```ts
import { ELEMENTARY_GRADES, JOYO_GRADES, kanjiOfGrade } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";

console.log(ELEMENTARY_GRADES.flatMap((grade) => kanjiOfGrade(GRADES, grade)).length); // 1026
console.log(JOYO_GRADES.flatMap((grade) => kanjiOfGrade(GRADES, grade)).length); // 2136
```

### One JLPT level / JLPTの一つのレベル

A level does not count the levels below it, and is in the order of Waller's list.

```ts
import { kanjiOfLevel } from "@johnmorrisdotca/jisho";
import { JLPT } from "@johnmorrisdotca/jisho/jlpt";

console.log(kanjiOfLevel(JLPT, "N5").slice(0, 3)); // ["日", "一", "国"]
```

### The levels in a piece of text / テキストに含まれる漢字のレベル

`kanjiIn` takes the kanji out of a text, once each.

```ts
import { kanjiIn, levelOf } from "@johnmorrisdotca/jisho";
import { JLPT } from "@johnmorrisdotca/jisho/jlpt";

console.log(kanjiIn("日本語を勉強します").map((one) => [one, levelOf(JLPT, one)]));
```

### Look a kanji up / 漢字を調べる

Build a `Map` once if a page looks up more than a few.

```ts
import { readKanji } from "@johnmorrisdotca/jisho";
import { KANJI } from "@johnmorrisdotca/jisho/kanji";

const byKanji = new Map(readKanji(KANJI).map((one) => [one.kanji, one]));
const mountain = byKanji.get("山");
console.log(mountain?.strokes, mountain?.on, mountain?.kun, mountain?.meanings, mountain?.meaningsFr);
```

### Search by a reading or a meaning / 読みや意味で探す

A kanji, an on or kun reading, or a meaning in English or French.

```ts
import { readKanji, searchKanji } from "@johnmorrisdotca/jisho";
import { KANJI } from "@johnmorrisdotca/jisho/kanji";

console.log(searchKanji(readKanji(KANJI), "mountain")[0]?.kanji); // 山
```

### Warn about a look-alike / 形の似た漢字を知らせる

The score to start from, and how many to take, are yours.

```ts
import { lookAlikes } from "@johnmorrisdotca/jisho";
import { LOOK_ALIKE } from "@johnmorrisdotca/jisho/look-alike";

console.log(lookAlikes(LOOK_ALIKE, "土", { max: 3 }));
console.log(lookAlikes(LOOK_ALIKE, "千", { atLeast: 60 }).map((one) => one.kanji));
```

### Wrong answers that look right / 正解に似た選択肢

A quiz can offer the kanji most like the right one, and fall back on the same grade when there are too few.

```ts
import { gradeOf, kanjiOfGrade, lookAlikes } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";
import { LOOK_ALIKE } from "@johnmorrisdotca/jisho/look-alike";

const right = "未";
const alike = lookAlikes(LOOK_ALIKE, right, { max: 3 }).map((one) => one.kanji);
const grade = gradeOf(GRADES, right);
const fillers = grade === null ? [] : kanjiOfGrade(GRADES, grade).filter((one) => one !== right && !alike.includes(one));
console.log([...alike, ...fillers].slice(0, 3));
```
