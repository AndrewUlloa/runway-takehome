import { describe, expect, it } from "vitest";
import { requestsOf } from "./console/ledger";
import { loadSample, refreshSample } from "./console/load-sample";
import {
  activityOf,
  KEY_EXAMPLES,
  keyExample,
  spentByKey,
} from "./key-activity";
import { type ApiKey, DAY_MS, isReplaced, isReported, isUnusual } from "./keys";
import { changeOrganization } from "./organization";
import { FIRST_PROJECT } from "./projects";
import {
  changeKey,
  daysUntil,
  disableOld,
  dismissReport,
  HOUR_MS,
  keepLonger,
  latestExpiry,
  markCopied,
  oldKeyUntil,
  rotateKey,
  rotationOf,
} from "./rotation";
import { emptyState } from "./store";

const NOW = new Date(2026, 11, 29, 14, 10, 0).getTime();
const account = { ...emptyState(), account: { project: "Storyboard app" } };
const state = loadSample(account, NOW);
const WEB = "sample-production-web";
const keyOf = (from: typeof state, id = WEB) =>
  from.keys.find((key) => key.id === id) as ApiKey;
const web = keyOf(state);
const choice = { overlap: DAY_MS, expiresAt: NOW + 90 * DAY_MS };

describe("rotating a key", () => {
  const { key, secret } = rotateKey(
    { ...web, caps: [{ at: 0, credits: 900 }] },
    choice,
    NOW,
  );

  it("keeps its settings and never saves the secret", () => {
    expect(key).toMatchObject({
      id: WEB,
      name: web.name,
      environment: web.environment,
      caps: [{ credits: 900 }],
      expiresAt: choice.expiresAt,
      createdAt: NOW,
    });
    expect(key.last4).toBe(secret.slice(-4));
    expect(JSON.stringify(key)).not.toContain(secret);
    expect(rotationOf(key, NOW)).toMatchObject({
      last4: web.last4,
      until: NOW + DAY_MS,
    });
  });

  it("ends when the old key stops, by itself or by hand", () => {
    expect(rotationOf(key, NOW + DAY_MS)).toBeNull();
    expect(rotationOf(disableOld(key, NOW + 5), NOW + 5)).toBeNull();
    expect(rotationOf({ ...key, disabledAt: NOW }, NOW)).toBeNull();
    expect(rotationOf(keepLonger(key), NOW + DAY_MS)?.until).toBe(
      NOW + 2 * DAY_MS,
    );
  });

  it("keeps the key in use when nobody copied the new one", () => {
    const later = NOW + HOUR_MS;
    const again = rotateKey(key, { ...choice, overlap: HOUR_MS }, later).key;
    expect(again.rotation).toMatchObject({
      last4: web.last4,
      until: NOW + DAY_MS,
    });
    const next = rotateKey(markCopied(key, NOW), choice, later).key;
    expect(next.rotation?.last4).toBe(key.last4);
  });

  it("never keeps the old key past its own expiry", () => {
    const worker = keyOf(state, "sample-render-worker");
    const soon = { ...worker, expiresAt: NOW + HOUR_MS };
    expect(oldKeyUntil(soon, DAY_MS, NOW)).toBe(NOW + HOUR_MS);
    expect(keepLonger(rotateKey(soon, choice, NOW).key).rotation?.until).toBe(
      NOW + HOUR_MS,
    );
  });
});

describe("requests after a rotation", () => {
  const rotated = changeKey(
    state,
    WEB,
    (key) => rotateKey(key, { ...choice, overlap: HOUR_MS }, NOW).key,
  );
  const now = NOW + 50 * 60 * 1000;

  it("move to the new key once it is copied", () => {
    const copied = changeKey(rotated, WEB, (key) => markCopied(key, NOW));
    const { old, fresh } = activityOf(copied, keyOf(copied), now);
    expect(old.lastUsedAt).toBeGreaterThan(NOW);
    expect(old.lastUsedAt).toBeLessThan(fresh.lastUsedAt);
    expect(requestsOf(copied, FIRST_PROJECT, now)).toEqual(
      requestsOf(state, FIRST_PROJECT, now),
    );
  });

  it("stop with the old key when nobody copied the new one", () => {
    expect(activityOf(rotated, keyOf(rotated), now).fresh.hour).toBe(0);
    const late = NOW + 2 * HOUR_MS;
    expect(activityOf(rotated, keyOf(rotated), late).lastUsedAt).toBeLessThan(
      NOW + HOUR_MS,
    );
  });
});

