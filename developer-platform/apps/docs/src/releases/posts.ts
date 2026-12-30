// The release blog. Each post covers one entry in changes.ts and shows what
// Runway wrote, or our translation of it (runway.ts). Newest first. The draft
// about the redesign isn't here: List.astro has its card.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import type { Language } from "@repo/shared/sim/code";
import { type Category, CHANGES } from "./changes";
import { type Entry, entryIn } from "./runway";

interface Sample {
  title: "Request" | "Request body";
  /** What the highlighter reads it as. JSON has only strings to color. */
  language: Language;
  /** The name of the language in Markdown. */
  fence: string;
  code: string;
}

export interface Example {
  id: string;
  title: string;
  /** Markdown above the code. */
  text: string;
  /** The page of Runway's that has it. */
  source: string;
  sample: Sample;
}

export interface Post {
  slug: string;
  /** YYYY-MM-DD. */
  date: string;
  category: Category;
  /** Shown as a link once the page exists, and as plain text until then. */
  related: readonly { label: string; path: string; text: string }[];
  /** From Runway's own guides, in its words. */
  examples?: readonly Example[];
  /** Where to read about a later change to something this post says. */
  newer?: string;
}

const json = (body: object): Sample => ({
  title: "Request body",
  language: "cli",
  fence: "json",
  code: JSON.stringify(body, null, 2),
});

export const CHANGELOG_LINK = {
  label: "Changelog",
  path: ROUTES.changelog,
  text: "Every change, newest first",
};

export const POSTS: readonly Post[] = [
  {
    slug: "muse-video-2-clips-and-sound",
    date: "2026-12-21",
    category: "Models",
    related: [
      {
        label: "Muse Video 2",
        path: "/models/muse_video_2",
        text: "Price, sizes and usage rules",
      },
      {
        label: "Inputs and uploads",
        path: "/assets/inputs",
        text: "Send images, video and audio with a request",
      },
    ],
  },
  {
    slug: "seedance-2-6",
    date: "2026-12-18",
    category: "Models",
    related: [
      {
        label: "Seedance 2.6",
        path: "/models/seedance2_6",
        text: "Price, sizes and usage rules",
      },
      {
        label: "Choose a model",
        path: "/guides/choose-a-model",
        text: "Compare price, length and inputs",
      },
    ],
  },
  {
    slug: "kling-4-5",
    date: "2026-12-14",
    category: "Models",
    examples: [
      {
        id: "render-a-preview",
        title: "Render a preview",
        text: "Render a faster 480p preview to check a prompt, then enhance the take you keep to 1080p. When `draft` is `true`, a 1080p `ratio` still renders a 480p preview at that aspect ratio.",
        source:
          "https://docs.dev.runwayml.com/guides/models/#kling-45-draft-mode",
        sample: json({
          model: "kling_4_5",
          promptText:
            "A wide tracking shot of a commuter train crossing a snowy iron bridge at dusk",
          ratio: "1920:1080",
          duration: 5,
          draft: true,
        }),
      },
      {
        id: "enhance-a-preview-to-1080p",
        title: "Enhance a preview to 1080p",
        text: "Send enhancement requests to [text to video](/api/text-to-video), including for previews created on image to video. Include only `model` and `draftTaskId`. The API rejects requests that combine `draftTaskId` with `promptText`, `ratio`, `duration`, or `draft: true`.",
        source:
          "https://docs.dev.runwayml.com/guides/models/#kling-45-draft-mode",
        sample: json({
          model: "kling_4_5",
          draftTaskId: "11111111-1111-4111-8111-111111111111",
        }),
      },
    ],
    related: [
      {
        label: "Kling 4.5",
        path: "/models/kling_4_5",
        text: "Price, sizes and usage rules",
      },
      {
        label: "Choose a model",
        path: "/guides/choose-a-model",
        text: "Compare price, length and inputs",
      },
    ],
  },
  {
    slug: "nano-banana-3",
    date: "2026-12-08",
    category: "Models",
    newer: `${ROUTES.changelog}#2026-12-11-nano-banana-3-mask-edits-backgrounds-and-svg-designs`,
    related: [
      {
        label: "Nano Banana 3",
        path: "/models/nano_banana_3",
        text: "Price, sizes and usage rules",
      },
      {
        label: "Choose a model",
        path: "/guides/choose-a-model",
        text: "Compare price, length and inputs",
      },
    ],
  },
  {
    slug: "api-key-last-used",
    date: "2026-12-03",
    category: "Features",
    related: [
      {
        label: "API keys",
        path: ROUTES.keys,
        text: "Create, check and disable keys",
      },
    ],
  },
  {
    slug: "workspace-members",
    date: "2026-11-20",
    category: "Features",
    examples: [
      {
        id: "take-a-snapshot-of-workspace-members",
        title: "Take a snapshot of workspace members",
        text: "`/v1/organization/webapp/members` returns one row per person per workspace: current members, pending invites, and members who were removed. It describes each workspace as it is when you call it, so there is no `from` or `to`.",
        source: "https://docs.dev.runwayml.com/usage/workspace-reporting/",
        sample: {
          title: "Request",
          language: "curl",
          fence: "sh",
          code: `curl -G https://api.dev.runwayml.com/v1/organization/webapp/members \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: 2024-11-06" \\
  --data-urlencode "limit=100"`,
        },
      },
    ],
    related: [
      {
        label: "Workspace reporting",
        path: "/usage/workspace-reporting",
        text: "Export credit use and audit logs",
      },
    ],
  },
  {
    slug: "request-tags",
    date: "2026-11-18",
    category: "Features",
    examples: [
      {
        id: "tag-a-request",
        title: "Tag a request",
        text: "The header is a comma-separated list of up to 10 tags. Each tag is a plain label (`campaign-q4`) or a `key:value` pair (`team:growth`). A pair splits on the first colon, so `region:us:west` is the key `region` and the value `us:west`.",
        source: "https://docs.dev.runwayml.com/usage/request-tags/",
        sample: {
          title: "Request",
          language: "curl",
          fence: "sh",
          code: `curl -X POST https://api.dev.runwayml.com/v1/image_to_video \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: 2024-11-06" \\
  -H "X-Runway-Tags: team:growth,env:prod,campaign-q4" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "seedance2_5",
    "promptImage": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "promptText": "A timelapse on a sunny day with clouds flying by",
    "ratio": "1280:720",
    "duration": 5
  }'`,
        },
      },
    ],
    related: [
      {
        label: "Request tags",
        path: "/usage/request-tags",
        text: "The rules for tags, with samples",
      },
    ],
  },
];

