/** Where each step of this tab's history was scrolled to. lib/page-scroll.ts
 * writes it. */
export const SCROLL_KEY = "runway-dev-concept:scroll";

/** On a slow connection a browser gives up waiting and paints half a page. This
 * says so, for what can't be drawn before the rest of it is known. */
export const ARRIVING_SCRIPT = `{
  const { dataset } = document.documentElement;
  dataset.arriving = "";
  addEventListener("DOMContentLoaded", () => delete dataset.arriving);
}`;

/** After a reload, or going back, a page opens where the reader left it. The
 * page scrolls inside the frame, so the browser doesn't do that by itself. This
 * runs in the head and hides the page's top, which is the wrong place, while the
 * HTML is still coming in. */
export const RETURN_SCRIPT = `try {
  const [visit] = performance.getEntriesByType("navigation");
  const step = window.navigation?.currentEntry?.key ?? location.href;
  const top = JSON.parse(sessionStorage.getItem("${SCROLL_KEY}"))?.[step];
  if (top > 0 && /reload|back_forward/.test(visit?.type))
    document.documentElement.dataset.returnTo = top;
} catch {}`;

/** Runs right after the page's HTML, before anything of it shows. */
export const RETURNED_SCRIPT = `{
  const { dataset } = document.documentElement;
  delete dataset.arriving;
  if (dataset.returnTo) {
    document.getElementById("main").scrollTop = dataset.returnTo;
    delete dataset.returnTo;
  }
}`;
