---
title: "Features and more examples / 機能とそのほかの使用例"
section: how-to
order: 90
description: "Load the tables and look up words and kanji. / 表を読み込み、単語や漢字を調べます。"
---

## Features / 機能

- **[Words](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html#the-words-単語)** : JMdict's rows, found by reading or written form, commonest first, each with a short English meaning and how common it is, in 320 pieces by reading and 70 of an index of written forms, so a lookup fetches about 25 kB gzipped.
  **[単語](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/data-reference.html#the-words-単語)** はJMdictの行を読みや表記で引けます。よく使う順に、短い英語の意味と使用頻度を添えて返します。読み別の320チャンクと表記索引の70チャンクに分かれ、1回の検索で取得するのはgzip圧縮後で約25 kBです。
- **[Find by meaning, by kanji, or in romaji](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#find-words-by-what-they-mean-or-by-a-kanji--意味や漢字から単語を探す)** : `findByMeaning("water")`, `wordsWithKanji("山")` and `loadWords("kami", { romaji: true })`, each with an index in small pieces of its own that a plain lookup never fetches.
  **[意味、漢字、ローマ字で探す](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#find-words-by-what-they-mean-or-by-a-kanji--意味や漢字から単語を探す)** には、`findByMeaning("water")`、`wordsWithKanji("山")`、`loadWords("kami", { romaji: true })` を使います。それぞれ小さなチャンクに分かれた専用の索引があり、通常の検索では取得しません。
- **[Find by kind](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html#find-words-by-kind-語の種類から探す)** : search for transitive verbs, honorific expressions and other kinds of words, in English, Japanese or French.
  **[語の種類から探す](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/more-examples.html#find-words-by-kind-語の種類から探す)** では、他動詞や敬語表現などを英語、日本語、フランス語で探せます。
- **[The whole entry](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#the-whole-entry--単語の完全な項目)** : `loadEntry(word)` fetches every sense of a word with its part of speech, marks, cross-references, antonyms, notes and loanword sources, from an entry point of its own, in safe mode unless asked otherwise.
  **[単語の完全な項目](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#the-whole-entry--単語の完全な項目)** は、専用のエントリポイントにある `loadEntry(word)` で取得できます。単語のすべての語義と、品詞、印、参照先、反対語、注記、借用元が含まれます。指定がなければセーフモードです。
- **[Example sentences](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#example-sentences--例文)** : `loadExamples(word)` gives the Tatoeba sentences that show each sense of a word, with furigana, English, a JLPT level and a credit, safe by default.
  **[例文](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#example-sentences--例文)** は、`loadExamples(word)` で取得できます。単語の各語義に対応するTatoebaの例文に、ふりがな、英訳、JLPTレベル、出典が付きます。初期値はセーフモードです。
- **[Stroke order, and a kanji found by drawing it](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#stroke-order-and-drawing--筆順と手書き検索)** : `strokeOrderSvg` draws a kanji's strokes, from KanjiVG, as an SVG that writes itself in order, and `findByDrawing` finds the kanji nearest to strokes drawn on a pad.
  **[筆順と手書き検索](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#stroke-order-and-drawing--筆順と手書き検索)** では、`strokeOrderSvg` がKanjiVGの画を筆順どおりに描くSVGを作り、`findByDrawing` が入力欄に手書きした画に最も近い漢字を探します。
- **[A typo finds a suggestion](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#did-you-mean--入力ミスから候補を探す)** : `suggestWords("arigatuo")` gives the common words one slip away from romaji or kana that found nothing.
  **[入力ミスから候補を探す](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#did-you-mean--入力ミスから候補を探す)** には `suggestWords("arigatuo")` を使います。ローマ字やかなで何も見つからなかったとき、一か所の入力ミスで異なる、よく使う単語を返します。
- **[Conjugated words](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html#a-word-as-a-sentence-writes-it-活用した形の単語を引く)** : `findInflected("食べなかった")` finds 食べる and says how, `negative, past`, from a rule table of about 2.3 kB gzipped that works offline; the dictionary keeps only the proposals that are the right kind of word.
  **[活用した形の単語を引く](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/more-examples.html#a-word-as-a-sentence-writes-it-活用した形の単語を引く)** には `findInflected("食べなかった")` を使います。「食べる」と、そこからの変化 `negative, past`（否定・過去）が分かります。gzip圧縮後で約2.3 kBの規則表はオフラインで動き、辞書は語の種類が合う候補だけを残します。
- **[Read a text](https://johnmorrisdotca.github.io/jisho/docs/guides/more-examples.html#read-a-text-テキストを読む)** : `readText("私は寿司を食べなかった。")` cuts Japanese into words by the longest match on the dictionary and on conjugated forms, with the furigana, meaning, JLPT level and kanji grades of each, lists what it cannot find, and `studyList` takes the words away as rows, CSV or TSV. No tokenizer: Jisho's own pieces, fetched as the text needs them.
  **[テキストを読む](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/more-examples.html#read-a-text-テキストを読む)** ための `readText("私は寿司を食べなかった。")` は、そのままの形か活用形で辞書に当てはまる最長の文字列を選び、日本語を単語に分けます。各単語のふりがな、意味、JLPTレベル、漢字の学年を添え、見つからなかった部分も一覧にします。`studyList` で単語を行、CSV、TSVとして取り出せます。トークナイザーは使わず、必要に応じてJishoのチャンクを取得します。
- **Odd input is nothing, never a crash**: full-width and half-width, stray spaces, invisible characters and far too much text are made plain or answered with no words, and a piece that cannot be fetched is asked for once more and then rejects with a `WordsLoadError` that names it.
  **想定外の入力でも異常終了しません。** 全角・半角の違い、余分な空白、見えない文字などを整え、長すぎる入力などには空の結果を返します。チャンクを取得できなければ一度だけ再試行し、それでも失敗すると、どのチャンクかを示す `WordsLoadError` になります。
- **Safe by default, unfiltered when asked**: `mode: "safe"` leaves out a sense JMdict marks vulgar, X-rated, sensitive or derogatory, or a sense whose gloss names a sex act, a sex organ or the sex trade, and a word with nothing else to say, and fetches only files that hold none of it. `mode: "unfiltered"` is everything JMdict has. Every sense carries its marks, and the consumer's own `block` and `allow` lists, and a few small tools, do the rest. Jisho keeps no list of words of its own.
  **指定がなければセーフモードで、指定すればフィルターなしになります。** `mode: "safe"` はJMdictが下品、性的、配慮が必要、侮辱的と記した語義や、英訳が性行為、性器、性産業を指す語義を除きます。ほかに語義が残らない単語も除き、それらを含まないファイルだけを取得します。`mode: "unfiltered"` はJMdictのすべてが対象です。各語義には印が付き、使う側で `block` と `allow` のリストや小さな関数を使って絞り込めます。Jishoは独自の単語リストを持ちません。
- **[School grades](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html#the-school-grades-学年)** : 2,999 kanji by grade, 1,026 of them taught in elementary school and 2,136 in all for everyday use.
  **[学年](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/data-reference.html#the-school-grades-学年)** 別の漢字は2,999字あります。そのうち小学校で習う漢字は1,026字で、常用漢字は全部で2,136字です。
- **[JLPT levels](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html#the-jlpt-levels-jlptレベル)** : 2,211 kanji on Jonathan Waller's five lists, N5 to N1.
  **[JLPTレベル](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/data-reference.html#the-jlpt-levels-jlptレベル)** は、Jonathan WallerのN5からN1までの五つのリストに載る2,211字です。
- **[A table of the kanji](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html#the-table-漢字の表)** : strokes, grade, level, newspaper rank, on and kun readings, and meanings in English and French.
  **[漢字の表](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/data-reference.html#the-table-漢字の表)** には、画数、学年、レベル、新聞での使用頻度の順位、音読みと訓読み、英語とフランス語の意味があります。
- **[Look-alike pairs](https://johnmorrisdotca.github.io/jisho/docs/guides/data-reference.html#the-look-alike-pairs-形の似た漢字の組)** : 10,093 pairs, scored by strokes, by parts and by shape.
  **[形の似た漢字の組](https://johnmorrisdotca.github.io/jisho/docs/ja/guides/data-reference.html#the-look-alike-pairs-形の似た漢字の組)** は10,093組あり、画、構成要素、形から点数を付けています。
- **Plain functions**: which grade, which level, the kanji in a text, a search by reading or meaning.
  **関数**で、学年やレベル、テキストの中の漢字を調べたり、読みや意味から探したりできます。
- **Each table an entry point**: importing the grades loads 8 KB gzipped, not the table of 146 KB. The 26,055 common words that safe mode keeps are one table of their own.
  **表ごとにエントリポイントがあります。** 学年の表をインポートするとgzip圧縮後で8 KBを読み込み、146 KBの漢字の表は読み込みません。セーフモードで残るよく使う26,055語も一つの表になっています。

## Use it in your project / プロジェクトで使う

### On a server or in a script / サーバーやスクリプトで使う

Import the tables you read. Nothing here needs a browser or a network.

使う表をインポートします。ここではブラウザーも通信も必要ありません。

```ts
import { kanjiOfGrade } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";

console.log(kanjiOfGrade(GRADES, 1).slice(0, 5));
```

### Words, about 25 kB at a time / 単語を約25 kBずつ取得する

`loadWords` fetches the pieces of the dictionary that the texts you give it are in, and `wordsOf` then reads them with no waiting. Fetch them when a page needs them, not when it opens:

`loadWords` は、渡した文字列を含む辞書のチャンクを取得します。そのあと `wordsOf` は待ち時間なしで読み取れます。ページを開いたときにまとめて取得せず、必要になったときに取得します。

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

バンドラーが `loadWords` の読み込み先をたどると、約50 MBのチャンクすべてに行き着きます。そのため、ページの先頭で `words` をインポートするサーバーには、すべてが含まれます。サーバーのバンドルに含めない方法と、よく使う多数の単語を一つの表で引く方法は、[単語を引く](https://johnmorrisdotca.github.io/jisho/docs/guides/words.html) にあります。

### In a page, when it is wanted / ページで必要になったときに取得する

The table of the kanji is the largest of the kanji, at 146 KB gzipped, so a page can fetch it when it is first needed:

漢字のデータのうち一番大きいのは漢字の表で、gzip圧縮後で146 KBです。ページで初めて必要になったときに取得できます。

```ts
import { readKanji } from "@johnmorrisdotca/jisho";

const { KANJI } = await import("@johnmorrisdotca/jisho/kanji");
console.log(readKanji(KANJI).length); // 2999
```

## Examples / 使用例

### What a guess means / 入力した答えの意味を調べる

A word game that takes any kana as a guess can say what it means. A reading shared by several words gives them commonest first, each with its written form.

かなの入力をすべて答えとして受け付ける言葉のゲームでは、その意味を表示できます。同じ読みの単語が複数あれば、それぞれの表記を付けて、よく使う順に返します。

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ");
for (const one of wordsOf(words, "かみ").slice(0, 3)) console.log(one.written, one.reading, one.meaning);
```

### Your own lists / 自分のリスト

A consumer decides what else to leave out. `block` names readings and written forms to leave out and `allow` the only ones to keep, in either kana, on top of the mode. Each is applied only when passed.

ほかに何を除くかは使う側が決めます。モードの設定に加え、`block` では除く読みや表記、`allow` では残す読みや表記だけを、ひらがなでもカタカナでも指定できます。どちらも渡したときだけ適用されます。

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ", { block: ["神"] });
console.log(wordsOf(words, "かみ").map((one) => one.written).slice(0, 3)); // ["紙", "髪", "加味"]
```

### Find words by kind / 語の種類から探す

`TAGS` lists the kinds of words in English, Japanese and French, with a hiragana reading and search words for each one. `findByMeaning` also accepts a tag ID, name, reading or search word. Try “transitive verbs”, “honorific expressions”, or “擬音語”. To combine a tag and an English gloss, try “transitive verbs eat”.

`TAGS` は語の種類を英語、日本語、フランス語で一覧にし、ひらがなの読みと検索語も載せています。`findByMeaning` にタグのID、名前、読み、検索語を渡せます。「transitive verbs」「honorific expressions」「擬音語」などで試せます。タグと英語の訳語を組み合わせるなら「transitive verbs eat」のように指定します。

```ts
import { findByMeaning, TAGS } from "@johnmorrisdotca/jisho/words";

console.log(TAGS.find((tag) => tag.id === "transitive")?.fr); // Verbe transitif
for (const word of await findByMeaning("transitive verbs eat", { limit: 5 })) {
  console.log(word.written, word.matchingSenses?.flatMap((sense) => sense.glosses));
}
```

Each word's `tags` hold the kinds of its visible senses, including broader kinds such as `verb` for a `transitive` sense. `matchingSenses` identifies which senses answered a tag search. The search keeps exact English glosses first and takes the same `mode`, `block` and `allow` options as other word searches. It fetches the index for the chosen mode only when a tag is asked for. The demo's English meaning search uses the same finder. `searchMeanings` does the same search over words you already loaded.

各単語の `tags` には、表示対象の語義の種類が入ります。`transitive` の語義には、上位の分類である `verb` も付きます。`matchingSenses` は、タグ検索に当てはまった語義を示します。英語の訳語が完全に一致するものを先に返し、ほかの単語検索と同じ `mode`、`block`、`allow` を使えます。タグを指定したときだけ、選んだモードの索引を取得します。デモの「英語の意味」検索にも同じ関数を使います。`searchMeanings` は取得済みの単語に対して同じ検索を行います。

### Romaji / ローマ字

Ask `loadWords` and `wordsOf` for `romaji: true` and a text of Latin letters is read as modified Hepburn (or Kunrei): `kami` is かみ, `gakkō` is がっこう. A macron is a long vowel, which a reading writes more than one way, so every way is looked up (`kōhī` finds コーヒー). It is off unless asked, because `CD` and `AI` are written forms too. `romajiToKana` is the conversion alone.

`loadWords` と `wordsOf` に `romaji: true` を指定すると、欧文の文字列を修正ヘボン式または訓令式のローマ字として読みます。`kami` は「かみ」、`gakkō` は「がっこう」です。マクロンは長音を表し、読みには複数の表記があるため、そのすべてを引きます（`kōhī` で「コーヒー」が見つかります）。`CD` や `AI` も単語の表記なので、指定しない限り無効です。`romajiToKana` は変換だけを行います。

```ts
import { loadWords, romajiToKana, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords(["kami", "Tōkyō"], { romaji: true });
console.log(wordsOf(words, "kami", { romaji: true })[0]?.written); // 紙
console.log(wordsOf(words, "Tōkyō", { romaji: true })[0]?.written); // 東京
console.log(romajiToKana("gakkō")); // がっこう
```

### How common a word is / どれくらいよく使う語か

Each word carries JMdict's priority tags (`news1`, `ichi1`, `spec2`, `gai1`, `nf05`…) and one `rank` made from them, lower being commoner and 100,000 for a word JMdict does not rank. A lookup already gives the commonest first; `commonestFirst` puts any list in that order.

各単語にはJMdictの優先度タグ（`news1`、`ichi1`、`spec2`、`gai1`、`nf05` など）と、それをもとにした一つの `rank` が付きます。数が小さいほどよく使う語で、JMdictに優先度がない語は100,000です。検索結果はもともとよく使う順です。`commonestFirst` は任意の単語リストをその順に並べます。

```ts
import { loadWords, wordsOf } from "@johnmorrisdotca/jisho/words";

const words = await loadWords("かみ");
console.log(wordsOf(words, "かみ").slice(0, 3).map((one) => [one.written, one.rank, one.priority.join(" ")]));
```

### A word as a sentence writes it / 活用した形の単語を引く

`findInflected` looks a text up as it is written, conjugated or not: 食べなかった finds 食べる, and says how the one comes from the other, `negative, past`. For many texts, load them with `inflected: true` and read each with `inflectedOf`; the rules alone, with no dictionary, are `deinflect` at `@johnmorrisdotca/jisho/deinflect` (about 2.3 kB gzipped). The rule table, the examples and what they print are in [A word as a sentence writes it](https://github.com/johnmorrisdotca/jisho/blob/main/docs/INFLECTED_WORDS.md).

`findInflected` は活用の有無にかかわらず、書かれた形のままで引きます。「食べなかった」から「食べる」と、そこからの変化 `negative, past`（否定・過去）が分かります。複数の文字列は `inflected: true` で取得し、各結果を `inflectedOf` で読みます。辞書なしで規則だけを使うなら、`@johnmorrisdotca/jisho/deinflect` の `deinflect` です（gzip圧縮後で約2.3 kB）。規則表、例、その出力は [活用した形の単語を引く](https://github.com/johnmorrisdotca/jisho/blob/main/docs/INFLECTED_WORDS.md) にあります。

### Read a text / テキストを読む

`readText` cuts a text into words: from each place it takes the longest stretch the dictionary has a word for, as it stands or as a conjugated form, and gives each word its `furigana`, `reading`, `meaning` and JLPT `level`; Japanese no word fits is `unknown`. `studyList(result)` and `studyListText(rows, "csv")` turn the words into a list for a spreadsheet or flashcards. The example, the pieces it fetches and how the levels are found are in [Read a text](https://github.com/johnmorrisdotca/jisho/blob/main/docs/READ_A_TEXT.md).

`readText` はテキストを単語に分けます。各位置から、そのままの形か活用形として辞書に当てはまる最長の文字列を選び、各単語のふりがな（`furigana`）、読み（`reading`）、意味（`meaning`）、JLPTレベル（`level`）を返します。単語に当てはまらない日本語は `unknown` になります。`studyList(result)` と `studyListText(rows, "csv")` は、表計算や単語カードに使えるリストにまとめます。例、取得するチャンク、レベルの調べ方は [テキストを読む](https://github.com/johnmorrisdotca/jisho/blob/main/docs/READ_A_TEXT.md) にあります。

### Leave out by mark / 印で絞り込む

Every sense carries the marks JMdict gives it: usage (`col`, `sl`, `arch`, `obs`, `uk`…), a field (`food`, `med`…) and a dialect (`ksb`…). A few small pure tools work on what a lookup returned, and apply nothing unless you call them: `hasMarks`, `withoutMarks`, `withoutWords` and `onlyWords`. `SAFE_MARKS` is the list safe mode leaves out, for reference.

各語義には、JMdictが付けた用法（`col`、`sl`、`arch`、`obs`、`uk` など）、分野（`food`、`med` など）、方言（`ksb` など）の印があります。`hasMarks`、`withoutMarks`、`withoutWords`、`onlyWords` は検索結果に使う小さな純粋関数で、呼び出すまで何も適用しません。`SAFE_MARKS` は、セーフモードで除く印を示すためのリストです。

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

よく使う単語は、gzip圧縮後で約820 kBの一つの表になっています。多くの単語を引く一方で、まれな単語は必要ないページで使えます。

```ts
import { loadCommonWords, meaningOf } from "@johnmorrisdotca/jisho/words";

const words = await loadCommonWords();
console.log(meaningOf(words, "山")); // mountain
```

### Every elementary-school kanji / 小学校で習う漢字すべて

`ELEMENTARY_GRADES` is grades 1 to 6, and `JOYO_GRADES` adds the rest of the everyday kanji.

`ELEMENTARY_GRADES` は小学校の1年生から6年生までです。`JOYO_GRADES` には残りの常用漢字も含まれます。

```ts
import { ELEMENTARY_GRADES, JOYO_GRADES, kanjiOfGrade } from "@johnmorrisdotca/jisho";
import { GRADES } from "@johnmorrisdotca/jisho/grades";

console.log(ELEMENTARY_GRADES.flatMap((grade) => kanjiOfGrade(GRADES, grade)).length); // 1026
console.log(JOYO_GRADES.flatMap((grade) => kanjiOfGrade(GRADES, grade)).length); // 2136
```

### One JLPT level / JLPTの一つのレベル

A level does not count the levels below it, and is in the order of Waller's list.

各レベルに下のレベルの漢字は含まれず、Wallerのリストの順に並びます。

```ts
import { kanjiOfLevel } from "@johnmorrisdotca/jisho";
import { JLPT } from "@johnmorrisdotca/jisho/jlpt";

console.log(kanjiOfLevel(JLPT, "N5").slice(0, 3)); // ["日", "一", "国"]
```

### The levels in a piece of text / テキストに含まれる漢字のレベル

`kanjiIn` takes the kanji out of a text, once each.

`kanjiIn` はテキストにある漢字を、一字につき一度ずつ取り出します。

```ts
import { kanjiIn, levelOf } from "@johnmorrisdotca/jisho";
import { JLPT } from "@johnmorrisdotca/jisho/jlpt";

console.log(kanjiIn("日本語を勉強します").map((one) => [one, levelOf(JLPT, one)]));
```

### Look a kanji up / 漢字を調べる

Build a `Map` once if a page looks up more than a few.

ページでいくつも漢字を調べるなら、`Map` を一度作っておきます。

```ts
import { readKanji } from "@johnmorrisdotca/jisho";
import { KANJI } from "@johnmorrisdotca/jisho/kanji";

const byKanji = new Map(readKanji(KANJI).map((one) => [one.kanji, one]));
const mountain = byKanji.get("山");
console.log(mountain?.strokes, mountain?.on, mountain?.kun, mountain?.meanings, mountain?.meaningsFr);
```

### Search by a reading or a meaning / 読みや意味で探す

A kanji, an on or kun reading, or a meaning in English or French.

漢字そのもの、音読みや訓読み、英語やフランス語の意味で検索できます。

```ts
import { readKanji, searchKanji } from "@johnmorrisdotca/jisho";
import { KANJI } from "@johnmorrisdotca/jisho/kanji";

console.log(searchKanji(readKanji(KANJI), "mountain")[0]?.kanji); // 山
```

### Warn about a look-alike / 形の似た漢字を知らせる

The score to start from, and how many to take, are yours.

点数の下限と件数は自分で決められます。

```ts
import { lookAlikes } from "@johnmorrisdotca/jisho";
import { LOOK_ALIKE } from "@johnmorrisdotca/jisho/look-alike";

console.log(lookAlikes(LOOK_ALIKE, "土", { max: 3 }));
console.log(lookAlikes(LOOK_ALIKE, "千", { atLeast: 60 }).map((one) => one.kanji));
```

### Wrong answers that look right / 正解に似た選択肢

A quiz can offer the kanji most like the right one, and fall back on the same grade when there are too few.

クイズでは、正解に最も形が似ている漢字を選択肢にして、足りないときは同じ学年の漢字で補えます。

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
