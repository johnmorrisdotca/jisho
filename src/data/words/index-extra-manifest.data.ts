import type { IndexManifest } from "../../words.types.ts";

/**
 * Where the pieces are of the indexes by meaning and by kanji that hold what safe mode leaves out: the first key of each, and how to fetch it. 6 pieces by meaning and 7 by kanji. Only for a lookup that asks for everything. Written by `scripts/build-words.ts` from JMdict, never edited by hand.
 *
 * JMdict is the property of the Electronic Dictionary Research and Development Group (EDRDG), used under the Creative
 * Commons Attribution-ShareAlike 4.0 licence and the Group's conditions: https://www.edrdg.org/edrdg/licence.html.
 * This table is derived from it and is under the same licence.
 */
export const EXTRA_INDEX_MANIFEST: IndexManifest = {
  source: "JMdict",
  release: "2026-12-24",
  meanings: {
    starts: ["", "clin", "follow ", "lic", "performed ", "stands "],
    load: [
      () => import("./xm0.data.ts").then((one) => one.PIECE),
      () => import("./xm1.data.ts").then((one) => one.PIECE),
      () => import("./xm2.data.ts").then((one) => one.PIECE),
      () => import("./xm3.data.ts").then((one) => one.PIECE),
      () => import("./xm4.data.ts").then((one) => one.PIECE),
      () => import("./xm5.data.ts").then((one) => one.PIECE),
    ],
  },
  kanji: {
    starts: ["", "哲", "巨", "敬", "濡", "羞", "遅"],
    load: [
      () => import("./xk0.data.ts").then((one) => one.PIECE),
      () => import("./xk1.data.ts").then((one) => one.PIECE),
      () => import("./xk2.data.ts").then((one) => one.PIECE),
      () => import("./xk3.data.ts").then((one) => one.PIECE),
      () => import("./xk4.data.ts").then((one) => one.PIECE),
      () => import("./xk5.data.ts").then((one) => one.PIECE),
      () => import("./xk6.data.ts").then((one) => one.PIECE),
    ],
  },
};
