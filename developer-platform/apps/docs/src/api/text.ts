// Every sentence of the reference goes through here with {name} values. Only the
// build loads the translations.

import { type Lang, LOCALES } from "@repo/shared/content/locales";
import type { Words } from "@repo/shared/content/text";
import { wordsFor } from "@repo/shared/content/translate";
import translations from "./translations.json";

const rows: Record<string, Record<Exclude<Lang, "en">, string> | undefined> =
  translations;

/** Stops the build when a text has no translation. */
const say =
  (lang: Lang) =>
  (text: string, values: Record<string, string> = {}) => {
    const found = lang === "en" ? text : rows[text]?.[lang];
    if (!found) throw new Error(`No ${lang} translation for "${text}"`);
    return found.replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
  };

/** Turns the reference's English into one language. */
export const textIn = (lang: Lang) =>
  Object.assign(say(lang), {
    lang,
    /** Runway's own words, which stay in English until they're translated. */
    runway: (text: string) =>
      (lang === "en" ? text : rows[text]?.[lang]) ?? text,
    number: (value: number) => value.toLocaleString(LOCALES[lang].number),
    /** Sentences that follow each other. Japanese has no space between them. */
    joined: (sentences: readonly string[]) =>
      sentences.join(lang === "ja" ? "" : " "),
    list: (items: readonly string[]) => items.join(lang === "ja" ? "、" : ", "),
  });
export type Text = ReturnType<typeof textIn>;

/** The words that an interactive part of a page needs. English is built in. */
export function wordsWith(t: Text, own: readonly string[]): Words | undefined {
  const words = wordsFor(t.lang);
  if (!words) return;
  return {
    ...words,
    strings: {
      ...words.strings,
      ...Object.fromEntries(own.map((text) => [text, t(text)])),
    },
  };
}
