import { describe, expect, it } from "vitest";
import {
  claimBy,
  type GiftOutcome,
  giftable,
  giftStatus,
  readCredits,
  type SentGift,
} from "./gifts";
import { balance, emptyState } from "./store";

const NOW = Date.parse("2026-12-29T12:00:00Z");
const DAY = 24 * 60 * 60 * 1000;
const gift = (
  outcome: GiftOutcome = "waits",
  takenBackAt: number | null = null,
): SentGift => ({
  code: "a",
  credits: 500,
  note: "",
  createdAt: NOW,
  outcome,
  takenBackAt,
});

describe("sent gifts", () => {
  it("waits for 30 days, then returns", () => {
    expect(giftStatus(gift(), NOW)).toBe("waiting");
    expect(giftStatus(gift(), claimBy(gift()) - 1)).toBe("waiting");
    expect(giftStatus(gift(), NOW + 30 * DAY)).toBe("returned");
  });

  it("lets a claim win over taking the gift back", () => {
    expect(giftStatus(gift("waits", NOW + 1), NOW + 2)).toBe("taken-back");
    expect(giftStatus(gift("raced"), NOW + 2)).toBe("waiting");
    expect(giftStatus(gift("raced", NOW + 1), NOW + 2)).toBe("claimed");
    expect(giftStatus(gift("claimed"), NOW + DAY)).toBe("claimed");
    expect(giftStatus(gift("claimed", NOW + 1), NOW + DAY)).toBe("taken-back");
  });

  it("holds the credits until the gift comes back", () => {
    const state = { ...emptyState(), purchasedCredits: 2216 };
    const paid = balance(state, NOW).paid;
    const left = (sent: SentGift, now = NOW) =>
      balance({ ...state, sentGifts: [sent] }, now).paid - paid;
    expect(left(gift())).toBe(-500);
    expect(left(gift("claimed"), NOW + DAY)).toBe(-500);
    expect(left(gift(), NOW + 31 * DAY)).toBe(0);
    expect(left(gift("waits", NOW))).toBe(0);
  });

  it("never gifts credits that came from a gift", () => {
    const state = { ...emptyState(), purchasedCredits: 2216 };
    const before = giftable(state, NOW);
    expect(giftable({ ...state, gifts: { x: 500 } }, NOW)).toBe(before);
  });

  it("reads whole amounts only", () => {
    expect(readCredits("1,500")).toBe(1500);
    expect(readCredits("")).toBeNull();
    expect(readCredits("-5")).toBeNull();
    expect(readCredits("five")).toBeNull();
  });
});
