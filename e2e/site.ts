import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { expect, type Page } from "@playwright/test";

const site = new URL("../site/", import.meta.url);

/** Fulfill requests to the configured base URL from the built site without listening on a socket. */
export async function serveSite(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const asset = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    const path = fileURLToPath(new URL(`.${asset}`, site));
    if (!existsSync(path)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ path });
  });
  return errors;
}

/** Open a demo view and wait for its controls and initial data load. */
export async function openDemo(page: Page, address = "/?lang=en"): Promise<string[]> {
  const errors = await serveSite(page);
  await page.goto(address);
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  return errors;
}
