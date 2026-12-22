import { TAGS, type WordTagId } from "./word-tags.ts";

const PARENTS = new Map<WordTagId, WordTagId>(TAGS.flatMap((tag) => ("parent" in tag ? [[tag.id, tag.parent]] : [])));

// JMdict field codes identify specialist uses. Usage, dialect and name codes are excluded.
const FIELDS = new Set(
  (
    "Buddh Christn MA Shinto agric anat archeol archit art astron audvid aviat baseb biochem biol bot boxing bus cards chem " +
    "chmyth civeng cloth comp cryst dent ecol econ elec electr embryo engr ent figskt film finc fish food gardn genet " +
    "geogr geol geom go golf gramm grmyth hanaf hist horse kabuki law leg ling logic mahj manga math mech med met mil " +
    "min mining motor music noh ornith paleo pathol pharm phil photo physics physiol politics print prowres psy psyanal " +
    "psych rail rommyth ski shogi sports stat stockm sumo surg telec tradem tv vet vidg zool"
  ).split(" "),
);

/** Classify one sense from the codes JMdict places on it. */
export function tagsOfSense(pos: readonly string[], marks: readonly string[]): readonly WordTagId[] {
  const tags = new Set<WordTagId>();
  for (const code of pos) {
    if (/^(n(?:-pref|-suf)?|pn|num|ctr)$/.test(code)) tags.add("noun");
    if (/^(v|aux-v)/.test(code)) tags.add("verb");
    if (code === "vt") tags.add("transitive");
    if (code === "vi") tags.add("intransitive");
    if (/^(adj-|aux-adj$)/.test(code)) tags.add("adjective");
    if (code === "adv" || code === "adv-to") tags.add("adverb");
    if (code === "prt") tags.add("particle");
    if (code === "exp" || code === "int") tags.add("expression");
  }
  for (const mark of marks) {
    if (mark === "hon") tags.add("honorific");
    if (mark === "hum") tags.add("humble");
    if (mark === "on-mim") tags.add("onomatopoeia");
    if (mark === "col" || mark === "sl" || mark === "net-sl") tags.add("colloquial");
    if (mark === "arch" || mark === "obs") tags.add("archaic");
    if (FIELDS.has(mark)) tags.add("technical");
  }
  if (tags.size === 0) tags.add("other");
  for (const tag of tags) {
    const parent = PARENTS.get(tag);
    if (parent !== undefined) tags.add(parent);
  }
  return Object.freeze([...tags].sort());
}

/** The union of the tags of the supplied senses, each ID once. */
export function tagsOfSenses(senses: readonly { readonly tags?: readonly WordTagId[] }[]): readonly WordTagId[] {
  return Object.freeze([...new Set(senses.flatMap((sense) => sense.tags ?? []))].sort());
}

// The word tables store a base-36 mask per sense, in vocabulary order.
export function packSenseTags(tags: readonly WordTagId[]): string {
  return TAGS.reduce((mask, { id }, at) => (tags.includes(id) ? mask | (1 << at) : mask), 0).toString(36);
}

const unpacked = new Map<string, readonly WordTagId[]>();

export function unpackSenseTags(packed: string): readonly WordTagId[] {
  const prior = unpacked.get(packed);
  if (prior !== undefined) return prior;
  const mask = Number.parseInt(packed, 36);
  const tags = Object.freeze(TAGS.filter((_, at) => (mask & (1 << at)) !== 0).map(({ id }) => id));
  unpacked.set(packed, tags);
  return tags;
}

// A private-use character marks the final optional field in an unpacked row.
export const TAG_FIELD = "\uE000";

/** Rejoin the tag masks with their rows for the ordinary row reader. */
export function rowsWithTags(rows: readonly string[], tags?: readonly string[]): readonly string[] {
  if (tags === undefined) return rows;
  const masks = tags.flatMap((chunk) => chunk.split(" "));
  return rows.map((line, at) => `${line}\t${TAG_FIELD}${masks[at]}`);
}
