// Starting points for the playground. The first one opens by default.

import type { Draft, GenerationRequest } from "./request";

export interface Preset {
  id: string;
  title: string;
  draft: Draft;
}

export const PRESETS: readonly Preset[] = [
  {
    id: "create-a-still",
    title: "Create a still",
    draft: {
      clipSeconds: null,
      request: {
        model: "gen4_image",
        promptText:
          "A small white truck carrying tall, loosely stacked hay bales, parked in an empty, rain-soaked lot below misty mountains. Overcast light.",
        ratio: "1280:720",
      },
    },
  },
  {
    id: "swap-an-object",
    title: "Swap an object",
    draft: {
      clipSeconds: 3,
      request: {
        model: "aleph2",
        videoUri: "https://example.com/lot-take-2.mp4",
        promptText:
          "Replace the overgrown truck with a clean white one carrying tall, loosely stacked hay bales. Keep the camera move and the overcast light.",
      },
    },
  },
  {
    id: "change-over-time",
    title: "Change over time",
    draft: {
      clipSeconds: 3,
      request: {
        model: "aleph2",
        videoUri: "https://example.com/clean-truck.mp4",
        promptText:
          "Make the truck look abandoned for fifty years, covered in moss and climbing vines. Keep the camera move and the overcast light.",
      },
    },
  },
  {
    id: "turn-text-into-a-shot",
    title: "Turn text into a shot",
    draft: {
      clipSeconds: null,
      request: {
        model: "gen4.5",
        promptText:
          "A small white truck carrying something unexpected drives through a rain-soaked lot below misty mountains.",
        ratio: "1280:720",
        duration: 5,
      },
    },
  },
];

/** An empty request, for people who don't want an example. */
export const BLANK: Preset = {
  id: "blank",
  title: "New draft",
  draft: {
    clipSeconds: null,
    request: { model: "gen4_image", promptText: "", ratio: "1280:720" },
  },
};

export const presetById = (id: string | null | undefined) =>
  [...PRESETS, BLANK].find((preset) => preset.id === id);

/** The starting point closest to a request. A model can have more than one, so
 * the sample clip decides between them. */
export const presetFor = (request: GenerationRequest): Preset => {
  const same = PRESETS.filter(
    ({ draft }) => draft.request.model === request.model,
  );
  // The other video models are only for comparing, and take the same request.
  if (same.length === 0 && "duration" in request)
    return PRESETS.find(({ draft }) => "duration" in draft.request) as Preset;
  return (
    same.find(
      ({ draft }) =>
        "videoUri" in request &&
        "videoUri" in draft.request &&
        draft.request.videoUri === request.videoUri,
    ) ??
    same[0] ??
    PRESETS[0]
  );
};

/** A second image to try. */
export const AQUARIUM_STILL_PROMPT =
  "A small white truck carrying a glass aquarium full of coral and fish, parked in an empty, rain-soaked lot below misty mountains. Overcast light.";

/** A prompt that comes with one of the sample files. */
export const AQUARIUM_PROMPT =
  "Replace the overgrown truck with a clean white one carrying a glass aquarium full of coral and fish. Keep the camera move and the overcast light.";

/** The request on the quickstart page. It is an API call, so it needs paid
 * credits. */
export const QUICKSTART: Draft = {
  clipSeconds: null,
  request: {
    model: "gen4.5",
    promptText: "Truck with an aquarium",
    ratio: "1280:720",
    duration: 5,
  },
};
