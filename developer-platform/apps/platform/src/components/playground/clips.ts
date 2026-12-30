import aquarium from "@repo/shared/assets/aquarium.webp";
import {
  AQUARIUM_PROMPT,
  AQUARIUM_STILL_PROMPT,
  presetById,
} from "@repo/shared/sim/presets";
import type { GenerationRequest } from "@repo/shared/sim/request";
import hay from "../../assets/hay.webp";
import moss from "../../assets/moss.webp";

/** Stills stand in for every image and video. No model runs. */
export const STILLS = {
  hay: { ...hay, alt: "A small white truck stacked high with hay bales." },
  aquarium: {
    ...aquarium,
    alt: "A white truck carrying a glass aquarium of coral.",
  },
  moss: { ...moss, alt: "The same lot, with a truck lost in vines." },
};
export type Still = (typeof STILLS)[keyof typeof STILLS];

interface Clip {
  file: string;
  seconds: number;
  still: Still;
}

const LOT: Clip = { file: "lot-take-2.mp4", seconds: 3, still: STILLS.moss };
const CLEAN: Clip = { file: "clean-truck.mp4", seconds: 3, still: STILLS.hay };

/** The sample files in the Runway app. */
export const LIBRARY: readonly (Clip & {
  id: string;
  title: string;
  prompt: string;
  uploaded?: boolean;
})[] = [
  {
    id: "hay-bales",
    title: "Hay bales, take 4",
    file: "hay-bales-take-4.mp4",
    seconds: 5,
    still: STILLS.hay,
    prompt: presetById("swap-an-object")?.draft.request.promptText ?? "",
  },
  {
    id: "aquarium",
    title: "Aquarium, take 2",
    file: "aquarium-take-2.mp4",
    seconds: 5,
    still: STILLS.aquarium,
    prompt: AQUARIUM_PROMPT,
  },
  {
    id: "overgrown-lot",
    title: "Overgrown lot",
    file: "overgrown-lot.mp4",
    seconds: 3,
    still: STILLS.moss,
    prompt: "",
    uploaded: true,
  },
];

export const clipUri = ({ file }: Clip) => `https://example.com/${file}`;

/** The sample clip that a request edits. */
export const clipOf = (request: GenerationRequest): Clip | null =>
  "videoUri" in request
    ? ([...LIBRARY, CLEAN].find((clip) => clipUri(clip) === request.videoUri) ??
      LOT)
    : null;

/** The still that stands in for a request's result. */
export const sampleFor = (request: GenerationRequest): Still => {
  if ([AQUARIUM_PROMPT, AQUARIUM_STILL_PROMPT].includes(request.promptText))
    return STILLS.aquarium;
  // Models differ, so a comparison has something to compare.
  if (request.model === "kling_4" || request.model === "seedance2_5")
    return STILLS.aquarium;
  return "videoUri" in request && request.videoUri === clipUri(CLEAN)
    ? STILLS.moss
    : STILLS.hay;
};
