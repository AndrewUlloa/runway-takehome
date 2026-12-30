// The two feeds, in each language.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import { CHANGES } from "./changes";
import { feed, rss } from "./feed";
import { POSTS, postPath } from "./posts";

export function releasesFeed(lang: Lang) {
  const t = translator(lang);
  return rss(
    feed(
      {
        title: t("Releases"),
        text: t("What is new and what to do about it."),
        path: localPath(ROUTES.releases, lang),
        lang,
      },
      POSTS.map(({ slug, title, summary, category, date }) => ({
        title: t(title),
        text: t(summary),
        category: t(category),
        date,
        path: localPath(postPath(slug), lang),
      })),
    ),
  );
}

export function changelogFeed(lang: Lang) {
  const t = translator(lang);
  const path = localPath(ROUTES.changelog, lang);
  return rss(
    feed(
      {
        title: t("Changelog"),
        text: t("Every change to the API, newest first."),
        path,
        lang,
      },
      CHANGES.map(({ title, text, category, date }) => ({
        title: t(title),
        text: t(text),
        category: t(category),
        date,
        path: `${path}#${date}`,
      })),
    ),
  );
}
