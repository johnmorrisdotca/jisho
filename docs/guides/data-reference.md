---
title: "The data / データ"
section: explanation
order: 90
description: "Dictionary rows and indexes, kanji tables, and look-alike scores. / 辞書の行と索引、漢字の表、形の似た漢字の点数を説明します。"
---

## The data / データ

### The words / 単語

JMdict's English dictionary, one row for each reading of each entry that has an English meaning: 266,672 rows. Safe mode keeps 264,701 rows, with only the senses it keeps and only the written forms that go with them, and 26,055 of those are common. A row has the reading, the written forms that go with it (the commonest first), its first four senses with their marks and glosses, and the kinds of word it is.

JMdictの英語版を使い、英語の意味がある項目の読み一つにつき1行で、全部で266,672行です。セーフモードでは264,701行が残り、対象となる語義とそれに対応する表記だけを収めます。そのうち26,055行はよく使う語です。各行には、読み、対応する表記（よく使う順）、最初の四つの語義とその印・訳語、語の種類があります。

| Field of a `Word` / `Word` のフィールド | What it is / 内容 |
| --- | --- |
| `id` | The JMdict entry number used by `loadEntry` and `loadExamples`<br>`loadEntry` と `loadExamples` が使うJMdictの項目番号です。 |
| `written` | The way to show it: the form you looked up, else the commonest form, else the reading for a word with no kanji or one usually written in kana<br>表示用の表記です。検索した表記、なければ最もよく使う表記、漢字がないか普段はかなで書く語なら読みを使います。 |
| `reading` | How it is read, in the kana JMdict writes it in<br>JMdictで使われているかなでの読みです。 |
| `forms` | Every written form, the commonest first; none for a word with no kanji<br>すべての表記がよく使う順に並びます。漢字のない語にはありません。 |
| `meaning` | Up to two senses of up to three glosses, cut at a whole gloss inside about 60 characters, the plain gloss of a sense first, made from the senses the word has<br>最大二つの語義を、それぞれ最大三つの訳語で表します。語義の基本の訳語を先に置き、約60文字に収まるよう訳語の切れ目で区切ります。その単語の語義をもとに作ります。 |
| `senses` | Its first four senses, each with its `marks` (JMdict's usage, field and dialect codes) and up to three `glosses`<br>最初の四つの語義です。それぞれに `marks`（JMdictの用法、分野、方言のコード）と、最大三つの `glosses` があります。 |
| `kinds` | Letters: g godan, i ichidan, a i-adjective, n na-adjective, s suru, k kuru<br>語の種類を表す文字です。gは五段、iは一段、aはい形容詞、nはな形容詞、sはする動詞、kは来るです。 |
| `common` | Whether JMdict marks it common: `news1`, `ichi1`, `spec1`, `spec2` or `gai1` on a form or reading<br>表記か読みに `news1`、`ichi1`、`spec1`、`spec2`、`gai1` があり、JMdictがよく使う語とみなしているかどうかです。 |
| `priority`, `rank` | The priority tags JMdict gives it (`news1`, `ichi1`, `nf05`…) and one number made from them, lower being commoner: 250 to 24,000, and 100,000 for a word with none<br>JMdictの優先度タグ（`news1`、`ichi1`、`nf05` など）と、それをもとにした一つの数です。250から24,000までで、小さいほどよく使う語です。タグがない語は100,000です。 |

A kanji written alone often has several readings, and JMdict's marks do not always put the everyday one first. For 78 jōyō kanji the reading to give first was chosen by hand for this package; the list is not taken from another dictionary. It applies only to a kanji written alone: 本 alone is ほん before もと. The common-word table also holds the chosen readings that JMdict does not mark common; there they are found by the kanji, not by the reading.

漢字一字で書く語には読みがいくつもあることが多く、JMdictの印だけでは、ふだんの読みが先にならないことがあります。常用漢字のうち78字は、先に返す読みをこのパッケージのために手作業で選びました。ほかの辞書から取ったものではありません。漢字一字だけで書いた場合にだけ適用されます。「本」一字なら、「もと」より「ほん」が先です。選んだ読みのうち、JMdictがよく使う語としていないものも、よく使う語の表に入っています。ただし、この表で見つかるのは漢字で引いた場合だけで、読みからは引けません。

From JMdict of 2026-12-24. Safe mode's rows are cut into 320 pieces by reading and 70 of an index from each written form to its readings. A piece of rows is about 74 kB (24 kB gzipped) and a piece of the index of written forms about 120 kB (29 kB gzipped). A guess in kana fetches one piece, about 25 kB gzipped; a written form fetches two, one after the other (the index, then the rows it names), about 57 kB gzipped. The common words are one table, `words-common`, of about 940 kB gzipped.

2026-12-24版のJMdictが出典です。セーフモードの行は読み別の320チャンクに、表記から読みを探す索引は70チャンクに分かれています。行のチャンクは約74 kB（gzip圧縮後は24 kB）、表記索引のチャンクは約120 kB（gzip圧縮後は29 kB）です。かなの入力では1チャンク（gzip圧縮後で約25 kB）を取得します。表記で引くと索引、次にそこに示された行の順に2チャンク（gzip圧縮後で約57 kB）を取得します。よく使う語は一つの表 `words-common` にあり、gzip圧縮後で約940 kBです。

The indexes that find words by meaning and by kanji are pieces of their own: 173 of English terms (twenty words with each term, as [Find by meaning](find-by-meaning.md) says) and 50 of kanji (the commonest sixty words with each), each about 16 kB gzipped, and 6 and 7 more for what safe mode leaves out. What they cost, measured on 2026-11-03: `findByMeaning("water")` fetches 8 files, about 180 kB gzipped, in three steps one after another (the index's manifest, its piece, then the rows); `wordsWithKanji("山")` 9 files, about 210 kB. A server keeps what it fetched in memory, up to 64 pieces. A word JMdict ranks is found by every term of every gloss it keeps; a word it does not rank, which is most of the dictionary, by the terms of its first gloss. A plain lookup by reading never fetches them.

意味と漢字から探すための索引は別のチャンクに分かれています。英語の検索語は173チャンクで、[意味から単語を探す](find-by-meaning.md) にあるとおり検索語一つにつき20語です。漢字は50チャンクで、一字につきよく使う語を60語収めています。それぞれgzip圧縮後で約16 kBで、セーフモードで除く語にはさらに6チャンクと7チャンクがあります。2026-11-03の計測では、`findByMeaning("water")` は8ファイルを、索引の目録、該当する索引チャンク、辞書の行の順に取得し、gzip圧縮後で約180 kBです。`wordsWithKanji("山")` は9ファイルで、約210 kBです。サーバーは取得したチャンクを64個までメモリーに保持します。JMdictで優先度が付いている単語は、残った訳語すべてに含まれる語から探せます。辞書の大部分を占める優先度のない単語は、最初の訳語に含まれる語からだけ探せます。読みで引く通常の検索では、これらの索引は取得しません。

What safe mode leaves out is in pieces of its own: 1,971 rows of words with no sense left, the senses it leaves out, and the written forms and readings that only such a sense gives. They are 8 pieces of about 19 kB gzipped by reading, one of the written-form index, a manifest for them and, for the common words, `words-common-extra`. `mode: "unfiltered"` fetches the pieces that hold the keys a lookup asks for, besides the others; a safe lookup never does.

セーフモードで除くデータは別のチャンクにあります。語義が一つも残らない単語の1,971行、除いた語義、それらの語義だけに当てはまる表記と読みです。読み別に、gzip圧縮後で約19 kBのチャンクが8個あり、表記索引のチャンクが1個、目録が1個、よく使う語には `words-common-extra` があります。`mode: "unfiltered"` では通常のチャンクに加え、検索で指定したキーが入っているチャンクを取得します。セーフモードの検索では取得しません。

A guess in kana finds a word whichever kana it is typed in, and the table reaches every kana reading of 3, 4 and 5 kana that Kotoba's Gomoji lists take as a guess, so a player can be shown what each one means. A reading JMdict marks irregular or outdated is kept so that this holds, behind the regular ones, and is never called common.

かなの入力は、ひらがなでもカタカナでも単語が見つかります。表には、KotobaのGomojiのリストで答えに使える3、4、5文字のかなの読みがすべて入っているので、プレイヤーにそれぞれの意味を表示できます。そのため、JMdictが不規則、または古いとする読みも、通常の読みの後に残しています。よく使う語としては扱いません。

### The school grades / 学年

| Grade / 学年 | Kanji / 漢字数 | What it is / 内容 |
| --- | --- | --- |
| 1 | 80 | Elementary school, first year<br>小学校1年生です。 |
| 2 | 160 | Second year<br>2年生です。 |
| 3 | 200 | Third year<br>3年生です。 |
| 4 | 202 | Fourth year<br>4年生です。 |
| 5 | 193 | Fifth year<br>5年生です。 |
| 6 | 191 | Sixth year<br>6年生です。 |
| 8 | 1,110 | The rest of the jōyō kanji, taught in secondary school<br>残りの常用漢字です。中等教育で習います。 |
| 9 | 651 | Kanji allowed in names (jinmeiyō)<br>人名に使える漢字（人名用漢字）です。 |
| 10 | 212 | Name variants of jōyō kanji<br>人名に使える常用漢字の異体字です。 |

From KANJIDIC2 of 2026-10-31. There is no grade 7. Grade 10 includes compatibility characters that look like a common kanji and are another code point.

2026-10-31のKANJIDIC2が出典です。学年7はありません。学年10には、よく使う漢字と形が似ていて、コードポイントが異なる互換文字も含まれます。

### The JLPT levels / JLPTレベル

| Level / レベル | Kanji / 漢字数 |
| --- | --- |
| N5 | 79 |
| N4 | 166 |
| N3 | 367 |
| N2 | 367 |
| N1 | 1,232 |

From Jonathan Waller's [JLPT Resources](http://www.tanos.co.uk/jlpt/), under CC BY. The test itself has published no list of kanji since its five levels began in 2010, so these lists are one person's reconstruction, and a level says which list holds a kanji, not what the test will ask. Each is every kanji of that list and not the levels below it, and all 2,211 have a school grade. Of the 2,136 jōyō kanji, 172 are on no list.

Jonathan Wallerの [JLPT Resources](http://www.tanos.co.uk/jlpt/) が出典で、CC BYです。試験が2010年に現在の五つのレベルになって以来、試験自体は漢字一覧を公開していません。そのため、このリストは個人が再構成したものです。レベルは漢字がどのリストにあるかを示しており、試験に何が出るかを示すものではありません。各レベルにはそのリストの漢字がすべて入り、下のレベルの漢字は含みません。全2,211字に学年が付いています。常用漢字2,136字のうち172字はどのリストにもありません。

### The table / 漢字の表

2,999 rows, one for every kanji with a school grade, read by `readKanji`:

学年が付いた漢字1字につき1行あり、全部で2,999行です。`readKanji` で読み取ります。

| Field / フィールド | What it is / 内容 |
| --- | --- |
| `kanji` | The character<br>漢字そのものです。 |
| `strokes` | How many strokes it is written in<br>漢字を書くのに必要な画数です。 |
| `grade` | Its school grade<br>学年です。 |
| `level` | Its JLPT level, or `null` when no list holds it<br>JLPTレベルです。どのリストにもなければ `null` です。 |
| `frequency` | Its rank among the 2,500 commonest in newspapers, or `null`<br>新聞でよく使う2,500字の中での順位です。順位がなければ `null` です。 |
| `on`, `kun` | Its readings: a dot in a kun reading marks where the okurigana begins<br>読みです。訓読みのドットは送り仮名が始まる位置を示します。 |
| `meanings`, `meaningsFr` | Its meanings in English and in French; KANJIDIC2 has no French for 939 of them, and no meaning for 25 of grades 9 and 10<br>英語とフランス語の意味です。KANJIDIC2では939字にフランス語の意味がなく、学年9と10のうち25字には意味がありません。 |

### The look-alike pairs / 形の似た漢字の組

10,093 pairs, each scored out of 100. 7,211 are from Lars Yencken's [kanji confusion datasets](https://lars.yencken.org/datasets/kanji-confusion/), under CC BY 3.0: by how few stroke edits separate two kanji, and by the parts they share. They cover only the 1,945 jōyō kanji of before 2010, so 2,882 more are scored by shape, from the stroke paths of [KanjiVG](https://kanjivg.tagaini.net) (CC BY-SA 3.0): for newer kanji, and pairs such as 己/巳 and 崎/埼. `lookAlikes` answers from 70 by default.

10,093組あり、それぞれ100点満点で点数を付けています。7,211組はLars Yenckenの [漢字混同データセット](https://lars.yencken.org/datasets/kanji-confusion/) のもので、CC BY 3.0です。二つの漢字を何画変えれば同じになるかと、共通する構成要素で点数を付けています。2010年より前の常用漢字1,945字だけが対象なので、新しい漢字や「己/巳」「崎/埼」のような組について、[KanjiVG](https://kanjivg.tagaini.net)（CC BY-SA 3.0）の画の軌跡から、形をもとに2,882組を追加で採点しています。`lookAlikes` は初期値では70点以上を返します。

Each kanji keeps its ten nearest, so an empty answer proves nothing. None is added by hand: see [how the pairs are measured](https://johnmorrisdotca.github.io/jisho/docs/guides/look-alike.html).

各漢字には最も形が近い10字を残しているので、検索結果が空でも形が似た字がないとは限りません。組を手で追加することはありません。[点数の付け方](https://johnmorrisdotca.github.io/jisho/docs/guides/look-alike.html)をご覧ください。
