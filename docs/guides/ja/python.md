---
title: "Python"
section: how-to
order: 35
description: "PythonでJishoを使う方法です。オフラインのJMdict辞書と、JLPTのレベルと学年が分かる漢字データが使えます。依存パッケージはありません。"
---

## インストール

```sh
pip install jisho-data   # Python 3.10以降
```

インポートする名前は`jisho_data`です。依存パッケージはありません。約14 MBのwheelファイル1つで、Linux、macOS、Windowsのどれでも使えます。jishoという名前のほかのプロジェクトとは別のもので、jisho.orgとも関係ありません。

## 使い方

```text
import jisho_data

print(jisho_data.words_of("かみ")[0].meaning)
print(jisho_data.words_of("tegami", romaji=True)[0].written)
print(jisho_data.find_by_meaning("paper")[0].written)
print(jisho_data.words_with_kanji("紙")[0].written)
print(jisho_data.kanji_entry("紙").kun)
```

関数の名前はスネークケースです。単語と漢字のデータは、変更できない（frozenの）dataclassです。非同期の処理はないので、`loadWords`のような読み込みの手順は不要です。

## JavaScript版との違い

`words_of`は、`loadWords`と`wordsOf`を1つにしたものです。不明な`mode`を指定すると`ValueError`が発生します。データの表を引数に渡す必要はありません。`gradeOf(GRADES, kanji)`に当たるのは`grade_of(kanji)`です。例文、書き順、形の似た漢字、文章の読み取り、ふりがな、完全な項目、よく使う単語の表、入力ミスの候補は、JavaScript版にだけあります。

jamdictとの比較とデータのライセンスは[python/README.md](https://github.com/johnmorrisdotca/jisho/tree/main/python#readme)（英語と日本語）をご覧ください。
