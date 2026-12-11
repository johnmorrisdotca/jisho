import { describe, expect, it } from "vitest";
import { deinflect } from "./deinflect.ts";
import { GOLDEN } from "./deinflect-golden.fixture.ts";

describe("the golden set of conjugated forms", () => {
  it("holds over three hundred forms, each with the note that a native reader should check it", () => {
    expect(GOLDEN.length).toBeGreaterThanOrEqual(300);
    expect(GOLDEN.every((one) => one.note.includes("native reader"))).toBe(true);
  });

  it("is proposed in full: every form gives its dictionary form, its kind and its path", () => {
    const missed = GOLDEN.filter(
      (one) =>
        !deinflect(one.form).some(
          (found) =>
            found.base === one.base && found.kind === one.kind && found.path.join(", ") === one.path.join(", "),
        ),
    ).map((one) => `${one.form} -> ${one.base} (${one.kind}) [${one.path.join(", ")}]`);
    expect(missed).toEqual([]);
  });
});
