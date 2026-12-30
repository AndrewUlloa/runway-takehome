import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { keysOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { useEffect, useMemo } from "react";

/** The console needs an account, so a visitor without one goes to sign-up. */
export function useWholeAccount(): DemoState | null {
  const { to } = useText();
  const signUp = to(ROUTES.signUp);
  const state = useDemo();
  const missing = state !== null && state.account === null;
  useEffect(() => {
    if (missing) location.replace(signUp);
  }, [missing, signUp]);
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

/** Reads a flag such as ?add once, then drops it, so a reload doesn't repeat
 * the action. */
export function takeFlag(name: string): boolean {
  const url = new URL(location.href);
  if (!url.searchParams.has(name)) return false;
  url.searchParams.delete(name);
  history.replaceState(null, "", url);
  return true;
}
