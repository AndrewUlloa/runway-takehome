// The docs pages written as Markdown in src/articles/. A file's place in that
// folder is its address, so src/articles/guides/video.md is /guides/video. Its
// Japanese version is src/articles-i18n/ja/guides/video.md, and so on.

import { type Lang, TRANSLATED } from "@repo/shared/content/locales";
import { PAGE_TYPES, type PageType } from "@repo/shared/content/page";
import { marked, type Token, type Tokens } from "marked";

export interface Heading {
  id: string;
  label: string;
}

export interface Related {
  path: string;
  /** Why to go there. */
  reason: string;
}

export interface ContentPage {
  /** The English address. */
  path: string;
  lang: Lang;
  title: string;
  /** The line under the title. */
  summary: string;
  /** For search results and link previews. */
  description: string;
  type: PageType;
  updated: string;
  /** For a model: when Runway added it, and what it makes. */
  added?: string;
  makes?: string;
  /** For a model that no longer works: the day it stopped. */
  retired?: string;
  related: readonly Related[];
  tokens: readonly Token[];
  /** The h2 headings, for "On this page". */
  headings: readonly Heading[];
  /** Every heading's address. */
  anchors: readonly string[];
}

const FIELDS = ["title", "summary", "type", "updated"] as const;

/** Reads "name: value" lines, and one list of "- /path: reason" lines. */
function frontmatter(source: string, file: string) {
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source) ?? [];
  if (!head) throw new Error(`${file} has no frontmatter`);
  const values: Record<string, string> = {};
  const related: Related[] = [];
  for (const line of head.split("\n")) {
    const link = /^\s*- (\/\S*): (.+)$/.exec(line);
    const field = /^(\w+):\s*(.*)$/.exec(line);
    if (link) related.push({ path: link[1], reason: link[2] });
    else if (field) values[field[1]] = field[2];
    else throw new Error(`${file}: can't read "${line}"`);
  }
  for (const field of FIELDS)
    if (!values[field]) throw new Error(`${file} has no ${field}`);
  if (!(values.type in PAGE_TYPES))
    throw new Error(`${file}: unknown type "${values.type}"`);
  return { values, related, body };
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[`’'"]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

/** A heading's words without their Markdown, and its address. Two headings
 * with the same words need their own: "## Price {#price-4k}". */
export function headingOf(token: Tokens.Heading): Heading {
  const [, words, id] = /^(.*?)(?:\s*\{#([\w.-]+)\})?$/.exec(token.text) ?? [];
  return { id: id ?? slugify(words), label: words.replace(/`/g, "") };
}

export const isHeading = (token: Token): token is Tokens.Heading =>
  token.type === "heading";

export function parsePage(
  source: string,
  path: string,
  lang: Lang = "en",
): ContentPage {
  const { values, related, body } = frontmatter(source, path);
  const tokens = marked.lexer(body);
  const all = tokens.filter(isHeading).map(headingOf);
  const twice = all.find(({ id }, at) =>
    all.slice(at + 1).some((other) => other.id === id),
  );
  if (twice) throw new Error(`${path} has two headings with #${twice.id}`);
  return {
    path,
    lang,
    title: values.title,
    summary: values.summary,
    description: values.description || values.summary,
    type: values.type as PageType,
    updated: values.updated,
    added: values.added,
    makes: values.makes,
    retired: values.retired,
    related,
    tokens,
    headings: tokens
      .filter(isHeading)
      .filter(({ depth }) => depth === 2)
      .map(headingOf),
    anchors: all.map(({ id }) => id),
  };
}

const english = import.meta.glob<string>("../articles/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
const translated = import.meta.glob<string>("../articles-i18n/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const pathOf = (file: string, folder: string) =>
  `/${file.replace(folder, "").replace(/\.md$/, "")}`.replace(/^\/index$/, "/");

/** A translation of words that the English page no longer has. Until it's
 * translated again, readers get the English page. */
const OUTDATED = /^---\n(?:.+\n)*?outdated: true\n/;

export const CONTENT: readonly ContentPage[] = [
  ...Object.entries(english).map(([file, source]) =>
    parsePage(source, pathOf(file, "../articles/")),
  ),
  ...TRANSLATED.flatMap((lang) => {
    const folder = `../articles-i18n/${lang}/`;
    return Object.entries(translated)
      .filter(
        ([file, source]) => file.startsWith(folder) && !OUTDATED.test(source),
      )
      .map(([file, source]) => parsePage(source, pathOf(file, folder), lang));
  }),
];

export const findContent = (path: string, lang: Lang = "en") =>
  CONTENT.find((page) => page.path === path && page.lang === lang);
