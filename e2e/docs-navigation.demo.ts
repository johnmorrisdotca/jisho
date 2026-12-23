import { expect, test } from "@playwright/test";

import { serveSite } from "./site.ts";

for (const path of ["/"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = await serveSite(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = page.locator('[data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await page.locator('kazoku-menu.fam-menu button.opener[part="opener"]').click();
    await page.locator("kazoku-language-picker button.opener").click();
    await page.locator('kazoku-language-picker [data-v="en"]').click();
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await page.locator("kazoku-language-picker button.opener").click();
    await page.locator('kazoku-language-picker [data-v="ja"]').click();
    await docs.click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = await serveSite(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Jisho API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(20);
  await page.locator("#main-lookAlikes h3 a").click();
  await expect(page.locator("h1")).toContainText("lookAlikes");
  await expect(page.locator("main")).toContainText("closest first");
  await page.locator("kazoku-menu.fam-menu button.opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await page.getByRole("link", { name: "デモ", exact: true }).click();
  await expect(page.locator('[data-testid="grid"]')).toBeVisible();
  expect(errors).toEqual([]);
});
