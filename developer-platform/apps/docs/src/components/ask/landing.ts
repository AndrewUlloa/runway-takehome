// Marks the section that a source leads to, so a person sees at once where the
// answer came from.

import { pageScroller } from "@repo/shared/lib/page-scroll";
import type { MouseEvent } from "react";

const TARGET_KEY = "runway-dev-concept:ask-target";
const MARK_FOR = 2000;

/** The heading for "#an-address", which can hold letters from any alphabet.
 * Without an address, it's the title of the page. */
export function sectionAt(hash: string): HTMLElement | null {
  if (hash.length < 2) return document.querySelector("h1");
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

const samePage = (one: string, other: string) =>
  one.replace(/\/$/, "") === other.replace(/\/$/, "");

/** The part of this page that a link leads to, or null for another page. */
export function targetHere(href: string) {
  const url = new URL(href);
  return url.origin === location.origin &&
    samePage(url.pathname, location.pathname)
    ? url.hash || "#"
    : null;
}

export const isPlain = (event: MouseEvent) =>
  !(event.metaKey || event.ctrlKey || event.shiftKey);

/** Shows where the person landed. Focus goes there too, so the next Tab goes on
 * from the section, and a screen reader says its name. */
function mark(hash: string) {
  const heading = sectionAt(hash);
  if (!heading) return;
  if (!heading.hasAttribute("tabindex")) {
    heading.tabIndex = -1;
    heading.addEventListener(
      "blur",
      () => heading.removeAttribute("tabindex"),
      { once: true },
    );
  }
  heading.focus({ preventScroll: true });
  heading.toggleAttribute("data-ask-target", true);
  setTimeout(() => heading.toggleAttribute("data-ask-target", false), MARK_FOR);
}

/** Goes to a part of this page, also when the address already has it. */
export function land(hash: string) {
  if (hash.length > 1) location.hash = hash;
  // The title sticks to the top, so it counts as in view from anywhere.
  if (hash.length < 2) pageScroller().scrollTo({ top: 0 });
  else sectionAt(hash)?.scrollIntoView();
  mark(hash);
}

/** Runs when a link in an answer is pressed. The panel beside the page stays,
 * so a link to the same page only scrolls. */
export function follow(event: MouseEvent, href: string) {
  if (!isPlain(event)) return;
  const here = targetHere(href);
  if (here) {
    event.preventDefault();
    land(here);
    return;
  }
  const url = new URL(href);
  if (url.origin !== location.origin || !url.hash) return;
  try {
    sessionStorage.setItem(TARGET_KEY, url.hash);
  } catch {
    // The section still opens, without its mark.
  }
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
