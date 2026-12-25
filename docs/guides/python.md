---
title: "Python"
section: how-to
order: 35
description: "Use Jisho from Python: an offline JMdict dictionary and kanji with JLPT and school grades, with no dependencies."
---

## Install

```sh
pip install jisho-data   # Python 3.10 and later
```

Import it as `jisho_data`. There are no dependencies, and one wheel of about 14 MB serves Linux, macOS and Windows. It is not one of the other projects called jisho, and it has no connection with jisho.org.

## Use it

```text
import jisho_data

print(jisho_data.words_of("かみ")[0].meaning)
print(jisho_data.words_of("tegami", romaji=True)[0].written)
print(jisho_data.find_by_meaning("paper")[0].written)
print(jisho_data.words_with_kanji("紙")[0].written)
print(jisho_data.kanji_entry("紙").kun)
```

Function names are snake_case, words and kanji are frozen dataclasses, and nothing is asynchronous: there is no `loadWords` step.

## Differences from the JavaScript package

`words_of` does what `loadWords` and `wordsOf` do together. An unknown `mode` raises `ValueError`. The data tables are not arguments: `gradeOf(GRADES, kanji)` is `grade_of(kanji)`. Example sentences, stroke order, look-alike kanji, the sentence reader, furigana, the full entries, the common-word table and suggestions stay in JavaScript.

The comparison with jamdict and the data's licences are in [python/README.md](https://github.com/johnmorrisdotca/jisho/tree/main/python#readme).
