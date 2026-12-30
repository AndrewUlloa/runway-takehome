// The release blog. Each post covers one entry in changes.ts. In English it
// shows what Runway wrote (runway.ts). The other languages show the texts here.
// Pass each text to `t` where it is shown. Newest first. The draft about the redesign isn't here: List.astro has its card.

import { ROUTES } from "@repo/shared/content/links";
import type { Lang } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import type { Language } from "@repo/shared/sim/code";
import { type Category, CHANGES } from "./changes";
import type { Entry } from "./runway";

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
  title: string;
  summary: string;
  /** YYYY-MM-DD. */
  date: string;
  category: Category;
  /** Text with `code`. */
  changed: readonly string[];
  sample?: Sample;
  /** The rows of "Limits and price". */
  limits: readonly { label: string; value: string }[];
  affects: string;
  todo: { title: string; text: string; tone: "success" | "info" };
  /** Shown as a link once the page exists, and as plain text until then. */
  related: readonly { label: string; path: string; text: string }[];
  /** From Runway's own guides, in its words. English only. */
  examples?: readonly Example[];
  /** Where to read about a later change to something this post says. */
  newer?: string;
}

const NOTHING_TO_DO = {
  title: "Nothing, unless you want to use it",
  text: "Existing requests keep working and cost the same.",
  tone: "success",
} as const;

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
    title: "Direct Muse Video 2 with clips and sound",
    summary:
      "Add up to five videos and five audio files, then name them in your prompt.",
    date: "2026-12-21",
    category: "Models",
    changed: [
      "Text to video with `muse_video_2` now takes `referenceVideos` and `referenceAudio` beside the images it already accepted. Write `@Video1` or `@Audio1` in the prompt to say how to use each file.",
    ],
    sample: json({
      model: "muse_video_2",
      promptText: "Match the camera in @Video1",
      ratio: "1280:720",
      duration: 10,
      referenceVideos: [{ type: "video", uri: "https://example.com/walk.mp4" }],
    }),
    limits: [
      {
        label: "Videos",
        value: "Up to 5. Each at least 4 seconds, 30 seconds in total.",
      },
      { label: "Audio", value: "Up to 5 MP3 or WAV files" },
      { label: "Output", value: "4 to 30 seconds at 720p, with sound" },
      { label: "Price", value: "8 credits per second. References are free." },
    ],
    affects:
      "Anyone who uses Muse Video 2 for text to video. Other models have not changed.",
    todo: NOTHING_TO_DO,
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
    title: "Seedance 2.6 makes 30-second video in 4K",
    summary: "Longer clips with sound, from text, images, video or audio.",
    date: "2026-12-18",
    category: "Models",
    changed: [
      "ByteDance's `seedance2_6` works with text to video, image to video and video to video. It makes clips of up to 30 seconds at 720p, 1080p or 4K, and sound is optional.",
      "With a video to start from, choose whether to use it as a reference, make it longer or edit it. Set `outputFormat` to `mov` if you need a MOV file.",
    ],
    sample: json({
      model: "seedance2_6",
      promptText: "Slow push in on a lighthouse as the fog lifts",
      ratio: "3840:2160",
      duration: 30,
    }),
    limits: [
      {
        label: "References",
        value: "Up to 30 images, 10 videos and 10 audio files",
      },
      { label: "Output", value: "4 to 30 seconds in 22 sizes" },
      {
        label: "Price",
        value: "32 credits per second at 720p, 72 at 1080p and 117 at 4K",
      },
      {
        label: "Video you send",
        value: "16, 36 or 61 credits per second more, by output size",
      },
      { label: "Least per request", value: "128 credits" },
    ],
    affects:
      "Anyone who wants longer or larger clips. Seedance 2.5 stays available, and it still has the 480p size and draft mode that 2.6 leaves out.",
    todo: NOTHING_TO_DO,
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
    title: "Draft with Kling 4.5 before you pay for 1080p",
    summary: "Preview a clip at 480p, then enhance the one you like.",
    date: "2026-12-14",
    category: "Models",
    changed: [
      "`kling_4_5` makes video of 3 to 45 seconds with sound, from text or from first and last frames. Add `draft: true` to get a 480p preview for about a quarter of the 1080p price.",
      "When a preview looks right, send its task ID as `draftTaskId` to text to video. The 1080p clip uses the same prompt, frames and settings.",
    ],
    sample: json({
      model: "kling_4_5",
      draftTaskId: "11111111-1111-4111-8111-111111111111",
    }),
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
    limits: [
      {
        label: "Output",
        value: "3 to 45 seconds at 480p or 1080p, with sound",
      },
      { label: "Draft", value: "6.6 credits per second" },
      { label: "1080p", value: "24.6 credits per second, enhanced or direct" },
      { label: "Time to enhance", value: "14 days after the draft" },
    ],
    affects:
      "Anyone who makes several versions of a clip to find a good one. Other Kling models have not changed.",
    todo: NOTHING_TO_DO,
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
    title: "Nano Banana 3 is on Runway Dev",
    summary: "Make and edit images from 1K to 8K.",
    date: "2026-12-08",
    category: "Models",
    newer: `${ROUTES.changelog}#2026-12-11-nano-banana-3-mask-edits-backgrounds-and-svg-designs`,
    changed: [
      "Google's `nano_banana_3` makes an image from a prompt, or edits and combines the images you send. Give a reference a `tag` and you can name it in the prompt.",
      "Choose the exact size in pixels with `ratio`, from 1K up to 8K. Raise `thinkingLevel` for a prompt with many parts.",
    ],
    sample: json({
      model: "nano_banana_3",
      promptText: "A paper boat on a still lake at dawn",
      ratio: "1344:756",
      outputCount: 2,
    }),
    limits: [
      { label: "References", value: "Up to 14 images" },
      { label: "Prompt", value: "Up to 45,000 characters" },
      { label: "Images per request", value: "1 to 4" },
      {
        label: "Price per image",
        value: "4 credits at 1K, 6 at 2K, 12 at 4K and 35 at 8K",
      },
    ],
    affects:
      "Anyone who makes images with the API. If you move from Nano Banana 2.1, check your sizes, because a few pixels differ.",
    todo: NOTHING_TO_DO,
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
    title: "See when each API key was last used",
    summary: "Find keys nobody uses, then disable them.",
    date: "2026-12-03",
    category: "Features",
    changed: [
      "The list of API keys has a new Last used column. It shows when each key last made a request.",
      "A key you no longer need is a risk if it leaks. This column helps you tell which keys are safe to turn off.",
    ],
    limits: [
      { label: "Looks back", value: "30 days" },
      { label: "Where", value: "The API keys page in the console" },
      { label: "Price", value: "Free" },
    ],
    affects: "Anyone who looks after API keys. Your keys work as before.",
    todo: {
      title: "Check your list of keys",
      text: "Ask your team before you disable a key. A disabled key can't be turned on again.",
      tone: "info",
    },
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
    title: "List everyone in your workspaces",
    summary: "Get members, open invites and past members from the API.",
    date: "2026-11-20",
    category: "Features",
    changed: [
      "`GET /v1/organization/webapp/members` lists the people in each Runway workspace that you manage and that is linked to your API project. You get one row for each person in each workspace.",
      "A row has the person's role and status, the dates they joined and left, and the last day they were active. Use it for access reviews, or to find seats nobody uses.",
    ],
    sample: {
      title: "Request",
      language: "curl",
      fence: "sh",
      code: `curl "https://api.dev.runwayml.com/v1/organization/webapp/members?limit=100" \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: 2024-11-06"`,
    },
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
    limits: [
      { label: "Rows per page", value: "Up to 100. The default is 50." },
      { label: "Status", value: "`active`, `invited` or `deactivated`" },
      { label: "Filter", value: "Up to 50 workspace IDs" },
    ],
    affects:
      "Admins whose workspaces are linked to an API project. The endpoint reads the list and can't invite or remove anyone.",
    todo: NOTHING_TO_DO,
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
    title: "Tag requests to track them",
    summary: "Add your own labels and sort usage by them.",
    date: "2026-11-18",
    category: "Features",
    changed: [
      "Send an `X-Runway-Tags` header to label the credits a request spends. A tag is a word, such as `campaign-q4`, or a pair, such as `team:growth`.",
      "The usage page can then filter and split your spending by tag, and so can `POST /v1/organization/usage`. A Workflow passes its tags on to everything it makes.",
    ],
    sample: {
      title: "Request",
      language: "curl",
      fence: "sh",
      code: `curl -X POST https://api.dev.runwayml.com/v1/text_to_video \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: 2024-11-06" \\
  -H "X-Runway-Tags: team:growth,campaign-q4" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gen4.5",
    "promptText": "A paper boat on a still lake at dawn",
    "ratio": "1280:720",
    "duration": 5
  }'`,
    },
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
    limits: [
      { label: "Tags per request", value: "Up to 10" },
      { label: "Length", value: "64 characters each, 1,024 in all" },
      {
        label: "Characters",
        value: "Letters, numbers and `_` `-` `.` `/` `:`",
      },
      { label: "Price", value: "Free" },
    ],
    affects:
      "Teams that split costs by customer, campaign or team. Requests without tags work as before.",
    todo: {
      title: "Keep personal details out of tags",
      text: "Tags show up in usage reports, so don't use names or email addresses.",
      tone: "info",
    },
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
  if (lang === "en") {
    const { title, lead } = runwayOf(post);
    return { title, summary: lead };
  }
  const t = translator(lang);
  return { title: t(post.title), summary: t(post.summary) };
}

/** The headings of a post. */
export function sectionsOf({ examples = [] }: Post, lang: Lang) {
  if (lang === "en")
    return examples.map(({ id, title }) => ({ id, label: title }));
  const t = translator(lang);
  return SECTIONS.map(({ id, label }) => ({ id, label: t(label) }));
}

export const postPath = (slug: string) => `${ROUTES.releases}/${slug}`;

export const SECTIONS = [
  { id: "what-changed", label: "What changed" },
  { id: "limits-and-price", label: "Limits and price" },
  { id: "who-it-affects", label: "Who it affects" },
  { id: "what-to-do", label: "What to do" },
] as const;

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
