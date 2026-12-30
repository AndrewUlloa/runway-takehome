import { PRESETS } from "@repo/shared/sim/presets";
import type { DemoState, Share } from "@repo/shared/sim/store";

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

export const sharePath = (id: string) => `/share/${id}`;

/** What a visitor may see. A page that is off, reported or unknown is null, and
 * they all look the same. */
export function visibleShare(state: DemoState | null, id: string) {
  if (state?.reported.includes(id)) return null;
  const share = state?.shares.find((item) => item.id === id);
  if (share) return share.on ? share : null;
  return id === SAMPLE_SHARE.id ? SAMPLE_SHARE : null;
}

export const newShareId = () => crypto.randomUUID().slice(0, 8);
