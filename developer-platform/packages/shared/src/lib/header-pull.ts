// The page doesn't move past its edges, which also turns off the browser's own
// pull to refresh. On touch screens the header is the handle that brings it
// back, as in Sticker Market. global.css has the rule.

export function watchHeaderPull(signal: AbortSignal) {
  const root = document.documentElement;
  // Each touch decides for itself. The browser can end a touch early once the
  // page moves, so nothing is put back when a finger lifts.
  document.addEventListener(
    "touchstart",
    ({ target }) => {
      const onHeader =
        target instanceof Element && target.closest(".site-header") !== null;
      root.toggleAttribute("data-header-pull", onHeader);
    },
    { passive: true, signal },
  );
  signal.addEventListener("abort", () =>
    root.removeAttribute("data-header-pull"),
  );
}
