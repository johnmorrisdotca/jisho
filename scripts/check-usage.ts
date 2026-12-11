// Every way of using the package that the guides show, run against the package as npm packs it: the files in examples/ are copied beside a copy of the packed package
// (.usage/node_modules/@johnmorrisdotca/jisho) and each one is built, type-checked or run, and the ones with a page are opened in a browser, which must show words. The guides must
// hold these files' text, word for word, so what a reader copies is what was tested.
// `pnpm test:usage` (builds the package and the site first). One browser, one page at a time.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, relative } from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

import { type Browser, chromium, type Page } from "@playwright/test";
import { build as esbuild } from "esbuild";
import type { PluginOption } from "vite";
import type { Configuration, Stats } from "webpack";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts: string[]) => join(root, ...parts);
const usage = at(".usage");
const NAME = "@johnmorrisdotca/jisho";
const EXAMPLE_ORIGIN = "https://app.test:8346";
const require = createRequire(import.meta.url);

/** Run a program and, if it fails, say what it printed. */
const sh = (program: string, args: readonly string[], cwd: string) => {
  try {
    return execFileSync(program, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    const output = error as { stdout?: string; stderr?: string };
    throw new Error(`${program} ${args.join(" ")} failed:\n${output.stdout ?? ""}${output.stderr ?? ""}`);
  }
};

// Chromium draws in software, never on the machine's graphics card (a GPU kernel panic on 2026-11-02).
const SOFTWARE_GL_ARGS = [
  "--use-gl=angle",
  "--use-angle=swiftshader",
  "--enable-unsafe-swiftshader",
  "--ignore-gpu-blocklist",
];

const only = process.argv.slice(2);
const results: string[] = [];
const failures = [];
const step = async (name: string, run: () => void | Promise<void>) => {
  if (only.length > 0 && !only.includes(name)) return;
  const started = Date.now();
  try {
    await run();
    results.push(`ok   ${name} (${((Date.now() - started) / 1000).toFixed(1)} s)`);
  } catch (error) {
    failures.push(`${name}: ${error instanceof Error ? (error.stack ?? error.message) : String(error)}`);
    results.push(`FAIL ${name}`);
  }
  console.log(results[results.length - 1]);
};

// 1. The package as npm packs it, installed beside the examples.
rmSync(usage, { recursive: true, force: true });
mkdirSync(usage, { recursive: true });
const packed: unknown = JSON.parse(
  execFileSync("npm", ["pack", "--json", "--ignore-scripts", "--pack-destination", usage], {
    cwd: root,
    encoding: "utf8",
  }),
);
const [archive]: unknown[] = Array.isArray(packed) ? packed : [];
if (!archive || typeof archive !== "object" || !("filename" in archive) || typeof archive.filename !== "string")
  throw new Error("npm pack did not report the archive.");
const tarball = join(usage, archive.filename);
const installed = join(usage, "node_modules", "@johnmorrisdotca", "jisho");
mkdirSync(installed, { recursive: true });
execFileSync("tar", ["-xzf", tarball, "-C", installed, "--strip-components=1"]);
cpSync(at("examples"), join(usage, "examples"), { recursive: true });
const examples = (name: string) => join(usage, "examples", name);

// 2. A page that is a folder of built files, served to the browser without a listener.
const TYPES: Partial<Record<string, string>> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};
const serve = async (page: Page, origin: string, folder: string, prefix = "") => {
  await page.route(`${origin}${prefix}/**`, (route) => {
    const pathname = new URL(route.request().url()).pathname.slice(prefix.length);
    const file = join(folder, decodeURIComponent(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? "application/octet-stream" });
  });
};

