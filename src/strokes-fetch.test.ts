// What loadStrokes fetches, in a file of its own so that no piece is already held.
import { describe, expect, it, vi } from "vitest";

import { STROKES_MANIFEST } from "./data/strokes/stroke-manifest.data.ts";
import { loadStrokes } from "./strokes.ts";

describe("the strokes of a text with no kanji", () => {
  it("fetch no piece", async () => {
    const load = STROKES_MANIFEST.entries.load as (() => Promise<unknown>)[];
    const spies = load.map((_, at) => vi.spyOn(load, at));
    await loadStrokes("かなカナ abc 123、。");
    expect(spies.flatMap((spy) => spy.mock.calls)).toEqual([]);
  });
});