it("keeps a changed expiry when the sample moves to a later day", () => {
  const until = NOW + 40 * DAY_MS;
  const changed = changeKey(state, "sample-render-worker", (key) => ({
    ...key,
    expiresAt: until,
  }));
  const later = NOW + 2 * DAY_MS;
  expect(
    keyOf(refreshSample(changed, later), "sample-render-worker").expiresAt,
  ).toBe(until);
  expect(
    keyOf(refreshSample(state, later), "sample-render-worker").expiresAt,
  ).toBe(later + 9 * DAY_MS);
});

it("counts the longest time from the day the key was made", () => {
  expect(latestExpiry(state, NOW)).toBeNull();
  const ruled = changeOrganization(state, {
    rules: { days: 90, creators: "developers" },
  });
  expect(latestExpiry(ruled, NOW - DAY_MS)).toBe(NOW + 89 * DAY_MS);
});

it("counts days by the calendar", () => {
  expect(daysUntil(new Date(2026, 11, 30, 23, 59).getTime(), NOW)).toBe(1);
  expect(daysUntil(new Date(2026, 11, 29, 23, 59).getTime(), NOW)).toBe(0);
});

it("has a key for every example", () => {
  for (const id of KEY_EXAMPLES) {
    const { state: shown, keyId, activity } = keyExample(account, id, NOW);
    expect(keyOf(shown, keyId)).toBeDefined();
    expect(activity.hours).toHaveLength(6);
  }
});

it("disables a leaked key, and leaves one with unusual use on", () => {
  const leaked = keyExample(account, "leaked", NOW);
  const worker = keyOf(leaked.state, leaked.keyId);
  expect(worker.disabledBy).toBe("Runway");
  expect(worker.leak?.at).toBe(worker.disabledAt);
  const unusual = keyExample(account, "unusual", NOW);
  const busy = keyOf(unusual.state, unusual.keyId);
  expect(isUnusual(busy)).toBe(true);
  expect(isUnusual({ ...busy, disabledAt: NOW })).toBe(false);
  expect(unusual.activity.hours[0].made).toBe(busy.unusual?.sent);
});

it("warns about a possible leak until the reported key stops", () => {
  const example = keyExample(account, "maybe-leaked", NOW);
  const { state: shown, keyId, activity } = example;
  const worker = keyOf(shown, keyId);
  expect(isReported(worker, NOW)).toBe(true);
  expect(isReplaced(worker)).toBe(false);
  const { key } = rotateKey(worker, { overlap: DAY_MS, expiresAt: null }, NOW);
  expect(isReplaced(key)).toBe(true);
  expect(isReported(key, NOW + 23 * HOUR_MS)).toBe(true);
  expect(isReported(key, NOW + 24 * HOUR_MS)).toBe(false);
  expect(isReported(disableOld(key, NOW), NOW)).toBe(false);
  expect(isReported({ ...worker, disabledAt: NOW }, NOW)).toBe(false);
  // The page shows the old key's own requests after a rotation.
  expect(activity.old.hour).toBe(activity.hours[0].made);
});

it("sets a false alarm aside, and brings it back", () => {
  const { state: shown, keyId } = keyExample(account, "maybe-leaked", NOW);
  const aside = dismissReport(shown, keyId, true);
  expect(isReported(keyOf(aside, keyId), NOW)).toBe(false);
  const again = dismissReport(aside, keyId, false);
  expect(isReported(keyOf(again, keyId), NOW)).toBe(true);
});

it("shows the same credits for a key in the list and on its page", () => {
  const spent = spentByKey(state, FIRST_PROJECT, NOW);
  expect(spent.get(WEB)).toBeGreaterThan(0);
  expect(spent.get(WEB)).toBe(activityOf(state, web, NOW).spent);
  const later = NOW + 40 * 60 * 1000;
  expect(activityOf(state, web, later).spent).toBe(spent.get(WEB));
});
