import { expect, test } from "vitest";
import { loadSample } from "./console/load-sample";
import { DAY_MS } from "./keys";
import {
  auditLog,
  breaking,
  changeOrganization,
  isOutside,
  kindOf,
  organizationOf,
  peopleOf,
  startDates,
  startKeyRules,
} from "./organization";
import { emptyState } from "./store";

const now = new Date(2026, 11, 29, 14).getTime();
const sample = loadSample(
  { ...emptyState(), account: { project: "Storyboard app" } },
  now,
);
const rules = { days: 90, creators: "admins" as const };

test("removing people leaves the rest", () => {
  expect(peopleOf(sample)).toHaveLength(6);
  const after = changeOrganization(sample, { removed: ["sam@ortiz.example"] });
  expect(
    peopleOf(after)
      .filter(isOutside)
      .map(({ name }) => name),
  ).toEqual(["Alex Kim"]);
});

test("a rule finds keys that last too long, and leaves the others", () => {
  const [startsAt] = startDates(now);
  expect(new Date(startsAt)).toEqual(new Date(2027, 1, 1));
  const found = breaking(sample, rules, startsAt, now);
  expect(found.length).toBeGreaterThan(0);
  expect(found.every(({ expiresAt }) => expiresAt === null)).toBe(true);
  expect(breaking(sample, { ...rules, days: null }, startsAt, now)).toEqual([]);
});

test("keys that break the rule stop on its first day, and not before", () => {
  const [startsAt] = startDates(now);
  const planned = changeOrganization(
    sample,
    { next: { ...rules, startsAt } },
    [{ what: "rule-scheduled", startsAt }],
    now,
  );
  expect(startKeyRules(planned, startsAt - 1)).toBe(planned);
  const after = startKeyRules(planned, startsAt + DAY_MS);
  const { rules: current, next, started } = organizationOf(after);
  expect(current).toEqual(rules);
  expect(next).toBeNull();
  expect(started?.keys).toHaveLength(
    breaking(sample, rules, startsAt, startsAt).length,
  );
  expect(breaking(after, rules, startsAt, startsAt)).toEqual([]);
  // The keys share one line in the log.
  const log = auditLog(after, startsAt + DAY_MS);
  expect(log).toContainEqual(
    expect.objectContaining({ what: "rule-started", at: startsAt, who: null }),
  );
  expect(log.some(({ what }) => what === "key-disabled")).toBe(false);
});

test("the audit log is in order and agrees with the keys and the cap", () => {
  const log = auditLog(sample, now);
  expect(log.map(({ at }) => at)).toEqual(
    log.map(({ at }) => at).sort((a, b) => b - a),
  );
  expect(log).toContainEqual(
    expect.objectContaining({ what: "key-expired", last4: "9d44" }),
  );
  expect(log).toContainEqual(
    expect.objectContaining({ what: "cap", credits: 60_000 }),
  );
  expect(log.filter((event) => kindOf(event) === "webhooks")).toEqual([]);
});
