// The request a person builds in the playground, and the rules it must meet.
// Read on December 29, 2026: field names from the types in @runwayml/sdk
// 4.32.0, price from https://docs.dev.runwayml.com/guides/pricing/ and clip
// limits from https://docs.dev.runwayml.com/assets/inputs/

export const API_BASE_URL = "https://api.dev.runwayml.com";
export const API_VERSION = "2024-11-06";
export const USD_PER_CREDIT = 0.01;

export const ALEPH_2 = {
  id: "aleph2",
  name: "Aleph 2.0",
  creditsPerSecond: 28,
  minimumCredits: 56,
  minClipSeconds: 2,
  maxClipSeconds: 30,
  // From the playground design. Runway's types only say "non-empty".
  maxPromptLength: 1000,
  // The API reference gives this range for gen4.5. The aleph2 types give none.
  maxSeed: 4_294_967_295,
} as const;

/** The JSON body of POST /v1/video_to_video. */
export interface GenerationRequest {
  model: typeof ALEPH_2.id;
  videoUri: string;
  promptText: string;
  seed?: number;
}

export type RequestErrors = Partial<Record<keyof GenerationRequest, string>>;

export function validateRequest(
  request: GenerationRequest,
  clipSeconds: number,
): RequestErrors {
  const errors: RequestErrors = {};
  if (request.videoUri === "") {
    errors.videoUri = "Choose a clip.";
  } else if (
    clipSeconds < ALEPH_2.minClipSeconds ||
    clipSeconds > ALEPH_2.maxClipSeconds
  ) {
    errors.videoUri = `Choose a clip from ${ALEPH_2.minClipSeconds} to ${ALEPH_2.maxClipSeconds} seconds long.`;
  }
  const { length } = request.promptText;
  if (request.promptText.trim() === "") {
    errors.promptText = "Enter a prompt.";
  } else if (length > ALEPH_2.maxPromptLength) {
    errors.promptText = `Shorten the prompt to ${ALEPH_2.maxPromptLength} characters. It has ${length}.`;
  }
  const { seed } = request;
  if (
    seed !== undefined &&
    !(Number.isInteger(seed) && seed >= 0 && seed <= ALEPH_2.maxSeed)
  ) {
    errors.seed = `Enter a whole number from 0 to ${ALEPH_2.maxSeed}, or leave it empty.`;
  }
  return errors;
}

/** An edit is as long as its clip. Runway doesn't document how it rounds part
 * seconds, so demo clips should be a whole number of seconds long. */
export function creditCost(clipSeconds: number): number {
  return Math.max(
    ALEPH_2.minimumCredits,
    clipSeconds * ALEPH_2.creditsPerSecond,
  );
}
