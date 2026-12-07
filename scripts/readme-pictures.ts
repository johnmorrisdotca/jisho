// Takes the pictures the README shows, from the built demo in `site/`: `pnpm screenshots:readme` (builds the demo, then runs this).
// The family's standard is in johnmorrisdotca/.github (README-STANDARD.md); the shared part is readme-pictures-lib.mjs.
// The list and the kanji are chosen by address, and the page says when it is ready, so each run takes the same pictures.
import { takePictures } from "./readme-pictures-lib.mjs";

const READY = 'html[data-ready="true"]';
const address = (list: string, kanji: string, lang = "en") =>
  `/?lang=${lang}&help=off&list=${list}&kanji=${encodeURIComponent(kanji)}`;

// `node scripts/readme-pictures.ts words-conjugated` takes only the subjects named; the other pictures are left as they are.
const only = process.argv.length > 2 ? process.argv.slice(2) : undefined;

await takePictures({
  only,
  shots: [
    { subject: "hero", views: ["desk", "phone"], url: address("N5", "日"), height: 780, ready: READY },
    // Each list is a grid: a school year, and a level of the JLPT.
    { subject: "school-grade", views: ["desk"], url: address("g2", "語"), ready: READY, target: ".jisho-board" },
    // N3 holds 367 kanji and the grid scrolls: the window ends after ten whole rows, so no row is cut through.
    {
      subject: "jlpt-level",
      views: ["desk"],
      url: address("N3", "政"),
      ready: READY,
      target: ".jisho-board",
      async prepare(page) {
        await page.locator(".jisho-grid").evaluate((grid) => {
          const buttons = [...grid.querySelectorAll("button")];
          const first = buttons[0].getBoundingClientRect().top;
          const second = buttons
            .find((button) => button.getBoundingClientRect().top > first + 1)!
            .getBoundingClientRect().top;
          grid.style.maxHeight = `${(second - first) * 10}px`;
        });
      },
    },
    // One kanji in full.
    { subject: "kanji-card", views: ["desk"], url: address("g1", "山"), ready: READY, target: "#card" },
    // 土 and what it can be mistaken for.
    { subject: "look-alike", views: ["desk"], url: address("g1", "土"), ready: READY, target: "#card" },
    // A word by its reading: かみ is paper, god and hair.
    {
      subject: "words",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&word=%E3%81%8B%E3%81%BF",
      ready: '[data-testid="word-item"]',
      target: "#words-view",
    },
    // A conjugated word found by its dictionary form: 食べなかった is 食べる, negative, past.
    {
      subject: "words-conjugated",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&word=%E9%A3%9F%E3%81%B9%E3%81%AA%E3%81%8B%E3%81%A3%E3%81%9F",
      ready: '[data-testid="word-item"]',
      target: "#words-view",
    },
    // A text cut into words, with furigana, the card of the first word, and the study list beside it.
    {
      subject: "reader",
      views: ["desk"],
      url: "/?lang=en&help=off&view=reader&text=%E6%98%A8%E6%97%A5%E3%80%81%E5%8F%8B%E9%81%94%E3%81%A8%E5%AD%A6%E6%A0%A1%E3%81%AB%E8%A1%8C%E3%81%8D%E3%81%BE%E3%81%97%E3%81%9F%E3%80%82%E4%BB%8A%E6%97%A5%E3%81%AF%E3%81%84%E3%81%84%E5%A4%A9%E6%B0%97%E3%81%A7%E3%81%99%E3%81%AD%E3%80%82",
      ready: '[data-testid="token"]',
      target: ".jisho-reader",
    },
    // The words found by their English meaning: water is 水.
    {
      subject: "words-meaning",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&by=meaning&word=water",
      ready: '[data-testid="word-item"]',
      target: "#words-view",
    },
    // The words written with a kanji, each leading to its kanji.
    {
      subject: "words-kanji",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&by=kanji&word=%E5%B1%B1",
      ready: '[data-testid="word-item"]',
      target: "#words-view",
    },
    // The page made for an iframe: the words read かみ, and the card of 山, and nothing else.
    {
      subject: "embed",
      views: ["desk"],
      url: "/embed.html?lang=en&word=%E3%81%8B%E3%81%BF&limit=3&kanji=%E5%B1%B1",
      ready: READY,
      target: "#embed",
    },
    // The whole entry of 犬 beside the list, with the sentences that show its sense.
    {
      subject: "entry",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&word=%E7%8A%AC&entry=%E7%8A%AC",
      ready: '[data-testid="entry-example"]',
      target: "#words-view",
    },
    // The whole entry of a word with many senses and cross-references: あつい.
    {
      subject: "entry-senses",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&word=%E3%81%82%E3%81%A4%E3%81%84&entry=%E7%86%B1%E3%81%84",
      ready: '[data-testid="entry-sense"]',
      target: "#entry-card",
    },
    // The stroke order of 語, written out, on the kanji's card.
    {
      subject: "strokes",
      views: ["desk"],
      url: "/?lang=en&help=off&list=g2&kanji=%E8%AA%9E&view=kanji",
      ready: '[data-testid="strokes-picture"] svg',
      target: "#card",
    },
    // A kanji drawn on the pad, and the kanji nearest to it.
    {
      subject: "draw",
      views: ["desk"],
      url: "/?lang=en&help=off&list=g1",
      ready: READY,
      target: ".setup",
      async prepare(page) {
        await page.locator('[data-testid="draw-toggle"]').click();
        const box = (await page.locator('[data-testid="draw-canvas"]').boundingBox())!;
        const at = (x: number, y: number): [number, number] => [box.x + box.width * x, box.y + box.height * y];
        // 日, in the order it is written: the left side, the top and right side with the middle bar, then the bottom.
        for (const stroke of [
          [
            [0.3, 0.2],
            [0.3, 0.8],
          ],
          [
            [0.3, 0.2],
            [0.7, 0.2],
            [0.7, 0.8],
          ],
          [
            [0.3, 0.5],
            [0.7, 0.5],
          ],
          [
            [0.3, 0.8],
            [0.7, 0.8],
          ],
        ]) {
          const [first, ...rest] = stroke.map(([x, y]) => at(x, y));
          await page.mouse.move(first[0], first[1]);
          await page.mouse.down();
          for (const [x, y] of rest) await page.mouse.move(x, y, { steps: 8 });
          await page.mouse.up();
        }
        await page.locator('[data-testid="draw-result"]').first().waitFor();
      },
    },
    // A typo that found nothing, and the words it may have meant.
    {
      subject: "suggest",
      views: ["desk"],
      url: "/?lang=en&help=off&view=words&word=arigatuo",
      ready: '[data-testid="suggestion"]',
      target: "#words-view",
    },
    // A search by meaning.
    {
      subject: "search",
      views: ["desk"],
      url: address("g1", "山"),
      ready: READY,
      target: ".jisho-board",
      async prepare(page) {
        await page.locator("#search").fill("water");
      },
    },
  ],
  // The family's thumbnail, dark thumbnail and icon (scripts/family-thumbnail.mjs): the first three words the demo finds
  // for かみ (paper, god and hair), as its word cards; the icon is the kanji card's 山 alone.
  thumbnail: {
    url: "/?lang=en&help=off&view=words&word=%E3%81%8B%E3%81%BF",
    ready: READY,
    target: "#word-list",
    label: "Jisho 辞書",
    async prepare(page, { icon }) {
      if (icon) return;
      await page.locator('[data-testid="word-item"]').first().waitFor();
      await page.locator("#word-list").evaluate((list) => {
        for (const item of [...list.children].slice(3)) item.remove();
        list.style.setProperty("display", "flex", "important");
        list.style.setProperty("width", "max-content", "important");
        for (const item of list.querySelectorAll<HTMLElement>(":scope > *"))
          item.style.setProperty("width", "236px", "important");
      });
    },
    icon: {
      url: address("g1", "山"),
      target: "#card .jisho-big",
      // The glyph drawn large in the page, so the icon is not a small one blown up.
      prepare: (page) =>
        page.locator("#card .jisho-big").evaluate((big) => big.style.setProperty("font-size", "360px", "important")),
    },
  },
});
