// The entries of the release pages for content/pages.ts, with their Markdown.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { type Page, versionsOf } from "@repo/shared/content/page";
import { longDate, translator } from "@repo/shared/content/translate";
import { CHANGES, DAYS_OF_CHANGES } from "./changes";
import { POSTS, type Post, postPath, SECTIONS } from "./posts";

/** The languages of the posts, their list and the changelog. */
export const RELEASE_LANGS: readonly Lang[] = ["en", "ja", "ko", "fr", "pt-br"];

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
${post.newer ? `\n${t("Some details here have changed since this was published.")} ${link(t("Read the latest update"), localPath(post.newer, lang))}\n` : ""}`;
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
        related: [localPath(ROUTES.changelog, lang), releases],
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
      related: [localPath(ROUTES.changelog, lang)],
      body: `${description}\n\n${posts.join("\n")}`,
    }),
  };
});

const changelogVersions = versionsOf(ROUTES.changelog, RELEASE_LANGS);
const changelogPages = changelogVersions.map(({ lang, path }): Page => {
  const t = translator(lang);
  const title = t("Changelog");
  const description = t("Every change to the API, newest first.");
  const days = DAYS_OF_CHANGES.map(({ date, changes }) => {
    const lines = changes.map(({ category, title, text, post }) => {
      const name = post
        ? link(t(title), `${localPath(postPath(post), lang)}.md`)
        : t(title);
      return `- ${t(category)}${colonIn(lang)} ${name}. ${t(text)}`;
    });
    return `## ${longDate(date, lang)}\n\n${lines.join("\n")}`;
  });
  return {
    path,
    lang,
    versions: changelogVersions,
    title,
    description,
    summary: description,
    updated: LATEST,
    type: "release",
    schema: "WebPage",
    art: { file: "changelog", alt: { en: "Changelog. Runway Dev" } },
    markdown: markdownPage({
      title,
      description,
      path,
      updated: LATEST,
      related: [localPath(ROUTES.releases, lang)],
      body: `${description}\n\n${days.join("\n\n")}`,
    }),
  };
});

export const RELEASE_PAGES: readonly Page[] = [
  ...indexPages,
  ...POSTS.flatMap(postPage),
  ...changelogPages,
];
