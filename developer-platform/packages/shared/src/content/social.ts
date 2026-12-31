// Link preview tags. The tag set and file names follow imagery/meta.mjs, which
// draws the images and videos.

import { existsSync } from "node:fs";
import { join } from "node:path";
import { LOCALES } from "./locales";
import type { Page } from "./page";
import { absolute, SITE_NAME } from "./site";

export type Tag =
  | { property: string; content: string }
  | { name: string; content: string };

const SIZE = { width: "1200", height: "630" };
/** The docs app serves these files for both apps, and both build from their own
 * folder in apps/. */
const published = (path: string) =>
  existsSync(join(process.cwd(), "../docs/public", path));

/** What a link preview shows of a page. */
export type Card = Pick<Page, "path" | "lang" | "versions" | "art">;

interface Options {
  title: string;
  description: string;
  /** Whether a file is in the public folder. Tests replace it. */
  exists?: (path: string) => boolean;
}

/** The image comes first, so an app that can't play video shows it. The video
 * is added once its file exists. */
export function socialTags(
  page: Card,
  { title, description, exists = published }: Options,
): Tag[] {
  const { lang } = page;
  // A page without translated art uses the English files.
  const art = page.art.alt[lang] ? lang : "en";
  const alt = page.art.alt[art] ?? page.art.alt.en;
  const file = `/og/${page.art.file}-og-${art}`;
  if (!exists(`${file}.jpg`))
    throw new Error(`Missing apps/docs/public${file}.jpg`);
  const image = absolute(`${file}.jpg`);
  const video = absolute(`${file}.mp4`);

  return [
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: absolute(page.path) },
    { property: "og:locale", content: LOCALES[lang].og },
    ...page.versions
      .filter((version) => version.lang !== lang)
      .map((version) => ({
        property: "og:locale:alternate",
        content: LOCALES[version.lang].og,
      })),
    { property: "og:image", content: image },
    { property: "og:image:type", content: "image/jpeg" },
    { property: "og:image:width", content: SIZE.width },
    { property: "og:image:height", content: SIZE.height },
    { property: "og:image:alt", content: alt },
    ...(exists(`${file}.mp4`)
      ? [
          { property: "og:video", content: video },
          { property: "og:video:secure_url", content: video },
          { property: "og:video:type", content: "video/mp4" },
          { property: "og:video:width", content: SIZE.width },
          { property: "og:video:height", content: SIZE.height },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: alt },
  ];
}
