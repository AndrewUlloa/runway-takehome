import { SCROLL_KEY as STORAGE_KEY } from "../content/scroll-script";

// The page scrolls inside the frame, not in the window. Browsers do two things
// for a window only: they go back to where a person was, and they scroll with
// the keyboard before anything has focus. This does both for the frame.

/** How long a page that is still loading may take to grow to its old length. */
const PATIENCE = 1000;
const SCROLL_KEYS = new Set([
  " ",
  "ArrowDown",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
]);

/** What scrolls: the page inside the frame, or the window without a frame. */
export const pageScroller = () =>
  document.querySelector<HTMLElement>(".surface > main") ??
  document.documentElement;

/** One step in the browser's history. Two visits to an address are two steps. */
const step = () => window.navigation?.currentEntry?.key ?? location.href;

let positions: Record<string, number> | undefined;
/** The step that someone went back or forward to, until its page is in place. */
let returnedTo: string | undefined;

function savedPositions() {
  if (positions) return positions;
  const saved: Record<string, number> = {};
  positions = saved;
  try {
    Object.assign(
      saved,
      JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}"),
    );
  } catch {
    // Storage is blocked, so only this page's own steps are known.
  }
  const [visit] = performance.getEntriesByType("navigation");
  if (
    visit instanceof PerformanceNavigationTiming &&
    (visit.type === "back_forward" || visit.type === "reload")
  )
    returnedTo = step();
  return saved;
}

export function watchPageScroll(signal: AbortSignal) {
  const page = document.querySelector<HTMLElement>(".surface > main");
  if (!page) return;
  const saved = savedPositions();
  let path = location.pathname;
  let restoring = 0;

  const stop = () => {
    cancelAnimationFrame(restoring);
    restoring = 0;
    returnedTo = undefined;
  };

  const restore = () => {
    cancelAnimationFrame(restoring);
    const top = saved[step()] ?? 0;
    const until = performance.now() + PATIENCE;
    const move = () => {
      page.scrollTo({ top, behavior: "instant" });
      if (performance.now() < until) restoring = requestAnimationFrame(move);
      else stop();
    };
    move();
  };

  page.addEventListener(
    "scroll",
    () => {
      if (!restoring) saved[step()] = page.scrollTop;
    },
    { passive: true, signal },
  );
  addEventListener(
    "pagehide",
    () => {
      saved[step()] ??= page.scrollTop;
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch {
        // The next page opens at its top.
      }
    },
    { signal },
  );
  addEventListener(
    "popstate",
    () => {
      path = location.pathname;
      // Chrome also sends this for a new link to a section, which has no place
      // to go back to. Without the Navigation API the two look the same.
      if (saved[step()] === undefined) return;
      if (location.hash && !window.navigation) return;
      returnedTo = step();
      restore();
    },
    { signal },
  );
  // Another page in the same frame starts at its top.
  window.navigation?.addEventListener(
    "currententrychange",
    ({ from, navigationType }) => {
      if (!restoring) saved[from.key] = page.scrollTop;
      if (navigationType !== "push" || path === location.pathname) return;
      path = location.pathname;
      if (!location.hash) page.scrollTo({ top: 0, behavior: "instant" });
    },
    { signal },
  );
  // A person who starts to scroll goes first.
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"])
    addEventListener(type, stop, { passive: true, signal });

  document.addEventListener(
    "keydown",
    (event) => {
      if (
        SCROLL_KEYS.has(event.key) &&
        document.activeElement === document.body &&
        !(event.metaKey || event.ctrlKey || event.altKey)
      )
        page.focus({ preventScroll: true });
    },
    { signal },
  );
  signal.addEventListener("abort", () => cancelAnimationFrame(restoring));

  if (returnedTo === step()) restore();
}
