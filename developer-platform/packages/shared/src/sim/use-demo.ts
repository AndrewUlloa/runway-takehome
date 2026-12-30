import { useSyncExternalStore } from "react";
import { refreshSample } from "./console/load-sample";
import { startKeyRules } from "./organization";
import {
  type DemoState,
  emptyState,
  loadState,
  STORAGE_KEY,
  saveState,
  settle,
} from "./store";

let state: DemoState | undefined;
const listeners = new Set<() => void>();

/** Reading `localStorage` itself throws when a browser blocks storage. */
const storage = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const read = () => {
  if (!state) {
    const store = storage();
    state = startKeyRules(
      refreshSample(store ? loadState(store) : emptyState()),
    );
  }
  return state;
};

const notify = () => {
  for (const listener of listeners) listener();
};

const onStorage = ({ key }: StorageEvent) => {
  if (key !== STORAGE_KEY && key !== null) return;
  state = undefined;
  notify();
};

const subscribe = (listener: () => void) => {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
};

/** Every island on the page, and every open tab, sees the same demo state.
 * It is null until the browser has read it. */
export const useDemo = () =>
  useSyncExternalStore<DemoState | null>(subscribe, read, () => null);

/** Returns false when the browser refuses to save. The change then lasts only
 * until the next page. */
export function updateDemo(change: (state: DemoState) => DemoState): boolean {
  const before = read();
  state = settle(before, change(before));
  const store = storage();
  const saved = store !== null && saveState(store, state);
  notify();
  return saved;
}
