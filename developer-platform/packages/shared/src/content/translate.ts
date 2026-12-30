// The approved translations, keyed by their English. Only the build loads them.

import { fill, type Lang, LOCALES } from "./locales";
import type { Words } from "./text";
import translations from "./translations.json";

/** Which part of the site a text is in. A text used in two parts is in the
 * smallest group that both load. */
export type Group = keyof typeof translations;
/** A language is missing until its translation is approved. */
type Row = Partial<Record<Exclude<Lang, "en">, string>>;
const groups: Record<Group, Record<string, Row>> = translations;
/** Runway's one-word names in the sidebar. They mean something else on other
 * pages, so only sidebarLabel reads them. */
const { sidebar, ...rest } = groups;
const strings: Record<string, Row | undefined> = Object.assign(
  {},
  ...Object.values(rest),
);

export type Translate = (
  text: string,
  values?: Record<string, string>,
) => string;

/** Stops the build when a text has no approved translation. */
export const translator =
  (lang: Lang): Translate =>
  (text, values) => {
    if (lang === "en") return fill(text, values);
    const found = strings[text]?.[lang];
    if (!found) throw new Error(`No ${lang} translation for "${text}"`);
    return fill(found, values);
  };

export const longDate = (iso: string, lang: Lang) =>
  new Date(iso).toLocaleDateString(LOCALES[lang].number, {
    dateStyle: "long",
    timeZone: "UTC",
  });

/** The words that an interactive part needs. English is built in. The last
 * group is the part's own. Until it is translated, the whole part stays in
 * English, because half of a sentence in each language helps nobody. */
export const wordsFor = (lang: Lang, ...needed: Group[]): Words | undefined => {
  if (lang === "en") return;
  const own = Object.values(groups[needed.at(-1) ?? "controls"]);
  if (own.filter((row) => row[lang]).length < own.length / 2)
    return { lang, formats: "en", strings: {} };
  return {
    lang,
    strings: Object.fromEntries(
      ["controls" as const, ...needed].flatMap((group) =>
        Object.entries(groups[group]).map(([text, row]) => [text, row[lang]]),
      ),
    ),
  };
};

/** A page's name in a list. A page that isn't translated yet keeps its English
 * name, because the link leads to the English page. */
export const navLabel = (text: string, lang: Lang) =>
  lang === "en" ? text : (strings[text]?.[lang] ?? text);

/** A page's name in the sidebar, under the name of its section. */
export const sidebarLabel = (
  { label, inSidebar }: { label: string; inSidebar?: string },
  lang: Lang,
) => {
  if (!inSidebar) return navLabel(label, lang);
  return lang === "en"
    ? inSidebar
    : (sidebar[inSidebar]?.[lang] ?? navLabel(label, lang));
};
