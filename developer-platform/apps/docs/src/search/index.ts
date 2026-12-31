// The search entries, made from the page list when the site builds. A page in
// content/pages.ts is found without any more work.

import { flatNav, ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import type { Page } from "@repo/shared/content/page";
import { longDate, navLabel, translator } from "@repo/shared/content/translate";
import { textIn } from "../api/text";
import { PAGES } from "../content/pages";
import { CHANGES, wordsOfChange } from "../releases/changes";
import { POSTS, postPath } from "../releases/posts";
import { plain as wordsIn } from "../releases/runway";
import { type Entry, type Group, wordsOf } from "./match";

const groupOf = ({ path, type }: Page): Group => {
  if (type === "release") return "Releases";
  if (type === "model") return "Models";
  if (type === "platform") return "Platform";
  return /^(\/[a-z-]{2,5})?\/api(\/|$)/.test(path) ? "API reference" : "Guides";
};

/** What people type for a page that uses other words. */
const ALSO_CALLED: Record<string, string> = {
  "/guides/limits": "rate limit rate limits throttling",
  "/errors/errors": "rate limit rate limits",
  "/guides/api-keys":
    "rotate key rotate keys rotating key rotation revoke key disable key delete key",
  "/guides/projects-and-environments": "budget budgets spending limit",
  "/usage/autobilling": "auto top-up top up",
  "/console/billing": "receipts invoices",
};
/** Buttons in the console that a page explains in other words. */
const BUTTONS: Record<string, string> = {
  "/guides/api-keys": "Rotate key",
};

const unique = (words: readonly string[]) => [...new Set(words)].join(" ");
/** Markdown without its first block, links' addresses and marks. */
const plain = (markdown: string) =>
  markdown
    .replace(/^---[\s\S]*?\n---/, "")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/https?:\/\/\S+/g, "");
/** A reference page repeats its request in every language, and its example
 * responses. Its fields say what it's about, so search reads only those. */
const textOf = ({ markdown, type, lang }: Page) => {
  if (type !== "reference") return markdown;
  const t = textIn(lang);
  const response = t("{status} response", { status: "\\d{3}" });
  return markdown
    .replace(new RegExp(`\\n### ${response}[\\s\\S]*?(?=\\n## )`), "")
    .replace(new RegExp(`\\n## ${t("Samples")}\\n[\\s\\S]*`), "");
};
const headingsOf = (markdown: string) =>
  [...plain(markdown).matchAll(/^#{2,3} (.+)$/gm)].map(([, text]) => text);

/** Failure codes are the first thing in a table row or a heading, such as
 * `INTERNAL.BAD_OUTPUT`. */
const CODE_ROW =
  /^\|\s*`([A-Z][A-Z_]+(?:\.[A-Z0-9_]+)+)`\s*\|\s*([^|]+?)\s*\|/gm;
const codesOf = ({ markdown, path }: Page): Entry[] =>
  [...plain(markdown).matchAll(CODE_ROW)].map(([, code, text]) => ({
    path,
    title: code,
    text: text.replace(/[`*[\]]/g, ""),
    group: "Failure code",
    names: "",
    words: "",
  }));

const dates = new Map(POSTS.map(({ slug, date }) => [postPath(slug), date]));

/** The pages in one language. One that isn't translated is there in English. */
export function entriesFor(lang: Lang): Entry[] {
  const pages = PAGES.filter(
    (page) =>
      page.lang === lang ||
      (page.lang === "en" &&
        !page.versions.some((version) => version.lang === lang)),
  );
  const t = translator(lang);
  // Runway calls two guides "Quickstart". The sidebar tells them apart.
  const sharesTitle = ({ path, title }: Page) =>
    pages.some((other) => other.title === title && other.path !== path);
  const navTitle = ({ title, versions, lang }: Page) => {
    const item = flatNav().find(({ path }) => path === versions[0].path);
    return item ? navLabel(item.label, lang) : title;
  };
  const changes = CHANGES.filter(({ post }) => !post).map((change): Entry => {
    const { title, text } = wordsOfChange(change, lang);
    return {
      path: `${localPath(ROUTES.changelog, lang)}#${change.runway.id}`,
      title,
      text: longDate(change.date, lang),
      group: "Releases",
      names: change.model ?? "",
      words: unique(wordsOf(wordsIn(text))),
    };
  });
  // A code can be on several pages. The first one keeps it.
  const codes = new Map<string, Entry>();
  for (const code of pages.flatMap(codesOf))
    if (!codes.has(code.title)) codes.set(code.title, code);
  return [
    ...pages.map((page): Entry => {
      const { path, title, description, summary } = page;
      const markdown = textOf(page);
      const [{ path: english }] = page.versions;
      const isLog = english === ROUTES.changelog;
      const date = dates.get(english);
      const button = BUTTONS[english];
      return {
        path,
        title: sharesTitle(page) ? navTitle(page) : title,
        text: date
          ? longDate(date, page.lang)
          : lang === "en"
            ? summary
            : description,
        group: groupOf(page),
        // Each change has an entry of its own.
        names: isLog
          ? ""
          : [
              // Kept whole, so the words count as one name.
              ALSO_CALLED[english] ?? "",
              button && page.lang === lang ? t(button) : "",
              unique([
                ...wordsOf(path.split("/").at(-1) ?? ""),
                ...headingsOf(markdown).flatMap(wordsOf),
              ]),
            ]
              .join(" ")
              .trim(),
        words: isLog ? "" : unique(wordsOf(plain(markdown))),
      };
    }),
    ...codes.values(),
    ...changes,
  ];
}

/** The first three of these that the site has. */
const START = [
  ROUTES.quickstart,
  "/guides/choose-a-model",
  "/guides/go-live",
  ROUTES.playground,
  ROUTES.keys,
];
const starts = new Map<Lang, readonly Entry[]>();

/** What the search dialog lists before anyone types. Every page has it, so it's
 * made once for each language. */
export function startFor(lang: Lang) {
  const made = starts.get(lang);
  if (made) return made;
  const byPath = new Map(entriesFor(lang).map((entry) => [entry.path, entry]));
  const start = START.flatMap(
    (path) => byPath.get(localPath(path, lang)) ?? byPath.get(path) ?? [],
  )
    .slice(0, 3)
    .map((entry) => ({ ...entry, names: "", words: "" }));
  starts.set(lang, start);
  return start;
}
