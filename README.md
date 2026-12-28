<p align="center"><a href="https://johnmorrisdotca.github.io/jisho/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/thumbnail.png" alt="Jisho: the word cards for かみ, which is 紙 paper, 神 god and 髪 hair." width="1200"></picture></a></p>

<h1 align="center">Jisho <sub>辞書</sub> — Japanese word and kanji data for JavaScript</h1>

<p align="center"><strong>Jisho 辞書: Japanese word and kanji data for JavaScript: look words up by reading, written form, English meaning, a kanji in them or romaji, and read the school grades, JLPT levels, readings, meanings and look-alike pairs of 2,999 kanji.</strong><br>
The words are JMdict's, in small pieces that a lookup fetches as it needs them, with every sense carrying the marks JMdict gives it, and a safe mode, the default, that leaves out what is vulgar, X-rated, sensitive or derogatory, or a sense whose gloss names a sex act, a sex organ or the sex trade, and never fetches the files that hold it. Every table is machine output from public sources, each named with its licence in <a href="NOTICE.md">NOTICE.md</a>. Typed, with no dependencies, and a demo to try it in.</p>

<p align="center" lang="ja"><strong>Jisho 辞書は、JavaScript向けの日本語の単語と漢字のデータです。単語は読み、表記、英語の意味、含まれる漢字、ローマ字から引けます。2,999字の漢字の学年、JLPTレベル、読み、意味、形の似た漢字の組も調べられます。</strong><br>単語はJMdictのもので、小さなチャンクに分かれており、検索に必要な分だけ取得します。各語義にはJMdictの印が付きます。指定がなければセーフモードになり、下品、性的、配慮が必要、侮辱的と記された語義や、英訳が性行為、性器、性産業を指す語義を除き、それを含むファイルは取得しません。すべての表は公開データから自動で作られ、出典とライセンスは<a href="NOTICE.md">NOTICE.md</a>に記載しています。型付きで外部依存はなく、デモで試せます。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/jisho/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/jisho/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/jisho"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/jisho?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <a href="./NOTICE.md"><img alt="Data keeps its own licences" src="https://img.shields.io/badge/data-CC%20BY--SA%20and%20CC%20BY-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/jisho/docs/api/main/index.html"><img alt="1.2 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-1.2%20kB-2f5d4a"></a>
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
<br><em lang="ja">デスクトップで、JLPT N5の一覧の隣に「日」のカードを開いたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/hero-phone-light.webp" alt="The same demo on a phone, one column: the header and the buttons for the lists at the top of a narrow page." width="220">
</picture><br>
<em>On a phone.</em>
<br><em lang="ja">スマートフォンでの表示です。</em>
</td>
</tr>
</table>
<p align="center">Look a word up, or choose a list, tap a kanji, and follow it to the kanji it can be mistaken for.</p>

<p align="center" lang="ja">単語を引いたり、一覧の漢字をタップしたりして、形が似ていて間違えやすい漢字をたどれます。</p>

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

## Who it is for / こんな方に

- **Games and quizzes** that take any kana as a guess and want to show what it means, with the safe mode's answer by default, and that fetch about 25 kB (gzipped) to do it.
  **ゲームやクイズ**では、どんなかな入力も答えとして受け取り、その意味を表示できます。指定がなければセーフモードの結果を使い、取得するのはgzip圧縮後で約25 kBです。
- **Language learning apps** that look words up by reading or written form, and order kanji by school year or JLPT level, and want to warn a learner about the pair they are about to confuse.
  **語学学習アプリ**では、読みや表記で単語を引いたり、漢字を学年やJLPTレベル順に並べたり、間違えやすい漢字の組を学習者に知らせたりできます。
- **Text tools** that say how hard a piece of Japanese is, from the kanji in it.
  **テキストを扱うツール**では、含まれる漢字をもとに、日本語の文章の難しさを示せます。
- **Quizzes** that need a list of kanji with their readings and meanings, and wrong answers that look right.
  **クイズ**では、読みと意味が付いた漢字の一覧や、正解に似た誤答の選択肢を用意できます。
- **Anybody who needs the data under terms they can read**: every table names its source and its licence, and no row comes from a commercial study service.
  **利用条件を確認できるデータが必要な人**にも向いています。各表には出典とライセンスが示されており、商用の学習サービスから取った行はありません。

## Features / 機能

