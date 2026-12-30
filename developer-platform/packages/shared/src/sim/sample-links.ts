// Shared pages in the Northlight example that this demo can't bring about by
// itself: ones that Runway took down, and ones from someone who left.

import { DAY_MS } from "./keys";
import { AQUARIUM_PROMPT, PRESETS } from "./presets";
import { type DemoState, SAMPLE_PERSON, type Share } from "./store";

export const FORMER_MEMBER = "Leo Park";

type Page = Omit<Share, "createdAt"> & {
  /** Days before the example was loaded. */
  days: number;
};

const [, swap, change] = PRESETS;
const page = (
  id: string,
  title: string,
  days: number,
  more?: Partial<Page>,
): Page => ({
  ...swap.draft,
  id,
  title,
  alt: "",
  showPrompt: false,
  on: true,
  days,
  ...more,
});
const aquarium = {
  request: { ...swap.draft.request, promptText: AQUARIUM_PROMPT },
};

/** The page in every example of an open copyright claim. */
export const CLAIMED = page("q4n8t", "Aquarium delivery", 8, aquarium);

const REMOVED: readonly (Page & { why: "policy" | "claim" })[] = [
  { ...page("t8w2p", "Truck test 11", 7), why: "policy" },
  { ...CLAIMED, why: "claim" },
  {
    ...page("c5j2w", "Lot test 9", 33, { ...change.draft, by: FORMER_MEMBER }),
    why: "policy",
  },
];

const LEFT: readonly Page[] = [
  page("h6r3b", "Aquarium, night version", 17, {
    ...aquarium,
    by: FORMER_MEMBER,
  }),
  // Leo turned this one off before leaving, so nobody can turn it on.
  page("n2c7x", "Lot test 4", 26, {
    ...change.draft,
    by: FORMER_MEMBER,
    on: false,
  }),
];

const dated =
  ({ sample }: DemoState) =>
  <Item extends Page>({ days, ...rest }: Item) => ({
    ...rest,
    createdAt: (sample?.at ?? 0) - days * DAY_MS,
  });

/** Pages that Runway took down, who shared them, and why. */
export const removedLinks = (state: DemoState) =>
  state.sample
    ? REMOVED.map(dated(state)).map((link) => ({
        ...link,
        by: link.by ?? SAMPLE_PERSON,
        /** An appeal or a counter-notice is on its way. */
        answered: state.answered.includes(link.id),
      }))
    : [];

/** Pages from people who left. Owners and admins manage them. */
export const leftLinks = (state: DemoState) =>
  state.sample
    ? LEFT.map(dated(state)).map((link) => ({
        ...link,
        on: link.on && !state.turnedOff.includes(link.id),
        /** It was on when the person left, so it can be turned on again. */
        returns: link.on,
      }))
    : [];

/** The page behind such a link, which opens for anyone, signed in or not. */
export function leftPage(state: DemoState | null, id: string): Share | null {
  const link = LEFT.find((one) => one.id === id);
  return link?.on && !state?.turnedOff.includes(id)
    ? { ...link, createdAt: 0 }
    : null;
}
