// The two feeds, in each language.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import { CHANGES, wordsOfChange } from "./changes";
import { feed, rss } from "./feed";
import { namesOf, POSTS, postPath } from "./posts";
import { plain } from "./runway";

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
      POSTS.map((post) => {
        const { title, summary } = namesOf(post, lang);
        return {
          title,
          text: summary,
          category: t(post.category),
          date: post.date,
          path: localPath(postPath(post.slug), lang),
        };
      }),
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
      CHANGES.map((change) => {
        const { title, text } = wordsOfChange(change, lang);
        return {
          title,
          text: plain(text),
          category: t(change.category),
          date: change.date,
          path: `${path}#${change.runway.id}`,
        };
      }),
    ),
  );
}
