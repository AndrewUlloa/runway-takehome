// The entries of the release pages for content/pages.ts, with their Markdown.

import { ROUTES } from "@repo/shared/content/links";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import type { Page } from "@repo/shared/content/page";
import { longDate } from "@repo/shared/content/translate";
import { CHANGES, DAYS_OF_CHANGES } from "./changes";
import { POSTS, type Post, postPath } from "./posts";

/** These pages are in English only, so they have one version. */
const english = (path: string) => ({
  path,
  lang: "en" as const,
  versions: [{ lang: "en" as const, path }],
});

export const LATEST = CHANGES[0].date;

const postBody = (post: Post) => `
${post.summary}

## What changed

${post.changed.join("\n\n")}
${post.sample ? `\n${fence(post.sample.fence, post.sample.code)}\n` : ""}
## Limits and price

${post.limits.map(({ label, value }) => `- ${label}: ${value}`).join("\n")}

## Who it affects

${post.affects}

## What to do

${post.todo.title}. ${post.todo.text}
${post.newer ? `\nSome details here have changed since this was published. ${link("Read the latest update", post.newer)}.\n` : ""}`;

const postPage = (post: Post): Page => {
  const { slug, title, summary, date } = post;
  const path = postPath(slug);
  return {
    ...english(path),
    title,
    description: summary,
    summary,
    updated: date,
    type: "release",
    schema: "TechArticle",
    section: { name: "Releases", path: ROUTES.releases },
    art: {
      file: `releases-${slug}`,
      alt: { en: `${title}. Release. Runway Dev` },
    },
    markdown: markdownPage({
      title,
      description: summary,
      path,
      updated: date,
      related: [ROUTES.changelog, ROUTES.releases],
      body: postBody(post),
    }),
  };
};

const index = {
  title: "Releases",
  description: "What is new and what to do about it.",
};
const changelog = {
  title: "Changelog",
  description: "Every change to the API, newest first.",
};

export const RELEASE_PAGES: readonly Page[] = [
  {
    ...english(ROUTES.releases),
    ...index,
    summary: index.description,
    updated: LATEST,
    type: "release",
    schema: "WebPage",
    art: { file: "releases", alt: { en: "Releases. Runway Dev" } },
    markdown: markdownPage({
      ...index,
      path: ROUTES.releases,
      updated: LATEST,
      related: [ROUTES.changelog],
      body: `${index.description}

${POSTS.map(
  ({ slug, title, summary, date, category }) =>
    `- ${link(title, `${postPath(slug)}.md`)} (${category}, ${longDate(date, "en")}): ${summary}`,
).join("\n")}`,
    }),
  },
  ...POSTS.map(postPage),
  {
    ...english(ROUTES.changelog),
    ...changelog,
    summary: changelog.description,
    updated: LATEST,
    type: "release",
    schema: "WebPage",
    art: { file: "changelog", alt: { en: "Changelog. Runway Dev" } },
    markdown: markdownPage({
      ...changelog,
      path: ROUTES.changelog,
      updated: LATEST,
      related: [ROUTES.releases],
      body: `${changelog.description}

${DAYS_OF_CHANGES.map(
  ({ date, changes }) => `## ${longDate(date, "en")}

${changes
  .map(
    ({ category, title, text, post }) =>
      `- ${category}: ${post ? link(title, `${postPath(post)}.md`) : title}. ${text}`,
  )
  .join("\n")}`,
).join("\n\n")}`,
    }),
  },
];
