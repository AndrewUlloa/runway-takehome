// The reference's entries in the page list. They bring the Markdown copies, the
// link previews, the sitemap and llms.txt.

import { type Page, UPDATED } from "@repo/shared/content/page";
import { operationMarkdown } from "./markdown";
import { OVERVIEW, overviewMarkdown } from "./overview";
import { HOME, REFERENCE } from "./reference";

const entry = (
  path: string,
  title: string,
  summary: string,
  markdown: () => string,
): Page => ({
  path,
  lang: "en",
  versions: [{ lang: "en", path }],
  title,
  description: summary,
  summary,
  updated: UPDATED,
  type: "reference",
  schema: "TechArticle",
  // One image for every reference page, as in the design.
  art: { file: "api", alt: { en: "API reference. Runway Dev" } },
  // Built when it's asked for, because some are long.
  get markdown() {
    return markdown();
  },
});

export const API_PAGES: readonly Page[] = [
  entry(HOME, OVERVIEW.title, OVERVIEW.summary, overviewMarkdown),
  ...REFERENCE.map((page) =>
    entry(page.path, page.title, page.summary, () => operationMarkdown(page)),
  ),
];
