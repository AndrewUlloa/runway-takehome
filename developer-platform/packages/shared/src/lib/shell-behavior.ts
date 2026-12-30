import { startOver } from "../sim/start-over";
import { watchHeaderPull } from "./header-pull";
import { watchPhoneMenu } from "./phone-menu";
import { watchFade } from "./scroll-fade";

/** Starts the parts of the shell that need the browser. Returns a function that
 * stops them, for an app that changes pages without reloading. */
export function startShell() {
  const stop = new AbortController();
  const { signal } = stop;
  for (const list of document.querySelectorAll<HTMLElement>(
    ".sidebar, .menu-list, .toc",
  )) {
    const unwatch = watchFade(list);
    if (unwatch) signal.addEventListener("abort", unwatch);
  }
  watchPhoneMenu(signal);
  watchHeaderPull(signal);
  const button = document.querySelector<HTMLElement>("#start-over");
  button?.addEventListener(
    "click",
    () => startOver(button.dataset.home ?? "/"),
    { signal },
  );
  return () => stop.abort();
}
