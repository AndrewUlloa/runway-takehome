// Every change in the API's public changelog, newest first. In English the words
// are Runway's own, from runway.ts. The texts here are what the other languages
// translate, because Runway publishes its changelog only in English.

import type { Lang } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import { ENTRIES, type Entry } from "./runway";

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
  title: string;
  text: string;
  /** What Runway wrote about it. */
  runway: Entry;
  /** Its release post, by the last part of the address. */
  post?: string;
  /** Its model ID. The title links to the model's page once there is one. */
  model?: string;
}

/** The words to show: Markdown with links in English. */
export function wordsOfChange({ title, text, runway }: Change, lang: Lang) {
  if (lang === "en") return { title: runway.title, text: runway.body };
  const t = translator(lang);
  return { title: t(title), text: t(text) };
}

type Row = readonly [
  title: string,
  text: string,
  more?: Pick<Change, "post" | "model"> & { category?: Category },
];

const model = (id: string) => ({ model: id });
const feature = { category: "Features" } as const;

const DAYS: Record<string, readonly Row[]> = {
  "2026-12-21": [
    [
      "Muse Video 2 takes videos and audio",
      "Text to video accepts up to five of each as references, at no extra cost.",
      { post: "muse-video-2-clips-and-sound" },
    ],
    [
      "Tripo H3.5 added",
      "Makes a 3D mesh from text or up to four views. From $0.30 each.",
      model("tripo3d_h3_5"),
    ],
  ],
  "2026-12-18": [
    [
      "Seedance 2.6 added",
      "Video up to 30 seconds at 720p, 1080p and 4K, with sound. From $0.32 per second.",
      { post: "seedance-2-6" },
    ],
    [
      "HappyWan Prime makes 4K",
      "Choose standard color or HDR. Both come as 10-bit files.",
      model("happywan_prime"),
    ],
  ],
  "2026-12-17": [
    [
      "Krea Image 3 added",
      "Makes and edits 2K images from up to 7 references. $0.06 each.",
      model("krea_image_3"),
    ],
    [
      "Fish Audio S2.1 Pro added",
      "Turns scripts of up to 5,000 characters into speech, with cues for tone.",
      model("fish_s2_1_pro"),
    ],
    [
      "Fish Audio Drama 3 added",
      "Speech you can direct line by line, whispers included.",
      model("fish_drama_3"),
    ],
  ],
  "2026-12-16": [
    [
      "Muse Image 2 added",
      "Images from text, or edits that combine up to 10 references. $0.01 each.",
      model("muse_image_2"),
    ],
    [
      "Muse Video 2 added",
      "Video of 4 to 30 seconds at 720p, with sound. $0.08 per second.",
      model("muse_video_2"),
    ],
    [
      "ACE Music v1 added",
      "Whole songs up to 6 minutes, with your lyrics or its own. $0.12 each.",
      model("ace_music_v1"),
    ],
  ],
  "2026-12-15": [
    [
      "Mirelo SFX 2.1 added",
      "Stereo sound effects from text, or matched to a video of up to 10 minutes.",
      model("mirelo_sfx_2_1"),
    ],
    [
      "PixVerse V7 added",
      "Video of 3 to 60 seconds, from 480p to 2K. Sound costs nothing extra.",
      model("pixverse_v7"),
    ],
  ],
  "2026-12-14": [
    [
      "Kling 4.5 added",
      "Video from 3 to 45 seconds with sound. From $0.066 per second.",
      { post: "kling-4-5" },
    ],
  ],
  "2026-12-11": [
    [
      "Nano Banana 3 edits part of an image",
      "Send a mask, ask for a transparent background, or get an editable SVG.",
      model("nano_banana_3"),
    ],
  ],
  "2026-12-08": [
    [
      "Nano Banana 3 Layers added",
      "Splits one image into transparent layers. $0.24 each time, for any number.",
      model("nano_banana_3_layers"),
    ],
    [
      "Nano Banana 3 Upscale added",
      "Enlarges an image to 2K, 4K or 8K and keeps its shape. From $0.06.",
      model("nano_banana_3_upscale"),
    ],
    [
      "Nano Banana 3 added",
      "Makes and edits images from 1K to 8K, with up to 14 references. From $0.04.",
      { post: "nano-banana-3" },
    ],
  ],
  "2026-12-07": [
    [
      "HappyWan added",
      "Follows WAN 3.0, with video of 2 to 45 seconds and sound. From $0.05 per second.",
      model("happywan"),
    ],
    [
      "HappyWan Prime added",
      "The same inputs as HappyWan, with a shorter wait and a higher price.",
      model("happywan_prime"),
    ],
  ],
  "2026-12-03": [
    [
      "Last used date on API keys",
      "The console shows when each key last made a request, for the past 30 days.",
      { ...feature, post: "api-key-last-used" },
    ],
  ],
  "2026-12-01": [
    [
      "Kling 4.0 makes 4K and HDR",
      "4K comes straight from the model. HDR works at 1080p and 4K.",
      model("kling_4"),
    ],
    [
      "Credit balance in the top bar",
      "Your balance stays in view on every console page.",
      feature,
    ],
  ],
  "2026-11-25": [
    [
      "The console has a side navigation",
      "It takes the place of the top bar. Page addresses stay the same.",
      feature,
    ],
  ],
  "2026-11-23": [
    [
      "Hunyuan 3D 3.1 Pro added",
      "Makes a 3D mesh from text or up to eight views. From $0.38 each.",
      model("hunyuan_3d_3_1_pro"),
    ],
    [
      "Trellis 2 added",
      "Makes a 3D mesh from a single image. From $0.25 each.",
      model("trellis_2"),
    ],
  ],
  "2026-11-20": [
    [
      "Tripo H3.1 added",
      "Makes a 3D mesh from text or up to four views. From $0.10 each.",
      model("tripo3d_h3_1"),
    ],
    [
      "MiniMax H3 Image added",
      "Images up to 4K from as many as 16 references. From $0.03 each.",
      model("minimax_h3_image"),
    ],
    [
      "List the people in your workspaces",
      "A new endpoint returns members, open invites and people who were removed.",
      { ...feature, post: "workspace-members" },
    ],
  ],
  "2026-11-18": [
    [
      "Tags on requests",
      "Label a request, then filter and split credit use by that label.",
      { ...feature, post: "request-tags" },
    ],
  ],
  "2026-11-16": [
    [
      "Seedance 2.5 Flash added",
      "A cheaper, quicker Seedance 2.5 at 480p and 720p. From $0.13 per second.",
      model("seedance2_5_flash"),
    ],
  ],
  "2026-11-12": [
    [
      "Seedream 5.5 and its Layers model added",
      "One makes and edits images up to 2K. The other splits an image into layers.",
      model("seedream5.5"),
    ],
  ],
  "2026-11-11": [
    [
      "Your own voices in text to speech",
      "Design or clone a voice, then use it with three ElevenLabs models.",
    ],
    [
      "Seedance 2.5 makes 4K",
      "$1.10 per second of video, plus $0.57 per second of video you send.",
      model("seedance2_5"),
    ],
    [
      "Seedream 5 Pro Layers has a new price",
      "You pay $0.03 or $0.05 for each image returned, not $0.18 for the whole set.",
      model("seedream5_pro_layers"),
    ],
  ],
  "2026-11-10": [
    [
      "Eleven v4 Turbo added",
      "Expressive speech with less wait. $0.03 per 1,000 characters.",
      model("eleven_v4_turbo"),
    ],
    [
      "Seedream 5 Pro Layers added",
      "Splits an image into a base and transparent layers you can edit.",
      model("seedream5_pro_layers"),
    ],
  ],
  "2026-11-05": [
    [
      "Kling 4.0 Flash added",
      "Video of 3 to 20 seconds at 720p, with sound. From $0.094 per second.",
      model("kling_4_flash"),
    ],
    [
      "GPT Image 2.6 Flare added",
      "PNG images up to 4K, with transparent backgrounds. From $0.01 each.",
      model("gpt_image_2_6_flare"),
    ],
    [
      "GPT Image 2.6 Sunburst added",
      "Takes the same inputs as Flare, at the same prices.",
      model("gpt_image_2_6_sunburst"),
    ],
    [
      "Gemini Omni 1.2 Flash added",
      "Video of 3 to 15 seconds, from 360p to 4K. From $0.02 per second.",
      model("gemini_omni_flash_1.2"),
    ],
  ],
  "2026-10-28": [
    [
      "A plugin for coding agents",
      "Works in Codex, Cursor, Grok Bot and Claude Code. It helps you build, and makes no media itself.",
      feature,
    ],
    [
      "Ideogram Vector added",
      "Draws an SVG from text, or turns an image into one. From $0.11 each.",
      model("ideogram_vector"),
    ],
  ],
  "2026-10-27": [
    [
      "Higher bitrate for Seedance 2.0",
      "Keeps more detail in a larger file, for the same price. Fast and Mini have it too.",
      model("seedance2"),
    ],
  ],
  "2026-10-26": [
    [
      "Eleven Music v2.5 added",
      "Songs and instrumentals up to 10 minutes. Prompts can't name artists or songs.",
      model("eleven_music_v2_5"),
    ],
    [
      "Guides for Workflows",
      "Join several steps in the Runway app, then run them all with one request.",
      feature,
    ],
  ],
  "2026-10-23": [
    [
      "Mirelo SFX 2.0 and video to audio added",
      "Makes sound effects from text, or a sound track that follows a video.",
      model("mirelo_sfx_2_0"),
    ],
    [
      "Kling 4.0 added",
      "Video of 3 to 30 seconds at 720p or 1080p, with sound. Also edits a clip.",
      model("kling_4"),
    ],
  ],
  "2026-10-21": [
    [
      "Nano Banana 2 Lite added",
      "Makes and edits 1K images with up to 14 references. $0.04 each.",
      model("gemini_image3.1_flash_lite"),
    ],
    [
      "Seedance 2.5 can return MOV",
      "Holds more color for grading. The price is the same as MP4.",
      model("seedance2_5"),
    ],
  ],
  "2026-10-15": [
    [
      "Seedream 5.0 Flash added",
      "Makes and edits images at 1K or 2K. $0.02 each.",
      model("seedream5_flash"),
    ],
  ],
  "2026-10-13": [
    [
      "The first Kling models added",
      "Kling 2.5 Turbo Pro, and three versions each of Kling 3.0 and Kling O3.",
      model("kling3.0_pro"),
    ],
  ],
  "2026-10-12": [
    [
      "Ideogram 4.5 added",
      "Images with readable text and layout, plus exact edits. From $0.01 each.",
      model("ideogram_4_5"),
    ],
    [
      "Ideogram 4.0 added",
      "2K images with readable text, from a prompt or one image. From $0.04 each.",
      model("ideogram_4_0"),
    ],
  ],
  "2026-10-08": [
    [
      "FIBO 1.5 and FIBO Edit 1.5 added",
      "Bria's image models, trained on licensed data only. From $0.05 each.",
      model("bria_fibo_1_5"),
    ],
  ],
  "2026-10-06": [
    [
      "Nano Banana 2.1 added",
      "Images up to 4K in 14 shapes, with up to 14 references. From $0.04 each.",
      model("nano_banana_2.1"),
    ],
  ],
  "2026-10-01": [
    [
      "Grok Imagine Video 1.5 Lite added",
      "Quicker and cheaper, from text or a first frame. From $0.02 per second.",
      model("grok_imagine_1_5_lite"),
    ],
  ],
  "2026-09-30": [
    [
      "Eleven v4 added",
      "Speech that can laugh, whisper and pause where the script says so.",
      model("eleven_v4"),
    ],
  ],
  "2026-09-28": [
    [
      "Draft mode for Seedance 2.5",
      "Preview at 480p, then finish the one you like at 1080p within 7 days.",
      model("seedance2_5"),
    ],
  ],
  "2026-09-17": [
    [
      "Enhance Frame Rate added",
      "Converts a video to between 23.98 and 120 frames per second. $0.01 per 2 seconds.",
      model("enhance_frame_rate"),
    ],
  ],
  "2026-09-12": [
    [
      "Ruby's ACEScg frames match the source",
      "In a standard view they now look like the video you sent, without lifted midtones.",
      model("ruby"),
    ],
  ],
  "2026-09-11": [
    [
      "Ruby keeps transparency",
      "A video with an alpha channel keeps it in EXR and ProRes files.",
      model("ruby"),
    ],
  ],
  "2026-09-08": [
    [
      "GPT Image 2.5 Flare and Sunburst added",
      "Five quality levels up to 4K. Only Sunburst makes transparent backgrounds.",
      model("gpt_image_2_5_flare"),
    ],
  ],
  "2026-09-03": [
    [
      "MiniMax H3 Max added",
      "Video of 5 to 15 seconds from text or a first frame. From $0.05 per second.",
      model("h3_max"),
    ],
  ],
  "2026-09-01": [
    [
      "Edit a video with Seedance 2.5",
      "Edit mode changes the clip you send and keeps its shape.",
      model("seedance2_5"),
    ],
  ],
  "2026-08-31": [
    [
      "HDR as ACEScg frames",
      "Get EXR sequences for ACES 1.3 or 2.0, from Ruby and Gen-4.5.",
      model("ruby"),
    ],
  ],
  "2026-08-26": [
    [
      "WAN 3.0 added",
      "Video up to 30 seconds with sound, guided by images, clips or audio.",
      model("wan3"),
    ],
    [
      "Muse Image added",
      "Makes images, or combines up to 10 references. $0.01 each.",
      model("muse_image"),
    ],
  ],
  "2026-08-20": [
    [
      "Ruby turns standard video into HDR",
      "Works on clips up to 30 seconds. It extends the brightness and leaves the sound alone.",
      model("ruby"),
    ],
    [
      "HDR and editing formats from Gen-4.5",
      "Choose HDR10, HLG, ProRes, PNG or EXR. Aleph 2.0 adds a 10-bit format.",
      model("gen4.5"),
    ],
  ],
  "2026-08-15": [
    [
      "Seedance 2.5 makes 1080p",
      "$0.68 per second of video, plus $0.34 per second of video you send.",
      model("seedance2_5"),
    ],
  ],
  "2026-08-11": [
    [
      "Grok Imagine Image 2 added",
      "Makes and edits images at 1K or 2K, with up to 3 references. From $0.04.",
      model("grok_imagine_image_2"),
    ],
  ],
  "2026-08-07": [
    [
      "Grok Imagine Video 1.5 added",
      "Video of 1 to 15 seconds, with image and audio references.",
      model("grok_imagine_1_5"),
    ],
    [
      "Seedance 2.5 added",
      "Video of 4 to 30 seconds from text, images or video. From $0.20 per second.",
      model("seedance2_5"),
    ],
  ],
  "2026-08-05": [
    [
      "Hailuo 3.0 added",
      "Video of 5 to 15 seconds at 768p or 2K. From $0.10 per second.",
      model("hailuo3"),
    ],
  ],
  "2026-07-30": [
    [
      "Gen-3 Alpha Turbo and Gen-4 Aleph turned off",
      "Requests to them now fail. Move to Gen-4.5 or Gen-4 Turbo, and to Aleph 2.0.",
      { category: "Deprecations" },
    ],
    [
      "Eleven v3 added",
      "Speech with laughs and whispers written into the script. $0.01 per 50 characters.",
      model("eleven_v3"),
    ],
  ],
  "2026-07-28": [
    [
      "Reports on your organization's workspaces",
      "Enterprise plans can export credit use and audit logs through the API.",
      feature,
    ],
  ],
  "2026-07-23": [
    [
      "Model Router",
      "Say whether cost, speed or quality matters most, and it picks the model.",
      feature,
    ],
  ],
  "2026-07-10": [
    [
      "Tell Veo what to leave out",
      "Veo 3 and 3.1 accept a negative prompt of up to 1,000 characters.",
      model("veo3.1"),
    ],
    [
      "Seedream 5.0 Lite added",
      "Makes and edits images at 2K or 3K. $0.04 each.",
      model("seedream5_lite"),
    ],
  ],
  "2026-07-08": [
    [
      "Seedream 5.0 Pro added",
      "Makes and edits images with up to 10 references. From $0.05 each.",
      model("seedream5_pro"),
    ],
  ],
  "2026-07-01": [
    [
      "Gemini Omni Flash added",
      "Makes or edits 720p video of up to 10 seconds. From $0.10 per second.",
      model("gemini_omni_flash"),
    ],
  ],
  "2026-06-30": [
    [
      "Seed Audio 1.0 added",
      "Speech and sound effects up to 2 minutes. From $0.05 each.",
      model("seed_audio"),
    ],
  ],
  "2026-06-26": [
    [
      "Seedance 2.0 Mini added",
      "Video of 4 to 15 seconds at 480p or 720p. $0.16 per second.",
      model("seedance2_mini"),
    ],
  ],
  "2026-06-25": [
    [
      "A recipe that translates ads",
      "Changes the language of an ad image and keeps its design. $0.21 each.",
      feature,
    ],
  ],
  "2026-06-24": [
    [
      "Seedance 2.0 makes 4K",
      "Six new sizes, at $1.50 per second.",
      model("seedance2"),
    ],
  ],
  "2026-06-11": [
    [
      "Magnific Video Upscaler added",
      "Enlarges clips of up to 30 seconds, as far as 4K. Priced by the frame.",
      model("magnific_video_upscaler_creative"),
    ],
  ],
  "2026-06-05": [
    [
      "Seedance 2.0 Fast added",
      "The same inputs as Seedance 2.0 with less wait, at 480p or 720p.",
      model("seedance2_fast"),
    ],
  ],
  "2026-06-02": [
    [
      "Aleph 2.0 added",
      "Edits a video of 2 to 30 seconds from a prompt and up to 5 still frames.",
      model("aleph2"),
    ],
  ],
  "2026-05-29": [
    [
      "HappyHorse 1.0 added",
      "Video of 3 to 15 seconds from text or a first frame, at 720p or 1080p.",
      model("happyhorse_1_0"),
    ],
  ],
  "2026-05-28": [
    [
      "Seedance 2.0 added",
      "Video of 4 to 15 seconds from text, images or video, with sound.",
      model("seedance2"),
    ],
  ],
  "2026-04-30": [
    [
      "Nano Banana Pro added",
      "Images up to 4K in 10 shapes, with up to 14 references.",
      model("gemini_image3_pro"),
    ],
  ],
  "2026-04-23": [
    [
      "GPT Image 2 added",
      "Images up to 4K with up to 16 references, but no transparent backgrounds.",
      model("gpt_image_2"),
    ],
  ],
  "2026-02-10": [
    [
      "Gen-4.5 added",
      "Runway's video model for text and images, from 2 to 10 seconds.",
      model("gen4.5"),
    ],
  ],
  "2025-10-16": [
    [
      "Clean up speech",
      "ElevenLabs Voice Isolation takes the background noise out of a recording.",
    ],
    [
      "Dub speech into other languages",
      "ElevenLabs Dubbing covers 29 languages and keeps the speaker's voice.",
    ],
  ],
  "2025-10-15": [
    [
      "Veo 3.1 added",
      "Video up to 1080p, with first and last frames and reference images.",
      model("veo3.1"),
    ],
  ],
  "2025-10-08": [
    ["Sound effects from text", "Makes a sound effect with ElevenLabs."],
    [
      "Pick any length with Gen-4 Turbo",
      "Choose from 2 to 10 seconds, and pay for just that.",
      model("gen4_turbo"),
    ],
  ],
  "2025-09-25": [
    [
      "Text to speech",
      "ElevenLabs Multilingual v2 reads a script aloud in 29 languages.",
      model("eleven_multilingual_v2"),
    ],
  ],
  "2025-09-24": [
    [
      "The playground opened",
      "Try each model in the browser before you write any code.",
      feature,
    ],
  ],
  "2025-09-23": [
    [
      "Models from other companies",
      "Google's Veo 3 and Nano Banana came first.",
    ],
  ],
  "2025-08-19": [
    [
      "Gen-4 Image Turbo added",
      "Images from references in about 10 seconds, for less than Gen-4 Image.",
      model("gen4_image_turbo"),
    ],
  ],
  "2025-08-01": [
    ["Aleph added", "Edits and changes a video you already have."],
  ],
  "2025-07-21": [
    [
      "Act-Two added",
      "Moves a character with the performance in your video.",
      model("act_two"),
    ],
  ],
  "2025-06-13": [
    [
      "An MCP server on GitHub",
      "Lets Claude and other assistants make images and video with Runway.",
      feature,
    ],
  ],
  "2025-05-16": [
    [
      "Gen-4 Image added",
      "Runway's image model came to the API.",
      model("gen4_image"),
    ],
  ],
};

export const CHANGES: readonly Change[] = Object.entries(DAYS)
  .flatMap(([date, rows]) => rows.map((row) => ({ date, row })))
  .map(({ date, row: [title, text, more] }, index): Change => {
    // Both lists have the same order.
    const runway = ENTRIES[index];
    if (runway?.date !== date)
      throw new Error(`"${title}" and Runway's changelog have different dates`);
    return { date, category: "Models", title, text, runway, ...more };
  });

/** The changes of each day, newest day first. */
export const DAYS_OF_CHANGES = Object.keys(DAYS).map((date) => ({
  date,
  changes: CHANGES.filter((change) => change.date === date),
}));
