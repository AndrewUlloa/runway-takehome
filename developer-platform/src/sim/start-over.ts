import { STORAGE_KEY } from "./store";

/** Clears the sample account and the Ask AI conversation, then goes to the first page. */
export function startOver(home: string) {
  try {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.clear();
  } catch {
    // Nothing was saved, so there is nothing to clear.
  }
  location.assign(home);
}
