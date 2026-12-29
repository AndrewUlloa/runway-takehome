// Demo state that follows a person from the docs to the console to the
// playground. It stays in this browser. Secrets are never written here.

import type { ApiKey } from "./keys";
import { isFinished, type Run, readTask } from "./task";

const STORAGE_KEY = "runway-dev-concept";
/** The accepted version is stored so a wording change can ask again. */
export const TERMS_VERSION = "draft-1";
/** A one-time trial. The amount is a proposal from the product plan. */
export const TRIAL_CREDITS = 100;

export interface DemoState {
  keys: ApiKey[];
  runs: Run[];
  termsAccepted: { version: string; at: number } | null;
}

export const emptyState = (): DemoState => ({
  keys: [],
  runs: [],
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

/** Credits held by open runs are already taken off the balance. */
export function balance(state: DemoState, now = Date.now()) {
  const tasks = state.runs.map((run) => readTask(run, now));
  const total = (list: typeof tasks) =>
    list.reduce((sum, task) => sum + task.credits, 0);
  return {
    available: TRIAL_CREDITS - total(tasks),
    held: total(tasks.filter((task) => !isFinished(task))),
  };
}
