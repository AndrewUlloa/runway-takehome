// Autobilling, payments that fail, and questions about charges. No money moves.

import { monthOf } from "./console/ledger";
import { DAY_MS } from "./keys";
import { balance, type DemoState } from "./store";
import { type CardId, type Payment, paymentsOf, purchaseLimit } from "./tiers";

export interface Autobilling {
  /** Credits. A balance under this adds more. */
  below: number;
  /** Dollars before tax, for each payment. */
  add: number;
  /** Dollars before tax in a calendar month. */
  monthly: number;
}

/** A charge that failed. */
export interface Try {
  at: number;
  credits: number;
  /** Which one it was, from 1 to 3. */
  number: number;
}

export interface Question {
  /** Who asked, and gets the answer. */
  email?: string;
  at: number;
  /** A request's ID, or when a payment was made. */
  request: string | null;
  payment: number | null;
  credits: number;
  reason: "failed" | "twice" | "amount" | "other";
}

export interface BillingState {
  autobilling: Autobilling | null;
  /** Null until the first payment. */
  card: CardId | null;
  /** The sample card that a visitor added. */
  added: boolean;
  tries: Try[];
  taxId: string;
  question: Question | null;
  /** Credits that went back to the balance after a question. */
  returned: { at: number; credits: number; request: string }[];
}

export const emptyBilling = (): BillingState => ({
  autobilling: null,
  card: null,
  added: false,
  tries: [],
  taxId: "",
  question: null,
  returned: [],
});

export const MINIMUM_DOLLARS = 10;
export const TAX_RATE = 0.08875;
/** Autobilling stops after this many failures, a day apart. */
export const MAX_TRIES = 3;
const HOUR_MS = 60 * 60 * 1000;

/** Sample cards. Nobody can enter a real one. */
export const CARDS: Record<CardId, { brand: string; expires: string }> = {
  "4242": { brand: "Visa", expires: "08/29" },
  "8210": { brand: "Mastercard", expires: "11/30" },
  /** Always declined. */
  "0002": { brand: "Visa", expires: "04/28" },
};

export const taxOn = (dollars: number) =>
  Math.round(dollars * TAX_RATE * 100) / 100;

/** The card that pays next. */
export const cardOf = (state: DemoState): CardId | null =>
  state.billing.card ?? (paymentsOf(state).length > 0 ? "4242" : null);

export const changeBilling = (
  state: DemoState,
  change: Partial<BillingState>,
): DemoState => ({ ...state, billing: { ...state.billing, ...change } });

/** Failures since the last payment that worked. */
export function failuresOf(state: DemoState): Try[] {
  const paid = paymentsOf(state)[0]?.at ?? 0;
  return state.billing.tries.filter(({ at }) => at > paid);
}

/** Dollars that autobilling can still add this month. */
export function monthLeft(state: DemoState, now: number) {
  const { autobilling } = state.billing;
  if (!autobilling) return 0;
  const start = monthOf(now);
  const spent = paymentsOf(state)
    .filter(({ at, auto }) => auto && at >= start)
    .reduce((sum, { credits }) => sum + credits / 100, 0);
  return Math.max(0, autobilling.monthly - spent);
}

export type AutobillingStatus =
  | "off"
  | "on"
  /** A charge failed, and another try is coming. */
  | "retrying"
  | "stopped"
  /** Its own limit for the month is reached. */
  | "month"
  /** The tier's limit for 30 days is reached. */
  | "tier";

export function autobillingStatus(
  state: DemoState,
  now: number,
): AutobillingStatus {
  if (!state.billing.autobilling) return "off";
  const failures = failuresOf(state).length;
  if (failures >= MAX_TRIES) return "stopped";
  if (failures > 0) return "retrying";
  if (monthLeft(state, now) < MINIMUM_DOLLARS) return "month";
  if (purchaseLimit(state, now).left < MINIMUM_DOLLARS) return "tier";
  return "on";
}

/** Whole dollars that autobilling would add right now. */
export const nextAmount = (
  { add }: Pick<Autobilling, "add">,
  state: DemoState,
  now: number,
) => Math.floor(Math.min(add, purchaseLimit(state, now).left));

/** Adds credits. Any payment that works also clears earlier failures. */
export const pay = (
  state: DemoState,
  dollars: number,
  { card, auto, now }: { card: CardId; auto?: boolean; now: number },
): DemoState => ({
  ...changeBilling(state, { card }),
  purchasedCredits: state.purchasedCredits + dollars * 100,
  lastPurchaseAt: now,
  payments: [
    ...state.payments,
    { at: now, credits: dollars * 100, card, ...(auto && { auto }) },
  ],
});

