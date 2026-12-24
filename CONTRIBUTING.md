# Contributing

Thank you for helping. Bug reports, ideas, corrections to the Japanese and pull
requests are all welcome.

This first part is the same in every package of the family. It is the master
text kept in
[johnmorrisdotca/.github](https://github.com/johnmorrisdotca/.github/blob/main/CONTRIBUTING.md),
copied unchanged into `scripts/community/CONTRIBUTING.md`, and a test holds
this file to that copy. What is particular to the package follows it, under
the heading "Particular to" and the package's name.

## Before you start

Open an issue first for anything bigger than a typo, so that we can agree on the
shape before you spend time on it. Taking part follows the
[Code of Conduct](CODE_OF_CONDUCT.md); report a security concern privately, as
[SECURITY.md](SECURITY.md) says.

## Making a change

```sh
pnpm install
pnpm check          # format, lint, types, file sizes and tests: the same as CI
pnpm format         # format the code and apply the safe lint fixes
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm site           # build the demo into ./site, as GitHub Pages publishes it
```

The package's own further commands (its browser tests, its command line, its
data scripts) are listed under its own heading below.

## House rules, shared by every package of the family

How the code is written, formatted and checked, and why, is in
[CODE-STYLE.md](CODE-STYLE.md), the same text in every package.

- **No runtime dependencies.** Development dependencies are for tests, builds and
  documentation only.
- **The core is pure.** Every function in it returns new values and never
  changes what it was given.
- **Test what you change.** Tests sit beside the code they test. A rule you
  change has a test that would have caught it.
- **At most 500 lines of code a file** under `src/`, not counting blank lines,
  comments, tests or `*.data.ts` data. A file that reaches it is split by what
  it does, never squeezed.
- **Words a person reads come in English and Japanese.** If you cannot write the
  Japanese, say so in the pull request and someone will.
- **Option values and names are kebab case.**
- **Art and sound are CC0 or public domain only**, checked at the source and
  credited. Data and word lists may be under another licence that lets them be
  shipped, with its notice kept in `NOTICE.md`. No GPL or LGPL code.
- **Needs Node 22 or later.**
- **A README table, example or count that a test holds to the code** changes
  together with the code.
- **The page's header, footer and look, and the family's list in the README, come
  from [`@johnmorrisdotca/kazoku-ui`](https://github.com/johnmorrisdotca/kazoku-ui).**
  No copy is kept here. A change to one of them is made there, and reaches this
  package with its next kazoku-ui version. What is the package's own goes in its
  own stylesheet, `demo/<name>.css`, and its page builder, `scripts/site.mjs`.
- **The list of the family in the README is made, not written.**
  `pnpm family:readme` writes it between its markers.
- **The files the packages still share are the same in every one**:
  `scripts/release-notes.mjs`, the files in `scripts/community/`,
  `CODE-STYLE.md`, `scripts/check-size.mjs`, `src/embed-attributes.ts` where the
  package has an element, and `family.test.js` (in `src/`, or in `test/`). Do not
  edit one here. To change one, change it in every repository at once and record
  the new hash in `family.test.js`.
- **The workflows are the family's too.** `ci.yml` runs `pnpm check`, the demo's
  browser tests and the packed package on Linux, macOS and Windows; `pages.yml`
  is the same text in every package. A package adds jobs of its own after those.

## Pull requests

One change per pull request. Say what changed and how you checked it, and add a
line to `CHANGELOG.md` under **Unreleased**: for a change a user would notice,
and for one to the repository alone.

## Releasing

Maintainers bump the version in `package.json` (and in `src/version.ts`, where
the package has one), move *Unreleased* to the new version in `CHANGELOG.md`,
dated, push, wait for CI and tag `vX.Y.Z`, the same as `package.json`'s version.
The Release workflow (`.github/workflows/release.yml`) checks and builds the
package, attaches the tarball to a GitHub release and publishes it to npm by
trusted publishing, with provenance and no token. A version already on npm is
not published again.

## Particular to Jisho

Development scripts use Node's built-in TypeScript type stripping and require Node 22.18 or later.
開発用スクリプトはNode標準のTypeScript型除去機能を使うため、Node 22.18以降が必要です。

Bug reports and ideas go in the [issues](https://github.com/johnmorrisdotca/jisho/issues).

The data in `src/data/` is machine output: `pnpm data` writes it from KANJIDIC2 and from `data-sources/`, `pnpm words` writes `src/data/words/` from JMdict, `pnpm shapes` scores look-alike pairs from the stroke paths (run it before `pnpm data` when the strokes change), and a row is never edited by hand. A wrong grade or reading belongs with the source, and the [NOTICE](NOTICE.md) says where each one is kept. Nothing goes in from a commercial study service, or from any source whose terms do not clearly allow it.

Biome formats and lints the code. Vitest enforces the coverage floor. `pnpm test:readme` runs the README examples. `pnpm test:demo` uses Playwright to test the demo and docs, compares Linux Chromium screenshots, and runs axe accessibility checks.

コードの整形と静的解析にはBiomeを使います。Vitestはテストカバレッジの下限を検証します。`pnpm test:readme`はREADMEのサンプルを実行します。`pnpm test:demo`はPlaywrightでデモとドキュメントをテストし、Linux上のChromiumでスクリーンショットを比較して、axeでアクセシビリティを確認します。

To update the screenshot baselines after an intentional visual change, use the Linux Playwright image named in CI and run `pnpm test:demo e2e/quality.demo.ts --project=chromium-desk --update-snapshots`. Run `pnpm screenshots:readme` to update the pictures in the README.

表示を意図的に変更した場合は、CIと同じLinux版Playwrightイメージで上記のコマンドを実行し、比較用スクリーンショットを更新します。READMEの画像を更新するには、`pnpm screenshots:readme`を実行します。
