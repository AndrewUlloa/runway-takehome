import { ROUTES } from "@repo/shared/content/links";
import type { APIRoute } from "astro";
import { CHANGES } from "../../releases/changes";
import { feed, rss } from "../../releases/feed";

export const GET: APIRoute = () =>
  rss(
    feed(
      {
        title: "Changelog",
        text: "Every change to the API, newest first.",
        path: ROUTES.changelog,
      },
      CHANGES.map((change) => ({
        ...change,
        path: `${ROUTES.changelog}#${change.date}`,
      })),
    ),
  );
