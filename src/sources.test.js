import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("the data's sources", () => {
  const notice = readFileSync("NOTICE.md", "utf8");

  it("are named with their terms, and each data file carries its own", () => {
    for (const name of ["KANJIDIC2", "Jonathan Waller", "tanos.co.uk", "Lars Yencken", "CC BY-SA 4.0", "CC BY 3.0"])
      expect(notice, name).toContain(name);
    expect(readFileSync("src/data/kanji.data.ts", "utf8").slice(0, 900)).toContain("Attribution-ShareAlike");
    expect(readFileSync("src/data/kanji.data.ts", "utf8").slice(0, 1200)).toContain("tanos.co.uk");
    expect(readFileSync("src/data/grades.data.ts", "utf8").slice(0, 700)).toContain("Attribution-ShareAlike");
    expect(readFileSync("src/data/jlpt.data.ts", "utf8").slice(0, 700)).toContain("tanos.co.uk");
    expect(readFileSync("src/data/look-alike.data.ts", "utf8").slice(0, 900)).toContain("Yencken");
  });

  it("name JMdict and its terms, in the notice and at the head of every file of the words", () => {
    for (const name of ["JMdict", "EDRDG", "words-common", "jmdict-refresh.yml"]) expect(notice, name).toContain(name);
    const folder = "src/data/words";
    const files = readdirSync(folder);
    expect(files.length).toBeGreaterThan(300);
    for (const file of files) {
      const head = readFileSync(`${folder}/${file}`, "utf8").slice(0, 1400);
      expect(head, file).toContain("Attribution-ShareAlike");
      expect(head, file).toContain("EDRDG");
    }
  });

  it("name Tatoeba and its terms, in the notice and at the head of every file of the examples", () => {
    for (const name of ["Tatoeba", "CC BY 2.0 FR", "JMdict_e_examp", "exampleCredit"])
      expect(notice, name).toContain(name);
    const folder = "src/data/examples";
    const files = readdirSync(folder);
    expect(files.length).toBeGreaterThan(100);
    for (const file of files) {
      const head = readFileSync(`${folder}/${file}`, "utf8").slice(0, 1400);
      expect(head, file).toContain("Tatoeba");
      expect(head, file).toContain("CC BY 2.0 FR");
      expect(head, file).toContain("Attribution-ShareAlike");
    }
  });

  it("name KanjiVG and its terms, in the notice and at the head of every file of the strokes", () => {
    for (const name of ["KanjiVG", "Ulrich Apel", "CC BY-SA 3.0", "kanjivg.tagaini.net"])
      expect(notice, name).toContain(name);
    const folder = "src/data/strokes";
    const files = readdirSync(folder);
    expect(files.length).toBeGreaterThan(50);
    for (const file of files) {
      const head = readFileSync(`${folder}/${file}`, "utf8").slice(0, 1400);
      expect(head, file).toContain("KanjiVG");
      expect(head, file).toContain("Attribution-Share Alike 3.0");
      expect(head, file).toContain("kanjivg.tagaini.net");
    }
  });

  it("records the revision and SHA-256 of the KanjiVG archive", async () => {
    const { kanjivg } = JSON.parse(readFileSync("data-sources/sources.json", "utf8"));
    const { STROKES_MANIFEST } = await import("./data/strokes/stroke-manifest.data.ts");
    expect(kanjivg.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(kanjivg.revision).toBe(STROKES_MANIFEST.release);
    expect(kanjivg.address).toContain(kanjivg.revision);
  });

  it("record the JMdict file the words were made from, with its date and SHA-256", () => {
    const { jmdict } = JSON.parse(readFileSync("data-sources/sources.json", "utf8"));
    expect(jmdict.sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(readFileSync("src/data/words/manifest.data.ts", "utf8")).toContain(`release: "${jmdict.dateOfCreation}"`);
  });

  it("never include a commercial study service", () => {
    const text = [
      "src/data/kanji.data.ts",
      "src/data/look-alike.data.ts",
      "README.md",
      "NOTICE.md",
      "scripts/build-data.mjs",
    ]
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    expect(text.toLowerCase()).not.toContain(["wani", "kani"].join(""));
  });
});

describe("the README's numbers", () => {
  const readme = readFileSync("README.md", "utf8");

  it("are the data's, so that none is typed and left to drift", async () => {
    const { KANJI } = await import("./data/kanji.data.ts");
    const { LOOK_ALIKE } = await import("./data/look-alike.data.ts");
    const { JLPT } = await import("./data/jlpt.data.ts");
    const { GRADES } = await import("./data/grades.data.ts");
    const { COMMON_WORDS } = await import("./data/words/common.data.ts");
    const { MANIFEST } = await import("./data/words/manifest.data.ts");
    const words = (n) => n.toLocaleString("en-US");
    expect(readme).toContain(`${words(COMMON_WORDS.rows.length)} common`);
    expect(readme).toContain(`${words(MANIFEST.rowCount)} rows`);
    expect(readme).toContain(`${words(MANIFEST.readings.starts.length)} pieces`);
    expect(readme).toContain(`JMdict of ${MANIFEST.release}`);
    expect(readme).toContain(`${words(KANJI.rows.length)} kanji`);
    expect(readme).toContain(`${words(LOOK_ALIKE.pairs.length)} pairs`);
    for (const [level, kanji] of Object.entries(JLPT.levels))
      expect(readme).toContain(`| ${level} | ${words([...kanji].length)} |`);
    for (const [grade, kanji] of Object.entries(GRADES.grades))
      expect(readme).toContain(`| ${grade} | ${words([...kanji].length)} |`);
    expect(readme).toContain(`KANJIDIC2 of ${GRADES.release}`);
  });
});
