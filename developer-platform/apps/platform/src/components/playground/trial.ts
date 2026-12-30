import type { DemoState } from "@repo/shared/sim/store";

/** A proposal from the product plan, like the amount. */
export const TRIAL_DAYS = 14;

/** When the trial credits stop working. The demo names the date but never takes
 * the credits away, so a date that has passed is left out. */
export function trialEnds({ termsAccepted }: DemoState, now: number) {
  if (!termsAccepted) return null;
  const end = termsAccepted.at + TRIAL_DAYS * 24 * 60 * 60 * 1000;
  return end > now ? end : null;
}