/** Does what autobilling would have done by now: it adds credits when the
 * balance is low, and tries a failed card again after a day. */
export function autobill(state: DemoState, now = Date.now()): DemoState {
  const { autobilling } = state.billing;
  if (!autobilling) return state;
  const status = autobillingStatus(state, now);
  if (status !== "on" && status !== "retrying") return state;
  if (balance(state, now).paid >= autobilling.below) return state;

  const last = failuresOf(state).at(-1);
  const at = last ? last.at + DAY_MS : now;
  if (at > now) return state;
  const latest = paymentsOf(state).find(({ auto }) => auto);
  // It checks every hour, so one low balance isn't paid for twice.
  if (!last && latest && now - latest.at < HOUR_MS) return state;

  const dollars = Math.min(
    nextAmount(autobilling, state, now),
    Math.floor(monthLeft(state, now)),
  );
  if (dollars < MINIMUM_DOLLARS) return state;
  const card = cardOf(state) ?? "4242";
  if (card !== "0002") return pay(state, dollars, { card, auto: true, now });
  const failed = changeBilling(state, {
    tries: [
      ...state.billing.tries,
      { at, credits: dollars * 100, number: (last?.number ?? 0) + 1 },
    ],
  });
  return autobill(failed, now);
}

export const EXAMPLES = [
  "failed",
  "second",
  "stopped",
  "expired",
  "month",
  "tier",
  "returned",
] as const;
export type BillingExample = (typeof EXAMPLES)[number];

export const isBillingExample = (id: string | null): id is BillingExample =>
  EXAMPLES.includes(id as BillingExample);

const USUAL: Autobilling = { below: 15_000, add: 200, monthly: 1000 };

/** The example account on a day when something is wrong. A visitor sees it
 * without changing their own account. What they bought, spent, gave or asked
 * for is left out, so each example always shows its own day. */
export function billingExample(
  account: DemoState,
  id: BillingExample,
  now: number,
): DemoState {
  const state: DemoState = {
    ...account,
    purchasedCredits: 0,
    lastPurchaseAt: null,
    payments: [],
    billing: emptyBilling(),
    runs: [],
    gifts: {},
    sentGifts: [],
    limitRequest: null,
  };
  const failing = (number: number, credits: number): DemoState => ({
    ...changeBilling(state, {
      autobilling: USUAL,
      card: "4242",
      tries: Array.from({ length: number }, (_, index) => ({
        at: now - (number - 1 - index) * DAY_MS,
        credits: 20_000,
        number: index + 1,
      })),
    }),
    sample: { at: now, balance: credits },
  });
  const paid = (
    payments: Payment[],
    credits: number,
    autobilling: Autobilling,
  ): DemoState => ({
    ...changeBilling(state, { autobilling, card: "4242" }),
    sample: { at: now, balance: credits, payments },
  });

  switch (id) {
    case "failed":
      return failing(1, 14_600);
    case "second":
      return failing(2, 12_480);
    case "stopped":
      return failing(3, 10_300);
    case "expired": {
      const { sample, ...rest } = failing(1, 14_600);
      // A card can't have paid after it expired.
      const payments = [
        { at: now - 31 * DAY_MS, credits: 40_000 },
        { at: now - 50 * DAY_MS, credits: 20_000 },
      ];
      return { ...rest, sample: sample && { ...sample, payments } };
    }
    case "month": {
      // Five payments since the 1st, however far into the month it is.
      const start = monthOf(now);
      return paid(
        Array.from({ length: 5 }, (_, index) => ({
          at: now - ((now - start) * index) / 5,
          credits: 20_000,
          auto: true,
        })),
        32_480,
        USUAL,
      );
    }
    case "tier":
      return paid(
        Array.from({ length: 20 }, (_, index) => ({
          at: now - (1 + index * 1.4) * DAY_MS,
          // Six dollars less than the limit in all.
          credits: index === 0 ? 499_400 : 500_000,
          auto: true,
        })),
        2_310_000,
        { below: 2_500_000, add: 5000, monthly: 1_000_000 },
      );
    case "returned":
      return changeBilling(
        { ...state, sample: { at: now, balance: 12_480 } },
        { returned: [{ at: now, credits: 60, request: "4d7a" }] },
      );
  }
}
