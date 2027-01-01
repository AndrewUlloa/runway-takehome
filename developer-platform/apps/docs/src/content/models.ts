// The models, read from their own pages in articles/models. A model's name, use
// and price are written once, on its page.

import type { Lang } from "@repo/shared/content/locales";
import type { Tokens } from "marked";
import { CONTENT, type ContentPage, findContent } from "./content";
import { modelImage } from "./model-images";

export const MAKES = {
  video: "Video",
  image: "Image",
  audio: "Audio",
  "3d": "3D",
  upscale: "Upscale and HDR",
  realtime: "Real-time",
} as const;
export type Makes = keyof typeof MAKES;

export interface Model {
  id: string;
  path: string;
  name: string;
  makes: Makes;
  maker: string;
  text: string;
  price: string;
  /** The address of its picture. */
  image: string;
}

/** The list starts with these. The rest follow, newest first. */
const FIRST = [
  "gen4.5",
  "aleph2",
  "gen4_turbo",
  "act_two",
  "muse_video_2",
  "seedance2_6",
  "veo3.1",
  "muse_image_2",
  "nano_banana_3",
  "fish_s2_1_pro",
  "ace_music_v1",
  "mirelo_sfx_2_1",
  "tripo3d_h3_5",
];

export const isMakes = (value?: string): value is Makes =>
  value !== undefined && value in MAKES;

const idOf = ({ path }: ContentPage) => path.replace("/models/", "");

const facts = ({ path, tokens }: ContentPage) => {
  const box = tokens.find(
    (token) => token.type === "code" && (token as Tokens.Code).lang === "facts",
  ) as Tokens.Code | undefined;
  if (!box) throw new Error(`${path} has no facts`);
  return box.text.split("\n");
};

/** A line of the box under the title, such as "Price: $0.12 a second". The
    labels of a translated page are translated, so its line is found by place. */
function fact(english: ContentPage, label: string, page = english) {
  const at = facts(english).findIndex((row) => row.startsWith(`${label}: `));
  const line = facts(page)[at];
  if (!line) throw new Error(`${page.path} has no "${label}" in its facts`);
  return line.slice(line.indexOf(": ") + 2);
}

const rank = (page: ContentPage) => {
  const at = FIRST.indexOf(idOf(page));
  return at < 0 ? FIRST.length : at;
};
const PAGES = CONTENT.filter(
  // A retired model keeps its page, but nobody can choose it.
  ({ lang, type, retired }) => lang === "en" && type === "model" && !retired,
).sort(
  (a, b) =>
    rank(a) - rank(b) ||
    (b.added ?? "").localeCompare(a.added ?? "") ||
    a.title.localeCompare(b.title),
);

export const models = (lang: Lang): Model[] =>
  PAGES.map((english) => {
    if (!isMakes(english.makes))
      throw new Error(`${english.path} doesn't say what it makes`);
    const page = findContent(english.path, lang) ?? english;
    return {
      id: idOf(english),
      path: english.path,
      name: english.title,
      makes: english.makes,
      maker: fact(english, "Made by"),
      text: page.summary.replace(/[.。]$/, ""),
      price: fact(english, "Price", page),
      image: modelImage(idOf(english)),
    };
  });

/** The models before and after one in the list. */
export function modelNeighbors(path: string) {
  const list = PAGES.map(({ title, path: to }) => ({ label: title, path: to }));
  const at = list.findIndex((item) => item.path === path);
  return at < 0 ? {} : { previous: list[at - 1], next: list[at + 1] };
}
