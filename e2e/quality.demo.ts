import process from "node:process";
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

import { openDemo, serveSite } from "./site.ts";

async function expectAccessible(page: Page) {
  // A control still fading to its chosen colour would be measured halfway.
  await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
}

const views = [
  { name: "kanji", address: "/?lang=en&help=off&kanji=山", ready: "card", text: "mountain" },
  { name: "words", address: "/?lang=en&help=off&view=words&word=かみ", ready: "word-list", text: "paper" },
  {
    name: "reader",
    address: "/?lang=en&help=off&view=reader&text=私は食べなかった。",
    ready: "reader-count",
    text: "0 not found.",
  },
  {
    name: "embed",
    address: "/embed.html?lang=en&word=かみ&limit=3",
    ready: "embed",
    text: "paper",
    viewport: { width: 360, height: 420 },
  },
];

for (const { name, address, ready, text, viewport } of views) {
  test(`${name} view has no axe violations and matches its screenshot`, async ({ page }, { project }) => {
    test.skip(project.name !== "chromium-desk", "The quality checks use desktop Chromium.");
    if (viewport !== undefined) await page.setViewportSize(viewport);
    const errors = await openDemo(page, address);
    const content = page.getByTestId(ready);
    await expect(content).toContainText(text);

    await expectAccessible(page);
    expect(errors).toEqual([]);

    // CI and the screenshot baselines use the same Linux Chromium and fonts.
    if (process.platform === "linux") {
      await expect(page).toHaveScreenshot(`${name}.png`);
    }
  });
}

for (const address of ["/docs/index.html", "/api.html"]) {
  test(`${address} has no axe violations`, async ({ page }, { project }) => {
    test.skip(project.name !== "chromium-desk", "The quality checks use desktop Chromium.");
    const errors = await serveSite(page);
    await page.goto(address);
    await expect(page.locator("h1")).toBeVisible();
    await expectAccessible(page);
    expect(errors).toEqual([]);
  });
}
