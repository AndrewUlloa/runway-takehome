// The model or mode that a reference page shows. The picker, the parameters
// and the code all follow it.

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
/** Empty until someone picks, so the page shows its own first one. */
let current = "";

export const setVariant = (value: string) => {
  current = value;
  for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useVariant = (first: string) =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => "",
  ) || first;
