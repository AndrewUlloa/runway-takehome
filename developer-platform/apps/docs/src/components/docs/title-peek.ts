// In a narrow window, scrolling up a little brings the page's title back above
// the "On this page" bar, and scrolling down puts it away. It is the title
// itself, held at the top by `position: sticky`, so at the top of the page it
// grows into its own place and there is never a second one.

import { pageScroller } from "@repo/shared/lib/page-scroll";

/** How far to scroll one way before the title answers, in px. */
const TURN = 8;
/** The last stretch, in px, over which the title grows to its full size. */
const GROW = 96;

const scroller = pageScroller();
const root = document.querySelector<HTMLElement>(".page");
const title = document.querySelector<HTMLElement>(".article > h1");
const summary = document.querySelector<HTMLElement>(".article > h1 + .summary");
const bar = document.querySelector<HTMLElement>(".toc-bar");

function watchTitle(
  page: HTMLElement,
  heading: HTMLElement,
  below: HTMLElement,
  tools: HTMLElement,
) {
  const details = tools.querySelector("details");
  /** Where the current direction began. */
  let turn = scroller.scrollTop;
  /** A link moves the page by itself, so the title waits for the person. */
  let held = false;
  let queued = false;

  const show = (shown: boolean) => {
    page.dataset.title = shown ? "shown" : "hidden";
    turn = scroller.scrollTop;
  };

  const follow = () => {
    // Safari scrolls past both ends and back, which is not a change of mind.
    const end = scroller.scrollHeight - scroller.clientHeight;
    const top = Math.min(Math.max(scroller.scrollTop, 0), end);
    const shown = page.dataset.title === "shown";
    if (held || details?.open) turn = top;
    else if (shown ? top - turn > TURN : turn - top > TURN) show(!shown);
    else turn = shown ? Math.min(turn, top) : Math.max(turn, top);
  };

  const update = () => {
    queued = false;
    follow();
    const height = heading.offsetHeight;
    // The title is held in place, so the text below it says where it belongs.
    const home =
      below.getBoundingClientRect().top -
      Number.parseFloat(getComputedStyle(below).marginBlockStart) -
      height;
    const away = heading.getBoundingClientRect().top - home;
    const progress = Math.min(Math.max(away / GROW, 0), 1);
    page.toggleAttribute("data-title-held", away > 0.5);
    page.style.setProperty("--title-height", `${height}px`);
    page.style.setProperty("--title-away", progress.toFixed(3));
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  show(false);
  update();
  scroller.addEventListener("scroll", queue, { passive: true });
  new ResizeObserver(queue).observe(heading);
  heading.addEventListener("transitionend", queue);

  document.addEventListener("click", ({ target }) => {
    if (!(target instanceof Element && target.closest("a")?.hash)) return;
    held = true;
    show(false);
  });
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"])
    addEventListener(
      type,
      () => {
        held = false;
      },
      { passive: true },
    );
}

if (root && title && summary && bar) watchTitle(root, title, summary, bar);
