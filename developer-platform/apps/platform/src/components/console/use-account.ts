import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { DemoState } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { useEffect } from "react";

/** The console needs an account, so a visitor without one goes to sign-up. */
export function useAccount(): DemoState | null {
  const { to } = useText();
  const signUp = to(ROUTES.signUp);
  const state = useDemo();
  const missing = state !== null && state.account === null;
  useEffect(() => {
    if (missing) location.replace(signUp);
  }, [missing, signUp]);
  return missing ? null : state;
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
