// The code language, shared by every sample on the page and remembered.

import { useSyncExternalStore } from "react";
import { LANGUAGES, type Language } from "../sim/code";

const STORAGE_KEY = "runway-dev-concept:language";
const FALLBACK: Language = "python";

const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.some(({ id }) => id === value);

const listeners = new Set<() => void>();
let current: Language | undefined;

/** The saved choice, for code outside a component. */
export const readLanguage = (): Language => {
  if (current) return current;
  current = FALLBACK;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) current = saved;
  } catch {
    // Storage is blocked, so the default stays.
  }
  return current;
};

export const setLanguage = (value: unknown) => {
  if (!isLanguage(value)) return;
  current = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // The choice still applies to this page.
  }
  for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** The server renders the default, because it can't know the saved choice. */
export const useLanguage = () =>
  useSyncExternalStore(subscribe, readLanguage, () => FALLBACK);
