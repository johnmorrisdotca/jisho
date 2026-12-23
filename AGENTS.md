# Jisho: agents start here

Japanese word and kanji data for JavaScript (`@johnmorrisdotca/jisho`, GitHub johnmorrisdotca/jisho). Read
[CONTRIBUTING.md](CONTRIBUTING.md) and [CODE-STYLE.md](CODE-STYLE.md) first; the package's own commands are listed in the former.

- **Ports.** The local port table assigns **8325-8349** to Jisho. Use 8325 for the demo or dev server, 8326 for tests, 8327 for pictures, and 8328 and up for
  worktrees and other servers. Check `lsof -iTCP:<port> -sTCP:LISTEN` first, stop only your own processes by PID, and give
  every server and browser base URL an explicit port. The demo and bundled usage tests use ports 8345 and 8346 in routed URLs
  and read files from disk without starting a server.
- **Worktrees** go in `~/Projects/worktrees/jisho/<name>`, removed when their work has landed.
- **Tooling.** `pnpm lint` runs Biome. `pnpm typecheck` runs strict TypeScript. `pnpm test:coverage` runs Vitest and enforces a
  floor for lines, branches, functions and statements. The floor may only rise. `pnpm check` also builds and tests the packed package.
- **Checks before every push:** `pnpm check`, `pnpm build`, `pnpm test:package`, `pnpm test:readme`, and `pnpm test:demo` when
  the demo changes. Playwright runs headless in software GL with one worker. `pnpm test:demo` runs axe and compares screenshots
  in Linux Chromium using the same browser image as CI.
- **Commits:** Conventional Commits, subject 50 characters or less, files added by name, no AI attribution anywhere.
- **Data:** `src/data/words/` is machine output of `scripts/build-words.ts`; change the script, never the files.
- **Releases:** the commit that bumps the version and the CHANGELOG is pushed, CI and Pages must be green on that sha, and the
  coordinating session tags it.
