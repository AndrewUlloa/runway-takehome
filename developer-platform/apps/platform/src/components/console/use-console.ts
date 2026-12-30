import type { Text } from "@repo/shared/content/text";
import { PLAYGROUND } from "@repo/shared/sim/console/ledger";
import type { ApiKey } from "@repo/shared/sim/keys";
import { currentProject, keysOf } from "@repo/shared/sim/projects";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useOnline } from "../playground/hooks";
import { useWholeAccount } from "./use-account";

/** The current time, updated often enough for what a page shows. It stops while
 * the visitor is offline, as real data would. */
export function useClock(everyMs: number) {
  const [now, setNow] = useState(() => Date.now());
  const online = useOnline();
  useEffect(() => {
    if (!online) return;
    const timer = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(timer);
  }, [everyMs, online]);
  return now;
}

const STILL = "(prefers-reduced-motion: reduce)";
const watchStill = (listener: () => void) => {
  const query = matchMedia(STILL);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

/** Whether the visitor asked for less motion. */
export const useStill = () =>
  useSyncExternalStore(
    watchStill,
    () => matchMedia(STILL).matches,
    () => false,
  );

/** What a console page shows: the account, and the project in the header. */
export function useConsole() {
  const state = useWholeAccount();
  if (!state) return null;
  const project = currentProject(state);
  return { state, project, keys: keysOf(state, project.id) };
}
export type Console = NonNullable<ReturnType<typeof useConsole>>;

/** Playground runs have no key, so they go by where they came from. */
export const keyName = (id: string, keys: readonly ApiKey[], { t }: Text) =>
  id === PLAYGROUND
    ? t("Playground")
    : (keys.find((key) => key.id === id)?.name ?? "");
