// The last pages opened from search. They last until the tab closes, and "Start
// the demo over" clears them.

import { STORAGE_KEY as DEMO } from "@repo/shared/sim/store";
import type { Entry } from "../../search/match";

const STORAGE_KEY = `${DEMO}:recent`;
const MOST = 3;

const isEntry = (item: unknown): item is Entry =>
  typeof item === "object" &&
  item !== null &&
  "path" in item &&
  typeof item.path === "string" &&
  // Only pages of this site.
  /^\/(?!\/)/.test(item.path) &&
  "title" in item &&
  typeof item.title === "string" &&
  "text" in item &&
  typeof item.text === "string";

export function readRecent(): Entry[] {
  try {
    const saved: unknown = JSON.parse(
      sessionStorage.getItem(STORAGE_KEY) ?? "[]",
    );
    return Array.isArray(saved) ? saved.filter(isEntry).slice(0, MOST) : [];
  } catch {
    return [];
  }
}

export function saveRecent(entry: Entry) {
  const rest = readRecent().filter(
    ({ path, title }) => path !== entry.path || title !== entry.title,
  );
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ ...entry, names: "", words: "" }, ...rest]),
    );
  } catch {
    // Search still works without the list.
  }
}
