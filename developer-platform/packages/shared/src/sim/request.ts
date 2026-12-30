// The request a person builds in the playground, and the rules it must meet.
// Read on December 29, 2026: field names from the types in @runwayml/sdk
// 4.32.0, price from https://docs.dev.runwayml.com/guides/pricing/ and clip
// limits from https://docs.dev.runwayml.com/assets/inputs/

import { fill } from "../content/locales";

export const API_BASE_URL = "https://api.dev.runwayml.com";
export const API_VERSION = "2024-11-06";
export const USD_PER_CREDIT = 0.01;

export const MODELS = {
  gen4_image: {
    name: "Gen-4 Image",
    endpoint: "text_to_image",
    // Only the 720p sizes, because 1080p costs 8 credits.
    ratios: ["1280:720", "720:1280"],
    credits: 5,
  },
  "gen4.5": {
    name: "Gen-4.5",
    endpoint: "text_to_video",
    ratios: ["1280:720", "720:1280"],
    creditsPerSecond: 12,
    minSeconds: 2,
    maxSeconds: 10,
  },
  // The next three are for comparing. IDs, prices and minimums are from the
  // pricing page. Kling is at its list price, because its discount has ended.
  kling_4: {
    name: "Kling 4.0",
    endpoint: "text_to_video",
    ratios: ["1280:720", "720:1280"],
    creditsPerSecond: 15.7,
  },
  seedance2_6: {
    name: "Seedance 2.6",
    endpoint: "text_to_video",
    ratios: ["1280:720", "720:1280"],
    creditsPerSecond: 32,
    minimumCredits: 128,
  },
  seedance2_5: {
    name: "Seedance 2.5",
    endpoint: "text_to_video",
    ratios: ["1280:720", "720:1280"],
    creditsPerSecond: 30,
    minimumCredits: 80,
  },
  aleph2: {
    name: "Aleph 2.0",
    endpoint: "video_to_video",
    creditsPerSecond: 28,
    minimumCredits: 56,
    minClipSeconds: 2,
    maxClipSeconds: 30,
  },
} as const;

// Runway's OpenAPI file gives these limits for all three models.
export const MAX_PROMPT_LENGTH = 1000;
export const MAX_SEED = 4_294_967_295;

export interface ImageRequest {
  model: "gen4_image";
  promptText: string;
  ratio: (typeof MODELS.gen4_image.ratios)[number];
  seed?: number;
}

/** Models that make a video from a prompt, in the order they are offered. */
export const VIDEO_MODELS = [
  "gen4.5",
  "kling_4",
  "seedance2_6",
  "seedance2_5",
] as const;
export type VideoModel = (typeof VIDEO_MODELS)[number];

/** Models to compare. Aleph 2.0 edits a video, so it needs one. */
export const COMPARE_MODELS = [...VIDEO_MODELS, "aleph2"] as const;
export type CompareModel = (typeof COMPARE_MODELS)[number];

export interface VideoRequest {
  model: VideoModel;
  promptText: string;
  ratio: (typeof MODELS)["gen4.5"]["ratios"][number];
  duration: number;
  seed?: number;
}

export interface EditRequest {
  model: "aleph2";
  videoUri: string;
  promptText: string;
  seed?: number;
}

/** The JSON body sent to the model's endpoint. */
export type GenerationRequest = ImageRequest | VideoRequest | EditRequest;

/** What a run needs. The API reads a clip's length from the file, so the
 * length sits beside the request and never appears in the code. */
export interface Draft {
  request: GenerationRequest;
  clipSeconds: number | null;
}

export type RequestErrors = Partial<
  Record<keyof VideoRequest | keyof EditRequest, string>
>;

export function validateDraft(
  { request, clipSeconds }: Draft,
  t = fill,
): RequestErrors {
  const errors: RequestErrors = {};
  if (request.model === "aleph2") {
    const { minClipSeconds, maxClipSeconds } = MODELS.aleph2;
    if (request.videoUri === "" || clipSeconds === null) {
      errors.videoUri = t("Choose a clip.");
    } else if (clipSeconds < minClipSeconds || clipSeconds > maxClipSeconds) {
      errors.videoUri = t("Choose a clip from {min} to {max} seconds long.", {
        min: String(minClipSeconds),
        max: String(maxClipSeconds),
      });
    }
  }
  if (request.model === "gen4.5") {
    const { minSeconds, maxSeconds } = MODELS["gen4.5"];
    const { duration } = request;
    if (
      !Number.isInteger(duration) ||
      duration < minSeconds ||
      duration > maxSeconds
    ) {
      errors.duration = t("Enter a whole number from {min} to {max} seconds.", {
        min: String(minSeconds),
        max: String(maxSeconds),
      });
    }
  }
  // String length counts UTF-16 code units, which is how the API measures it.
  const { length } = request.promptText;
  if (request.promptText.trim() === "") {
    errors.promptText = t("Enter a prompt.");
  } else if (length > MAX_PROMPT_LENGTH) {
    errors.promptText = t(
      "Shorten the prompt to {max} characters. It has {count}.",
      {
        max: String(MAX_PROMPT_LENGTH),
        count: String(length),
      },
    );
  }
  const { seed } = request;
  if (
    seed !== undefined &&
    !(Number.isInteger(seed) && seed >= 0 && seed <= MAX_SEED)
  ) {
    errors.seed = t(
      "Enter a whole number from 0 to {max}, or leave it empty.",
      {
        max: String(MAX_SEED),
      },
    );
  }
  return errors;
}

/** An edit is as long as its clip. Runway doesn't document how it rounds part
 * seconds, so demo clips should be a whole number of seconds long. */
export function creditCost({ request, clipSeconds }: Draft): number {
  if (request.model === "gen4_image") return MODELS.gen4_image.credits;
  if ("duration" in request) {
    const model = MODELS[request.model];
    const minimum = "minimumCredits" in model ? model.minimumCredits : 0;
    return Math.max(
      minimum,
      Math.ceil(request.duration * model.creditsPerSecond),
    );
  }
  const { minimumCredits, creditsPerSecond } = MODELS.aleph2;
  return Math.max(minimumCredits, (clipSeconds ?? 0) * creditsPerSecond);
}
