/**
 * A dictionary kind, with English, Japanese and French names and search words.
 *
 * @example
 * ```ts
 * import { TAGS, type WordTag } from "@johnmorrisdotca/jisho/words";
 *
 * const tag: WordTag | undefined = TAGS.find((one) => one.id === "noun");
 * console.log(tag?.en);
 * ```
 */
export type WordTag = {
  readonly id: string;
  readonly en: string;
  readonly ja: string;
  readonly fr: string;
  readonly reading: string;
  readonly parent?: string;
  readonly search: {
    readonly en: readonly string[];
    readonly ja: readonly string[];
    readonly fr: readonly string[];
  };
};

/**
 * The kinds of words and senses, with the names and aliases that a search accepts.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/jisho/words";
 *
 * console.log(TAGS.find((tag) => tag.id === "verb")?.fr); // Verbe
 * ```
 */
export const TAGS = [
  {
    id: "adjective",
    en: "Adjective",
    ja: "形容詞",
    fr: "Adjectif",
    reading: "けいようし",
    search: { en: ["adjectives"], ja: ["keiyoushi"], fr: ["adjectifs"] },
  },
  {
    id: "adverb",
    en: "Adverb",
    ja: "副詞",
    fr: "Adverbe",
    reading: "ふくし",
    search: { en: ["adverbs"], ja: ["fukushi"], fr: ["adverbes"] },
  },
  {
    id: "archaic",
    en: "Archaic",
    ja: "古い言い方",
    fr: "Archaïque",
    reading: "ふるいいいかた",
    search: {
      en: ["archaic words", "obsolete"],
      ja: ["古語", "こご", "kogo"],
      fr: ["archaique", "désuet", "mots anciens"],
    },
  },
  {
    id: "colloquial",
    en: "Colloquial",
    ja: "くだけた言い方",
    fr: "Familier",
    reading: "くだけたいいかた",
    search: {
      en: ["colloquialisms", "slang"],
      ja: ["口語", "こうご", "俗語", "ぞくご", "kougo"],
      fr: ["langage familier", "argot"],
    },
  },
  {
    id: "expression",
    en: "Expression",
    ja: "言い回し",
    fr: "Expression",
    reading: "いいまわし",
    search: {
      en: ["expressions", "set phrases", "idioms"],
      ja: ["慣用句", "かんようく", "kanyouku"],
      fr: ["expressions", "locutions"],
    },
  },
  {
    id: "honorific",
    en: "Honorific",
    ja: "尊敬語",
    fr: "Honorifique",
    reading: "そんけいご",
    search: {
      en: ["honorifics", "honorific expressions"],
      ja: ["sonkeigo"],
      fr: ["honorifiques", "expressions honorifiques"],
    },
  },
  {
    id: "humble",
    en: "Humble",
    ja: "謙譲語",
    fr: "Modeste",
    reading: "けんじょうご",
    search: {
      en: ["humble expressions", "humble language"],
      ja: ["kenjougo"],
      fr: ["expressions modestes", "langage humble"],
    },
  },
  {
    id: "intransitive",
    en: "Intransitive verb",
    ja: "自動詞",
    fr: "Verbe intransitif",
    reading: "じどうし",
    parent: "verb",
    search: { en: ["intransitive verbs"], ja: ["jidoushi"], fr: ["verbes intransitifs"] },
  },
  {
    id: "noun",
    en: "Noun",
    ja: "名詞",
    fr: "Nom",
    reading: "めいし",
    search: { en: ["nouns", "substantive"], ja: ["meishi"], fr: ["noms", "substantifs"] },
  },
  {
    id: "onomatopoeia",
    en: "Onomatopoeia",
    ja: "擬音語",
    fr: "Onomatopée",
    reading: "ぎおんご",
    search: {
      en: ["onomatopoeias", "sound effects", "mimetic words"],
      ja: ["擬態語", "ぎたいご", "オノマトペ", "giongo", "gitaigo"],
      fr: ["onomatopées", "onomatopee", "mots mimétiques"],
    },
  },
  {
    id: "other",
    en: "Other",
    ja: "その他",
    fr: "Autre",
    reading: "そのた",
    search: { en: ["other words"], ja: ["sonota"], fr: ["autres mots"] },
  },
  {
    id: "particle",
    en: "Particle",
    ja: "助詞",
    fr: "Particule",
    reading: "じょし",
    search: { en: ["particles"], ja: ["joshi"], fr: ["particules"] },
  },
  {
    id: "technical",
    en: "Technical term",
    ja: "専門用語",
    fr: "Terme technique",
    reading: "せんもんようご",
    search: {
      en: ["technical terms", "specialized vocabulary"],
      ja: ["senmon yougo"],
      fr: ["termes techniques", "vocabulaire spécialisé"],
    },
  },
  {
    id: "transitive",
    en: "Transitive verb",
    ja: "他動詞",
    fr: "Verbe transitif",
    reading: "たどうし",
    parent: "verb",
    search: { en: ["transitive verbs"], ja: ["tadoushi"], fr: ["verbes transitifs"] },
  },
  {
    id: "verb",
    en: "Verb",
    ja: "動詞",
    fr: "Verbe",
    reading: "どうし",
    search: { en: ["verbs"], ja: ["doushi"], fr: ["verbes"] },
  },
] as const satisfies readonly WordTag[];

/**
 * A tag ID from the word vocabulary.
 *
 * @example
 * ```ts
 * import type { WordTagId } from "@johnmorrisdotca/jisho/words";
 *
 * const id: WordTagId = "noun";
 * console.log(id);
 * ```
 */
export type WordTagId = (typeof TAGS)[number]["id"];
