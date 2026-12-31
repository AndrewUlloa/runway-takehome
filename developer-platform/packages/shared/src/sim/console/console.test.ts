import { describe, expect, it } from "vitest";
import { activityOf } from "../key-activity";
import { QUICKSTART } from "../presets";
import { FIRST_PROJECT, projectsOf } from "../projects";
import {
  changeSettings,
  environmentName,
  environmentsOf,
  saveEnvironment,
} from "../settings";
import { balance, type DemoState, emptyState, settle } from "../store";
import { startRun } from "../task";
import {
  arrivedCredits,
  CAP_REACHED,
  capUse,
  monthOf,
  requestsOf,
} from "./ledger";
import { loadSample, refreshSample } from "./load-sample";
import { CATALOG_PROJECT, SAMPLE_KEYS, TOOLS_PROJECT } from "./sample";
import { change, lastDays, paceOf, usageOf } from "./usage";

const NOW = new Date(2026, 11, 29, 14, 10, 0).getTime();
const account = { ...emptyState(), account: { project: "Storyboard app" } };
const state = loadSample(account, NOW);
const month = usageOf(state, FIRST_PROJECT, lastDays(30, NOW), {}, NOW);
const sum = (list: readonly number[]) => list.reduce((a, b) => a + b, 0);

describe("the sample account", () => {
  it("has the totals in the design", () => {
    expect(month.credits).toBe(48_260);
    expect(
      Object.fromEntries(month.keys.map(({ id, credits }) => [id, credits])),
    ).toEqual({
      "sample-production-web": 29_840,
      "sample-render-worker": 14_910,
      "sample-mobile-app": 2010,
      "sample-staging": 1000,
      "sample-load-test": 500,
    });
    expect(month.previous).toBe(20_980);
  });

  it("gives every key the daily credits in the design", () => {
    for (const { id, days } of month.keys)
      expect(days).toEqual(SAMPLE_KEYS.find((key) => key.id === id)?.daily);
  });

  it("splits one key by model", () => {
    const { models } = usageOf(
      state,
      FIRST_PROJECT,
      lastDays(30, NOW),
      { keyId: "sample-production-web" },
      NOW,
    );
    expect(models.map(({ id, credits }) => [id, credits])).toEqual([
      ["gen4.5", 21_360],
      ["aleph2", 6468],
      ["muse_image", 2012],
    ]);
    expect(
      models.map((m) => Math.round(100 * (change(m.credits, m.previous) ?? 0))),
    ).toEqual([130, 131, 128]);
  });

  it("agrees with the requests it lists", () => {
    const upTo = new Date(NOW).setMinutes(0, 0, 0);
    const listed = requestsOf(state, FIRST_PROJECT, NOW)
      .filter(({ sentAt }) => sentAt < upTo)
      .map(({ credits }) => credits);
    expect(sum(listed)).toBe(month.credits);
    expect(sum(month.models.map(({ credits }) => credits))).toBe(month.credits);
    expect(sum(month.days.map(({ credits }) => credits))).toBe(month.credits);
  });

  it("uses 2,180 credits a day across its projects", () => {
    const week = projectsOf(state).map(
      ({ id }) => usageOf(state, id, lastDays(7, NOW), {}, NOW).credits,
    );
    expect(week).toEqual([12_627, 2215, 418]);
    expect(projectsOf(state).map(({ id }) => id)).toEqual([
      FIRST_PROJECT,
      CATALOG_PROJECT,
      TOOLS_PROJECT,
    ]);
    const pace = paceOf(state, balance(state, NOW).paid, NOW);
    expect(pace.perDay).toBe(2180);
    expect(pace.daysLeft).toBeCloseTo(5.72, 1);
  });

  it("starts with the requests in the design", () => {
    const [first, second, third, , refused] = requestsOf(
      state,
      FIRST_PROJECT,
      NOW,
    );
    expect([first, second, third].map(({ status }) => status)).toEqual([
      "running",
      "running",
      "running",
    ]);
    expect(refused).toMatchObject({ status: "refused", credits: 60 });
    expect(refused.id).toMatch(/^81c0.*e27a$/);
  });

  it("holds at any hour, on any day and across a clock change", () => {
    for (const [month, day] of [
      [2, 8],
      [10, 1],
      [11, 31],
      [0, 1],
    ])
      for (const hour of [0, 1, 3, 7, 8, 14, 23]) {
        const now = new Date(2026, month, day, hour, 40).getTime();
        const at = loadSample(account, now);
        const usage = usageOf(at, FIRST_PROJECT, lastDays(30, now), {}, now);
        expect(sum(usage.keys.map(({ credits }) => credits))).toBe(
          usage.credits,
        );
        // Only a new day, before 8 in the morning, starts with less.
        if (hour >= 8) expect(usage.credits).toBe(48_260);
        else expect(usage.credits).toBeGreaterThan(46_000);
        const ids = requestsOf(at, FIRST_PROJECT, now).map(({ id }) => id);
        expect(new Set(ids).size).toBe(ids.length);
      }
  });

  it("shows a used key's requests in its last hours, even at night", () => {
    for (let hour = 0; hour < 24; hour++) {
      const now = new Date(2026, 11, 30, hour, 26).getTime();
      const at = loadSample(account, now);
      for (const name of ["Production web", "Render worker", "Mobile app"]) {
        const key = at.keys.find((one) => one.name === name);
        if (!key) throw new Error(`No key called ${name}`);
        const { hours, day } = activityOf(at, key, now);
        const made = sum(hours.map((one) => one.made));
        expect(made, `${name} at ${hour}:26`).toBeGreaterThan(0);
        expect(made).toBeLessThanOrEqual(day);
      }
    }
  });

  it("takes new requests off the balance", () => {
    const later = NOW + 30 * 60_000;
    expect(balance(state, NOW).paid).toBe(12_480);
    expect(balance(state, later).paid).toBe(
      12_480 - arrivedCredits(state, later),
    );
    expect(balance(state, later).paid).toBeLessThan(12_480);
  });

  it("fails new requests when credits run out, until more are added", () => {
    const empty: DemoState = { ...state, sample: { at: NOW, balance: 0 } };
    const later = NOW + 10 * 60_000;
    const arrivals = (from: DemoState, now: number) =>
      requestsOf(from, FIRST_PROJECT, now).filter(({ sentAt }) => sentAt > NOW);
    expect(
      arrivals(empty, later).every(({ code }) => code?.startsWith("402")),
    ).toBe(true);
    const paid = settle(empty, { ...empty, purchasedCredits: 1000 }, later);
    expect(paid.payments).toEqual([{ at: later, credits: 1000 }]);
    const after = arrivals(paid, later + 10 * 60_000);
    expect(after[0].status).not.toBe("failed");
    expect(after.at(-1)?.code).toBe("402 out_of_credits");
  });

  it("stops a disabled key and keeps its past usage", () => {
    const disabled = {
      ...state,
      keys: state.keys.map((key) =>
        key.id === "sample-render-worker" ? { ...key, disabledAt: NOW } : key,
      ),
    };
    const later = NOW + 40 * 60_000;
    const sent = requestsOf(disabled, FIRST_PROJECT, later).filter(
      ({ keyId, sentAt }) => keyId === "sample-render-worker" && sentAt > NOW,
    );
    expect(sent).toEqual([]);
    const usage = usageOf(disabled, FIRST_PROJECT, lastDays(30, NOW), {}, NOW);
    expect(usage.credits).toBe(48_260);
  });

  it("moves to the present on a later day", () => {
    const later = NOW + 3 * 86_400_000;
    const next = refreshSample(state, later);
    expect(next.sample?.at).toBe(later);
    expect(
      usageOf(next, FIRST_PROJECT, lastDays(30, later), {}, later).credits,
    ).toBe(48_260);
    expect(refreshSample(state, NOW + 60_000)).toBe(state);
  });
});

