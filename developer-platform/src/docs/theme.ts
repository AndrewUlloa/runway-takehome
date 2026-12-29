// The color theme, shared by every control that changes it and remembered.
// The page head applies the saved theme before the first paint.

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "runway-dev-concept:theme";

export type Theme = "light" | "dark" | "system";

export const THEMES = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
] as const;

const listeners = new Set<() => void>();

export const setTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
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

export const useTheme = () =>
  useSyncExternalStore<Theme>(
    subscribe,
    () => document.documentElement.dataset.theme as Theme,
    () => "dark",
  );
