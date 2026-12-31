import { describe, expect, it } from "vitest";
import {
  type Autobilling,
  autobill,
  autobillingStatus,
  billingExample,
  changeBilling,
  EXAMPLES,
  failuresOf,
  monthLeft,
  pay,
} from "./billing";
import { loadSample } from "./console/load-sample";
import { DAY_MS } from "./keys";
import { balance, type DemoState, emptyState, settle } from "./store";
import { paymentsOf, purchaseLimit } from "./tiers";

const NOW = new Date(2026, 11, 29, 14, 10).getTime();
const HOUR = 60 * 60 * 1000;
const sample = loadSample(
  { ...emptyState(), account: { project: "Storyboard app" } },
  NOW,
);
const USUAL: Autobilling = { below: 15_000, add: 200, monthly: 1000 };
const on = (change: Partial<DemoState["billing"]> = {}) =>
  changeBilling(sample, { autobilling: USUAL, card: "4242", ...change });

describe("tiers", () => {
  it("puts the example where the design has it", () => {
    expect(purchaseLimit(sample, NOW)).toMatchObject({
      tier: 3,
      cap: 2000,
      left: 1600,
      next: { at: new Date(2027, 0, 7, 14, 10).getTime(), dollars: 200 },
    });
  });

  it("moves up when a payment reaches the next tier", () => {
    const paid = pay(sample, 200, { card: "4242", now: NOW });
    expect(purchaseLimit(paid, NOW)).toMatchObject({ tier: 4, left: 19_400 });
  });
});

describe("autobilling", () => {
  it("adds credits when the balance is low, once an hour at most", () => {
    const once = autobill(on(), NOW);
    expect(balance(once, NOW).paid).toBe(32_480);
    expect(paymentsOf(once)[0]).toMatchObject({ auto: true, credits: 20_000 });
    const higher = changeBilling(once, {
      autobilling: { ...USUAL, below: 40_000 },
    });
    expect(autobill(higher, NOW + HOUR / 2)).toBe(higher);
    expect(paymentsOf(autobill(higher, NOW + HOUR)).length).toBe(6);
  });

  it("runs with every change, and records the payment once", () => {
    const next = settle(sample, on(), NOW);
    expect(next.payments).toHaveLength(1);
    expect(settle(sample, sample, NOW).payments).toHaveLength(0);
  });

  it("tries a failed card three times, a day apart, then stops", () => {
    const first = autobill(on({ card: "0002" }), NOW);
    expect(autobillingStatus(first, NOW)).toBe("retrying");
    expect(balance(first, NOW).paid).toBe(12_480);
    expect(autobill(first, NOW + DAY_MS - 1)).toBe(first);
    const later = NOW + 5 * DAY_MS;
    const last = autobill(first, later);
    expect(failuresOf(last).map(({ at }) => at)).toEqual([
      NOW,
      NOW + DAY_MS,
      NOW + 2 * DAY_MS,
    ]);
    expect(autobillingStatus(last, later)).toBe("stopped");
    const paid = pay(last, 200, { card: "8210", now: later });
    expect(autobillingStatus(paid, later)).toBe("on");
  });

  it("stays under its monthly limit", () => {
    const tight = on({ autobilling: { ...USUAL, monthly: 250 } });
    const once = autobill(tight, NOW);
    expect(monthLeft(once, NOW)).toBe(50);
    const all = autobill(
      changeBilling(once, {
        autobilling: { ...USUAL, below: 50_000, monthly: 250 },
      }),
      NOW + HOUR,
    );
    expect(paymentsOf(all)[0].credits).toBe(5000);
    expect(autobillingStatus(all, NOW + HOUR)).toBe("month");
    expect(monthLeft(all, new Date(2027, 0, 1, 9).getTime())).toBe(250);
  });
});

describe("billing examples", () => {
  it("show what they say, and change nothing by themselves", () => {
    for (const at of [
      NOW,
      new Date(2027, 0, 1, 0, 5).getTime(),
      new Date(2027, 2, 14, 8).getTime(),
    ]) {
      const seen = Object.fromEntries(
        EXAMPLES.map((id) => {
          const state = billingExample(sample, id, at);
          expect(autobill(state, at)).toBe(state);
          return [id, autobillingStatus(state, at)];
        }),
      );
      expect(seen).toEqual({
        failed: "retrying",
        second: "retrying",
        stopped: "stopped",
        expired: "retrying",
        month: "month",
        tier: "tier",
        returned: "off",
      });
    }
  });

  it("stay the same whatever the visitor did", () => {
    const bought = pay(sample, 200, { card: "8210", auto: true, now: NOW });
    const busy: DemoState = {
      ...changeBilling(bought, {
        autobilling: USUAL,
        added: true,
        tries: [{ at: NOW, credits: 20_000, number: 1 }],
        returned: [{ at: NOW, credits: 90, request: "1a2b" }],
      }),
      gifts: { code: 500 },
    };
    for (const id of EXAMPLES) {
      const own = billingExample(sample, id, NOW);
      expect(billingExample(busy, id, NOW)).toEqual(own);
      expect(failuresOf(own)).toHaveLength(
        { failed: 1, second: 2, stopped: 3, expired: 1 }[id as string] ?? 0,
      );
    }
  });

  it("have the figures in the design", () => {
    const tier = purchaseLimit(billingExample(sample, "tier", NOW), NOW);
    expect(tier).toMatchObject({ tier: 5, left: 6, next: { dollars: 5000 } });
    const month = purchaseLimit(billingExample(sample, "month", NOW), NOW);
    expect(month).toMatchObject({ tier: 4, left: 19_000 });
    const returned = billingExample(sample, "returned", NOW);
    expect(balance(returned, NOW).paid).toBe(12_540);
  });
});