See the [feature list](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html#features-機能).

[機能一覧](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html#features-機能)をご覧ください。

### What's in it / 画面で見る機能

<table>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/school-grade-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/school-grade-desk-light.webp" alt="The 160 kanji of the second school year in a grid, 語 chosen, with its card beside the grid." width="360">
</picture><br>
<sub>A school year: grade 2's 160 kanji.</sub>
<br><sub lang="ja">小学校2年生で習う160字です。</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/jlpt-level-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/jlpt-level-desk-light.webp" alt="The first ten rows of the 367 kanji of JLPT N3, in the order of Waller's list, 政 chosen, with its card beside the grid." width="360">
</picture><br>
<sub>A JLPT level: N3, in the order of the list.</sub>
<br><sub lang="ja">JLPT N3の漢字をリストの順に表示しています。</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/kanji-card-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/kanji-card-desk-light.webp" alt="The card of 山: three strokes, grade 1, level N5, its rank in newspapers, its readings サン, セン and やま, and its meaning in English and French." width="300">
</picture><br>
<sub>One kanji in full, from the table.</sub>
<br><sub lang="ja">表にある一つの漢字の情報をすべて表示しています。</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/look-alike-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/look-alike-desk-light.webp" alt="The card of 土, with a row of buttons for the kanji it looks like, 士 and 工 among them, each leading to that kanji." width="300">
</picture><br>
<sub>What 土 can be mistaken for.</sub>
<br><sub lang="ja">「土」と間違えやすい漢字です。</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-desk-light.webp" alt="A lookup of かみ in the Words view: nine cards, 紙 paper, 神 god, 髪 hair and the rarer words, each with its reading and a mark where it is common, Safe chosen in the Mode row, and under each meaning the marks JMdict gives its senses." width="360">
</picture><br>
<sub>A word by its reading: かみ is paper, god and hair.</sub>
<br><sub lang="ja">「かみ」の読みで引くと、紙、神、髪が見つかります。</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/search-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/search-desk-light.webp" alt="A search for the word water: the grid holds the kanji with that meaning, the commonest first, and 山's card stays beside it." width="360">
</picture><br>
<sub>A search by meaning, the commonest first.</sub>
<br><sub lang="ja">意味で探した結果を、よく使う順に表示しています。</sub>
</td>
</tr>
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-meaning-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-meaning-desk-light.webp" alt="The Words view with Find by set to English meaning and the word water looked up: cards for 水分, 水上, 水, 水準 and more, each with its reading, its meaning, a mark where it is common, and a button for each of its kanji." width="360">
</picture><br>
<sub>Words by their English meaning: water.</sub>
<br><sub lang="ja">英語の意味で「water」を検索した結果です。</sub>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-kanji-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-kanji-desk-light.webp" alt="The Words view with Find by set to the kanji in it and 山 looked up: cards for 山, 火山, 青山, 聖山 and more, each with a button for each of its kanji that leads to that kanji's card." width="360">
</picture><br>
<sub>Words written with 山, each leading to its kanji.</sub>
<br><sub lang="ja">「山」を含む単語です。それぞれから漢字のカードを開けます。</sub>
</td>
</tr>
<tr>
<td align="center" valign="top" colspan="2">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-conjugated-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/words-conjugated-desk-light.webp" alt="The Words view with 食べなかった looked up: one card, 食べる (たべる), to eat, marked common, and under its meaning the line from 食べる: negative, past." width="360">
</picture><br>
<sub>A conjugated word: 食べなかった is 食べる, negative, past.</sub>
<br><sub lang="ja">活用した「食べなかった」は「食べる」の否定・過去です。</sub>
</td>
</tr>
<tr>
<td align="center" valign="top" colspan="2">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/reader-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/reader-desk-light.webp" alt="The Reader view: a text of two sentences cut into eleven words, each with its furigana above it, the card of 昨日 beside it with its meaning, level N3 and the grade of each kanji, and the study list of the words below the card." width="560">
</picture><br>
<sub>A text cut into words, with the card of the first and the study list beside it.</sub>
<br><sub lang="ja">テキストを単語に分け、隣に最初の単語のカードと学習リストを表示しています。</sub>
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

バンドラーを使わないページでは、jsDelivrから読み込めます。unpkgでも同じファイルをテストしています。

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

それぞれの使い方に対応するファイルが [`examples/`](examples) にあります。CIの `pnpm test:usage` では、npmで配布する形のパッケージに対して、ビルド、型チェック、または実行を行います。ガイドには同じ内容を一字一句そのまま載せています。

| Where / 使う場所 | Guide / ガイド |
| --- | --- |
| Search, lookups, loading and kanji examples<br>検索、辞書引き、読み込み、漢字の使用例 | [Features and more examples / 機能とそのほかの使用例](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html) |
| Dictionary rows and indexes, kanji tables, and look-alike scores<br>辞書の行と索引、漢字の表、形の似た漢字の点数 | [The data / データ](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html) |
| Entry points, function calls, and limits<br>エントリポイント、関数の呼び出し方、制限 | [API and limits / APIと制限](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html) |
| A page with a script tag, from jsDelivr or unpkg<br>scriptタグを使い、jsDelivrまたはunpkgから読み込むページ | [A plain page and a CDN](https://johnmorrisdotca.github.io/jisho/docs/guides/html-and-cdn.html)<br>[HTMLページとCDN](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/html-and-cdn.html) |
| Vite or webpack | [Vite and webpack](https://johnmorrisdotca.github.io/jisho/docs/guides/bundlers.html) |
| React (with server rendering), Vue, Svelte or Angular<br>React（サーバー描画を含む）、Vue、Svelte、Angularのいずれか | [React, Vue, Svelte and Angular](https://johnmorrisdotca.github.io/jisho/docs/guides/frameworks.html) |
| TypeScript, and Node on a server or in a script<br>TypeScriptと、サーバーやスクリプトで使うNode | [TypeScript and Node](https://johnmorrisdotca.github.io/jisho/docs/guides/typescript-and-node.html) |
| Any page, with one iframe and no script (the demo's "Put it in your page" writes it, and the code for every way a page is made)<br>iframe一つで、スクリプトなしで使えるページです。デモの「自分のページに入れる」が、iframeと各構成向けのコードを作ります。 | [Embed it with an iframe](https://johnmorrisdotca.github.io/jisho/docs/guides/embed-in-an-iframe.html)<br>[iframeに埋め込む](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/embed-in-an-iframe.html) |

### In an iframe / iframeに埋め込む

The demo site has a page made to be framed. It draws what its address says (`word=`, `meaning=`, `kanji=`, `with=`, `limit=`, `mode=`, `lang=`, `theme=`) and nothing else, and it is in safe mode unless the address says otherwise:

デモサイトには埋め込み用のページがあります。URLで指定されたもの（`word=`、`meaning=`、`kanji=`、`with=`、`limit=`、`mode=`、`lang=`、`theme=`）だけを表示し、URLで別の指定をしない限り、セーフモードで動きます。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/embed-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/embed-desk-light.webp" alt="The embed page: the card of 山 with its strokes, grade, level, readings and meanings, above three words read かみ: 紙, 神 and 髪, each with its meaning." width="360">
</picture><br>
<em>The embed page for <code>?word=かみ&kanji=山</code>.</em>
<br><em lang="ja"><code>?word=かみ&kanji=山</code> を指定した埋め込みページです。</em>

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

Jishoは日本語の名前です。英語では、その役割を「日本語の単語と漢字のデータ」と表しています。npmでは、好きな名前を付けてインストールできます。

```sh
npm install japanese-data@npm:@johnmorrisdotca/jisho
```

```ts no-check
import { gradeOf } from "japanese-data";
```

## Examples / 使用例

See the [guide for more examples](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html).

[ガイド](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html)にほかの使用例もあります。

### A word by its written form / 表記から単語を引く

A text with anything but kana in it is looked up as a written form, and hiragana and katakana find the same words.

かな以外の文字を含む文字列は、表記として引きます。ひらがなとカタカナでは、同じ単語が見つかります。

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords(["神", "カミ"]);
console.log(wordsOf(words, "神").map((one) => one.reading).slice(0, 3)); // かみ, しん, じん…
console.log(wordsOf(words, "カミ")[0]?.written); // 紙
```

### Safe by default, unfiltered when asked / 指定がなければセーフモード、指定すればフィルターなし

A lookup is in safe mode unless it says `mode: "unfiltered"`. Safe leaves out a sense JMdict marks vulgar (`vulg`), X-rated (`X`), sensitive (`sens`) or derogatory (`derog`), or a sense whose gloss names a sex act, a sex organ or the sex trade, the written forms and readings only such a sense gives, and a word with nothing else to say, and it fetches only files that hold none of it. Unfiltered is everything JMdict has. Each sense says what JMdict marks it, so a consumer can leave out more.

`mode: "unfiltered"` を指定しない限り、セーフモードで引きます。JMdictが下品（`vulg`）、性的（`X`）、配慮が必要（`sens`）、侮辱的（`derog`）と記した語義や、英訳が性行為、性器、性産業を指す語義は除きます。そのような語義だけに当てはまる表記や読みと、ほかに語義が残らない単語も除き、それらを含まないファイルだけを取得します。フィルターなしではJMdictのすべてが対象です。各語義にJMdictの印が付いているので、使う側でさらに絞り込めます。

```ts
import { loadWords, meaningOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("ほもびでお");
console.log(meaningOf(words, "ほもびでお")); // null: safe mode has no word to say

const everything = await loadWords("ほもびでお", { mode: "unfiltered" });
console.log(meaningOf(everything, "ほもびでお")); // gay porn video, gay pornographic video
```

### Find words by what they mean, or by a kanji / 意味や漢字から単語を探す

`findByMeaning` finds the commonest words whose English meaning holds the whole word you give it, and `wordsWithKanji` the commonest written with a kanji. Each has an index of its own, in pieces of about 15 kB gzipped, fetched only when it is asked, and then reads the dictionary pieces of the words it found (at most `limit`, 10 unless you say, and never more than 20). They take the same `mode`, `block` and `allow` as `loadWords`. `kanjiOfWord` links a word to the entries of the kanji table for the kanji in it.

`findByMeaning` は指定した語を英語の意味に含む単語を、`wordsWithKanji` は指定した漢字を含む表記の単語を、よく使う順に探します。個別の索引があり、検索するとgzip圧縮後で約15 kBのチャンクを取得してから、見つかった単語の辞書チャンクを読みます。件数は `limit` までで、初期値は10件、最大は20件です。`loadWords` と同じ `mode`、`block`、`allow` を指定できます。`kanjiOfWord` は、単語に含まれる漢字を漢字の表の項目に結び付けます。

`findByMeaning` also searches by kind of word, such as “transitive verbs”: see [Find words by kind](docs/guides/find-by-meaning.md).

`findByMeaning` は「transitive verbs」（他動詞）のように、語の種類でも検索できます。くわしくは[語の種類で探す](docs/guides/ja/find-by-meaning.md)をご覧ください。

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

単語は短い行にまとめられています。`loadEntry` は、独立したエントリポイントの `@johnmorrisdotca/jisho/entries` から、JMdictの完全な項目を取得します。単語を引くだけのページには含まれません。セーフモードでは、単語検索と同じ印と英訳のルールを通った語義だけを残し、それを収めたファイルだけを取得します。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-senses-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-senses-desk-light.webp" alt="The full entry of 熱い in the demo: its written forms and readings, then each numbered sense with its part of speech, its marks, its cross-references as buttons, and its notes." width="360">
</picture><br>
<em>The full entry of 熱い: every sense, with what JMdict says of it.</em>
<br><em lang="ja">「熱い」の完全な項目です。すべての語義と、JMdictの記載を表示しています。</em>

```ts
import { loadEntry, referenceOf } from "@johnmorrisdotca/jisho/entries";
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const word = wordsOf(await loadWords("あつい"), "あつい").find((one) => one.written === "暑い");
const entry = word === undefined ? null : await loadEntry(word);
console.log(entry?.senses[0]?.pos, entry?.senses[0]?.antonyms.map((one) => referenceOf(one).written));
```

### Stroke order and drawing / 筆順と手書き検索

`@johnmorrisdotca/jisho/strokes` draws the strokes of a kanji in order, from KanjiVG (CC BY-SA 3.0, credited in [NOTICE.md](NOTICE.md)), and finds a kanji from strokes drawn on a pad. `loadStrokes` fetches a piece of about 20 kB for a kanji; `loadAllStrokes` fetches all (1.1 MB) for the search.

`@johnmorrisdotca/jisho/strokes` はKanjiVGのデータ（CC BY-SA 3.0、出典は [NOTICE.md](NOTICE.md)）をもとに、漢字を筆順どおりに描き、手書きの画から漢字を探します。`loadStrokes` は一つの漢字について約20 kBのチャンクを取得し、手書き検索用の `loadAllStrokes` はすべて（1.1 MB）を取得します。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/strokes-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/strokes-desk-light.webp" alt="The card of 語 in the demo with its stroke order drawn below its facts, the strokes numbered in the order they are written, and the Replay and Numbers buttons." width="360">
</picture><br>
<em>The stroke order of 語, written out on its card.</em>
<br><em lang="ja">「語」のカードに、筆順どおりに画を描いています。</em>

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/draw-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/draw-desk-light.webp" alt="The demo's drawing pad with a 日 drawn on it in four strokes, and the kanji nearest to it listed beside the pad, 日 first." width="560">
</picture><br>
<em>A kanji drawn on the pad, and the kanji nearest to it.</em>
<br><em lang="ja">手書きした漢字と、それに最も形が近い漢字です。</em>

```ts
import { findByDrawing, loadAllStrokes, loadStrokes, strokeOrderSvg, strokesOf } from "@johnmorrisdotca/jisho/strokes";

const svg = strokeOrderSvg(strokesOf(await loadStrokes("日"), "日"), { size: 160, numbers: true });
console.log(svg.includes("<path")); // true: four paths, written one after the other
const drawn = [[[10, 50], [90, 50]], [[50, 10], [50, 90]]] as const; // a stroke across, then a stroke down
console.log(findByDrawing(await loadAllStrokes(), drawn, { limit: 1 })[0]?.kanji); // 十
```

### Did you mean / 入力ミスから候補を探す

A lookup is exact, so a typo finds nothing. `suggestWords` gives the common words whose reading is one slip away, for the lookup that found nothing:

入力どおりに検索するので、入力を間違えると結果が出ません。何も見つからなかったときに `suggestWords` を使うと、読みが一か所の入力ミスで異なる、よく使う単語が見つかります。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/suggest-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/suggest-desk-light.webp" alt="The demo's word view after a lookup of arigatuo that found nothing: "No word to show for arigatuo", and under it a "Did you mean" row with ありがとう among the buttons." width="560">
</picture><br>
<em>A typo that found nothing, and the words it may have meant.</em>
<br><em lang="ja">入力ミスで何も見つからなかったときに、意図したと思われる単語を表示しています。</em>

```ts
import { suggestWords } from "@johnmorrisdotca/jisho/words";

console.log((await suggestWords("arigatuo"))[0]?.word.written); // ありがとう
```

### Example sentences / 例文

`loadExamples`, from `@johnmorrisdotca/jisho/examples`, gives the sentences that show a word, each linked to the sense it shows, with its furigana, English, JLPT level and credit. They are the Tatoeba project's, under CC BY 2.0 FR: `exampleCredit` makes the line to show with each.

`@johnmorrisdotca/jisho/examples` の `loadExamples` で単語の例文を取得できます。各例文は対応する語義に結び付き、ふりがな、英訳、JLPTレベル、出典が付きます。例文はTatoebaプロジェクトのもので、CC BY 2.0 FRです。`exampleCredit` は例文と一緒に表示する出典表記を作ります。

<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/jisho/main/docs/images/entry-desk-light.webp" alt="The demo's word list for 犬 with its full entry open beside it: its senses (the numbers 1 and 4, because safe mode leaves out two), and under the first one a sentence with furigana above its kanji, its English, its JLPT level and its Tatoeba credit." width="560">
</picture><br>
<em>A word, its full entry, and the sentence that shows its sense.</em>
<br><em lang="ja">単語、その完全な項目、語義に対応する例文です。</em>

```ts
import { exampleCredit, loadExamples } from "@johnmorrisdotca/jisho/examples";
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const word = wordsOf(await loadWords("猫"), "猫")[0];
const [first] = word === undefined ? [] : await loadExamples(word);
console.log(first?.japanese, first?.english);
console.log(first === undefined ? "" : exampleCredit(first));
```

## Python / Python版

The offline dictionary for Python 3.10 and later, with no dependencies, as `jisho-data`: words by reading, written form, meaning and kanji, and kanji with school grades and JLPT levels. See [python/README.md](python/README.md) and the [Python guide](docs/guides/python.md).

このオフライン辞書は、Python 3.10以降でも`jisho-data`として使えます。依存パッケージはありません。読み、表記、意味、漢字から単語を調べられ、漢字の学年とJLPTのレベルも分かります。[python/README.md](python/README.md)と[Pythonのガイド](docs/guides/ja/python.md)をご覧ください。

```sh
pip install jisho-data
```

```text
import jisho_data

print(jisho_data.words_of("かみ")[0].meaning)
```

## API / APIリファレンス

The [API reference](https://johnmorrisdotca.github.io/jisho/api.html) lists every export of every entry point, made from the source, and the [documentation](https://johnmorrisdotca.github.io/jisho/docs/) gives each its own page.

[APIリファレンス](https://johnmorrisdotca.github.io/jisho/api.html) はソースから作られ、各エントリポイントが公開するすべての項目を一覧にしています。[ドキュメント](https://johnmorrisdotca.github.io/jisho/docs/) では、項目ごとにページがあります。

See the [entry points and function calls](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html).

[エントリポイントと関数の呼び出し方](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html)をご覧ください。

## Theming / テーマ

The package draws nothing, so there is nothing of its own to theme: it hands back data. The demo uses the family's cloth and colours.

このパッケージはデータを返すだけなので、テーマを変える表示部分はありません。デモは関連パッケージと共通の布地風の背景と配色を使います。

## Limits / 制限

See the [limits of the data and searches](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html#limits-制限).

[データと検索の制限](https://johnmorrisdotca.github.io/jisho/docs/guides/api-and-limits.html#limits-制限)をご覧ください。

## Accessibility / アクセシビリティ

The package draws nothing. In the demo each list is a group of labelled buttons with its choice said by `aria-pressed`, every kanji is a button of at least 44 pixels, the kanji carry `lang="ja"` so that a screen reader reads them as Japanese, the card and the count are live regions, and the keyboard reaches everything. The stroke-order drawing shows all strokes at once when the browser requests reduced motion. A long list scrolls inside its own box.

パッケージ自体は画面に何も描きません。デモの各一覧はラベル付きボタンのグループで、選択状態は `aria-pressed` で伝えます。各漢字は44ピクセル以上のボタンで、スクリーンリーダーが日本語として読むよう `lang="ja"` を付けています。カードと件数はライブリージョンで、キーボードですべて操作できます。ブラウザーで動きを減らす設定が有効なときは、筆順の画をすべて一度に表示します。長い一覧は枠内でスクロールします。

## Browser and runtime support / 対応ブラウザーと実行環境

It needs Node 22 or later; the tests were run on Node 24, and the demo in Chromium and WebKit at a desk's width and a phone's. The data is plain modules, so it works wherever modules do. The words are fetched with dynamic `import()`, so a browser needs a bundler that splits code or a page that serves the files as modules.

Node 22以降が必要です。テストはNode 24で行い、デモはChromiumとWebKitで、デスクトップとスマートフォンの両方の幅を試しました。データは通常のモジュールなので、モジュールが使える環境で動きます。単語は動的な `import()` で取得するので、ブラウザーではコードを分割するバンドラーか、ファイルをモジュールとして配信するページが必要です。

## Languages / 言語

The demo and the guides are in English and Japanese; the Japanese has not yet been read by a native reader. The kanji hold meanings in English and French, because KANJIDIC2 does, the words hold meanings in English, and both hold readings in Japanese. A language with no meanings in KANJIDIC2 would need a source with terms that allow it.

デモとガイドは英語と日本語に対応しています。日本語はまだ母語話者の確認を受けていません。漢字の意味はKANJIDIC2にある英語とフランス語で、単語の意味は英語です。読みはどちらも日本語です。KANJIDIC2に意味が載っていない言語を加えるには、その利用を認める条件の出典が必要です。

## Roadmap / 今後の予定

- Words in other languages. JMdict has glosses in eight, but the EDRDG licence puts only its Japanese and English parts under CC BY-SA 4.0 and says the rest are under their compilers' own copyright, so none is used until a language's terms are read and allow it.
  ほかの言語の単語。JMdictには8言語の訳語がありますが、EDRDGのライセンスでCC BY-SA 4.0の対象となるのは日本語と英語の部分だけです。ほかの部分はそれぞれの編者に著作権があるため、各言語の利用条件を確認し、認められるまでは使いません。
- Pitch accent, when a source with a named origin and terms that allow it is found (Kanjium's list does not name its origin; NHK's dictionary is never used).
  出典が明記され、利用条件で認められる資料が見つかったら、ピッチアクセントを加えます。Kanjiumのリストには出典の記載がなく、NHKの辞書は使いません。
- Nothing from a commercial study service, and no hand-kept pairs: every row stays traceable to a published file.
  商用の学習サービスのデータや、人の手で管理する漢字の組は使いません。すべての行の出典を、公開ファイルまでたどれるようにします。

## Architecture / 構成

The main entry holds types and plain functions and no data; each table is an entry point of its own, and `src/data/` is machine output. The words are cut into pieces, and `words-load.ts` finds the one a lookup needs. The [architecture guide](docs/guides/architecture.md) has the source tree.

メインのエントリポイントには型と関数だけがあり、データはありません。各表には独立したエントリポイントがあり、`src/data/` は自動で作られます。単語はチャンクに分かれており、`words-load.ts` が検索に必要なものを探します。ソースの構成は [構成ガイド](docs/guides/architecture.md) にあります。

<a name="the-name"></a>

## The name / 名前について

Jisho (辞書, *jisho*) is Japanese for a dictionary. This one holds Japanese words and kanji.

Jishoは日本語の「辞書」をローマ字で表した名前です。この辞書には日本語の単語と漢字が入っています。

## Where it comes from, and where it is used / 出典と利用例

Made from public sources by `scripts/build-data.ts` and `scripts/build-words.ts`, with the address, date and SHA-256 of each in [data-sources/sources.json](data-sources/sources.json):

`scripts/build-data.ts` と `scripts/build-words.ts` が公開データから作ります。それぞれのURL、日付、SHA-256は [data-sources/sources.json](data-sources/sources.json) にあります。

- **KANJIDIC2** and **JMdict**, the property of the Electronic Dictionary Research and Development Group: CC BY-SA 4.0 and the Group's conditions. Each is fetched again every month, KANJIDIC2 by `edrdg-refresh.yml` and JMdict by `jmdict-refresh.yml`.
  **KANJIDIC2** と **JMdict** は電子辞書研究開発グループのもので、CC BY-SA 4.0と同グループの利用条件に従います。毎月、KANJIDIC2は `edrdg-refresh.yml` で、JMdictは `jmdict-refresh.yml` で取得し直します。
- **Jonathan Waller's JLPT lists**, [tanos.co.uk](http://www.tanos.co.uk/jlpt/): CC BY. Read on 2026-10-31 from the Internet Archive's copies of 2020, because the site did not answer.
  **Jonathan WallerのJLPTリスト**（[tanos.co.uk](http://www.tanos.co.uk/jlpt/)）はCC BYです。サイトから応答がなかったので、2026-10-31にInternet Archiveにある2020年の保存版を読みました。
- **Lars Yencken's kanji confusion datasets**: CC BY 3.0.
  **Lars Yenckenの漢字混同データセット**はCC BY 3.0です。

### Used by / 利用例

Nothing yet. [Tell us](https://github.com/johnmorrisdotca/jisho/issues/new?template=add-my-project.md) if you use it.

まだありません。このパッケージを使ったら、[お知らせください](https://github.com/johnmorrisdotca/jisho/issues/new?template=add-my-project.md)。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Jisho is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Jisho は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Jisho.** All the demos share one header and footer and link to each other.

**このパッケージは Jisho です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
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

[CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。不具合やアイデアは [issues](https://github.com/johnmorrisdotca/jisho/issues) へお願いします。学年、読み、レベルの誤りは、たいてい出典側で直す必要があります。どれが間違っていると思うかをお知らせください。

## Changes / 変更履歴

See the [changelog](CHANGELOG.md) for release history.

リリース履歴は [変更履歴](CHANGELOG.md) をご覧ください。

## Licence / ライセンス

The code is under the [MIT licence](LICENSE). The data is under its sources' terms, set out in full in [NOTICE.md](NOTICE.md), which ships in the package: `grades`, `kanji` and the words are CC BY-SA 4.0 with the Electronic Dictionary Research and Development Group's conditions, the JLPT levels are CC BY (Jonathan Waller), and `look-alike` is CC BY-SA 3.0 (Yencken's scores CC BY 3.0, the shape scores from KanjiVG). A page that shows the data credits it, and NOTICE.md has wording to use.

コードは [MITライセンス](LICENSE) です。データには出典ごとの条件があり、全文はパッケージに同梱する [NOTICE.md](NOTICE.md) にあります。`grades`、`kanji`、単語はCC BY-SA 4.0と電子辞書研究開発グループの条件に従います。JLPTレベルはCC BY（Jonathan Waller）、`look-alike` はCC BY-SA 3.0です（Yenckenの点数はCC BY 3.0、形の点数はKanjiVGから算出）。データを表示するページには出典を記載してください。表記例はNOTICE.mdにあります。
