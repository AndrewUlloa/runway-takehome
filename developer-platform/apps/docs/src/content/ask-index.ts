// Every page of the docs, cut into sections, for Ask AI to search. It's made
// from the page list when the site builds, so a new page needs no more work.

import type { Lang } from "@repo/shared/content/locales";
import type { Page } from "@repo/shared/content/page";
import { SITE } from "@repo/shared/content/site";
import { longDate, translator } from "@repo/shared/content/translate";
import type { Section } from "@repo/shared/lib/ask";
import { marked } from "marked";
import { groupsIn } from "../api/operations";
import { textIn } from "../api/text";
import { DAYS_OF_CHANGES } from "../releases/changes";
import {
  POSTS,
  postPath,
  sectionsOf as sectionsOfPost,
} from "../releases/posts";
import { findContent, type Heading, isHeading } from "./content";
import { PAGES } from "./pages";
import { quickstart } from "./quickstart";

/** The headings with an address of their own on the pages that aren't written
 * as Markdown files. */
function headingsOf({ lang, type, versions: [{ path }] }: Page): Heading[] {
  if (type === "quickstart") return [...quickstart(lang).headings];
  if (path === "/changelog")
    return DAYS_OF_CHANGES.flatMap(({ date, changes }) => [
      { id: date, label: longDate(date, lang) },
      ...changes.map(({ runway: { id, title } }) => ({ id, label: title })),
    ]);
  if (type === "release") {
    const post = POSTS.find(({ slug }) => postPath(slug) === path);
    return post ? sectionsOfPost(post, lang) : [];
  }
  if (path === "/api") {
    const t = textIn(lang);
    return [
      { id: "headers", label: t("Headers") },
      { id: "basics", label: t("Basics") },
      { id: "errors", label: t("Errors") },
      ...groupsIn(t).map(({ id, title }) => ({
        id: id.toLowerCase().replaceAll(" ", "-"),
        label: title,
      })),
    ];
  }
  if (path.startsWith("/api/")) {
    const t = textIn(lang);
    return [
      { id: "parameters", label: t("Parameters") },
      { id: "response", label: t("Response") },
      { id: "errors", label: t("Errors") },
    ];
  }
  return [];
}

function sectionsOf(page: Page): Section[] {
  const { path, lang, title, versions } = page;
  const content = findContent(versions[0].path, lang);
  const known = new Map(
    headingsOf(page).map(({ id, label }) => [label, id] as const),
  );
  const sections: Section[] = [];
  let anchors = 0;
  /** The words and address of the h2 that an h3 is under. */
  let above = { heading: "", anchor: "" };
  let current: Section = { path, title, heading: "", anchor: "", text: "" };
  const end = () => {
    current.text = current.text.trim();
    if (current.text) sections.push(current);
  };
  const body = page.markdown
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    // The model and the panel know which site this is.
    .replaceAll(`${SITE}/`, "/")
    .replace(/(\]\(\/[^)#]*?)\.md(#[^)]*)?\)/g, "$1$2)");
  for (const token of marked.lexer(body)) {
    if (!isHeading(token)) {
      current.text += token.raw;
      continue;
    }
    if (token.depth === 1) continue;
    const label = token.text.replace(/`/g, "");
    // The parts of a reference page's fields and responses stay together.
    if (token.depth > 2 && above.anchor && !content && path.includes("/api/")) {
      current.text += `**${label}**\n\n`;
      continue;
    }
    end();
    const anchor = content
      ? content.anchors[anchors++]
      : (known.get(label) ?? (token.depth > 2 ? above.anchor : ""));
    if (token.depth === 2) above = { heading: label, anchor };
    current = {
      path,
      title,
      heading:
        token.depth > 2 && above.heading ? `${above.heading}: ${label}` : label,
      anchor,
      text: "",
    };
  }
  end();
  return sections;
}

export const sectionsIn = (lang: Lang): Section[] =>
  PAGES.filter((page) => page.lang === lang).flatMap(sectionsOf);