let browser: Browser | undefined;
const opened = async (run: (page: Page, errors: string[]) => Promise<void>) => {
  browser ??= await chromium.launch({ args: SOFTWARE_GL_ARGS });
  const context = await browser.newContext({ viewport: { width: 800, height: 700 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  try {
    await run(page, errors);
  } finally {
    await context.close();
  }
  if (errors.length > 0) throw new Error(`the page reported errors:\n${errors.join("\n")}`);
};

/** Words are drawn: a list of items, one of which is 紙 (paper), the commonest word read かみ. */
const seesWords = async (page: Page, selector = "#words") => {
  const items = page.locator(`${selector} li`);
  await items.first().waitFor({ state: "attached", timeout: 60_000 });
  const text = (await items.allTextContents()).join(" ");
  if (!text.includes("紙")) throw new Error(`the list has no 紙: ${text}`);
  if (!/paper/.test(text)) throw new Error(`the list has no English meaning: ${text}`);
};

/** A CDN's answer: a file of the installed package, under the address the page asks for. */
const cdn = async (page: Page, host: string, base: string) => {
  await page.route(`${host}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = pathname.startsWith(base) ? join(installed, pathname.slice(base.length)) : "";
    if (file === "" || !existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: "text/javascript" });
  });
};
const showPage = async (page: Page, file: string) => {
  await page.route(`${EXAMPLE_ORIGIN}/**`, (route) =>
    route.fulfill({ body: readFileSync(join(examples(""), file), "utf8"), contentType: "text/html" }),
  );
  await page.goto(`${EXAMPLE_ORIGIN}/`);
};

await step("node", () => {
  const out = execFileSync(process.execPath, [join(examples("node"), "lookup.mjs")], {
    cwd: usage,
    encoding: "utf8",
  }).trim();
  const lines = out.split("\n");
  if (lines.length !== 3 || !lines.some((line) => line.startsWith("紙 "))) throw new Error(`unexpected output: ${out}`);
});

await step("typescript", async () => {
  writeFileSync(
    join(examples("typescript"), "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "esnext",
        moduleResolution: "bundler",
        strict: true,
        noEmit: true,
        lib: ["es2023", "dom", "dom.iterable"],
        types: [],
        skipLibCheck: true,
      },
      include: ["index.ts"],
    }),
  );
  sh(
    process.execPath,
    [require.resolve("typescript/bin/tsc"), "-p", join(examples("typescript"), "tsconfig.json")],
    usage,
  );
  // The same file, run: its types erased, it is plain JavaScript to Node.
  const out = join(usage, "out", "typescript.mjs");
  await esbuild({
    entryPoints: [join(examples("typescript"), "index.ts")],
    outfile: out,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  const run = execFileSync(process.execPath, [out], {
    cwd: usage,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (run.trim() !== "紙 2 N5") throw new Error(`unexpected output: ${run}`);
});

await step("cdn-jsdelivr", () =>
  opened(async (page) => {
    await cdn(page, "https://cdn.jsdelivr.net", "/npm/@johnmorrisdotca/jisho/");
    await showPage(page, "cdn-jsdelivr.html");
    await seesWords(page);
  }),
);

await step("cdn-unpkg", () =>
  opened(async (page) => {
    await cdn(page, "https://unpkg.com", "/@johnmorrisdotca/jisho/");
    await showPage(page, "cdn-unpkg.html");
    await page.locator("#kanji").filter({ hasText: "山" }).waitFor({ timeout: 60_000 });
    const text = (await page.locator("#kanji").textContent()) ?? "";
    if (!/3 strokes/.test(text) || !/mountain/.test(text)) throw new Error(`the kanji line is wrong: ${text}`);
  }),
);

await step("iframe", () => {
  if (!existsSync(at("site", "embed.html"))) throw new Error("site/ is not built: `pnpm test:usage` builds it");
  return opened(async (page) => {
    await serve(page, "https://johnmorrisdotca.github.io", at("site"), "/jisho");
    await showPage(page, "iframe.html");
    const frame = page.frameLocator("iframe");
    await frame.locator("li").first().waitFor({ timeout: 60_000 });
    const text = (await frame.locator("#embed").textContent()) ?? "";
    if (!text.includes("紙")) throw new Error(`the embed did not read the address: ${text}`);
    if ((await frame.locator("li").count()) !== 3) throw new Error("the embed ignored limit=3");
  });
});

// The bundlers and frameworks: built, then opened.
const { build: viteBuild } = await import("vite");
const viteApp = async (name: string, plugins: PluginOption[] = [], selector = "#words") => {
  const dir = examples(name);
  const out = join(usage, "out", name);
  await viteBuild({
    root: dir,
    plugins,
    logLevel: "warn",
    build: { outDir: out, emptyOutDir: true },
    base: "./",
    configFile: false,
  });
  await opened(async (page) => {
    await serve(page, EXAMPLE_ORIGIN, out);
    await page.goto(`${EXAMPLE_ORIGIN}/`);
    await seesWords(page, selector);
  });
};

await step("vite", () => viteApp("vite"));
await step("react", () => viteApp("react"));
await step("vue", async () => viteApp("vue", [(await import("@vitejs/plugin-vue")).default()]));
await step("svelte", async () => viteApp("svelte", [(await import("@sveltejs/vite-plugin-svelte")).svelte()]));

await step("react-ssr", async () => {
  const out = join(usage, "out", "ssr-react.mjs");
  await esbuild({
    entryPoints: [join(examples("react"), "ssr.tsx")],
    outfile: out,
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    absWorkingDir: root,
    logLevel: "silent",
    external: ["react", "react-dom", "@johnmorrisdotca/jisho/*"],
    splitting: false,
  });
  const html = execFileSync(process.execPath, [out], { cwd: usage, encoding: "utf8" });
  if (!html.includes("<ul") || !html.includes("紙") || !html.includes("paper"))
    throw new Error(`the server render lost the words: ${html.slice(0, 300)}`);
});

await step("webpack", async () => {
  const { default: webpack } = await import("webpack");
  const dir = examples("webpack");
  const config = (await import(pathToFileURL(join(dir, "webpack.config.mjs")).href)).default as Configuration;
  const out = join(usage, "out", "webpack");
  const stats = await new Promise<Stats>((resolve, reject) => {
    webpack({ ...config, context: dir, output: { ...config.output, path: out } }, (error, result) =>
      error || !result ? reject(error ?? new Error("no result")) : resolve(result),
    );
  });
  if (stats.hasErrors()) throw new Error(stats.toString({ colors: false, errors: true }));
  writeFileSync(
    join(out, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8" /></head><body><script src="main.js"></script></body></html>`,
  );
  await opened(async (page) => {
    await serve(page, EXAMPLE_ORIGIN, out);
    await page.goto(`${EXAMPLE_ORIGIN}/`);
    await seesWords(page);
  });
});

await step("angular", async () => {
  const dir = examples("angular");
  const out = join(usage, "out", "angular");
  writeFileSync(
    join(dir, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: {
        target: "ES2022",
        module: "esnext",
        experimentalDecorators: true,
        useDefineForClassFields: false,
      },
    }),
  );
  await esbuild({
    entryPoints: [join(dir, "main.ts")],
    outdir: out,
    bundle: true,
    splitting: true,
    format: "esm",
    tsconfig: join(dir, "tsconfig.json"),
    absWorkingDir: root,
    logLevel: "silent",
    minify: true,
  });
  writeFileSync(join(out, "index.html"), readFileSync(join(dir, "index.html")));
  await opened(async (page) => {
    await serve(page, EXAMPLE_ORIGIN, out);
    await page.goto(`${EXAMPLE_ORIGIN}/`);
    await seesWords(page);
  });
});

await browser?.close();

// 3. The guides hold what was tested, word for word.
const everything = only.length === 0;
const FILES = {
  "cdn-jsdelivr.html": ["README.md", "docs/guides/html-and-cdn.md", "docs/guides/ja/html-and-cdn.md"],
  "cdn-unpkg.html": ["docs/guides/html-and-cdn.md", "docs/guides/ja/html-and-cdn.md"],
  "iframe.html": ["README.md", "docs/guides/embed-in-an-iframe.md", "docs/guides/ja/embed-in-an-iframe.md"],
  "vite/main.ts": ["docs/guides/bundlers.md", "docs/guides/ja/bundlers.md"],
  "vite/index.html": ["docs/guides/bundlers.md", "docs/guides/ja/bundlers.md"],
  "webpack/src/index.js": ["docs/guides/bundlers.md", "docs/guides/ja/bundlers.md"],
  "webpack/webpack.config.mjs": ["docs/guides/bundlers.md", "docs/guides/ja/bundlers.md"],
  "react/WordList.tsx": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "react/ssr.tsx": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "vue/WordList.vue": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "vue/main.ts": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "svelte/WordList.svelte": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "angular/word-list.component.ts": ["docs/guides/frameworks.md", "docs/guides/ja/frameworks.md"],
  "typescript/index.ts": ["docs/guides/typescript-and-node.md", "docs/guides/ja/typescript-and-node.md"],
  "node/lookup.mjs": ["docs/guides/typescript-and-node.md", "docs/guides/ja/typescript-and-node.md"],
};
const normal = (text: string) => text.replace(/\r\n/g, "\n").trim();
for (const [file, places] of everything ? Object.entries(FILES) : []) {
  const code = normal(readFileSync(at("examples", file), "utf8"));
  for (const place of places) {
    if (!normal(readFileSync(at(place), "utf8")).includes(code))
      failures.push(`${place} does not hold examples/${file} word for word`);
  }
}
const unlisted = (folder: string): string[] =>
  readdirSync(at("examples", folder), { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? unlisted(join(folder, entry.name))
      : [relative("", join(folder, entry.name)).split("\\").join("/")],
  );
const known = new Set([
  ...Object.keys(FILES),
  "angular/index.html",
  "angular/main.ts",
  "react/index.html",
  "react/main.tsx",
  "svelte/index.html",
  "svelte/main.ts",
  "vue/index.html",
]);
for (const file of everything ? unlisted("") : [])
  if (!known.has(file))
    failures.push(`examples/${file} is not listed in scripts/check-usage.ts: say where the guides show it`);

console.log(
  failures.length === 0
    ? `\nusage ok: ${results.length} ways to use ${NAME}`
    : `\n${failures.length} failure${failures.length === 1 ? "" : "s"}:\n- ${failures.join("\n- ")}`,
);
if (failures.length > 0) process.exit(1);