describe("a visitor's own account", () => {
  it("counts paid runs, and leaves trial runs out of usage", () => {
    const now = NOW + 60 * 60_000;
    const own = settle(account, {
      ...account,
      keys: [
        {
          id: "mine",
          name: "Local development",
          environment: "development",
          last4: "ab12",
          createdAt: NOW,
          expiresAt: null,
          lastUsedAt: null,
          disabledAt: null,
        },
      ],
      purchasedCredits: 1000,
      runs: [
        startRun({ draft: QUICKSTART, source: "paid" }, NOW),
        startRun({ draft: QUICKSTART, source: "trial" }, NOW),
      ],
    });
    const requests = requestsOf(own, FIRST_PROJECT, now);
    expect(requests.map(({ keyId }) => keyId).sort()).toEqual([
      "mine",
      "playground",
    ]);
    const usage = usageOf(own, FIRST_PROJECT, lastDays(30, now), {}, now);
    expect(usage.credits).toBe(60);
    expect(balance(own, now).paid).toBe(940);
  });
});

describe("a project's monthly cap", () => {
  const LATER = NOW + 60 * 60 * 1000;
  const withCap = (credits: number | null, at = NOW) =>
    changeSettings(state, FIRST_PROJECT, {
      caps: [
        { at: 0, credits: 60_000 },
        { at, credits },
      ],
    });
  const charged = (from: DemoState, now: number) =>
    sum(
      requestsOf(from, FIRST_PROJECT, now, 31)
        .filter(({ sentAt, trial }) => !trial && sentAt >= monthOf(now))
        .map((one) => one.charged),
    );

  it("counts the same credits as the requests", () => {
    for (const from of [state, withCap(null), withCap(47_000)])
      for (const now of [NOW, LATER])
        expect(capUse(from, FIRST_PROJECT, now).used).toBe(charged(from, now));
  });

  it("stops new requests, and only in this project", () => {
    const stopped = withCap(0);
    const { stoppedAt, resetsAt } = capUse(stopped, FIRST_PROJECT, LATER);
    expect(stoppedAt).toBe(NOW);
    expect(resetsAt).toBe(new Date(2027, 0, 1).getTime());
    const late = requestsOf(stopped, FIRST_PROJECT, LATER).filter(
      ({ sentAt }) => sentAt > NOW,
    );
    expect(late.length).toBeGreaterThan(20);
    expect(late.every(({ code }) => code === CAP_REACHED)).toBe(true);
    expect(balance(stopped, LATER).paid).toBe(balance(stopped, NOW).paid);
    expect(capUse(stopped, TOOLS_PROJECT, LATER).stoppedAt).toBeNull();
  });

  it("never goes over, and starts again next month", () => {
    const { used } = capUse(state, FIRST_PROJECT, NOW);
    const tight = withCap(used + 100);
    const after = capUse(tight, FIRST_PROJECT, LATER);
    expect(after.used).toBeLessThanOrEqual(used + 100);
    expect(after.stoppedAt).toBeGreaterThan(NOW);
    const january = new Date(2027, 0, 1, 9).getTime();
    expect(capUse(tight, FIRST_PROJECT, january)).toMatchObject({
      used: 0,
      stoppedAt: null,
    });
  });

  it("keeps what failed as failed after the cap is raised", () => {
    const raised = changeSettings(state, FIRST_PROJECT, {
      caps: [
        { at: NOW, credits: 0 },
        { at: NOW + 30 * 60 * 1000, credits: null },
      ],
    });
    const late = requestsOf(raised, FIRST_PROJECT, LATER).filter(
      ({ sentAt }) => sentAt > NOW,
    );
    expect(new Set(late.map(({ code }) => code === CAP_REACHED)).size).toBe(2);
  });
});

describe("a project's environments", () => {
  it("adds, renames and removes them", () => {
    const names = (from: DemoState) =>
      environmentsOf(from, FIRST_PROJECT).map(({ name }) => name);
    const added = saveEnvironment(state, FIRST_PROJECT, {
      id: "one",
      name: "Preview",
    });
    expect(names(added)).toEqual([
      "Development",
      "Staging",
      "Production",
      "Preview",
    ]);
    const renamed = saveEnvironment(added, FIRST_PROJECT, {
      id: "staging",
      name: "Pre-production",
    });
    expect(names(renamed)[1]).toBe("Pre-production");
    const removed = saveEnvironment(renamed, FIRST_PROJECT, {
      id: "one",
      name: "Preview",
      removed: true,
    });
    expect(names(removed)).toHaveLength(3);
    expect(environmentName(removed, FIRST_PROJECT, "one")).toBe("Preview");
    expect(names(state)).toHaveLength(3);
    expect(environmentsOf(added, TOOLS_PROJECT)).toHaveLength(3);
  });
});
