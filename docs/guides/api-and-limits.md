---
title: "API and limits / APIと制限"
section: explanation
order: 91
description: "Entry points, function calls, and the limits of the data and searches. / エントリポイント、関数の呼び出し方、データや検索の制限を説明します。"
---

## API / APIリファレンス

| Entry point | What it holds |
| --- | --- |
| `@johnmorrisdotca/jisho` | The types and the functions that read the tables. No data |
| `@johnmorrisdotca/jisho/deinflect` | `deinflect`: the dictionary forms a conjugated word could come from, and the path. No data, no fetch |
| `@johnmorrisdotca/jisho/entries` | `loadEntry`, `readEntry` and `referenceOf`: complete JMdict entries |
| `@johnmorrisdotca/jisho/examples` | `loadExamples`, `readExamples`, `exampleCredit` and `furiganaOfExample`: Tatoeba examples linked to JMdict senses |
| `@johnmorrisdotca/jisho/grades` | `GRADES`: each school grade's kanji |
| `@johnmorrisdotca/jisho/jlpt` | `JLPT`: each level's kanji |
| `@johnmorrisdotca/jisho/kanji` | `KANJI`: the table, read with `readKanji` |
| `@johnmorrisdotca/jisho/look-alike` | `LOOK_ALIKE`: the pairs, read with `lookAlikes` |
| `@johnmorrisdotca/jisho/strokes` | `loadStrokes`, `loadAllStrokes`, `strokesOf`, `strokeOrderSvg`, `pathPoints` and `findByDrawing`: stroke order and search by drawing |
| `@johnmorrisdotca/jisho/words` | `loadWords`, `loadCommonWords`, `wordsOf`, `findByMeaning`, `wordsWithKanji`, `findInflected`, `readText` and `romajiToKana`: the words, in pieces fetched as needed |
| `@johnmorrisdotca/jisho/words-common` | `COMMON_WORDS`: the 26,014 common words that safe mode keeps, read with `readCommonWords` |
| `@johnmorrisdotca/jisho/words-common-extra` | `COMMON_EXTRA`: what to add to them to have every common word, for unfiltered mode |

### The calls to learn first / 最初に覚える関数

| Call | What it does |
| --- | --- |
| `gradeOf(GRADES, kanji)`, `kanjiOfGrade(GRADES, grade)` | The grade of a kanji, and the kanji of a grade |
| `levelOf(JLPT, kanji)`, `kanjiOfLevel(JLPT, level)` | The level of a kanji, and the kanji of a level |
| `readKanji(KANJI)` | The table as plain rows |
| `searchKanji(rows, text)` | The rows that hold a kanji, reading or meaning |
| `lookAlikes(LOOK_ALIKE, kanji, { atLeast, max })` | The kanji most like one kanji |
| `kanjiIn(text)` | The kanji in a piece of text, once each |
| `loadWords(texts, { mode, block, allow, previous, romaji, inflected })` | Fetches what JMdict holds for the texts (and, for `inflected`, for the forms they could come from), and nothing else |
| `wordsOf(words, text, { romaji })`, `meaningOf(words, text)` | The words for a reading or a written form, commonest first, and the meaning of the first or null |
| `findByMeaning(text, { limit, mode, block, allow })` | The commonest words whose English meaning holds the whole word or phrase |
| `wordsWithKanji(kanji, { limit, mode, block, allow })`, `kanjiOfWord(word, table)` | The commonest words written with a kanji, and the entries of the kanji table for the kanji in a word |
| `findInflected(text, { mode, block, allow, romaji })`, `inflectedOf(words, text)` | The words for a conjugated text with the path from the dictionary form (`negative, past`), fetching, and from words loaded with `inflected: true` |
| `readText(text, { mode, block, allow })` | A text cut into words by the longest match, each with furigana, reading, meaning, JLPT level and kanji grades, and the stretches no word fits |
| `studyList(result, { kanjiOnly })`, `studyListText(rows, "csv" or "tsv")` | The words of a text that was read, once each, as rows, and as text to copy or save |
| `furiganaOf(written, reading)`, `furiganaOfSurface(surface, base, reading)` | Which kana read which kanji of a word, and of a conjugated form of it |
| `deinflect(text)` | The dictionary forms a conjugated text could come from, from the endings alone: no data, no fetch |
| `searchMeanings(words, text)` | The same search over words already loaded, such as the common table, with nothing fetched |
| `romajiToKana(text)`, `kanaFromRomaji(text)` | Romaji as hiragana, and every way a long vowel can read |
| `normalizeText(text)` | A text made plain: NFKC, spaces, invisible characters and the long vowel mark |
| `commonestFirst(words)`, `priorityTags(stored)`, `rankOfTags(tags)` | Words in order of rank, and the tags and rank of a stored priority |
| `loadCommonWords({ mode, block, allow })` | The common words in one table, for many lookups |
| `hasMarks`, `withoutMarks`, `withoutWords`, `onlyWords` | Small pure tools on what a lookup returned: apply nothing unless called |

