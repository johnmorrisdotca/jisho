// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's shared header and footer,
// with the family's stylesheet, Jisho's own, the page's script and the compiled library beside it.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

import { buildFamilyParts, familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_SCRIPT,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageTitle } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import site from "../docs/site.json" with { type: "json" };
import pkg from "../package.json" with { type: "json" };
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "jisho";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='70' font-size='60' text-anchor='middle' fill='white'%3E%E8%BE%9E%3C/text%3E%3C/svg%3E";

const uses = [
  `import { findByMeaning, findInflected, loadWords, readText, wordsOf, wordsWithKanji } from "@johnmorrisdotca/jisho/words";`,
  `wordsOf(await loadWords("かみ"), "かみ")  // 紙, 神, 髪… with a meaning each; about 25 kB is fetched`,
  `(await findInflected("食べなかった"))[0]  // 食べる, with the path negative, past`,
  `await readText("私は食べなかった")  // the words of a text, with furigana, meaning and levels; studyList(result) takes them away`,
  `await findByMeaning("water")  // 水 and the commonest words whose meaning holds water`,
  `await wordsWithKanji("山")  // 山, 火山, 登山… the commonest words written with 山`,
  `import { gradeOf, kanjiOfLevel, lookAlikes, readKanji } from "@johnmorrisdotca/jisho";`,
  `gradeOf(GRADES, "語")  // 2, with GRADES from "@johnmorrisdotca/jisho/grades"`,
  `kanjiOfLevel(JLPT, "N5")  // the 79 kanji of N5, with JLPT from "@johnmorrisdotca/jisho/jlpt"`,
  `readKanji(KANJI)  // 2,999 rows, with KANJI from "@johnmorrisdotca/jisho/kanji"`,
  `lookAlikes(LOOK_ALIKE, "土")  // 士 and the rest, with LOOK_ALIKE from "@johnmorrisdotca/jisho/look-alike"`,
];
const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** What the family's card shows, for a reader who cannot see it (the README's top picture says the same). */
const ALT = "Jisho: the word cards for かみ, which is 紙 paper, 神 god and 髪 hair.";

const FRAME_TEXTS = {
  en: {
    name: "Jisho 辞書",
    what: "Japanese words and kanji",
    description:
      "Look Japanese words up by reading, written form, English meaning or a kanji in them, and read the school grades, JLPT levels, readings, meanings and look-alike pairs of 2,999 kanji, in a typed package with no dependencies.",
  },
};

// The page is demo/index.html; each <!-- family:key --> in it is replaced by the text below.
const pageParts = {
  head: familyHead({
    id,
    title: pageTitle(FRAME_TEXTS.en),
    description: FRAME_TEXTS.en.description,
    ogTitle: "Jisho Japanese word and kanji data",
    ogDescription:
      "Type a reading or a word and see what it means, or choose a school grade or a JLPT level and read each kanji.",
  }),
  thumbnail: thumbnailHead(pkg, { alt: ALT }),
  icon: ICON,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  uses: uses.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join("\n          "),
  footer: familyFooter({ id, credits: site.credits.en, creditsJa: site.credits.ja, creditsHref: site.credits.href }),
  script: `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`,
};
const page = withFamilyTabs(
  readFileSync("demo/index.html", "utf8").replace(
    /<!-- ?family:([A-Za-z]+) ?-->/g,
    (whole, key: keyof typeof pageParts) => pageParts[key] ?? whole,
  ),
  { id },
);
const embedPage = readFileSync("demo/embed.html", "utf8").replace(
  "<!--frame:credits-->",
  pageCreditsHtml(
    {
      en: "Words from JMdict, kanji from KANJIDIC2 (EDRDG, CC BY-SA 4.0); JLPT levels from Jonathan Waller (CC BY).",
      ja: "単語はJMdict、漢字はKANJIDIC2（EDRDG、CC BY-SA 4.0）。JLPTレベルはJonathan Waller（CC BY）。",
    },
    { embed: true, href: site.credits.href },
  ),
);
rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", {
  recursive: true,
  filter: (path) => !path.endsWith(".ts") && !path.endsWith("jisho-theme.css"),
});
// The docs generator also copies the built theme, so all of Jisho's pages get the contrast adjustment.
writeFileSync(
  "site/family.css",
  `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n${readFileSync("demo/jisho-theme.css", "utf8")}`,
);
cpSync("dist", "site/dist", { recursive: true });
writeFileSync("site/index.html", page);
writeFileSync("site/embed.html", embedPage);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The family header's parts, as one small module for every page of the site (the demo, the embed page, the API reference and the docs).
await buildFamilyParts("site");
// The embed page's credit line is the only part of the family's it draws.
await build({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/kazoku-page-frame.js",
  bundle: true,
  format: "esm",
  minify: true,
  logLevel: "silent",
});
// Bundle the embed panel and the shared ruby renderer beside the demo's scripts.
await build({
  entryPoints: ["demo/panel.ts", "demo/ruby.js"],
  outdir: "site",
  allowOverwrite: true,
  bundle: true,
  format: "esm",
  minify: true,
  alias: { "@johnmorrisdotca/jisho": "./dist/index.js" },
  external: ["./dist/*"],
  logLevel: "silent",
});
// Keep the code helper available as JavaScript at the same address.
await build({
  entryPoints: ["demo/embed-code.ts"],
  outfile: "site/embed-code.js",
  format: "esm",
  logLevel: "silent",
});
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");
