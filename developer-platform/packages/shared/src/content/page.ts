// What a page tells search engines, link previews and assistants. The platform's
// pages are in platform-pages.ts, and the docs add theirs in apps/docs.

import { LANGS, type Lang, localPath } from "./locales";
import { link, markdownPage } from "./markdown";
import { type Translate, translator } from "./translate";

/** When the texts last changed. */
export const UPDATED = "2026-12-29";

/** What kind of page it is. Search groups its results by this. */
export const PAGE_TYPES = {
  home: "Docs home",
  quickstart: "Quickstart",
  guide: "Guide",
  concept: "Concept",
  model: "Model",
  recipe: "Recipe",
  reference: "Reference",
  policy: "Policy",
  release: "Release",
  platform: "Platform",
} as const;
export type PageType = keyof typeof PAGE_TYPES;

export interface Page {
  path: string;
  lang: Lang;
  /** This page in each language, itself included. */
  versions: readonly { lang: Lang; path: string }[];
  title: string;
  /** For search results and link previews. */
  description: string;
  /** One line for llms.txt. */
  summary: string;
  updated: string;
  type: PageType;
  schema: "TechArticle" | "WebPage";
  /** The part of the site an article is in. The docs, when left out. */
  section?: { name: string; path: string };
  /** The link image, named in imagery/pages.json, and what its alt text says. */
  art: { file: string; alt: Partial<Record<Lang, string>> & { en: string } };
  markdown: string;
}

/** A page's Markdown copy. The docs home has no name of its own to add to. */
export const markdownPath = (path: string) =>
  path === "/" ? "/index.md" : `${path}.md`;

export const versionsOf = (path: string, langs: readonly Lang[] = LANGS) =>
  langs.map((lang) => ({ lang, path: localPath(path, lang) }));

interface Entry extends Pick<Page, "path" | "title" | "summary" | "art"> {
  /** For search results and link previews. Translated pages also use it in
   * place of the summary. */
  description: string;
  related: readonly string[];
  /** Left out when the page is in every language. A page whose translations
   * aren't approved yet is ["en"]. */
  langs?: readonly Lang[];
  /** Each {link} in a text goes to the next address after it. */
  body: (t: Translate, linked: Linked, colon: string) => string;
}
type Linked = (text: string, ...paths: string[]) => string;

/** One page in each of its languages. */
export const page = ({
  path,
  related,
  langs,
  body,
  ...entry
}: Entry): Page[] => {
  const versions = versionsOf(path, langs);
  return versions.map((version): Page => {
    const { lang } = version;
    const t = translator(lang);
    const title = t(entry.title);
    const description = t(entry.description);
    const summary = lang === "en" ? entry.summary : description;
    const linked: Linked = (text, ...paths) => {
      let next = 0;
      return t(text).replace(/\[([^\]]+)\]/g, (_, label) =>
        link(label, localPath(paths[next++], lang)),
      );
    };
    return {
      ...version,
      versions,
      title,
      description,
      summary,
      art: entry.art,
      updated: UPDATED,
      type: "platform",
      schema: "WebPage",
      markdown: markdownPage({
        title,
        description: summary,
        path: version.path,
        updated: UPDATED,
        related: related.map((to) => localPath(to, lang)),
        body: body(t, linked, lang === "fr" ? "\u00a0:" : ":"),
      }),
    };
  });
};
