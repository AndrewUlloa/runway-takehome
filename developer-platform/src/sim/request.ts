// The request a person builds in the playground, and the rules it must meet.
// Facts come from Runway's public docs, read on December 29, 2026:
// https://docs.dev.runwayml.com/api.md and /guides/pricing/

export const API_BASE_URL = "https://api.dev.runwayml.com";
export const API_VERSION = "2024-11-06";
export const USD_PER_CREDIT = 0.01;

export const GEN_4_5 = {
  id: "gen4.5",
  creditsPerSecond: 12,
  maxPromptLength: 1000,
  ratios: ["1280:720", "720:1280"],
  minDuration: 2,
  maxDuration: 10,
} as const;

export type Ratio = (typeof GEN_4_5.ratios)[number];

export interface GenerationRequest {
  model: typeof GEN_4_5.id;
  promptText: string;
  ratio: Ratio;
  duration: number;
}

export type RequestErrors = Partial<Record<keyof GenerationRequest, string>>;

export function validateRequest(request: GenerationRequest): RequestErrors {
  const errors: RequestErrors = {};
  // String length counts UTF-16 code units, which is how the API measures it.
  const { length } = request.promptText;
  if (request.promptText.trim() === "") {
    errors.promptText = "Enter a prompt.";
  } else if (length > GEN_4_5.maxPromptLength) {
    errors.promptText = `Shorten the prompt to ${GEN_4_5.maxPromptLength} characters. It has ${length}.`;
  }
  if (!GEN_4_5.ratios.includes(request.ratio)) {
    errors.ratio = `Choose ${GEN_4_5.ratios.join(" or ")}.`;
  }
  if (
    !Number.isInteger(request.duration) ||
    request.duration < GEN_4_5.minDuration ||
    request.duration > GEN_4_5.maxDuration
  ) {
    errors.duration = `Enter a whole number from ${GEN_4_5.minDuration} to ${GEN_4_5.maxDuration} seconds.`;
  }
  return errors;
}

export function creditCost(request: GenerationRequest): number {
  return request.duration * GEN_4_5.creditsPerSecond;
}
