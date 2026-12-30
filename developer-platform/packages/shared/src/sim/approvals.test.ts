import { describe, expect, test } from "vitest";
import {
  type Ask,
  answer,
  ask,
  askError,
  asksFrom,
  asksOf,
  changeAsk,
  sameWish,
  statusOf,
  waitingFor,
} from "./approvals";
import { loadSample } from "./console/load-sample";
import { DAY_MS } from "./keys";
import {
  auditLog,
  organizationOf,
  type Person,
  peopleOf,
  viewerOf,
} from "./organization";
import { balance, type DemoState, emptyState, settle } from "./store";

const now = new Date(2026, 11, 29, 14).getTime();
const sample = loadSample(
  { ...emptyState(), account: { project: "Storyboard app" } },
  now,
);
const as = (state: DemoState, name: string): DemoState => ({
  ...state,
  organization: {
    ...organizationOf(state),
    viewer: person(state, name).email,
  },
});
const person = (state: DemoState, name: string) =>
  peopleOf(state).find((one) => one.name.startsWith(name)) as Person;
const find = (state: DemoState, id: string) =>
  asksOf(state, now).find((one) => one.id === id) as Ask;
const kinds = (state: DemoState, name: string) =>
  waitingFor(state, person(state, name), now).map(({ kind }) => kind);

test("each person sees the requests they can answer", () => {
  expect(kinds(sample, "Maya")).toEqual(["credits", "role"]);
  expect(kinds(sample, "Dana")).toEqual(["credits", "role"]);
  expect(kinds(sample, "Mei")).toEqual(["credits"]);
  expect(kinds(sample, "Alex")).toEqual([]);
});

describe("answering", () => {
  test("adds the credits once, and records who did it", () => {
    const after = settle(
      sample,
      answer(as(sample, "Mei"), "sample-credits", true, " Done. ", now),
      now,
    );
    expect(balance(after, now).paid).toBe(balance(sample, now).paid + 5000);
    expect(find(after, "sample-credits").answer).toEqual({
      by: "Mei Tanaka",
      at: now,
      approved: true,
      note: "Done.",
    });
    expect(auditLog(after, now)[0]).toMatchObject({
      what: "credits-added",
      who: "Mei Tanaka",
    });
    expect(answer(after, "sample-credits", true, "", now)).toBe(after);
  });

  test("changes the role and keeps the projects", () => {
    const before = person(sample, "Sam").projects;
    const after = answer(sample, "sample-role", true, "", now);
    expect(person(after, "Sam")).toMatchObject({
      role: "developer",
      projects: before,
    });
    expect(statusOf(after, find(after, "sample-role"), now)).toBe("approved");
  });

  test("a no changes nothing else", () => {
    const after = answer(sample, "sample-credits", false, "Not now", now);
    expect(balance(after, now)).toEqual(balance(sample, now));
    expect(kinds(after, "Maya")).toEqual(["role"]);
  });
});

test("a request ends after 7 days, and closes when credits come another way", () => {
  const sent = ask(
    as(sample, "Alex"),
    "mine",
    { kind: "credits", credits: 3000 },
    "",
    now,
  );
  const mine = find(sent, "mine");
  expect(statusOf(sent, mine, now)).toBe("open");
  expect(statusOf(sent, mine, now + 7 * DAY_MS)).toBe("ended");
  const bought = settle(
    sent,
    { ...sent, purchasedCredits: sent.purchasedCredits + 5000 },
    now + 1000,
  );
  expect(statusOf(bought, mine, now + 2000)).toBe("solved");
});

test("two people can want the same credits", () => {
  const alex = as(sample, "Alex");
  const found = sameWish(alex, now) as Ask;
  expect(found.name).toBe("Jonas Weber");
  const after = changeAsk(alex, found.id, { also: [viewerOf(alex).email] });
  expect(asksFrom(after, viewerOf(after), now).map(({ id }) => id)).toContain(
    found.id,
  );
  // Nobody is told that they already asked themselves.
  expect(sameWish(as(sample, "Jonas"), now)).toBeUndefined();
});

test("a request from someone who left can't be answered", () => {
  const gone = {
    ...sample,
    organization: {
      ...organizationOf(sample),
      removed: [person(sample, "Jonas").email],
    },
  };
  expect(kinds(gone, "Maya")).toEqual(["role"]);
});

test.each([
  [Number.NaN, "low"],
  [500, "low"],
  [1050, "step"],
  [1000, null],
  [2_000_000, "high"],
])("asking for %s credits", (amount, problem) => {
  expect(askError(amount)).toBe(problem);
});
