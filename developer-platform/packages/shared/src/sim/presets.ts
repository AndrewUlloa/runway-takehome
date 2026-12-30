// Starting points for the playground. The first one opens by default.

import type { Draft } from "./request";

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

/** A second prompt to try on the sample clip. */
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
