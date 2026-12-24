---
title: "API and limits / APIと制限"
section: explanation
order: 91
description: "Entry points, function calls, and the limits of the data and searches. / エントリポイント、関数の呼び出し方、データや検索の制限を説明します。"
---

## API / APIリファレンス

| Entry point / エントリポイント | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/jisho` | The types and the functions that read the tables. No data<br>型と、表を読む関数です。データは含みません。 |
| `@johnmorrisdotca/jisho/deinflect` | `deinflect`: the dictionary forms a conjugated word could come from, and the path. No data, no fetch<br>`deinflect` は活用した単語の元になりうる辞書形と、そこからの変化を返します。データは含まず、取得も行いません。 |
| `@johnmorrisdotca/jisho/entries` | `loadEntry`, `readEntry` and `referenceOf`: complete JMdict entries<br>`loadEntry`、`readEntry`、`referenceOf` はJMdictの完全な項目を扱います。 |
| `@johnmorrisdotca/jisho/examples` | `loadExamples`, `readExamples`, `exampleCredit` and `furiganaOfExample`: Tatoeba examples linked to JMdict senses<br>`loadExamples`、`readExamples`、`exampleCredit`、`furiganaOfExample` は、JMdictの語義に結び付いたTatoebaの例文を扱います。 |
| `@johnmorrisdotca/jisho/grades` | `GRADES`: each school grade's kanji<br>`GRADES` は学年ごとの漢字です。 |
| `@johnmorrisdotca/jisho/jlpt` | `JLPT`: each level's kanji<br>`JLPT` はレベルごとの漢字です。 |
| `@johnmorrisdotca/jisho/kanji` | `KANJI`: the table, read with `readKanji`<br>`KANJI` は漢字の表で、`readKanji` で読みます。 |
| `@johnmorrisdotca/jisho/look-alike` | `LOOK_ALIKE`: the pairs, read with `lookAlikes`<br>`LOOK_ALIKE` は形の似た漢字の組で、`lookAlikes` で読みます。 |
| `@johnmorrisdotca/jisho/strokes` | `loadStrokes`, `loadAllStrokes`, `strokesOf`, `strokeOrderSvg`, `pathPoints` and `findByDrawing`: stroke order and search by drawing<br>`loadStrokes`、`loadAllStrokes`、`strokesOf`、`strokeOrderSvg`、`pathPoints`、`findByDrawing` は筆順と手書き検索を扱います。 |
| `@johnmorrisdotca/jisho/words` | `loadWords`, `loadCommonWords`, `wordsOf`, `findByMeaning`, `wordsWithKanji`, `findInflected`, `readText` and `romajiToKana`: the words, in pieces fetched as needed<br>`loadWords`、`loadCommonWords`、`wordsOf`、`findByMeaning`、`wordsWithKanji`、`findInflected`、`readText`、`romajiToKana` は、必要なチャンクだけを取得する単語データを扱います。 |
| `@johnmorrisdotca/jisho/words-common` | `COMMON_WORDS`: the 26,055 common words that safe mode keeps, read with `readCommonWords`<br>`COMMON_WORDS` はセーフモードで残る、よく使う26,055語で、`readCommonWords` で読みます。 |
| `@johnmorrisdotca/jisho/words-common-extra` | `COMMON_EXTRA`: what to add to them to have every common word, for unfiltered mode<br>`COMMON_EXTRA` は、フィルターなしでよく使う語をすべてそろえるために追加する分です。 |

### The calls to learn first / 最初に覚える関数

| Call / 呼び出し方 | What it does / できること |
| --- | --- |
| `gradeOf(GRADES, kanji)`, `kanjiOfGrade(GRADES, grade)` | The grade of a kanji, and the kanji of a grade<br>漢字の学年と、ある学年で習う漢字を調べます。 |
| `levelOf(JLPT, kanji)`, `kanjiOfLevel(JLPT, level)` | The level of a kanji, and the kanji of a level<br>漢字のレベルと、あるレベルの漢字を調べます。 |
| `readKanji(KANJI)` | The table as plain rows<br>表を通常の行として読み出します。 |
| `searchKanji(rows, text)` | The rows that hold a kanji, reading or meaning<br>漢字、読み、意味に当てはまる行を探します。 |
| `lookAlikes(LOOK_ALIKE, kanji, { atLeast, max })` | The kanji most like one kanji<br>ある漢字に最も形が似ている漢字を探します。 |
| `kanjiIn(text)` | The kanji in a piece of text, once each<br>テキストにある漢字を一字につき一度ずつ取り出します。 |
| `loadWords(texts, { mode, block, allow, previous, romaji, inflected })` | Fetches what JMdict holds for the texts (and, for `inflected`, for the forms they could come from), and nothing else<br>指定した文字列についてJMdictにあるものだけを取得します。`inflected` の場合は、元になりうる形も取得します。 |
| `wordsOf(words, text, { romaji })`, `meaningOf(words, text)` | The words for a reading or a written form, commonest first (for a written form, those usually written so before those rarely), and the meaning of the first or null<br>読みや表記に該当する単語をよく使う順に返します。表記で引く場合は、ふつうその表記で書く単語が先です。先頭の意味を調べると、該当なしなら `null` になります。 |
| `findByMeaning(text, { limit, mode, block, allow })` | The commonest words whose English meaning holds the whole word or phrase<br>英語の意味に検索した語や句を丸ごと含む単語を、よく使う順に返します。 |
| `wordsWithKanji(kanji, { limit, mode, block, allow })`, `kanjiOfWord(word, table)` | The commonest words written with a kanji, and the entries of the kanji table for the kanji in a word<br>ある漢字を含む単語をよく使う順に返します。また、単語に含まれる漢字を、漢字の表の項目に結び付けます。 |
| `findInflected(text, { mode, block, allow, romaji })`, `inflectedOf(words, text)` | The words for a conjugated text with the path from the dictionary form (`negative, past`), fetching, and from words loaded with `inflected: true`<br>活用した形に当てはまる単語と辞書形からの変化（`negative, past` など）を返します。その場で取得する方法と、`inflected: true` で取得済みの単語から読む方法があります。 |
| `readText(text, { mode, block, allow })` | A text cut into words by the longest match, each with furigana, reading, meaning, JLPT level and kanji grades, and the stretches no word fits<br>最長一致でテキストを単語に分け、それぞれのふりがな、読み、意味、JLPTレベル、漢字の学年を示します。単語に該当しない部分も返します。 |
| `studyList(result, { kanjiOnly })`, `studyListText(rows, "csv" or "tsv")` | The words of a text that was read, once each, as rows, and as text to copy or save<br>読んだテキストの単語を一語につき一度ずつ、行や、コピー・保存できるテキストにします。 |
| `furiganaOf(written, reading)`, `furiganaOfSurface(surface, base, reading)` | Which kana read which kanji of a word, and of a conjugated form of it<br>単語や活用形について、どの漢字をどのかなで読むかを示します。 |
| `deinflect(text)` | The dictionary forms a conjugated text could come from, from the endings alone: no data, no fetch<br>活用した文字列の語尾だけを使って、元になりうる辞書形を求めます。データは含まず、取得も行いません。 |
| `searchMeanings(words, text)` | The same search over words already loaded, such as the common table, with nothing fetched<br>よく使う語の表など、取得済みの単語だけを対象に、何も取得せず同じ検索を行います。 |
| `romajiToKana(text)`, `kanaFromRomaji(text)` | Romaji as hiragana, and every way a long vowel can read<br>ローマ字をひらがなにし、長音の読み方をすべて求めます。 |
| `normalizeText(text)` | A text made plain: NFKC, spaces, invisible characters and the long vowel mark<br>NFKC、空白、見えない文字、長音符を扱い、文字列を整えます。 |
| `commonestFirst(words)`, `priorityTags(stored)`, `rankOfTags(tags)` | Words in order of rank, and the tags and rank of a stored priority<br>単語を順位順に並べ、保存された優先度のタグと順位を求めます。 |
| `loadCommonWords({ mode, block, allow })` | The common words in one table, for many lookups<br>多くの単語を引けるよう、よく使う語を一つの表にまとめて取得します。 |
| `hasMarks`, `withoutMarks`, `withoutWords`, `onlyWords` | Small pure tools on what a lookup returned: apply nothing unless called<br>検索結果に使える小さな純粋関数です。呼び出すまで何も適用しません。 |

## Limits / 制限

- Meanings are English only, from JMdict_e. A word's `meaning` is short: two senses at most, cut at about 60 characters, to show beside a word. `loadEntry` has the whole entry. Version 2.11.0 is about 27.7 MB to download (it was 13.8 MB before the entries, the examples and the strokes), of which the entries are 9.7 MB, the examples 2.9 MB and the strokes 2.2 MB, each fetched only when asked for.
  単語の意味はJMdict_eの英語のみです。単語の隣に表示する短い `meaning` は、最大二つの語義を約60文字で区切ったものです。`loadEntry` で完全な項目を取得できます。バージョン2.11.0のダウンロード量は約27.7 MBです（完全な項目、例文、筆順が加わる前は13.8 MBでした）。このうち完全な項目は9.7 MB、例文は2.9 MB、筆順は2.2 MBで、それぞれ指定したときだけ取得します。
- Safe mode keeps what it leaves out in pieces of their own, fetched only unfiltered, so it never reaches a browser that did not ask. The pieces are in the package, so anybody who installs it or asks for them can read them. Safe mode uses both JMdict's marks and the English gloss rule [described in the README](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#safe-by-default-unfiltered-when-asked--指定がなければセーフモード指定すればフィルターなし). JMdict's marks are its own and are not complete, and the gloss rule is narrow: a sense neither catches is in safe mode, and a consumer that needs more brings its own `block` list, which Jisho does not supply.
  セーフモードで除くデータは専用のチャンクに入り、フィルターなしのときだけ取得するので、要求していないブラウザーには届きません。パッケージには含まれているので、インストールした人やファイルを要求した人は読めます。セーフモードでは、JMdictの印と、[README で説明した](https://github.com/johnmorrisdotca/jisho/blob/main/README.md#safe-by-default-unfiltered-when-asked--指定がなければセーフモード指定すればフィルターなし)英訳のルールの両方を使います。印はJMdictが付けたもので、すべてを網羅しているわけではありません。英訳のルールの範囲も狭いので、どちらにも当てはまらない語義は残ります。さらに除きたい場合は、自分で `block` リストを用意します。Jishoにはそのリストはありません。
- Options are checked: `block` and `allow` must be lists of texts and `mode` must be `"safe"` or `"unfiltered"`; anything else throws a `TypeError` before anything is fetched, rather than turning the filter off.
  オプションは検証されます。`block` と `allow` は文字列のリストで、`mode` は `"safe"` または `"unfiltered"` でなければなりません。ほかの値を指定してもフィルターは解除されず、何も取得する前に `TypeError` が発生します。
- `wordsOf` and `loadWords` are exact: 食べた finds nothing, 食べる does. `findInflected` reads conjugated forms: godan, ichidan, する (and a noun with する), 来る, い and な adjectives, in the polite, negative, past, te, conditional, volitional, potential, passive, causative, want-to, looks-like, too-much, easy-to and hard-to forms, and the helper verbs a te-form leads (ている, てしまう, ておく, てみる, ていく, てくる, てくれる, てあげる, てもらう), and their chains. It also reads plain imperatives (書け, 食べろ, 来い; `readText` leaves them out, as the text around a word is needed to tell them from a stem and a particle), 〜ず, 〜ずに and 〜ぬ, and the irregular ます forms of five verbs, including いらっしゃいます. Prohibitions like 食べるな, honorific constructions such as お読みになる, 〜なければならない as a whole, a noun with だ and the stem alone (食べ) are outside its coverage. A な adjective needs its dictionary form (静かだった finds 静か); 愛する-type verbs that conjugate their own way (愛さない) are found only as godan 愛す. The rules are tested on a golden set of 395 forms written from the conjugation rules, and no native reader has checked it yet. The text is made plain first, but a typo finds nothing.
  `wordsOf` と `loadWords` は入力と完全に一致する形を探すので、「食べた」は見つからず「食べる」は見つかります。`findInflected` は、五段・一段動詞、する（名詞＋するを含む）、来る、い形容詞、な形容詞の活用形を読みます。丁寧、否定、過去、て形、条件、意志、可能、受け身、使役、たい、そう、すぎる、やすい、にくい形と、て形に続く補助動詞（ている、てしまう、ておく、てみる、ていく、てくる、てくれる、てあげる、てもらう）、それらの組み合わせに対応します。命令形（書け、食べろ、来い）、〜ず、〜ずに、〜ぬと、「いらっしゃいます」など五つの動詞の不規則なます形にも対応します。`readText` では、語幹に助詞が続く場合と区別するのに前後の文が必要なため、命令形は扱いません。「食べるな」などの禁止、「お読みになる」などの敬語表現、「〜なければならない」全体、名詞＋だ、語幹だけの形（食べ）には対応しません。な形容詞には辞書形が必要です（「静かだった」からは「静か」が見つかります）。「愛する」のように独自の活用をする語（愛さない）は、五段の「愛す」としてのみ見つかります。規則は活用の規則をもとに書いた395例のテスト用正解データで確認していますが、母語話者の確認はまだ受けていません。テキストは先に整えますが、入力を間違えると何も見つかりません。
- The English search finds a word by whole words of its glosses, from an index of twenty words for each term (up to ten whose gloss is exactly it, then the commonest that hold it): a very common term (`go`, `water`) reaches only those twenty, and a word JMdict does not rank is found by its first gloss alone. It has no stemming (`walking` does not find "walk").
  英語の検索では、訳語の中にある語全体で単語を探します。検索語一つにつき20語の索引を使い、訳語が完全に一致する語を最大10語、その後に検索語を含むよく使う語を入れています。「go」や「water」のようによく使う検索語でも、見つかるのはその20語だけです。JMdictに優先度がない単語は、最初の訳語からだけ探せます。語幹への変換は行いません（`walking` で「walk」は見つかりません）。
- A process keeps the pieces it has read, at most 64 at a time; the one asked for longest ago is let go. Looking up every piece once took a process from 49 MB to 266 MB before this limit.
  プロセスは読み込んだチャンクを一度に64個まで保持し、最後に使ってから最も時間がたったものを手放します。この上限を設ける前は、全チャンクを一度ずつ引くと、プロセスの使用量が49 MBから266 MBに増えました。
- The dictionary is about 50 MB in all, and 15.2 MB gzipped as one bundle. A server that bundles `words` carries it, and a bundler that follows every piece carries all of it; see [Look words up](https://johnmorrisdotca.github.io/jisho/docs/guides/words.html).
  辞書全体で約50 MB、一つにまとめてgzip圧縮すると15.2 MBです。`words` をバンドルするサーバーや、全チャンクをたどるバンドラーにはすべてが含まれます。[単語を引く](https://johnmorrisdotca.github.io/jisho/docs/guides/words.html) をご覧ください。
- 2,999 kanji: those with a school grade in KANJIDIC2. Rarer kanji have no row.
  KANJIDIC2で学年が付いている2,999字が対象です。よりまれな漢字の行はありません。
- The JLPT levels are one person's lists, not the test's.
  JLPTレベルは個人のリストに基づき、試験の公式リストではありません。
- Each kanji keeps its ten nearest look-alikes: 9 of the 196 added in 2010 have none.
  各漢字には最も形が近い10字を残しています。2010年に追加された196字のうち9字には、形の似た漢字が登録されていません。
- No meanings in Japanese: KANJIDIC2 has none. English for almost all, French for two in three.
  KANJIDIC2に日本語の意味がないので、日本語の意味はありません。英語の意味はほぼすべてに、フランス語の意味は約3分の2の漢字にあります。
- Stroke order is KanjiVG's, for 2,967 of the 2,999 kanji (32 old forms have none), and the search by drawing needs the right strokes in the right order. No radicals: [Bushu](https://github.com/johnmorrisdotca/bushu) has the parts. No pitch accent.
  KanjiVGの筆順データがあるのは2,999字のうち2,967字で、旧字体32字にはありません。手書き検索には、正しい画を正しい順で書く必要があります。部首は含まれません。漢字の構成要素は [Bushu](https://github.com/johnmorrisdotca/bushu) にあります。ピッチアクセントも含まれません。
- `suggestWords` covers the 26,055 common words, by reading, one slip away; it is not a spell checker for text, and not for kanji.
  `suggestWords` は、よく使う26,055語の中から、読みが一か所の入力ミスで異なる候補を探します。文章や漢字の誤りを直す機能ではありません。
- `readText` takes the longest word, not the best reading of a sentence: it has no grammar, so a rare word that happens to be longer can win, a name is not found or is cut into small words, and a word with several readings gets the commonest one JMdict ranks, which for one kanji can be the wrong one (本 is もと before ほん; the card lists the others). In safe mode a word the mode leaves out is not found, so its text is listed as not found. It reads up to 5,000 characters and is not a tool for books; a page of text fetches tens of pieces. The levels are those of the kanji, not of the word.
  `readText` が選ぶのは最も長い単語で、文に一番合う読みではありません。文法を見ないので、たまたま長いまれな語が選ばれたり、人名が見つからなかったり、短い単語に分けられたりします。読みが複数ある単語にはJMdictの優先度で最もよく使う読みが付き、一字の漢字では合わない場合があります（「本」は「ほん」より「もと」が先で、ほかの読みはカードに出ます）。セーフモードで除かれる単語は見つからず、その文字列は未検出として表示されます。最大5,000文字までで、本を読むための機能ではありません。1ページ分のテキストで数十チャンクを取得します。レベルは単語ではなく漢字のものです。
