---
title: "活用した形の単語を引く"
section: how-to
order: 3
description: "「食べなかった」から「食べる」を、「否定→過去」という道すじ付きで見つけます。組み込みの規則、語の種類の確認、対応する形と対応しない形を説明します。"
---

## 文に書かれた形のままの単語

文の中では、動詞や形容詞は活用した形で書かれます。たとえば「食べなかった」「高くて」「勉強していた」です。辞書に載っているのは「食べる」「高い」「勉強」です。`findInflected`は、書かれたとおりの文字列と、そのもとになりうる辞書形のすべてを引き、両者がどうつながるかを答えます。

```ts
import {findInflected} from "@johnmorrisdotca/jisho/words";
for (const text of ["食べなかった","高くて","勉強していた"]){
  const [found]=await findInflected(text);
  console.log(text,found?.word.written,found?.path.join(", "));
}
```

`path`は、辞書形からその文字列を作るために行った変化を、内側から順に並べたものです。「食べなかった」は、「食べる」を否定にして（食べない）、さらに過去にした形です。辞書にそのまま載っている語は`path`が空で、先頭に来ます。

## しくみ

規則の表（数十個のひな形から作ります）が、学習者と同じように、外側の語尾から1つずつ外していきます。「食べなかった」は「食べない」の過去で、「食べない」は「食べる」の否定です。この段階では、実在しない形（「食べなかう」など）も候補に出ます。そこで辞書が、その候補がどの種類の語でなければならないかを使って確かめます。`Word`の`kinds`は、JMdictがその語を五段（`g`）、一段（`i`）、い形容詞（`a`）、な形容詞（`n`）、する動詞（`s`）、来る（`k`）のどれとしているかを示します。そのため、「取った」は五段動詞の「取る」であり、一段の「取る」ではありません。

規則は通信なしで動き、gzip圧縮後で約2.3 kBです。ほかの辞書を使うページのために、単独のエントリポイントにもなっています。

```ts
import {deinflect} from "@johnmorrisdotca/jisho/deinflect";
console.log(deinflect("食べなかった").filter((one)=>one.base==="食べる"));
```

## たくさんの文字列をまとめて

文字列を`inflected: true`付きで読み込むと、それぞれのもとになりうる辞書形も読み込まれます。結果は`inflectedOf`で読みます。待ち時間はありません。`inflected: true`なしで読み込んだ文字列を渡すと、「辞書に無い」と答えるのではなく、エラーになります。

```ts
import {inflectedOf,loadWords} from "@johnmorrisdotca/jisho/words";
const words=await loadWords(["見ませんでした","書いている"],{inflected:true});
console.log(inflectedOf(words,"見ませんでした")[0]?.path);
console.log(inflectedOf(words,"書いている")[0]?.word.written);
```

`inflectedOf`は、よく使う語の表（`loadCommonWords`）に対しても、追加の読み込みなしで使えます。

## かかる量

ふつうの検索は、gzip圧縮後で約25 kBのピースを1つか2つ取得します。候補の文字列ごとに検索が必要ですが、1つの語の候補はほとんど同じ1〜2個のピースに入るので、活用した文字列は、ふつうの検索より数ピース多いだけです。語尾に合う規則がない文字列は、ふつうの検索と同じ量で済みます。

## 対応している形

- 五段動詞、一段動詞、する（「勉強した」は「勉強」、「愛した」は「愛する」）、来る（漢字とかな）。
- い形容詞と、「だ」「です」「ではない」などを伴うな形容詞（「静かだった」は「静か」）。
- 丁寧（ます）、否定、過去、て形、条件（ばとたら）、意志、たり、可能、受け身、使役、使役受け身。
- 命令形（書け、食べろ、食べよ、しろ、せよ、来い）。`findInflected`だけが対応し、`readText`は読みません。前後の文がないと、五段動詞の語幹にえ段のかなが付いた形がすべて命令形になってしまうためです（「のレ」が「のる」になる）。[国立国語研究所の日本語文型バンク](https://www2.ninjal.ac.jp/bunkeibank/about.html)、[コーパスのアノテーション解説](https://www2.ninjal.ac.jp/npcmj/wp-content/uploads/2022/03/02_annotation.pdf#page=9)、[国際交流基金の命令表現の解説](https://www.jpf.go.jp/j/project/japanese/teach/tsushin/grammar/201603.html)
- 「〜ず」「〜ずに」「〜ぬ」を使った否定形（読まず、せずに、変わらぬ）。[国際交流基金の「Vず（に）」](https://www.kyozai.jpf.go.jp/kyozai/material/BMA00030/ja/render.do)、[『まるごと』中級1 トピック6](https://marugoto.jpf.go.jp/assets/docs/teacher/resource/intermediate1/intermediate1_teaching_topic.pdf#page=107)
- 「いらっしゃる」「おっしゃる」「なさる」「くださる」「ござる」の不規則なます形。「いらっしゃいます」は「いらっしゃる」として見つかり、道すじは`polite`（丁寧）です。[東京外国語大学の「敬語」](https://www.coelang.tufs.ac.jp/mt/ja/gmod/contents_m/explanation/092.html)、[「やりもらい」](https://www.coelang.tufs.ac.jp/mt/ja/gmod/courses/c01/lesson22/step1/explanation/085.html)、[国際交流基金の「ございます」](https://www.kyozai.jpf.go.jp/kyozai/material/BMA00093/ja/render.do)
- たい、そう、すぎる、やすい、にくい、ながら、なさい。
- て形のあとに来る補助の動詞：ている、てしまう（ちゃう）、ておく（とく）、てみる、ていく、てくる、てくれる、てあげる、てもらう、てください。
- これらの組み合わせ：「食べさせられたくなかった」は「食べる」の使役、受け身、たい、否定、過去です。

## 対応していない形

- 禁止形（食べるな）、「お読みになる」などの敬語表現、「〜なければならない」全体。
- 語幹だけの形（食べ）。
- 「だ」を伴う名詞（学生だった）。JMdictが印を付けているのはな形容詞で、名詞には付いていないため、読めるのはな形容詞だけです。
- 「愛する」のように独自の活用をする語（愛さない）。これはJMdictにも載っている五段の「愛す」として見つかります。
- 打ち間違いは、何も見つかりません。

規則は、395個の形のゴールデンセット（各形に辞書形、種類、道すじを付けたもの）で確かめています。これは、プログラムの出力ではなく、活用の規則から書き起こしたものです。母語話者による確認はまだ受けておらず、各項目にもそう書いてあります。
これとは別に、上記の資料に掲載されている用例でも検索結果を確かめています。

## 関連

- [単語を引く](words.md)：これらの土台になる検索、セーフモードとフィルターなし、自分のリスト。
- [困ったときと質問](troubleshooting.md)
