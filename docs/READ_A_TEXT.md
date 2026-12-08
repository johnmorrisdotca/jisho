# Read a text

`readText` cuts a text into words. From each place it takes the longest stretch the dictionary has a word for, as it stands or as a conjugated form (<span lang="ja"><ruby>食<rt>た</rt></ruby>べなかった</span> comes from <span lang="ja"><ruby>食<rt>た</rt></ruby>べる</span>). It looks ahead one word to split <span lang="ja"><ruby>今日<rt>きょう</rt></ruby>はいい<ruby>天気<rt>てんき</rt></ruby></span> into <span lang="ja"><ruby>今日<rt>きょう</rt></ruby></span>, は and <span lang="ja">いい<ruby>天気<rt>てんき</rt></ruby></span>. The competing split puts はい together and leaves い天気. Each word has its `furigana` (the kanji with the kana that read them), its `reading` in hiragana, its `meaning`, the hardest JLPT `level` among its kanji and each kanji's grade and level. Japanese that no word fits is `unknown` and is listed; spaces, punctuation, Latin letters and digits are kept as `other`. It fetches Jisho's own pieces as the text needs them, about 25 kB gzipped each: a first sentence of fifteen characters took about 30 of them, and the next text reuses what is already fetched.

<span lang="ja"><ruby>私<rt>わたし</rt></ruby>は<ruby>寿司<rt>すし</rt></ruby>を<ruby>食<rt>た</rt></ruby>べなかった。</span>

```ts
import { readText, studyList, studyListText } from "@johnmorrisdotca/jisho/words";

const result = await readText("私は寿司を食べなかった。");
console.log(result.tokens.map((token) => token.text)); // ["私", "は", "寿司", "を", "食べなかった", "。"]
const token = result.tokens[4];
console.log(token?.furigana, token?.form, token?.path); // 食 (た) べなかった, 食べる, ["negative", "past"]
console.log(result.unknown); // []
console.log(studyListText(studyList(result), "csv").split("\n")[1]); // 私,わたし,"I, me",N4,6,1,私
```

`studyList(result)` gives each word once, in order, with how often it came and the form it first came in; `studyListText(rows, "csv")` has a header and quotes what needs it, and `"tsv"` has tabs and no header, to paste into a spreadsheet or import into a flashcard program. Jisho has JLPT levels for kanji and none for words, so a word's level is that of its hardest kanji, and null for a word with no kanji.
