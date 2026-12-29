// The approved translations, keyed by their English. Only the build loads them.

import { fill, type Lang, LOCALES } from "./locales";
import translations from "./translations.json";
import { WORDS, type Words } from "./words";

const strings: Record<string, Record<Exclude<Lang, "en">, string> | undefined> =
  translations;

export type Translate = (
  text: string,
  values?: Record<string, string>,
) => string;

/** Stops the build when a text has no approved translation. */
export const translator =
  (lang: Lang): Translate =>
  (text, values) => {
    if (lang === "en") return fill(text, values);
    const found = strings[text];
    if (!found) throw new Error(`No ${lang} translation for "${text}"`);
    return fill(found[lang], values);
  };

export const longDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(
    lang === "en" ? "en-GB" : LOCALES[lang].html,
    { dateStyle: "long", timeZone: "UTC" },
  );

/** The words that an interactive part needs. English is built in. */
export const wordsFor = (lang: Lang) =>
  lang === "en"
    ? undefined
    : (Object.fromEntries(
        WORDS.map((word) => [word, translator(lang)(word)]),
      ) as Words);