## Limits / 制限

- Meanings are English only, from JMdict_e. A word's `meaning` is short: two senses at most, cut at about 60 characters, to show beside a word. `loadEntry` has the whole entry. Version 2.11.0 is about 27.7 MB to download (it was 13.8 MB before the entries, the examples and the strokes), of which the entries are 9.7 MB, the examples 2.9 MB and the strokes 2.2 MB, each fetched only when asked for.
- Safe mode keeps what it leaves out in pieces of their own, fetched only unfiltered, so it never reaches a browser that did not ask. The pieces are in the package, so anybody who installs it or asks for them can read them. Safe mode uses both JMdict's marks and the English gloss rule described above. JMdict's marks are its own and are not complete, and the gloss rule is narrow: a sense neither catches is in safe mode, and a consumer that needs more brings its own `block` list, which Jisho does not supply.
- Options are checked: `block` and `allow` must be lists of texts and `mode` must be `"safe"` or `"unfiltered"`; anything else throws a `TypeError` before anything is fetched, rather than turning the filter off.
- `wordsOf` and `loadWords` are exact: 食べた finds nothing, 食べる does. `findInflected` reads conjugated forms: godan, ichidan, する (and a noun with する), 来る, い and な adjectives, in the polite, negative, past, te, conditional, volitional, potential, passive, causative, want-to, looks-like, too-much, easy-to and hard-to forms, and the helper verbs a te-form leads (ている, てしまう, ておく, てみる, ていく, てくる, てくれる, てあげる, てもらう), and their chains. It also reads plain imperatives (書け, 食べろ, 来い; `readText` leaves them out, as the text around a word is needed to tell them from a stem and a particle), 〜ず, 〜ずに and 〜ぬ, and the irregular ます forms of five verbs, including いらっしゃいます. Prohibitions like 食べるな, honorific constructions such as お読みになる, 〜なければならない as a whole, a noun with だ and the stem alone (食べ) are outside its coverage. A な adjective needs its dictionary form (静かだった finds 静か); 愛する-type verbs that conjugate their own way (愛さない) are found only as godan 愛す. The rules are tested on a golden set of 395 forms written from the conjugation rules, and no native reader has checked it yet. The text is made plain first, but a typo finds nothing.
- The English search finds a word by whole words of its glosses, from an index of twenty words for each term (up to ten whose gloss is exactly it, then the commonest that hold it): a very common term (`go`, `water`) reaches only those twenty, and a word JMdict does not rank is found by its first gloss alone. It has no stemming (`walking` does not find "walk").
- A process keeps the pieces it has read, at most 64 at a time; the one asked for longest ago is let go. Looking up every piece once took a process from 49 MB to 266 MB before this limit.
- The dictionary is about 50 MB in all, and 15.2 MB gzipped as one bundle. A server that bundles `words` carries it, and a bundler that follows every piece carries all of it; see [Look words up](https://johnmorrisdotca.github.io/jisho/docs/guides/words.html).
- 2,999 kanji: those with a school grade in KANJIDIC2. Rarer kanji have no row.
- The JLPT levels are one person's lists, not the test's.
- Each kanji keeps its ten nearest look-alikes: 9 of the 196 added in 2010 have none.
- No meanings in Japanese: KANJIDIC2 has none. English for almost all, French for two in three.
- Stroke order is KanjiVG's, for 2,967 of the 2,999 kanji (32 old forms have none), and the search by drawing needs the right strokes in the right order. No radicals: [Bushu](https://github.com/johnmorrisdotca/bushu) has the parts. No pitch accent.
- `suggestWords` covers the 26,014 common words, by reading, one slip away; it is not a spell checker for text, and not for kanji.
- `readText` takes the longest word, not the best reading of a sentence: it has no grammar, so a rare word that happens to be longer can win, a name is not found or is cut into small words, and a word with several readings gets the commonest one JMdict ranks, which for one kanji can be the wrong one (本 is もと before ほん; the card lists the others). In safe mode a word the mode leaves out is not found, so its text is listed as not found. It reads up to 5,000 characters and is not a tool for books; a page of text fetches tens of pieces. The levels are those of the kanji, not of the word.
