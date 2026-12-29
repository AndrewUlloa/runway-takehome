// Demo state that follows a person from the docs to the console to the
// playground. It stays in this browser. Secrets are never written here.

import type { ApiKey } from "./keys";
import { type CreditSource, type Run, readTask } from "./task";

const STORAGE_KEY = "runway-dev-concept";
/** The accepted version is stored so a wording change can ask again. */
export const TERMS_VERSION = "draft-1";
/** A one-time trial. The amount is a proposal from the product plan. */
export const TRIAL_CREDITS = 100;

/** Runway's documented $10 minimum purchase, at $0.01 a credit. */
export const MINIMUM_PURCHASE_CREDITS = 1000;

export interface DemoState {
  keys: ApiKey[];
  runs: Run[];
  purchasedCredits: number;
  termsAccepted: { version: string; at: number } | null;
}

export const emptyState = (): DemoState => ({
  keys: [],
  runs: [],
  purchasedCredits: 0,
  termsAccepted: null,
});

type Store = Pick<Storage, "getItem" | "setItem">;

/** Falls back to an empty state when storage is blocked or unreadable. */
export function loadState(storage: Store): DemoState {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY) ?? "null");
    return saved &&
      Array.isArray(saved.keys) &&
      Array.isArray(saved.runs) &&
      typeof saved.purchasedCredits === "number" &&
      "termsAccepted" in saved
      ? saved
      : emptyState();
  } catch {
    return emptyState();
  }
}

/** Returns false when the browser refuses to save, so the page can say so. */
export function saveState(storage: Store, state: DemoState): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export const needsTerms = (state: DemoState) =>
  state.termsAccepted?.version !== TERMS_VERSION;

/** What is left to spend. Credits held by open runs are already taken off. */
export function balance(state: DemoState, now = Date.now()) {
  const used = (source: CreditSource) =>
    state.runs
      .filter((run) => run.source === source)
      .reduce((sum, run) => sum + readTask(run, now).credits, 0);
  return {
    trial: TRIAL_CREDITS - used("trial"),
    paid: state.purchasedCredits - used("paid"),
  };
}
