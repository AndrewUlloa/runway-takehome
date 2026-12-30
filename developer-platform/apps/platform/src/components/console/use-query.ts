import type { Environment } from "@repo/shared/sim/keys";
import { currentProject } from "@repo/shared/sim/projects";
import { environmentsOf } from "@repo/shared/sim/settings";
import { useDemo } from "@repo/shared/sim/use-demo";
import { type MouseEvent, useMemo, useSyncExternalStore } from "react";

// Filters live in the address, so a reload, the back button or a copied link
// shows the same view. The header and the page read them from here.

const CHANGED = "console-query";

const subscribe = (listener: () => void) => {
  window.addEventListener(CHANGED, listener);
  window.addEventListener("popstate", listener);
  // Also catches a link to the page that is already open.
  window.navigation?.addEventListener("currententrychange", listener);
  return () => {
    window.removeEventListener(CHANGED, listener);
    window.removeEventListener("popstate", listener);
    window.navigation?.removeEventListener("currententrychange", listener);
  };
};

export function useQuery() {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  return useMemo(() => new URLSearchParams(search), [search]);
}

/** Null takes a filter out. `push` adds a step for the back button. */
export function setQuery(changes: Record<string, string | null>, push = false) {
  const url = new URL(location.href);
  for (const [name, value] of Object.entries(changes)) {
    if (value === null) url.searchParams.delete(name);
    else url.searchParams.set(name, value);
  }
  if (push) history.pushState(null, "", url);
  else history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGED));
}

/** Opens a row's page in place. A press that asks for a new tab still gets one. */
export function openInPlace(
  event: MouseEvent,
  changes: Record<string, string | null>,
) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)
    return;
  event.preventDefault();
  setQuery(changes, true);
  document.getElementById("main")?.scrollTo(0, 0);
  window.scrollTo(0, 0);
}

/** Undefined means all environments. */
export function useEnvironment(): Environment | undefined {
  const value = useQuery().get("environment");
  const state = useDemo();
  if (!(value && state)) return undefined;
  return environmentsOf(state, currentProject(state).id).find(
    ({ id }) => id === value,
  )?.id;
}
