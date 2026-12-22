<p align="center"><a href="https://johnmorrisdotca.github.io/jisho/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/thumbnail.png" alt="Jisho: the word cards for かみ, which is 紙 paper, 神 god and 髪 hair." width="1200"></picture></a></p>

<h1 align="center">Jisho <sub>辞書</sub> — Japanese word and kanji data for JavaScript</h1>

<p align="center"><strong>Jisho 辞書: Japanese word and kanji data for JavaScript: look words up by reading, written form, English meaning, a kanji in them or romaji, and read the school grades, JLPT levels, readings, meanings and look-alike pairs of 2,999 kanji.</strong><br>
The words are JMdict's, in small pieces that a lookup fetches as it needs them, with every sense carrying the marks JMdict gives it, and a safe mode, the default, that leaves out what is vulgar, X-rated, sensitive or derogatory, or a sense whose gloss names a sex act, a sex organ or the sex trade, and never fetches the files that hold it. Every table is machine output from public sources, each named with its licence in <a href="NOTICE.md">NOTICE.md</a>. Typed, with no dependencies, and a demo to try it in.</p>

<p align="center" lang="ja">JavaScript向けの、日本語の単語と漢字のデータセットです。JMdictの単語を読み、表記、英語の意味、含まれる漢字、ローマ字から引け、必要な小さなチャンクだけを取得します。初期値のセーフモードは、下品、性的、配慮が必要、侮辱的とJMdictが記す語義と、英訳が性行為、性器、または性産業を指す語義を除き、それを含むファイルを取得しません。各語義にはJMdictの印が付き、「フィルターなし」も選べます。2,999字の漢字の学年、JLPTレベル、読み、意味、形の似た漢字の組も収め、型付きで外部依存はありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/jisho/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/jisho/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jisho"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/jisho?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Data keeps its own licences" src="https://img.shields.io/badge/data-CC%20BY--SA%20and%20CC%20BY-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/jisho/docs/api/main/index.html"><img alt="0.9 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-0.9%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jisho#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/jisho/"><strong>Try the demo →</strong></a> · <a href="https://johnmorrisdotca.github.io/jisho/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/jisho/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/jisho/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-desk-light.webp" alt="The demo on a desk: the header with its language chooser, buttons for nine school grades and five JLPT levels with N5 chosen, a search box, a grid of 79 kanji, and the card of 日 with its strokes, grade, level, readings and meanings." width="720">
</picture><br>
<em>On a desk: JLPT N5, with 日 open beside its list.</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-phone-light.webp" alt="The same demo on a phone, one column: the header and the buttons for the lists at the top of a narrow page." width="220">
</picture><br>
<em>On a phone.</em>
</td>
</tr>
</table>
<p align="center">Look a word up, or choose a list, tap a kanji, and follow it to the kanji it can be mistaken for.</p>

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/jisho
```

```ts
import { gradeOf, levelOf, lookAlikes } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";
import { JLPT } from "@johnmorrisdotca/jisho/jlpt";
import { LOOK_ALIKE } from "@johnmorrisdotca/jisho/look-alike";
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ"); // fetches one small piece of the dictionary
console.log(wordsOf(words, "かみ").slice(0, 3).map((one) => `${one.written} ${one.meaning}`)); // 紙 paper, 神 god…
console.log(gradeOf(GRADES, "語")); // 2
console.log(levelOf(JLPT, "語")); // N5
console.log(lookAlikes(LOOK_ALIKE, "土")[0]?.kanji); // the closest look-alike of 土
```

## Who it is for / どんな人向けか

- **Games and quizzes** that take any kana as a guess and want to show what it means, with the safe mode's answer by default, and that fetch about 25 kB (gzipped) to do it.
- **Language learning apps** that look words up by reading or written form, and order kanji by school year or JLPT level, and want to warn a learner about the pair they are about to confuse.
- **Text tools** that say how hard a piece of Japanese is, from the kanji in it.
- **Quizzes** that need a list of kanji with their readings and meanings, and wrong answers that look right.
- **Anybody who needs the data under terms they can read**: every table names its source and its licence, and no row comes from a commercial study service.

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

### What's in it / 画面で見る機能

<table>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/school-grade-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/school-grade-desk-light.webp" alt="The 160 kanji of the second school year in a grid, 語 chosen, with its card beside the grid." width="360">
</picture><br>
<sub>A school year: grade 2's 160 kanji.</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/jlpt-level-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/jlpt-level-desk-light.webp" alt="The first ten rows of the 367 kanji of JLPT N3, in the order of Waller's list, 政 chosen, with its card beside the grid." width="360">
</picture><br>
<sub>A JLPT level: N3, in the order of the list.</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/kanji-card-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/kanji-card-desk-light.webp" alt="The card of 山: three strokes, grade 1, level N5, its rank in newspapers, its readings サン, セン and やま, and its meaning in English and French." width="300">
</picture><br>
<sub>One kanji in full, from the table.</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/look-alike-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/look-alike-desk-light.webp" alt="The card of 土, with a row of buttons for the kanji it looks like, 士 and 工 among them, each leading to that kanji." width="300">
</picture><br>
<sub>What 土 can be mistaken for.</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-desk-light.webp" alt="A lookup of かみ in the Words view: nine cards, 紙 paper, 神 god, 髪 hair and the rarer words, each with its reading and a mark where it is common, Safe chosen in the Mode row, and under each meaning the marks JMdict gives its senses." width="360">
</picture><br>
<sub>A word by its reading: かみ is paper, god and hair.</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/search-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/search-desk-light.webp" alt="A search for the word water: the grid holds the kanji with that meaning, the commonest first, and 山's card stays beside it." width="360">
</picture><br>
<sub>A search by meaning, the commonest first.</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-meaning-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-meaning-desk-light.webp" alt="The Words view with Find by set to English meaning and the word water looked up: cards for 水分, 水上, 水, 水準 and more, each with its reading, its meaning, a mark where it is common, and a button for each of its kanji." width="360">
</picture><br>
<sub>Words by their English meaning: water.</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-kanji-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-kanji-desk-light.webp" alt="The Words view with Find by set to the kanji in it and 山 looked up: cards for 山, 火山, 青山, 聖山 and more, each with a button for each of its kanji that leads to that kanji's card." width="360">
</picture><br>
<sub>Words written with 山, each leading to its kanji.</sub>
</td>
</tr>
<tr>
<td align="center" valign="top" colspan="2">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-conjugated-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-conjugated-desk-light.webp" alt="The Words view with 食べなかった looked up: one card, 食べる (たべる), to eat, marked common, and under its meaning the line from 食べる: negative, past." width="360">
</picture><br>
<sub>A conjugated word: 食べなかった is 食べる, negative, past.</sub>
</td>
</tr>
<tr>
<td align="center" valign="top" colspan="2">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/reader-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/reader-desk-light.webp" alt="The Reader view: a text of two sentences cut into eleven words, each with its furigana above it, the card of 昨日 beside it with its meaning, level N3 and the grade of each kanji, and the study list of the words below the card." width="560">
</picture><br>
<sub>A text cut into words, with the card of the first and the study list beside it.</sub>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install / インストール

```sh
npm install @johnmorrisdotca/jisho
pnpm add @johnmorrisdotca/jisho
yarn add @johnmorrisdotca/jisho
```

For a page with no bundler, from jsDelivr (or unpkg; the file is tested both ways):

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jisho from jsDelivr</title>
  </head>
  <body>
    <ul id="words" lang="ja"></ul>
    <script type="module">
      import { loadWords, wordsOf } from "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jisho/dist/words.js";

      const words = await loadWords("かみ");
      const items = wordsOf(words, "かみ")
        .slice(0, 5)
        .map((one) => Object.assign(document.createElement("li"), { textContent: `${one.written} ${one.meaning}` }));
      document.querySelector("#words").replaceChildren(...items);
    </script>
  </body>
</html>
```

