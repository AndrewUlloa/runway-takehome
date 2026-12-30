// The entries of the release pages for content/pages.ts, with their Markdown.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { type Page, versionsOf } from "@repo/shared/content/page";
import { longDate, translator } from "@repo/shared/content/translate";
import { CHANGES, DAYS_OF_CHANGES } from "./changes";
import { POSTS, type Post, postPath, SECTIONS } from "./posts";

/** The languages of the posts and their list. Add one once its texts are
 * approved. The changelog stays in English. */
export const RELEASE_LANGS: readonly Lang[] = ["en"];

export const TRANSLATED_RELEASES = RELEASE_LANGS.filter(
  (lang) => lang !== "en",
);

export const LATEST = CHANGES[0].date;

const colonIn = (lang: Lang) => (lang === "fr" ? "\u00a0:" : ":");

function postBody(post: Post, lang: Lang) {
  const t = translator(lang);
  const [changed, limits, affects, todo] = SECTIONS.map(({ label }) =>
    t(label),
  );
  return `
${t(post.summary)}

## ${changed}

${post.changed.map((text) => t(text)).join("\n\n")}
${post.sample ? `\n${fence(post.sample.fence, post.sample.code)}\n` : ""}
## ${limits}

${post.limits.map(({ label, value }) => `- ${t(label)}${colonIn(lang)} ${t(value)}`).join("\n")}

## ${affects}

${t(post.affects)}

## ${todo}

**${t(post.todo.title)}**

${t(post.todo.text)}
${post.newer ? `\n${t("Some details here have changed since this was published.")} ${link(t("Read the latest update"), post.newer)}\n` : ""}`;
}

const postPage = (post: Post): Page[] => {
  const { slug, date } = post;
  const versions = versionsOf(postPath(slug), RELEASE_LANGS);
  return versions.map(({ lang, path }): Page => {
    const t = translator(lang);
    const title = t(post.title);
    const summary = t(post.summary);
    const releases = localPath(ROUTES.releases, lang);
    return {
      path,
      lang,
      versions,
      title,
      description: summary,
      summary,
      updated: date,
      type: "release",
      schema: "TechArticle",
      section: { name: t("Releases"), path: releases },
      art: {
        file: `releases-${slug}`,
        alt: { en: `${post.title}. Release. Runway Dev` },
      },
      markdown: markdownPage({
        title,
        description: summary,
        path,
        updated: date,
        related: [ROUTES.changelog, releases],
        body: postBody(post, lang),
      }),
    };
  });
};

const indexVersions = versionsOf(ROUTES.releases, RELEASE_LANGS);
const indexPages = indexVersions.map(({ lang, path }): Page => {
  const t = translator(lang);
  const title = t("Releases");
  const description = t("What is new and what to do about it.");
  const posts = POSTS.map(({ slug, title, summary, date, category }) => {
    const address = `${localPath(postPath(slug), lang)}.md`;
    return `- ${link(t(title), address)} (${t(category)}, ${longDate(date, lang)})${colonIn(lang)} ${t(summary)}`;
  });
  return {
    path,
    lang,
    versions: indexVersions,
    title,
    description,
    summary: description,
    updated: LATEST,
    type: "release",
    schema: "WebPage",
    art: { file: "releases", alt: { en: "Releases. Runway Dev" } },
    markdown: markdownPage({
      title,
      description,
      path,
      updated: LATEST,
      related: [ROUTES.changelog],
      body: `${description}\n\n${posts.join("\n")}`,
    }),
  };
});

const changelog = {
  title: "Changelog",
  description: "Every change to the API, newest first.",
};

export const RELEASE_PAGES: readonly Page[] = [
  ...indexPages,
  ...POSTS.flatMap(postPage),
  {
    path: ROUTES.changelog,
    lang: "en",
    versions: versionsOf(ROUTES.changelog, ["en"]),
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
