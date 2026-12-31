import { expect, test } from "vitest";
import { loadSample } from "./console/load-sample";
import { PRESETS } from "./presets";
import {
  type DemoState,
  emptyState,
  loadState,
  logInTo,
  logOutOf,
  settle,
} from "./store";

const now = new Date(2026, 11, 29, 14).getTime();
const account: DemoState = {
  ...loadSample({ ...emptyState(), account: { project: "Reel tests" } }, now),
  purchasedCredits: 1000,
  payments: [{ at: now, credits: 1000 }],
  reported: ["k7p2m"],
};

test("logging out hides the account, and logging in brings it back", () => {
  const out = logOutOf(account);
  expect(out).toEqual({
    ...emptyState(),
    reported: ["k7p2m"],
    loggedOut: out.loggedOut,
  });
  const saved = { getItem: () => JSON.stringify(out), setItem: () => {} };
  const back = settle(out, logInTo(loadState(saved)), now);
  // It adds no payment, although the balance is higher than before.
  expect(back).toEqual(account);
});

test("what a visitor wrote while logged out stays", () => {
  const { id, draft } = PRESETS[0];
  const drafts = { [id]: draft.request };
  expect(logInTo({ ...logOutOf(account), drafts }).drafts).toEqual(drafts);
});

test("a new account starts empty, and the first log in uses the sample one", () => {
  const added = { ...logOutOf(account), account: { project: "New" } };
  expect(added.keys).toEqual([]);
  expect(logInTo(added)).toBe(added);
  expect(logInTo(emptyState()).account).toEqual({ project: "Storyboard app" });
});
