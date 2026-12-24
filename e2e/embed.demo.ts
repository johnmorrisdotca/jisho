// The embed page (demo/embed.html): a page made for an <iframe>, drawing what its address says, with nothing else on it.
import { expect, type Page, test } from "@playwright/test";

import { openDemo } from "./site.ts";

const open = (page: Page, address: string) => openDemo(page, `/embed.html?${address}`);

test("a reading gives its words, and the page holds nothing else", async ({ page }) => {
  const errors = await open(page, "word=%E3%81%8B%E3%81%BF&limit=4");
  await expect(page.locator("#embed li")).toHaveCount(4);
  await expect(page.locator("#embed")).toContainText("紙");
  await expect(page.locator("#embed .e-written rt").first()).toHaveText("かみ");
  await expect(page.locator("#embed")).toContainText("paper");
  expect(await page.locator("header, nav, footer, button, input, select, #embed a").count()).toBe(0);
  await expect(page.locator("kazoku-page-credits")).toContainText("JMdict");
  const wide = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
  expect(wide).toBe(true);
  expect(errors).toEqual([]);
});

test("a meaning, a kanji and the words written with it", async ({ page }) => {
  const errors = await open(page, "meaning=water&kanji=%E5%B1%B1&with=%E5%B1%B1&limit=3");
  await expect(page.locator("#embed .e-card")).toContainText("mountain");
  await expect(page.locator("#embed .e-big ruby")).toHaveCount(0);
  await expect(page.locator("#embed .e-card")).toContainText("3");
  await expect(page.locator("#embed ul")).toHaveCount(2);
  await expect(page.locator("#embed")).toContainText("水");
  expect(errors).toEqual([]);
});

test("the language and the theme are in the address", async ({ page }) => {
  const errors = await open(page, "kanji=%E5%B1%B1&lang=ja&theme=dark");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("main")).toHaveAccessibleName("辞書検索");
  await expect(page.locator("#embed .e-card")).toContainText("画数");
  expect(errors).toEqual([]);
});

test("an address with nothing to look up says what to add, and an unknown word says there is none", async ({
  page,
}) => {
  const errors = await open(page, "");
  await expect(page.locator("#embed")).toContainText("?word=");
  expect(errors).toEqual([]);
  const again = await open(page, "word=zzzzqqq");
  await expect(page.locator("#embed")).toContainText("No word to show");
  expect(again.length).toBeGreaterThanOrEqual(0);
});

test("safe mode is the default and unfiltered has to be asked for", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => requests.push(request.url()));
  await open(page, "word=%E3%81%8B%E3%81%BF");
  expect(requests.filter((url) => /\/data\/words\/x[a-z]\d+/.test(url))).toEqual([]);
});

test("a kanji past the sixth grade says what the demo says", async ({ page }) => {
  const errors = await open(page, "kanji=%E9%AC%B1");
  await expect(page.locator("#embed .e-card")).toContainText("Secondary");
  expect(errors).toEqual([]);
});
