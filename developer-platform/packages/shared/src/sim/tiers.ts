// Runway's published tiers, and where an account stands in them.
// https://docs.dev.runwayml.com/usage/tiers/

import type { DemoState } from "./store";

export interface Tier {
  tier: number;
  /** Tasks at once, for each model. The lower one is for the slowest models. */
  atOnce: readonly [number, number];
  /** Generations in any 24 hours, for each model. */
  daily: readonly [number, number];
  /** Dollars in any 30 days. */
  monthly: number;
  /** Dollars bought in total that move an account here. */
  from: number;
}

export const TIERS: readonly Tier[] = [
  { tier: 1, atOnce: [1, 2], daily: [50, 200], monthly: 100, from: 0 },
  { tier: 2, atOnce: [3, 3], daily: [500, 1000], monthly: 500, from: 50 },
  { tier: 3, atOnce: [5, 5], daily: [1000, 2000], monthly: 2000, from: 100 },
  {
    tier: 4,
    atOnce: [10, 10],
    daily: [5000, 10_000],
    monthly: 20_000,
    from: 1000,
  },
  {
    tier: 5,
    atOnce: [20, 20],
    daily: [25_000, 30_000],
    monthly: 100_000,
    from: 5000,
  },
];

export type CardId = "4242" | "8210" | "0002";

export interface Payment {
  at: number;
  credits: number;
  /** Made by autobilling. */
  auto?: boolean;
  /** Missing on payments made before there was a choice. */
  card?: CardId;
}

const DAY_MS = 24 * 60 * 60 * 1000;
const LIMIT_DAYS = 30;

/** The example's payments, by days ago. They add up to Tier 3. */
const SAMPLE_PAYMENTS = [11, 21, 31, 50];

/** Every payment, newest first. */
export function paymentsOf({
  sample,
  payments,
  purchasedCredits,
  lastPurchaseAt,
}: DemoState): Payment[] {
  // Credits bought before payments were kept.
  const own =
    payments.length || !purchasedCredits
      ? payments
      : [{ at: lastPurchaseAt ?? 0, credits: purchasedCredits }];
  const before = sample
    ? (sample.payments ??
      SAMPLE_PAYMENTS.map((days) => ({
        at: sample.at - days * DAY_MS,
        credits: 20_000,
      })))
    : [];
  return [...own, ...before].sort((a, b) => b.at - a.at);
}

const dollarsIn = (payments: readonly Payment[]) =>
  payments.reduce((sum, { credits }) => sum + credits, 0) / 100;

export interface Limit {
  tier: number;
  /** Dollars bought so far. */
  total: number;
  /** Dollars in any 30 days. */
  cap: number;
  /** Dollars left under that cap. */
  left: number;
  /** When the whole cap is free again, if nothing else is bought. */
  resetsAt: number;
  /** The next part of the cap to come back. */
  next: { at: number; dollars: number } | null;
}

/** What an account can still buy. Its tier follows what it bought in total. */
export function purchaseLimit(state: DemoState, now = Date.now()): Limit {
  const payments = paymentsOf(state);
  const total = dollarsIn(payments);
  const { tier, monthly: cap } =
    TIERS.findLast(({ from }) => total >= from) ?? TIERS[0];
  const freeAt = ({ at }: Payment) => at + LIMIT_DAYS * DAY_MS;
  const recent = payments.filter((payment) => freeAt(payment) > now);
  const oldest = recent.at(-1);
  return {
    tier,
    total,
    cap,
    left: Math.max(0, cap - dollarsIn(recent)),
    resetsAt: recent[0] ? freeAt(recent[0]) : now,
    next: oldest ? { at: freeAt(oldest), dollars: oldest.credits / 100 } : null,
  };
}
