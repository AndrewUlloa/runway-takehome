// The reference's entries in the page list. They bring the Markdown copies, the
// link previews, the sitemap and llms.txt.

import { artOf } from "@repo/shared/content/art";
import { LANGS, type Lang, localPath } from "@repo/shared/content/locales";
import { plainText } from "@repo/shared/content/markdown";
import { type Page, UPDATED, versionsOf } from "@repo/shared/content/page";
import { completeLinks } from "../content/blocks";
import { operationMarkdown } from "./markdown";
import { overviewIn, overviewMarkdown } from "./overview";
import { HOME, referenceIn } from "./reference";

const entry = (
  lang: Lang,
  path: string,
  title: string,
  summary: string,
  markdown: () => string,
): Page => ({
  path: localPath(path, lang),
  lang,
  versions: versionsOf(path),
  title,
  description: plainText(summary),
  summary: plainText(summary),
  updated: UPDATED,
  type: "reference",
  schema: "TechArticle",
  // One image for every reference page, as in the design.
  art: artOf("api", "API reference. Runway Dev"),
  // Built when it's asked for, because some are long.
  get markdown() {
    return completeLinks(markdown(), lang);
  },
});

export const API_PAGES: readonly Page[] = LANGS.flatMap((lang) => {
  const { title, summary } = overviewIn(lang);
  return [
    entry(lang, HOME, title, summary, () => overviewMarkdown(lang)),
    ...referenceIn(lang).map((page) =>
      entry(lang, page.path, page.title, page.summary, () =>
        operationMarkdown(page),
      ),
    ),
  ];
});
