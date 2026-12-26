# Jisho 辞書

```python
import jisho_data

for word in jisho_data.words_of("かみ")[:3]:
    print(word.written, word.meaning)  # 紙 paper, 神 god, deity ...
print(jisho_data.find_by_meaning("paper")[0].written)  # 紙
print(jisho_data.words_with_kanji("紙")[1].written)  # 手紙
```

A Japanese dictionary that works offline: words from JMdict, looked up by reading, written form, English meaning or a kanji in them, and 2,999 kanji with readings, meanings, school grades and JLPT levels. No dependencies.

オフラインで使える日本語辞書です。JMdictの単語を、読み、表記、英語の意味、含まれる漢字から調べられます。2,999字の漢字の読み、意味、学年、JLPTのレベルも入っています。依存パッケージはありません。

```sh
pip install jisho-data   # Python 3.10+
```

Install `jisho-data` and import `jisho_data`. It is the Python version of the npm package [`@johnmorrisdotca/jisho`](https://github.com/johnmorrisdotca/jisho). It is not one of the other projects called jisho, and it has no connection with the website jisho.org.

インストールする名前は`jisho-data`、インポートする名前は`jisho_data`です。このパッケージは、npmパッケージ[`@johnmorrisdotca/jisho`](https://github.com/johnmorrisdotca/jisho)のPython版です。jishoという名前のほかのプロジェクトとは別のもので、ウェブサイトのjisho.orgとも関係ありません。

## Looking up words / 単語を調べる

`words_of` takes a reading or a written form, and with `romaji=True` also Latin letters. The most usual word comes first. The dictionary is kept in small parts inside the package, and a lookup reads only the parts it needs.

`words_of`には読みか表記を渡します。`romaji=True`を指定すると、ローマ字でも調べられます。よく使われる単語が先に並びます。辞書はパッケージの中で小さく分けてあり、必要な部分だけを読み込みます。

```python
import jisho_data

word = jisho_data.words_of("tegami", romaji=True)[0]
print(word.written, word.reading, word.common)
for sense in word.senses:
    print(sense.tags, sense.glosses)
print(jisho_data.meaning_of("勉強"))
```

## Safe by default / 指定がなければセーフモード

Vulgar, X-rated, sensitive and derogatory senses are left out unless you ask for them with `mode="unfiltered"`. `block` and `allow` take your own lists of words.

下品、性的、配慮が必要、侮辱的とされる語義は、`mode="unfiltered"`を指定しない限り除かれます。`block`と`allow`には、自分で用意した単語のリストを渡せます。

## Kanji / 漢字

```python
import jisho_data

kami = jisho_data.kanji_entry("紙")
print(kami.strokes, kami.grade, kami.level, kami.on, kami.kun)
print([k.kanji for k in jisho_data.search_kanji("かみ")][:5])
print(jisho_data.kanji_of_grade(1)[:5], jisho_data.level_of("紙"))
```

## What is left out / 含まれないもの

The package is about 14 MB. Example sentences, stroke order, look-alike kanji, the sentence reader, furigana and the full entries with every note and cross-reference are in the JavaScript package only. For the dictionary forms of conjugated words, see [hikidashi](https://pypi.org/project/hikidashi/).

パッケージは約14 MBです。例文、書き順、形の似た漢字、文章の読み取り、ふりがな、注記や相互参照まで含む完全な項目は、JavaScript版にだけあります。活用した単語の辞書形を調べるには[hikidashi](https://pypi.org/project/hikidashi/)をお使いください。

## Compared with jamdict / jamdict との比較

[jamdict](https://github.com/neocl/jamdict) 0.1a11.post2 with jamdict-data 1.5 is another offline JMdict in Python. Both were asked the same questions on Python 3.13 on an Apple silicon Mac, 2026-12-25. The script is [compare/compare.py](https://github.com/johnmorrisdotca/jisho/blob/main/python/compare/compare.py).

[jamdict](https://github.com/neocl/jamdict) 0.1a11.post2とjamdict-data 1.5も、オフラインでJMdictを使えるPythonのライブラリです。2026年12月25日に、Appleシリコン搭載のMac上のPython 3.13で、両方に同じ問い合わせをしました。スクリプトは[compare/compare.py](https://github.com/johnmorrisdotca/jisho/blob/main/python/compare/compare.py)です。

| | Jisho 0.1.0 | jamdict |
|---|---:|---:|
| 2,000 written forms taken from jamdict, found / jamdictから取り出した表記2,000件のうち、見つかった数 | 1,902 | 2,000 |
| Names of people and places (JMnedict) / 人名と地名（JMnedict） | no / なし | yes / あり |
| Search with wildcards / ワイルドカード検索 | no / なし | yes / あり |
| Usual word for 20 English words, first / 英単語20語のうち、定番の日本語が1番目に出た数 | 11 | 2 |
| The same, in the first five / 同じく、上位5件に入った数 | 19 | 9 |
| Lookups a second / 1秒あたりの単語検索数 | 510 | 40 |
| English searches a second / 1秒あたりの英語からの検索数 | 100 | 10 |
| Import to first answer / インポートから最初の結果まで | 0.04 s | 0.07 s |
| Installed size / インストール後のサイズ | 14 MB | 326 MB |
| Safe mode / セーフモード | yes / あり | no / なし |
| JLPT levels and school grades / JLPTのレベルと学年 | yes / あり | school grades and old JLPT levels / 学年と旧JLPTの級 |

For proper names, wildcards or every last form, use jamdict.

人名や地名、ワイルドカード検索、すべての表記が必要な場合はjamdictをお使いください。

## Licences / ライセンス

The code is MIT. The dictionary data is from JMdict and KANJIDIC2, the property of the [Electronic Dictionary Research and Development Group](https://www.edrdg.org/), used under CC BY-SA 4.0 and the Group's conditions; a page that shows the words must acknowledge them. The JLPT levels are [Jonathan Waller's lists](http://www.tanos.co.uk/jlpt/), under CC BY. `NOTICE.md` in the package says what each asks of you. The words are those of the JMdict release named by `jisho_data.release()`.

コードはMITライセンスです。辞書データは[電子辞書研究開発グループ](https://www.edrdg.org/)（EDRDG）のJMdictとKANJIDIC2で、CC BY-SA 4.0と同グループの条件に従って利用しています。単語を表示するページには出典の明記が必要です。JLPTのレベルは[Jonathan Waller氏のリスト](http://www.tanos.co.uk/jlpt/)によるもので、ライセンスはCC BYです。それぞれの条件は、パッケージに含まれる`NOTICE.md`をご覧ください。単語データの元になったJMdictの版は、`jisho_data.release()`で確認できます。
