// The full entry of a word in the demo: its card beside the list, in the address, safe by default, and a cross-reference that looks the word up.
import { expect, type Page, test } from "@playwright/test";

import { openDemo } from "./site.ts";

const open = (page: Page, address: string) => openDemo(page, `/?${address}`);

const KAMI = "view=words&word=%E3%81%8B%E3%81%BF";

test("a word's full entry opens in its card and is kept in the address", async ({ page }) => {
  const errors = await open(page, `lang=en&help=off&${KAMI}`);
  await expect(page.locator('[data-testid="entry-card"]')).toBeHidden();
  await page.locator('[data-testid="entry-open"]').first().click();
  const card = page.locator('[data-testid="entry-card"]');
  await expect(card.locator('[data-testid="entry-sense"]').first()).toBeVisible();
  await expect(card.locator("h3")).toHaveAccessibleName("Full entry of 紙");
  await expect(card.locator("h3 rt")).toHaveText("かみ");
  await expect(card).toContainText("paper");
  await expect(card.locator(".jisho-pos").first()).toHaveText("noun");
  await expect(page.locator('[data-testid="entry-open"]').first()).toHaveAttribute("aria-pressed", "true");
  expect(page.url()).toContain("entry=%E7%B4%99");
  await card.locator('[data-testid="entry-close"]').click();
  await expect(card).toBeHidden();
  expect(page.url()).not.toContain("entry=");
  expect(errors).toEqual([]);
});

test("the address opens the entry it names, in Japanese too", async ({ page }) => {
  const errors = await open(page, `lang=ja&help=off&${KAMI}&entry=%E7%B4%99`);
  const card = page.locator('[data-testid="entry-card"]');
  await expect(card.locator('[data-testid="entry-sense"]').first()).toBeVisible();
  await expect(card.locator("h3")).toHaveAccessibleName("紙の完全な項目");
  await expect(card.locator("h3 rt")).toHaveText("かみ");
  await expect(card.locator(".jisho-pos").first()).toHaveText("名詞");
  expect(errors).toEqual([]);
});

test("the written forms use readings that apply to their own spellings", async ({ page }) => {
  const word = encodeURIComponent("オギノ式");
  const errors = await open(page, `lang=en&view=words&word=${word}&entry=${word}`);
  const forms = page.getByTestId("entry-card").locator("p.jisho-fine", { hasText: "Written forms" });
  await expect(forms.locator("rt")).toHaveText(["しき", "おぎのしき"]);
  expect(errors).toEqual([]);
});

test("safe mode leaves out a sense JMdict marks vulgar, and unfiltered gives it", async ({ page }) => {
  const word = "word=%E3%83%8F%E3%83%BC%E3%83%A2%E3%83%8B%E3%82%AB";
  const errors = await open(page, `lang=en&help=off&view=words&${word}`);
  await page.locator('[data-testid="entry-open"]').first().click();
  const card = page.locator('[data-testid="entry-card"]');
  await expect(card.locator('[data-testid="entry-sense"]').first()).toBeVisible();
  await expect(card).toContainText("harmonica");
  await expect(card).not.toContainText("cunnilingus");
  await page.goto(`/?lang=en&help=off&view=words&mode=unfiltered&${word}`);
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await page.locator('[data-testid="entry-open"]').first().click();
  await expect(card).toContainText("cunnilingus");
  expect(errors).toEqual([]);
});

test("a cross-reference looks its word up", async ({ page }) => {
  const errors = await open(page, "lang=en&help=off&view=words&word=%E3%81%82%E3%81%A4%E3%81%84");
  const first = page.locator('[data-testid="word-item"]', { hasText: "hot" }).first();
  await first.locator('[data-testid="entry-open"]').click();
  const link = page.locator('[data-testid="entry-card"] .jisho-link').first();
  await expect(link).toBeVisible();
  const text = (await link.textContent()) ?? "";
  await link.click();
  await expect(page.locator('[data-testid="word-count"]')).not.toHaveText(/Looking up/);
  const looked = await page.locator("#word").inputValue();
  expect(text).toContain(looked.slice(0, 1));
  expect(errors).toEqual([]);
});

test("a sense shows its example sentences with furigana, English, level and credit", async ({ page }) => {
  const errors = await open(page, "lang=en&help=off&view=words&word=%E7%8A%AC&entry=%E7%8A%AC");
  const example = page.locator('[data-testid="entry-example"]').first();
  await expect(example).toBeVisible();
  await expect(example.locator("ruby rt").first()).not.toBeEmpty();
  await expect(example).toContainText("dog");
  await expect(example).toContainText("Tatoeba #");
  await expect(example).toContainText("CC BY 2.0 FR");
  await expect(example.locator(".jisho-mark")).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("the card stays on the word it was opened on when the list is drawn again", async ({ page }) => {
  const errors = await open(page, "lang=en&help=off&view=words&word=%E7%94%9F");
  const rows = page
    .locator('[data-testid="word-list"] > li')
    .filter({ has: page.locator('[data-testid="entry-open"]') });
  const second = rows.nth(1);
  const reading = (await second.locator("rt").first().textContent()) ?? "";
  await second.locator('[data-testid="entry-open"]').click();
  const card = page.locator('[data-testid="entry-card"]');
  await expect(card.locator("h3 rt")).toHaveText(reading);
  await page.locator('[data-testid="view"] [aria-pressed="true"]').click();
  await expect(card.locator("h3 rt")).toHaveText(reading);
  await expect(page.locator('[data-testid="entry-open"][aria-pressed="true"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});
