import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { keysOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { useEffect, useMemo } from "react";

/** The console needs an account, so a visitor without one goes to sign-up,
 * or to log in after logging out. */
export function useWholeAccount(): DemoState | null {
  const { to } = useText();
  const signUp = to(ROUTES.signUp);
  const logIn = to(ROUTES.logIn);
  const state = useDemo();
  const missing = state !== null && state.account === null;
  const known = state !== null && state.loggedOut !== null;
  useEffect(() => {
    if (!missing) return;
    const next = `${location.pathname}${location.search}`;
    location.replace(
      known ? `${logIn}?${new URLSearchParams({ next })}` : signUp,
    );
  }, [missing, known, logIn, signUp]);
  return missing ? null : state;
}

/** The account, with only the keys of the project in the header. */
export function useAccount(): DemoState | null {
  const state = useWholeAccount();
  return useMemo(
    () => state && { ...state, keys: keysOf(state, state.projectId) },
    [state],
  );
}

/** Where to go after logging in. Only a page on this site can be next. */
export function nextPage(fallback: string): string {
  const next = new URLSearchParams(location.search).get("next");
  if (!next?.startsWith("/")) return fallback;
  const url = new URL(next, location.origin);
  return url.origin === location.origin
    ? `${url.pathname}${url.search}${url.hash}`
    : fallback;
}

/** Reads a value from the address once, then drops it, so a reload doesn't
 * repeat the action. */
export function takeParam(name: string): string | null {
  const url = new URL(location.href);
  const value = url.searchParams.get(name);
  if (value === null) return null;
  url.searchParams.delete(name);
  history.replaceState(null, "", url);
  return value;
}

/** The same, for a flag such as ?add. */
export const takeFlag = (name: string) => takeParam(name) !== null;
