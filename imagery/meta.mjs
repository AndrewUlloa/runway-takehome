// Link preview tags for pages, shared creations and gifts. Returns plain objects, so it works in any framework.
// The still always comes first. An app that can't play video shows the still.
import { readFileSync } from "node:fs";
import { describe } from "./share.mjs";

const LOCALES = {
  en: "en_US",
  ja: "ja_JP",
  ko: "ko_KR",
  fr: "fr_FR",
  "pt-br": "pt_BR",
};
const VIDEO_TYPES = new Set(["video/mp4", "video/webm", "video/quicktime"]);
const kinds = JSON.parse(
  readFileSync(new URL("kinds.json", import.meta.url), "utf8"),
);

const image = (url, alt) => [
  { property: "og:image", content: url },
  { property: "og:image:type", content: "image/jpeg" },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: alt },
];
const video = ({ url, type, width, height }) => [
  { property: "og:video", content: url },
  { property: "og:video:secure_url", content: url },
  { property: "og:video:type", content: type },
  { property: "og:video:width", content: String(width) },
  { property: "og:video:height", content: String(height) },
];
const twitter = (url, alt) => [
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:image", content: url },
  { name: "twitter:image:alt", content: alt },
];

/** Tags for a page in pages.json. base is the https address that serves the images and videos. */
export function pageMeta(entry, { lang = "en", base }) {
  // A page without a translated title uses the English files, and says so in its alt text.
  const art = entry.title[lang] ? lang : "en";
  const file = `${base}/${entry.slug.replaceAll("/", "-")}-og-${art}`;
  const alt = `${entry.title[art]}. ${kinds[entry.type][art]}. Runway Dev`;
  return [
    { property: "og:type", content: "website" },
    { property: "og:locale", content: LOCALES[lang] ?? LOCALES.en },
    ...image(`${file}.jpg`, alt),
    ...video({
      url: `${file}.mp4`,
      type: "video/mp4",
      width: 1200,
      height: 630,
    }),
    ...twitter(`${file}.jpg`, alt),
  ];
}

/** Tags for a shared creation or gift. The video is the creation's own, and only while it is shared. */
export function shareMeta(record, { id, lang = "en", origin }) {
  const locale = LOCALES[lang] ? lang : "en";
  const view = describe(record, locale);
  const still = `${origin}/og/share/${encodeURIComponent(id)}?lang=${locale}`;
  const alt =
    view.state === "neutral"
      ? "Runway Dev Playground"
      : `${view.title.replace("\n", "")}. ${view.kind}. Runway Dev`;
  const clip = view.state === "creation" ? record.creation.video : null;
  const plays =
    clip?.url.startsWith("https://") &&
    VIDEO_TYPES.has(clip.type) &&
    clip.width > 0 &&
    clip.height > 0;
  return [
    { property: "og:type", content: plays ? "video.other" : "website" },
    { property: "og:locale", content: LOCALES[locale] },
    ...image(still, alt),
    ...(plays ? video(clip) : []),
    ...twitter(still, alt),
  ];
}
