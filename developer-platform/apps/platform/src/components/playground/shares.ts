import { liveLinks, organizationOf } from "@repo/shared/sim/organization";
import { AQUARIUM_PROMPT, PRESETS } from "@repo/shared/sim/presets";
import { leftPage } from "@repo/shared/sim/sample-links";
import type { DemoState, Share, SharedResult } from "@repo/shared/sim/store";

/** A page that works in every browser, for links from outside. */
export const SAMPLE_SHARE: Share = {
  ...PRESETS[1].draft,
  id: "k7p2m",
  title: "A white truck, stacked with hay",
  alt: "A small white truck loaded with hay bales in a wet, empty lot.",
  showPrompt: false,
  createdAt: 0,
  on: true,
};

/** The same, for a comparison. */
const SAMPLE_PROMPT =
  "A small white truck carrying something unexpected drives through a rain-soaked lot below misty mountains.";
const sampleResult = (
  model: "gen4.5" | "kling_4",
  elapsedMs: number,
): SharedResult => ({
  request: {
    model,
    promptText: SAMPLE_PROMPT,
    ratio: "1280:720",
    duration: 5,
  },
  clipSeconds: null,
  elapsedMs,
  shown: true,
});
const SAMPLE_RESULTS = [
  sampleResult("gen4.5", 58_000),
  sampleResult("kling_4", 91_000),
];
export const SAMPLE_COMPARISON: Share = {
  request: SAMPLE_RESULTS[0].request,
  clipSeconds: null,
  id: "r4d8w",
  title: "Rainy truck, two models",
  alt: "The same white truck in the rain, twice. One carries hay bales, and one carries a lit aquarium.",
  showPrompt: true,
  results: SAMPLE_RESULTS,
  pick: "gen4.5",
  showPick: true,
  createdAt: 0,
  on: true,
};

/** Pages that came back after an appeal and after a counter-notice. */
export const RESTORED: Share = {
  ...PRESETS[2].draft,
  id: "m3v9c",
  title: "Overgrown lot",
  alt: "A truck lost in vines in a wet, empty lot.",
  showPrompt: false,
  createdAt: 0,
  on: true,
};
export const RESTORED_CLAIM: Share = {
  ...PRESETS[1].draft,
  request: { ...PRESETS[1].draft.request, promptText: AQUARIUM_PROMPT },
  id: "a5k9d",
  title: "Aquarium, lot version",
  alt: "A white truck carrying a glass aquarium of coral.",
  showPrompt: false,
  createdAt: 0,
  on: true,
};
const SAMPLES = [SAMPLE_SHARE, SAMPLE_COMPARISON, RESTORED, RESTORED_CLAIM];
export const isSample = (id: string) => SAMPLES.some((item) => item.id === id);

/** A comparison's link image, which names its models. */
export const COMPARISON_ART = {
  file: "share-comparison",
  alt: {
    en: "Rainy truck, two models. Made with AI · Gen-4.5 and Kling 4.0. Runway Dev",
    ja: "Rainy truck, two models. AIで生成 · Gen-4.5、Kling 4.0. Runway Dev",
    ko: "Rainy truck, two models. AI로 제작 · Gen-4.5 및 Kling 4.0. Runway Dev",
    fr: "Rainy truck, two models. Créé avec l’IA · Gen-4.5 et Kling 4.0. Runway Dev",
    "pt-br":
      "Rainy truck, two models. Feito com IA · Gen-4.5 e Kling 4.0. Runway Dev",
  },
};

/** The results that a comparison's page shows. One result has none. */
export const shownResults = ({ results }: Pick<Share, "results">) =>
  results?.filter(({ shown }) => shown);

/** The request with an input video, if the page's results used one. */
export const inputOf = (share: Pick<Share, "request" | "results">) =>
  (shownResults(share)?.map(({ request }) => request) ?? [share.request]).find(
    (request) => "videoUri" in request,
  );

export const sharePath = (id: string) => `/share/${id}`;

/** What a visitor may see. A page that is off, reported, unknown or from a
 * closed organization is null, and they all look the same. */
export function visibleShare(state: DemoState | null, id: string) {
  if (state?.reported.includes(id)) return null;
  const share = state?.shares.find((item) => item.id === id);
  if (state && share) return liveLinks(state).includes(share) ? share : null;
  const left =
    state && organizationOf(state).closed ? null : leftPage(state, id);
  return left ?? SAMPLES.find((item) => item.id === id) ?? null;
}

export const newShareId = () => crypto.randomUUID().slice(0, 8);
