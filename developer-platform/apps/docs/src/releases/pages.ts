// The entries of the release pages for content/pages.ts, with their Markdown.

import { artOf } from "@repo/shared/content/art";
import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { type Page, versionsOf } from "@repo/shared/content/page";
import { longDate, translator } from "@repo/shared/content/translate";
import { CHANGES, DAYS_OF_CHANGES, wordsOfChange } from "./changes";
import {
  namesOf,
  POSTS,
  type Post,
  postPath,
  runwayOf,
  SECTIONS,
} from "./posts";
import { RUNWAY_CHANGELOG, withFullLinks } from "./runway";

/** The languages of the posts, their list and the changelog. */
export const RELEASE_LANGS: readonly Lang[] = ["en", "ja", "ko", "fr", "pt-br"];

export const TRANSLATED_RELEASES = RELEASE_LANGS.filter(
  (lang) => lang !== "en",
);

export const LATEST = CHANGES[0].date;

const colonIn = (lang: Lang) => (lang === "fr" ? "\u00a0:" : ":");

/** Runway's words, then the examples from its guides. */
function runwayBody(post: Post) {
  const examples = (post.examples ?? []).map(
    ({ title, text, sample }) =>
      `## ${title}\n\n${text}\n\n${fence(sample.fence, sample.code)}`,
  );
  const newer = post.newer
    ? `Some details here have changed since this was published. [Read the latest update](${post.newer})`
    : [];
  const source = `Text: [Runway's changelog](${RUNWAY_CHANGELOG}#${runwayOf(post).id})`;
  return withFullLinks(
    [runwayOf(post).body, ...examples, newer, source].flat().join("\n\n"),
  );
}

function postBody(post: Post, lang: Lang) {
  if (lang === "en") return runwayBody(post);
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
    const { title, summary } = namesOf(post, lang);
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
      art: artOf(
        `releases-${slug}`,
        `${namesOf(post, "en").title}. Release. Runway Dev`,
      ),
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
  const posts = POSTS.map((post) => {
    const { title, summary } = namesOf(post, lang);
    const address = `${localPath(postPath(post.slug), lang)}.md`;
    return `- ${link(title, address)} (${t(post.category)}, ${longDate(post.date, lang)})${colonIn(lang)} ${summary}`;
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
    art: artOf("releases", "Releases. Runway Dev"),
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
    if (lang === "en") {
      const entries = changes.map(
        ({ category, runway }) =>
          `### ${runway.title}\n\n${category}\n\n${withFullLinks(runway.body)}`,
      );
      return `## ${longDate(date, lang)}\n\n${entries.join("\n\n")}`;
    }
    const lines = changes.map((change) => {
      const { category, post } = change;
      const { title, text } = wordsOfChange(change, lang);
      const name = post
        ? link(title, `${localPath(postPath(post), lang)}.md`)
        : title;
      return `- ${t(category)}${colonIn(lang)} ${name}. ${text}`;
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
    art: artOf("changelog", "Changelog. Runway Dev"),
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
