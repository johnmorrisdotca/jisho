---
title: "The data / データ"
section: explanation
order: 90
description: "Dictionary rows and indexes, kanji tables, and look-alike scores. / 辞書の行と索引、漢字の表、形の似た漢字の点数を説明します。"
---

## The data / データ

### The words / 単語

JMdict's English dictionary, one row for each reading of each entry that has an English meaning: 265,958 rows. Safe mode keeps 263,987 rows, with only the senses it keeps and only the written forms that go with them, and 26,014 of those are common. A row has the reading, the written forms that go with it (the commonest first), its first four senses with their marks and glosses, and the kinds of word it is.

| Field of a `Word` | What it is |
| --- | --- |
| `id` | The JMdict entry number used by `loadEntry` and `loadExamples` |
| `written` | The way to show it: the form you looked up, else the commonest form, else the reading for a word with no kanji or one usually written in kana |
| `reading` | How it is read, in the kana JMdict writes it in |
| `forms` | Every written form, the commonest first; none for a word with no kanji |
| `meaning` | Up to two senses of up to three glosses, cut at a whole gloss inside about 60 characters, the plain gloss of a sense first, made from the senses the word has |
| `senses` | Its first four senses, each with its `marks` (JMdict's usage, field and dialect codes) and up to three `glosses` |
| `kinds` | Letters: g godan, i ichidan, a i-adjective, n na-adjective, s suru, k kuru |
| `common` | Whether JMdict marks it common: `news1`, `ichi1`, `spec1`, `spec2` or `gai1` on a form or reading |
| `priority`, `rank` | The priority tags JMdict gives it (`news1`, `ichi1`, `nf05`…) and one number made from them, lower being commoner: 250 to 24,000, and 100,000 for a word with none |

From JMdict of 2026-11-04. Safe mode's rows are cut into 316 pieces by reading and 70 of an index from each written form to its readings. A piece of rows is about 74 kB (24 kB gzipped) and a piece of the index of written forms about 120 kB (29 kB gzipped). A guess in kana fetches one piece, about 25 kB gzipped; a written form fetches two, one after the other (the index, then the rows it names), about 57 kB gzipped. The common words are one table, `words-common`, of about 820 kB gzipped.

The indexes that find words by meaning and by kanji are pieces of their own: 172 of English terms (twenty words with each term, as [Find by meaning](find-by-meaning.md) says) and 50 of kanji (the commonest sixty words with each), each about 16 kB gzipped, and 12 and 7 more for what safe mode leaves out. What they cost, measured on 2026-11-03: `findByMeaning("water")` fetches 8 files, about 180 kB gzipped, in three steps one after another (the index's manifest, its piece, then the rows); `wordsWithKanji("山")` 9 files, about 210 kB. A server keeps what it fetched in memory, up to 64 pieces. A word JMdict ranks is found by every term of every gloss it keeps; a word it does not rank, which is most of the dictionary, by the terms of its first gloss. A plain lookup by reading never fetches them.

What safe mode leaves out is in pieces of its own: 1,971 rows of words with no sense left, the senses it leaves out, and the written forms and readings that only such a sense gives. They are 13 pieces of about 21 kB gzipped by reading, one of the written-form index, a manifest for them and, for the common words, `words-common-extra`. `mode: "unfiltered"` fetches the pieces that hold the keys a lookup asks for, besides the others; a safe lookup never does.

A guess in kana finds a word whichever kana it is typed in, and the table reaches every kana reading of 3, 4 and 5 kana that Kotoba's Gomoji lists take as a guess, so a player can be shown what each one means. A reading JMdict marks irregular or outdated is kept so that this holds, behind the regular ones, and is never called common.

### The school grades / 学年

| Grade | Kanji | What it is |
| --- | --- | --- |
| 1 | 80 | Elementary school, first year |
| 2 | 160 | Second year |
| 3 | 200 | Third year |
| 4 | 202 | Fourth year |
| 5 | 193 | Fifth year |
| 6 | 191 | Sixth year |
| 8 | 1,110 | The rest of the jōyō kanji, taught in secondary school |
| 9 | 651 | Kanji allowed in names (jinmeiyō) |
| 10 | 212 | Name variants of jōyō kanji |

From KANJIDIC2 of 2026-10-31. There is no grade 7. Grade 10 includes compatibility characters that look like a common kanji and are another code point.

### The JLPT levels / JLPTレベル

| Level | Kanji |
| --- | --- |
| N5 | 79 |
| N4 | 166 |
| N3 | 367 |
| N2 | 367 |
| N1 | 1,232 |

From Jonathan Waller's [JLPT Resources](http://www.tanos.co.uk/jlpt/), under CC BY. The test itself has published no list of kanji since its five levels began in 2010, so these lists are one person's reconstruction, and a level says which list holds a kanji, not what the test will ask. Each is every kanji of that list and not the levels below it, and all 2,211 have a school grade. Of the 2,136 jōyō kanji, 172 are on no list.

### The table / 漢字の表

2,999 rows, one for every kanji with a school grade, read by `readKanji`:

| Field | What it is |
| --- | --- |
| `kanji` | The character |
| `strokes` | How many strokes it is written in |
| `grade` | Its school grade |
| `level` | Its JLPT level, or `null` when no list holds it |
| `frequency` | Its rank among the 2,500 commonest in newspapers, or `null` |
| `on`, `kun` | Its readings: a dot in a kun reading marks where the okurigana begins |
| `meanings`, `meaningsFr` | Its meanings in English and in French; KANJIDIC2 has no French for 939 of them, and no meaning for 25 of grades 9 and 10 |

### The look-alike pairs / 形の似た漢字の組

10,093 pairs, each scored out of 100. 7,211 are from Lars Yencken's [kanji confusion datasets](https://lars.yencken.org/datasets/kanji-confusion/), under CC BY 3.0: by how few stroke edits separate two kanji, and by the parts they share. They cover only the 1,945 jōyō kanji of before 2010, so 2,882 more are scored by shape, from the stroke paths of [KanjiVG](https://kanjivg.tagaini.net) (CC BY-SA 3.0): for newer kanji, and pairs such as 己/巳 and 崎/埼. `lookAlikes` answers from 70 by default.

Each kanji keeps its ten nearest, so an empty answer proves nothing. None is added by hand: see [how the pairs are measured](https://johnmorrisdotca.github.io/jisho/docs/guides/look-alike.html).
