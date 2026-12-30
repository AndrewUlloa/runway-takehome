// Gifts that the sample account sends. Nobody receives them. The amounts, the
// 30 days and the reward are proposals, not a Runway offer.

import { balance, type DemoState } from "./store";

export const MIN_GIFT_CREDITS = 100;
export const MAX_GIFT_CREDITS = 10_000;
export const GIFT_REWARD_CREDITS = 250;
export const MONTHLY_REWARD_CREDITS = 1000;
export const GIFT_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
/** How long the demo waits before someone claims a gift. */
const CLAIM_MS = 6000;

/** What happens to a gift in this demo, where nobody opens the link. */
export type GiftOutcome = "waits" | "claimed" | "raced";

export interface SentGift {
  code: string;
  credits: number;
  note: string;
  createdAt: number;
  outcome: GiftOutcome;
  /** When the sender took it back, or tried to just after a claim. */
  takenBackAt: number | null;
}

export type GiftStatus = "waiting" | "claimed" | "returned" | "taken-back";

export const claimBy = ({ createdAt }: SentGift) =>
  createdAt + GIFT_DAYS * DAY_MS;

export function giftStatus(gift: SentGift, now = Date.now()): GiftStatus {
  const { createdAt, outcome, takenBackAt } = gift;
  const claimedAt = outcome === "claimed" ? createdAt + CLAIM_MS : Infinity;
  if (takenBackAt !== null && outcome !== "raced" && takenBackAt < claimedAt)
    return "taken-back";
  if (takenBackAt !== null || now >= claimedAt) return "claimed";
  return now >= claimBy(gift) ? "returned" : "waiting";
}

/** Credits that have left the balance, for a gift that waits or was claimed. */
export const giftedAway = (gifts: readonly SentGift[], now: number) =>
  gifts
    .filter((gift) => ["waiting", "claimed"].includes(giftStatus(gift, now)))
    .reduce((sum, { credits }) => sum + credits, 0);

/** Only bought credits can be a gift, so received ones count as spent last. */
export const giftable = (state: DemoState, now = Date.now()) =>
  Math.max(
    0,
    balance(state, now).paid -
      Object.values(state.gifts).reduce<number>(
        (sum, amount = 0) => sum + amount,
        0,
      ),
  );

/** What an account that closes leaves behind, by where the credits came from. */
export function creditsOnRecord(state: DemoState, now = Date.now()) {
  const { paid, trial } = balance(state, now);
  const purchased = giftable(state, now);
  return {
    purchased,
    gifted: paid - purchased,
    trial,
    /** Gifts that nobody has claimed yet. They still can. */
    sent: state.sentGifts.filter((gift) => giftStatus(gift, now) === "waiting"),
  };
}

/** Reads what someone typed, such as "1,500". */
export const readCredits = (typed: string) => {
  const digits = typed.replace(/[\s,.'’]/g, "");
  return /^\d+$/.test(digits) ? Number(digits) : null;
};
