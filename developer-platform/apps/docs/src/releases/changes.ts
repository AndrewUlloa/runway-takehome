// Every change in the API's public changelog, newest first. The words are
// Runway's own, or our translation of them, from runway.ts. This file adds what
// each change belongs to.

import type { Lang } from "@repo/shared/content/locales";
import { ENTRIES, type Entry, entryIn } from "./runway";

export const CATEGORIES = [
  "Models",
  "Features",
  "SDKs",
  "Deprecations",
  "Policy",
] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Change {
  /** YYYY-MM-DD. */
  date: string;
  category: Category;
  /** What Runway wrote about it. */
  runway: Entry;
  /** Its release post, by the last part of the address. */
  post?: string;
  /** Its model ID. The title links to the model's page once there is one. */
  model?: string;
}

/** The words to show. The text is Markdown with links. */
export function wordsOfChange({ runway }: Change, lang: Lang) {
  const { title, body } = entryIn(runway, lang);
  return { title, text: body };
}

type Row = Pick<Change, "post" | "model"> & { category?: Category };

const model = (id: string) => ({ model: id });
const feature = { category: "Features" } as const;

/** One row for each entry of a day, in the order of runway-changelog.md. */
const DAYS = {
  "2026-12-21": [
    { post: "muse-video-2-clips-and-sound" },
    model("tripo3d_h3_5"),
  ],
  "2026-12-18": [{ post: "seedance-2-6" }, model("happywan_prime")],
  "2026-12-17": [
    model("krea_image_3"),
    model("fish_s2_1_pro"),
    model("fish_drama_3"),
  ],
  "2026-12-16": [
    model("muse_image_2"),
    model("muse_video_2"),
    model("ace_music_v1"),
  ],
  "2026-12-15": [model("mirelo_sfx_2_1"), model("pixverse_v7")],
  "2026-12-14": [{ post: "kling-4-5" }],
  "2026-12-11": [model("nano_banana_3")],
  "2026-12-08": [
    model("nano_banana_3_layers"),
    model("nano_banana_3_upscale"),
    { post: "nano-banana-3" },
  ],
  "2026-12-07": [model("happywan"), model("happywan_prime")],
  "2026-12-03": [{ ...feature, post: "api-key-last-used" }],
  "2026-12-01": [model("kling_4"), feature],
  "2026-11-25": [feature],
  "2026-11-23": [model("hunyuan_3d_3_1_pro"), model("trellis_2")],
  "2026-11-20": [
    model("tripo3d_h3_1"),
    model("minimax_h3_image"),
    { ...feature, post: "workspace-members" },
  ],
  "2026-11-18": [{ ...feature, post: "request-tags" }],
  "2026-11-16": [model("seedance2_5_flash")],
  "2026-11-12": [model("seedream5.5")],
  "2026-11-11": [{}, model("seedance2_5"), model("seedream5_pro_layers")],
  "2026-11-10": [model("eleven_v4_turbo"), model("seedream5_pro_layers")],
  "2026-11-05": [
    model("kling_4_flash"),
    model("gpt_image_2_6_flare"),
    model("gpt_image_2_6_sunburst"),
    model("gemini_omni_flash_1.2"),
  ],
  "2026-10-28": [feature, model("ideogram_vector")],
  "2026-10-27": [model("seedance2")],
  "2026-10-26": [model("eleven_music_v2_5"), feature],
  "2026-10-23": [model("mirelo_sfx_2_0"), model("kling_4")],
  "2026-10-21": [model("gemini_image3.1_flash_lite"), model("seedance2_5")],
  "2026-10-15": [model("seedream5_flash")],
  "2026-10-13": [model("kling3.0_pro")],
  "2026-10-12": [model("ideogram_4_5"), model("ideogram_4_0")],
  "2026-10-08": [model("bria_fibo_1_5")],
  "2026-10-06": [model("nano_banana_2.1")],
  "2026-10-01": [model("grok_imagine_1_5_lite")],
  "2026-09-30": [model("eleven_v4")],
  "2026-09-28": [model("seedance2_5")],
  "2026-09-17": [model("enhance_frame_rate")],
  "2026-09-12": [model("ruby")],
  "2026-09-11": [model("ruby")],
  "2026-09-08": [model("gpt_image_2_5_flare")],
  "2026-09-03": [model("h3_max")],
  "2026-09-01": [model("seedance2_5")],
  "2026-08-31": [model("ruby")],
  "2026-08-26": [model("wan3"), model("muse_image")],
  "2026-08-20": [model("ruby"), model("gen4.5")],
  "2026-08-15": [model("seedance2_5")],
  "2026-08-11": [model("grok_imagine_image_2")],
  "2026-08-07": [model("grok_imagine_1_5"), model("seedance2_5")],
  "2026-08-05": [model("hailuo3")],
  "2026-07-30": [{ category: "Deprecations" }, model("eleven_v3")],
  "2026-07-28": [feature],
  "2026-07-23": [feature],
  "2026-07-10": [model("veo3.1"), model("seedream5_lite")],
  "2026-07-08": [model("seedream5_pro")],
  "2026-07-01": [model("gemini_omni_flash")],
  "2026-06-30": [model("seed_audio")],
  "2026-06-26": [model("seedance2_mini")],
  "2026-06-25": [feature],
  "2026-06-24": [model("seedance2")],
  "2026-06-11": [model("magnific_video_upscaler_creative")],
  "2026-06-05": [model("seedance2_fast")],
  "2026-06-02": [model("aleph2")],
  "2026-05-29": [model("happyhorse_1_0")],
  "2026-05-28": [model("seedance2")],
  "2026-04-30": [model("gemini_image3_pro")],
  "2026-04-23": [model("gpt_image_2")],
  "2026-02-10": [model("gen4.5")],
  "2025-10-16": [{}, {}],
  "2025-10-15": [model("veo3.1")],
  "2025-10-08": [{}, model("gen4_turbo")],
  "2025-09-25": [model("eleven_multilingual_v2")],
  "2025-09-24": [feature],
  "2025-09-23": [{}],
  "2025-08-19": [model("gen4_image_turbo")],
  "2025-08-01": [{}],
  "2025-07-21": [model("act_two")],
  "2025-06-13": [feature],
  "2025-05-16": [model("gen4_image")],
} satisfies Record<string, readonly Row[]>;

export const CHANGES: readonly Change[] = Object.entries(DAYS)
  .flatMap(([date, rows]) => rows.map((row) => ({ date, row })))
  .map(({ date, row }, index): Change => {
    // Both lists have the same order.
    const runway = ENTRIES[index];
    if (runway?.date !== date)
      throw new Error(
        `Change ${index + 1} isn't in Runway's changelog on ${date}`,
      );
    return { date, category: "Models", runway, ...row };
  });

/** The changes of each day, newest day first. */
export const DAYS_OF_CHANGES = Object.keys(DAYS).map((date) => ({
  date,
  changes: CHANGES.filter((change) => change.date === date),
}));
