// Marks the section that a source leads to, so a person sees at once where the
// answer came from.

import type { MouseEvent } from "react";

const TARGET_KEY = "runway-dev-concept:ask-target";
const MARK_FOR = 2000;

/** The heading for "#an-address", which can hold letters from any alphabet. */
export function sectionAt(hash: string) {
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function mark(hash: string) {
  const heading = sectionAt(hash);
  if (!heading) return;
  heading.toggleAttribute("data-ask-target", true);
  setTimeout(() => heading.toggleAttribute("data-ask-target", false), MARK_FOR);
}

/** Runs when a link in an answer is pressed. */
export function follow(event: MouseEvent, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  const url = new URL(href);
  if (url.origin !== location.origin || !url.hash) return;
  // The panel stays beside the page, so the page only scrolls.
  const here =
    url.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "");
  try {
    sessionStorage.setItem(TARGET_KEY, url.hash);
  } catch {
    // The section still opens, without its mark.
  }
  // The sheet closes first, and then calls `arrive` itself.
  if (here)
    setTimeout(() => {
      if (!event.isDefaultPrevented()) arrive();
    });
}

/** Marks the section once, on the page that the link led to. */
export function arrive() {
  try {
    const hash = sessionStorage.getItem(TARGET_KEY);
    sessionStorage.removeItem(TARGET_KEY);
    if (hash && decodeURIComponent(hash) === decodeURIComponent(location.hash))
      mark(hash);
  } catch {
    // Storage is blocked, so there is nothing to mark.
  }
}
