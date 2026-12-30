import { loadState, logOutOf, STORAGE_KEY, saveState } from "./store";

/** Logs out, then goes to a page. It doesn't tell the page that is open, which
 * would send a visitor without an account to sign-up first. */
export function logOut(next: string) {
  try {
    const { localStorage } = window;
    if (!saveState(localStorage, logOutOf(loadState(localStorage))))
      localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing was saved, so there is no account to leave.
  }
  location.assign(next);
}
