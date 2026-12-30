import { ROUTES } from "@repo/shared/content/links";
import type { APIRoute } from "astro";
import { feed, rss } from "../../releases/feed";
import { POSTS, postPath } from "../../releases/posts";

export const GET: APIRoute = () =>
  rss(
    feed(
      {
        title: "Releases",
        text: "What is new and what to do about it.",
        path: ROUTES.releases,
      },
      POSTS.map(({ slug, summary, ...post }) => ({
        ...post,
        text: summary,
        path: postPath(slug),
      })),
    ),
  );
