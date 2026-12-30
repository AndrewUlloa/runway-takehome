// The code language on the content pages. Java, PHP and Ruby samples exist only
// there, so that choice sits on top of the one the whole site shares.

import { setLanguage, useLanguage } from "@repo/shared/content/language";
import type { Language } from "@repo/shared/sim/code";
import { useSyncExternalStore } from "react";
import {
  MORE_LANGUAGES,
  type SampleCode,
  type SampleLanguage,
} from "./samples";

const STORAGE_KEY = "runway-dev-concept:more-language";

const isMore = (value: unknown) =>
  MORE_LANGUAGES.some(({ id }) => id === value);

interface Choice {
  more: SampleLanguage;
  /** The shared language at the time. A new shared choice replaces this one. */
  over: Language;
}

const listeners = new Set<() => void>();
let current: Choice | null | undefined;

const read = () => {
  if (current !== undefined) return current;
  current = null;
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (isMore(saved?.more)) current = saved;
  } catch {
    // Storage is blocked or unreadable, so the shared language stays.
  }
  return current;
};

const save = (choice: Choice | null) => {
  current = choice;
  try {
    if (choice) localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
    else localStorage.removeItem(STORAGE_KEY);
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

/** The language to show for a sample, and how to pick another. A sample that
 * lacks the chosen language shows its first one, and the choice stays. */
export function useSampleLanguage(code: SampleCode) {
  const shared = useLanguage();
  const choice = useSyncExternalStore(subscribe, read, () => null);
  const wanted = choice && choice.over === shared ? choice.more : shared;
  const first = Object.keys(code)[0] as SampleLanguage;
  return {
    language: code[wanted] === undefined ? first : wanted,
    choose: (value: SampleLanguage) => {
      if (isMore(value)) save({ more: value, over: shared });
      else {
        save(null);
        setLanguage(value);
      }
    },
  };
}
