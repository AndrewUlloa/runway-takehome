// Keeps fields and buttons above a phone's on-screen keyboard. It follows
// Menou's fix (commits 3a43ce1 and d1b083e). keyboard.css uses what this sets.
//
// Android shrinks the page when the viewport tag asks for it. Safari follows
// that tag from 27.3, but also slides the page up
// (https://bugs.webkit.org/show_bug.cgi?id=332686). So iPhones don't get the
// tag, and the keyboard is measured there instead.

/** Runs in the head, after the viewport tag and before the first paint. The
 * browser follows the last tag. This adds one instead of changing the first,
 * because Next.js would add the first again. */
export const ANDROID_VIEWPORT = `if (/Android/i.test(navigator.userAgent)) {
  const tag = document.createElement("meta");
  tag.name = "viewport";
  tag.content = "width=device-width, initial-scale=1, interactive-widget=resizes-content";
  document.head.append(tag);
}`;

/** A browser's own bars take less than this, and every keyboard takes more. */
const LEAST = 120;

const FIELDS = "input, textarea, select, [contenteditable=true]";

export interface Screen {
  /** The page's height, which iPhones keep while the keyboard is open. */
  page: number;
  /** The part of it in view, and how far that part has moved down. */
  height: number;
  top: number;
  /** Above 1 once someone zooms in. */
  scale: number;
  /** The tallest view so far at this width. */
  tallest: number;
  typing: boolean;
}

/** The space to leave free above and below what is fixed to the screen, or null
 * while the keyboard is closed. Below is 0 where the page itself has shrunk. */
export function keyboardSpace(screen: Screen) {
  const zoomed = Math.abs(screen.scale - 1) > 0.01;
  if (!screen.typing || zoomed || screen.tallest - screen.height <= LEAST)
    return null;
  const top = Math.max(0, Math.round(screen.top));
  return {
    top,
    bottom: Math.max(0, Math.round(screen.page - screen.height - top)),
    height: Math.round(screen.height),
  };
}

/** Sets `data-keyboard` on <html> while the keyboard is open, with
 * `--keyboard-top`, `--keyboard-bottom` and `--keyboard-view`, the height left
 * in view. Returns a function that stops it. */
export function watchKeyboard() {
  const view = window.visualViewport;
  const root = document.documentElement;
  if (!view) return () => {};

  let tallest = 0;
  let width = 0;

  const clear = () => {
    root.removeAttribute("data-keyboard");
    for (const name of ["top", "bottom", "view"])
      root.style.removeProperty(`--keyboard-${name}`);
  };

  const measure = () => {
    // Turning the phone starts over.
    if (width !== window.innerWidth && view.scale === 1) {
      width = window.innerWidth;
      tallest = 0;
    }
    tallest = Math.max(tallest, view.height * view.scale);

    const field = document.activeElement;
    const space = keyboardSpace({
      page: window.innerHeight,
      height: view.height,
      top: view.offsetTop,
      scale: view.scale,
      tallest,
      typing: field?.matches(FIELDS) ?? false,
    });
    if (!space) {
      clear();
      return;
    }
    const opening = !root.hasAttribute("data-keyboard");
    root.setAttribute("data-keyboard", "");
    root.style.setProperty("--keyboard-top", `${space.top}px`);
    root.style.setProperty("--keyboard-bottom", `${space.bottom}px`);
    root.style.setProperty("--keyboard-view", `${space.height}px`);

    // A dialog has just become shorter, which can hide the field inside it.
    if (opening && field?.closest('[data-slot="dialog"]'))
      field.scrollIntoView({ block: "nearest" });
  };

  measure();
  const stop = new AbortController();
  const { signal } = stop;
  view.addEventListener("resize", measure, { signal });
  // Safari moves the view down the page without resizing it.
  view.addEventListener("scroll", measure, { signal });
  document.addEventListener("focusin", measure, { signal });
  document.addEventListener("focusout", measure, { signal });
  return () => {
    stop.abort();
    clear();
  };
}
