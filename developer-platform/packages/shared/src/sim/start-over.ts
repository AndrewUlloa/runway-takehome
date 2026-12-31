import { FRAME_KEY, OUTLINES_KEY } from "../content/first-paint";
import { STORAGE_KEY } from "./store";

/** Clears the sample account and the Ask AI conversation, then goes to the first page. */
export function startOver(home: string) {
  try {
    for (const key of [STORAGE_KEY, FRAME_KEY, OUTLINES_KEY])
      localStorage.removeItem(key);
    sessionStorage.clear();
  } catch {
    // Nothing was saved, so there is nothing to clear.
  }
  location.assign(home);
}
