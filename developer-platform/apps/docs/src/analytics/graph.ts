// The real links between the pages, read from their Markdown when the site
// builds. The menu, the sidebar and previous and next don't count.

import { PAGE_TYPES, type PageType } from "@repo/shared/content/page";
import { SITE } from "@repo/shared/content/site";
import { PAGES } from "../content/pages";
import { entriesFor } from "../search";
import { find, prepare, wordsOf } from "../search/match";
import { SEARCHES } from "./searches";

export interface GraphPage {
  path: string;
  title: string;
  type: PageType;
  typeName: string;
  updated: string;
  hasCode: boolean;
}
export interface GraphLink {
  from: string;
  to: string;
  /** Under "Related", or in the text. */
  place: "related" | "text";
}
export interface GraphSearch {
  query: string;
  /** How many results search really finds, and the first one. */
  results: number;
  first?: string;
  /** When nothing is found, a page with one of the words in its title. */
  closest?: string;
}
export interface Graph {
  pages: GraphPage[];
  links: GraphLink[];
  searches: GraphSearch[];
}

const RELATED = /^related: \[(.*)\]$/m;
const IN_TEXT = /\]\((https:[^)\s]+)\)/g;

/** Each page links to another at most once in each place. */
export function linksOf(from: string, markdown: string): GraphLink[] {
  const each = (urls: string[], place: GraphLink["place"]) => {
    const paths = urls
      .filter((url) => url.startsWith(`${SITE}/`))
      .map((url) => new URL(url).pathname.replace(/\.md$/, ""));
    return [...new Set(paths)].map((to) => ({ from, to, place }));
  };
  const text = [...markdown.matchAll(IN_TEXT)].map(([, url]) => url);
  const related = RELATED.exec(markdown)?.[1] ?? "";
  return [
    ...each(text, "text"),
    ...each(related.split(", "), "related"),
  ].filter(({ to }) => to !== from);
}

export function graph(): Graph {
  const pages = PAGES.filter(({ lang }) => lang === "en");
  const known = new Set(pages.map(({ path }) => path));
  const index = prepare(entriesFor("en"));
  return {
    pages: pages.map(({ path, title, type, updated, markdown }) => ({
      path,
      title,
      type,
      typeName: PAGE_TYPES[type],
      updated,
      hasCode: markdown.includes("```"),
    })),
    links: pages
      .flatMap(({ path, markdown }) => linksOf(path, markdown))
      // A link to a file, such as /llms.txt, isn't between two pages.
      .filter(({ to }) => known.has(to)),
    searches: SEARCHES.map(({ query }) => {
      const { count, groups } = find(index, query);
      const closest = count
        ? undefined
        : query
            .split(" ")
            .map((word) =>
              index.find(({ entry }) =>
                wordsOf(entry.title).some((item) => item.startsWith(word)),
              ),
            )
            .find((page) => page !== undefined)?.entry.title;
      return {
        query,
        results: count,
        first: groups[0]?.entries[0].title,
        closest,
      };
    }),
  };
}