/** What Runway wrote about it. */
export function runwayOf({ slug }: Post): Entry {
  const change = CHANGES.find(({ post }) => post === slug);
  if (!change) throw new Error(`No change has the post "${slug}"`);
  return change.runway;
}

/** The title and the line for lists and link previews. */
export function namesOf(post: Post, lang: Lang) {
  const { title, lead } = entryIn(runwayOf(post), lang);
  return { title, summary: lead };
}

/** The examples of a post, with links to the pages in this language. */
export function examplesOf({ examples = [] }: Post, lang: Lang) {
  const t = translator(lang);
  return examples.map((example) => ({
    ...example,
    title: t(example.title),
    text: t(example.text).replace(
      /\]\((\/[^)]*)\)/g,
      (_, to) => `](${localPath(to, lang)})`,
    ),
  }));
}

/** The headings of a post. */
export const sectionsOf = (post: Post, lang: Lang) =>
  examplesOf(post, lang).map(({ id, title }) => ({ id, label: title }));

export const postPath = (slug: string) => `${ROUTES.releases}/${slug}`;

/** Whole minutes, at 200 words a minute. */
export const minutesToRead = (markdown: string) =>
  Math.max(
    1,
    Math.round(
      markdown.replace(/^---[\s\S]*?---/, "").split(/\s+/).length / 200,
    ),
  );

/** Each post with the ones before and after it, by date. */
export const withNeighbors = POSTS.map((post, index) => ({
  post,
  older: POSTS[index + 1] as Post | undefined,
  newer: POSTS[index - 1] as Post | undefined,
}));