### Every way to use it / 使い方のガイド

Each way is a file in [`examples/`](examples), built, type-checked or run against the package as npm packs it by `pnpm test:usage` in CI, and the guides hold the same text word for word.

| Where | Guide |
| --- | --- |
| A page with a script tag, from jsDelivr or unpkg | [A plain page and a CDN](https://johnmorrisdotca.github.io/jisho/docs/guides/html-and-cdn.html) |
| Vite or webpack | [Vite and webpack](https://johnmorrisdotca.github.io/jisho/docs/guides/bundlers.html) |
| React (with server rendering), Vue, Svelte or Angular | [React, Vue, Svelte and Angular](https://johnmorrisdotca.github.io/jisho/docs/guides/frameworks.html) |
| TypeScript, and Node on a server or in a script | [TypeScript and Node](https://johnmorrisdotca.github.io/jisho/docs/guides/typescript-and-node.html) |
| Any page, with one iframe and no script (the demo's "Put it in your page" writes it, and the code for every way a page is made) | [Embed it with an iframe](https://johnmorrisdotca.github.io/jisho/docs/guides/embed-in-an-iframe.html) |

### In an iframe / iframeに埋め込む

The demo site has a page made to be framed. It draws what its address says (`word=`, `meaning=`, `kanji=`, `with=`, `limit=`, `mode=`, `lang=`, `theme=`) and nothing else, and it is in safe mode unless the address says otherwise:

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/embed-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/embed-desk-light.webp" alt="The embed page: the card of 山 with its strokes, grade, level, readings and meanings, above three words read かみ: 紙, 神 and 髪, each with its meaning." width="360">
</picture><br>
<em>The embed page for <code>?word=かみ&kanji=山</code>.</em>

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jisho in an iframe</title>
  </head>
  <body>
    <iframe
      src="https://johnmorrisdotca.github.io/jisho/embed.html?word=%E3%81%8B%E3%81%BF&limit=3&lang=en"
      title="The words read かみ"
      width="360"
      height="420"
      loading="lazy"
      style="border: 0"
    ></iframe>
  </body>
</html>
```

### Install under another name / 別の名前でインストールする

Jisho is the Japanese name; the English job is Japanese word and kanji data. npm can install a package under a name of your own:

```sh
npm install japanese-data@npm:@johnmorrisdotca/jisho
```

```ts no-check
import { gradeOf } from "japanese-data";
```

## Examples / 使用例

### A word by its written form / 表記から単語を引く

A text with anything but kana in it is looked up as a written form, and hiragana and katakana find the same words.

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords(["神", "カミ"]);
console.log(wordsOf(words, "神").map((one) => one.reading).slice(0, 3)); // かみ, しん, じん…
console.log(wordsOf(words, "カミ")[0]?.written); // 紙
```

### Safe by default, unfiltered when asked / 初期値はセーフモード、指定すればフィルターなし

A lookup is in safe mode unless it says `mode: "unfiltered"`. Safe leaves out a sense JMdict marks vulgar (`vulg`), X-rated (`X`), sensitive (`sens`) or derogatory (`derog`), or a sense whose gloss names a sex act, a sex organ or the sex trade, the written forms and readings only such a sense gives, and a word with nothing else to say, and it fetches only files that hold none of it. Unfiltered is everything JMdict has. Each sense says what JMdict marks it, so a consumer can leave out more.

```ts
import { loadWords, meaningOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("ほもびでお");
console.log(meaningOf(words, "ほもびでお")); // null: safe mode has no word to say

const everything = await loadWords("ほもびでお", { mode: "unfiltered" });
console.log(meaningOf(everything, "ほもびでお")); // gay porn video, gay pornographic video
```

### Find words by what they mean, or by a kanji / 意味や漢字から単語を探す

`findByMeaning` finds the commonest words whose English meaning holds the whole word you give it, and `wordsWithKanji` the commonest written with a kanji. Each has an index of its own, in pieces of about 15 kB gzipped, fetched only when it is asked, and then reads the dictionary pieces of the words it found (at most `limit`, 10 unless you say, and never more than 20). They take the same `mode`, `block` and `allow` as `loadWords`. `kanjiOfWord` links a word to the entries of the kanji table for the kanji in it.

```ts
import { readKanji } from "@johnmorrisdotca/jisho";
import { KANJI } from "@johnmorrisdotca/jisho/kanji";
import { findByMeaning, kanjiOfWord, wordsWithKanji } from "@johnmorrisdotca/jisho/words";

const table = readKanji(KANJI);
console.log((await findByMeaning("water", { limit: 3 })).map((one) => `${one.written} ${one.meaning}`));
for (const word of await wordsWithKanji("山", { limit: 3 }))
  console.log(word.written, word.meaning, kanjiOfWord(word, table).map((one) => `${one.kanji} grade ${one.grade}`));
```

### The whole entry / 単語の完全な項目

A word is a short row. `loadEntry` fetches its whole entry from JMdict, from `@johnmorrisdotca/jisho/entries`, an entry point of its own that a page that only looks words up never carries. Safe mode keeps only the senses that pass the same marks and gloss rules as a word lookup, and fetches only the files that hold them.

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-senses-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-senses-desk-light.webp" alt="The full entry of 熱い in the demo: its written forms and readings, then each numbered sense with its part of speech, its marks, its cross-references as buttons, and its notes." width="360">
</picture><br>
<em>The full entry of 熱い: every sense, with what JMdict says of it.</em>

```ts
import { loadEntry, referenceOf } from "@johnmorrisdotca/jisho/entries";
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const word = wordsOf(await loadWords("あつい"), "あつい").find((one) => one.written === "暑い");
const entry = word === undefined ? null : await loadEntry(word);
console.log(entry?.senses[0]?.pos, entry?.senses[0]?.antonyms.map((one) => referenceOf(one).written));
```

### Stroke order and drawing / 筆順と手書き検索

`@johnmorrisdotca/jisho/strokes` draws the strokes of a kanji in order, from KanjiVG (CC BY-SA 3.0, credited in [NOTICE.md](NOTICE.md)), and finds a kanji from strokes drawn on a pad. `loadStrokes` fetches a piece of about 20 kB for a kanji; `loadAllStrokes` fetches all (1.1 MB) for the search.

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/strokes-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/strokes-desk-light.webp" alt="The card of 語 in the demo with its stroke order drawn below its facts, the strokes numbered in the order they are written, and the Replay and Numbers buttons." width="360">
</picture><br>
<em>The stroke order of 語, written out on its card.</em>

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/draw-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/draw-desk-light.webp" alt="The demo's drawing pad with a 日 drawn on it in four strokes, and the kanji nearest to it listed beside the pad, 日 first." width="560">
</picture><br>
<em>A kanji drawn on the pad, and the kanji nearest to it.</em>

```ts
import { findByDrawing, loadAllStrokes, loadStrokes, strokeOrderSvg, strokesOf } from "@johnmorrisdotca/jisho/strokes";

const svg = strokeOrderSvg(strokesOf(await loadStrokes("日"), "日"), { size: 160, numbers: true });
console.log(svg.includes("<path")); // true: four paths, written one after the other
const drawn = [[[10, 50], [90, 50]], [[50, 10], [50, 90]]] as const; // a stroke across, then a stroke down
console.log(findByDrawing(await loadAllStrokes(), drawn, { limit: 1 })[0]?.kanji); // 十
```

### Did you mean / 入力ミスから候補を探す

A lookup is exact, so a typo finds nothing. `suggestWords` gives the common words whose reading is one slip away, for the lookup that found nothing:

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/suggest-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/suggest-desk-light.webp" alt="The demo's word view after a lookup of arigatuo that found nothing: "No word to show for arigatuo", and under it a "Did you mean" row with ありがとう among the buttons." width="560">
</picture><br>
<em>A typo that found nothing, and the words it may have meant.</em>

```ts
import { suggestWords } from "@johnmorrisdotca/jisho/words";

console.log((await suggestWords("arigatuo"))[0]?.word.written); // ありがとう
```

### Example sentences / 例文

`loadExamples`, from `@johnmorrisdotca/jisho/examples`, gives the sentences that show a word, each linked to the sense it shows, with its furigana, English, JLPT level and credit. They are the Tatoeba project's, under CC BY 2.0 FR: `exampleCredit` makes the line to show with each.

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-desk-light.webp" alt="The demo's word list for 犬 with its full entry open beside it: its senses (the numbers 1 and 4, because safe mode leaves out two), and under the first one a sentence with furigana above its kanji, its English, its JLPT level and its Tatoeba credit." width="560">
</picture><br>
<em>A word, its full entry, and the sentence that shows its sense.</em>

```ts
import { exampleCredit, loadExamples } from "@johnmorrisdotca/jisho/examples";
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const word = wordsOf(await loadWords("猫"), "猫")[0];
const [first] = word === undefined ? [] : await loadExamples(word);
console.log(first?.japanese, first?.english);
console.log(first === undefined ? "" : exampleCredit(first));
```

### Read a text / テキストを読む

`readText` cuts a text into words: from each place it takes the longest stretch the dictionary has a word for, as it stands or as a conjugated form, and gives each word its `furigana`, `reading`, `meaning` and JLPT `level`; Japanese no word fits is `unknown`. `studyList(result)` and `studyListText(rows, "csv")` turn the words into a list for a spreadsheet or flashcards. The example, the pieces it fetches and how the levels are found are in [Read a text](docs/READ_A_TEXT.md).

## API / APIリファレンス

The [API reference](https://johnmorrisdotca.github.io/jisho/api.html) lists every export of every entry point, made from the source, and the [documentation](https://johnmorrisdotca.github.io/jisho/docs/) gives each its own page.

See the [entry points and function calls](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html).

## Theming / テーマ

The package draws nothing, so there is nothing of its own to theme: it hands back data. The demo uses the family's cloth and colours.

## Limits / 制限

See the [limits of the data and searches](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html#limits--制限).

## Accessibility / アクセシビリティ

The package draws nothing. In the demo each list is a group of labelled buttons with its choice said by `aria-pressed`, every kanji is a button of at least 44 pixels, the kanji carry `lang="ja"` so that a screen reader reads them as Japanese, the card and the count are live regions, and the keyboard reaches everything. The stroke-order drawing shows all strokes at once when the browser requests reduced motion. A long list scrolls inside its own box.

## Browser and runtime support / 対応ブラウザーと実行環境

It needs Node 22 or later; the tests were run on Node 24, and the demo in Chromium and WebKit at a desk's width and a phone's. The data is plain modules, so it works wherever modules do. The words are fetched with dynamic `import()`, so a browser needs a bundler that splits code or a page that serves the files as modules.

## Languages / 言語

The demo and the guides are in English and Japanese; the Japanese has not yet been read by a native reader. The kanji hold meanings in English and French, because KANJIDIC2 does, the words hold meanings in English, and both hold readings in Japanese. A language with no meanings in KANJIDIC2 would need a source with terms that allow it.

## Roadmap / 今後の予定

- Words in other languages. JMdict has glosses in eight, but the EDRDG licence puts only its Japanese and English parts under CC BY-SA 4.0 and says the rest are under their compilers' own copyright, so none is used until a language's terms are read and allow it.
- Pitch accent, when a source with a named origin and terms that allow it is found (Kanjium's list does not name its origin; NHK's dictionary is never used).
- Nothing from a commercial study service, and no hand-kept pairs: every row stays traceable to a published file.

## Architecture / 構成

The main entry holds types and plain functions and no data; each table is an entry point of its own, and `src/data/` is machine output. The words are cut into pieces, and `words-load.ts` finds the one a lookup needs. The [architecture guide](docs/guides/architecture.md) has the source tree.

## The name / 名前について

Jisho (辞書, *jisho*) is Japanese for a dictionary. This one holds Japanese words and kanji.

## Where it comes from, and where it is used / 出典と利用例

Made from public sources by `scripts/build-data.ts` and `scripts/build-words.ts`, with the address, date and SHA-256 of each in [data-sources/sources.json](data-sources/sources.json):

- **KANJIDIC2** and **JMdict**, the property of the Electronic Dictionary Research and Development Group: CC BY-SA 4.0 and the Group's conditions. Each is fetched again every month, KANJIDIC2 by `edrdg-refresh.yml` and JMdict by `jmdict-refresh.yml`.
- **Jonathan Waller's JLPT lists**, [tanos.co.uk](http://www.tanos.co.uk/jlpt/): CC BY. Read on 2026-10-31 from the Internet Archive's copies of 2020, because the site did not answer.
- **Lars Yencken's kanji confusion datasets**: CC BY 3.0.

### Used by / 利用例

Nothing yet. [Tell us](https://github.com/johnmorrisdotca/jisho/issues/new?template=add-my-project.md) if you use it.

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Jisho is one of forty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札): collectible card frames with a true thickness, foil, stacks, wear and a binder, as two web components. [Demo](https://johnmorrisdotca.github.io/fuda-cards/).
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書): words of Japanese looked up by reading or written form, and the grades, JLPT levels, readings and look-alike pairs of 2,999 kanji. [Demo](https://johnmorrisdotca.github.io/jisho/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球): a line-drawn globe that turns at the Earth's own rate, with an optional realistic Earth from space and markers for any place. [Demo](https://johnmorrisdotca.github.io/chikyu-earth/).
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星): the stars you can see without a telescope, with names, colours and distances, the constellations with their lines and boundaries, and the Messier objects, drawn on any of seven sky maps. [Demo](https://johnmorrisdotca.github.io/hoshi-stars/).
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船): rockets drawn from sourced sizes, as line drawings and 3D views you can take apart and turn, with a check that a rocket really goes together. [Demo](https://johnmorrisdotca.github.io/uchusen-rockets/).
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星): the Sun, the planets and their moons, as line drawings, shaded drawings and painted surface maps, with their real sizes, tilt and rotation. [Demo](https://johnmorrisdotca.github.io/wakusei-planets/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱): line drawings and 3D views of computers, phones, consoles and NAS boxes, from published sizes. [Demo](https://johnmorrisdotca.github.io/hako-devices/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦): calendar-page icons and whole months as SVG, in light and dark, with page-turning from one day to the next. [Demo](https://johnmorrisdotca.github.io/koyomi-calendars/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言): sports quotations and on-this-day history. [Demo](https://johnmorrisdotca.github.io/meigen-sports/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Emblems & heraldry**

- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋): Japanese family crests as SVG drawn from their construction, searchable by their parts, with a construction animation. [Demo](https://johnmorrisdotca.github.io/kamon-crests/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Jisho.** The demos of all forty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

```sh
pnpm install
pnpm lint           # Biome lint and format / 整形と静的解析
pnpm test:coverage  # Vitest coverage floor / カバレッジ下限
pnpm check          # lint, types, coverage, sizes and packed build
pnpm test:readme    # run the README examples
pnpm test:demo      # Playwright screenshots / 画像比較, axe accessibility checks
```

[Development commands / 開発コマンド](CONTRIBUTING.md#particular-to-jisho).

## Contributing / コントリビュート

Read [CONTRIBUTING.md](CONTRIBUTING.md). Bugs and ideas go in the [issues](https://github.com/johnmorrisdotca/jisho/issues). A wrong grade, reading or level is usually the source's to fix: say which one you think is wrong.

## Changes / 変更履歴

See the [changelog](CHANGELOG.md) for release history.

## Licence / ライセンス

The code is under the [MIT licence](LICENSE). The data is under its sources' terms, set out in full in [NOTICE.md](NOTICE.md), which ships in the package: `grades`, `kanji` and the words are CC BY-SA 4.0 with the Electronic Dictionary Research and Development Group's conditions, the JLPT levels are CC BY (Jonathan Waller), and `look-alike` is CC BY-SA 3.0 (Yencken's scores CC BY 3.0, the shape scores from KanjiVG). A page that shows the data credits it, and NOTICE.md has wording to use.
