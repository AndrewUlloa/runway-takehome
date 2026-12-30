import { pageScroller } from "@repo/shared/lib/page-scroll";

// Each part of a post fades up into place as it's scrolled to, and again when
// it's scrolled back to. Headings and pictures come first, on a slightly looser
// spring. Text follows them, one line after another. I built this for case
// studies on an earlier project, and the distances and springs are the same.

/** How far below its place a part starts, in pixels. */
const HEADING_OFFSET = 24;
const TEXT_OFFSET = 20;
/** Text waits this long, and then takes turns, in milliseconds. */
const TEXT_DELAY = 160;
const TEXT_STAGGER = 90;
/** A part shows once it's this far up the page, or this far below its top. */
const BOTTOM = 0.12;
const TOP = 24;

/** A spring that starts at rest, as a CSS easing. */
function spring(stiffness: number, damping: number, mass: number) {
  const speed = Math.sqrt(stiffness / mass);
  const ratio = damping / (2 * Math.sqrt(stiffness * mass));
  const swing = speed * Math.sqrt(1 - ratio ** 2);
  const left = (seconds: number) =>
    Math.exp(-ratio * speed * seconds) *
    (Math.cos(swing * seconds) +
      ((ratio * speed) / swing) * Math.sin(swing * seconds));
  let duration = 0.1;
  while (Math.abs(left(duration)) > 0.001) duration += 0.01;
  const steps = Array.from({ length: 41 }, (_, step) =>
    step === 40 ? 1 : +(1 - left((duration * step) / 40)).toFixed(4),
  );
  const easing = `linear(${steps.join()})`;
  // Safari before 17.2 doesn't know this easing, and would refuse to animate.
  const known = CSS.supports("animation-timing-function", easing);
  return { duration: duration * 1000, easing: known ? easing : "ease-out" };
}

const HEADING_SPRING = spring(260, 28, 0.85);
const TEXT_SPRING = spring(280, 30, 0.82);
const FIRST =
  "h1, h2, h3, img, .post-sides, .device, .code-panel, .post-stacks, .post-language-buttons";

/** Reveals the parts of a post that match. Parts already on screen stay put. */
export function revealOnScroll(selector: string) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const page = pageScroller();
  const root = page === document.documentElement ? null : page;
  const playing = new WeakMap<Element, Animation>();
  // An island has no box of its own, so its first element stands in for it.
  const parts = [...document.querySelectorAll(selector)]
    .map((part) =>
      part.localName === "astro-island" ? part.firstElementChild : part,
    )
    .filter((part) => part instanceof HTMLElement);

  const hide = (part: HTMLElement) => {
    playing.get(part)?.cancel();
    part.dataset.reveal = part.matches(FIRST) ? "first" : "text";
  };

  const show = (part: HTMLElement, turn: number) => {
    const first = part.dataset.reveal === "first";
    delete part.dataset.reveal;
    if (reduce.matches) return;
    playing.set(
      part,
      part.animate(
        {
          opacity: [0, 1],
          translate: [`0 ${first ? HEADING_OFFSET : TEXT_OFFSET}px`, "0 0"],
        },
        {
          ...(first ? HEADING_SPRING : TEXT_SPRING),
          delay: first ? 0 : TEXT_DELAY + turn * TEXT_STAGGER,
          fill: "backwards",
        },
      ),
    );
  };

  const showAll = (list: HTMLElement[]) => {
    let turn = 0;
    for (const part of list) {
      if (!part.dataset.reveal) continue;
      show(part, turn);
      if (!part.matches(FIRST)) turn += 1;
    }
  };

  const leaving = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting && target instanceof HTMLElement) hide(target);
      }
    },
    { root },
  );
  const arriving = new IntersectionObserver(
    (entries) =>
      showAll(
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .map(({ target }) => target)
          .filter((target) => target instanceof HTMLElement),
      ),
    { root, rootMargin: `-${TOP}px 0px -${BOTTOM * 100}% 0px` },
  );
  for (const part of parts) {
    leaving.observe(part);
    arriving.observe(part);
  }

  // The last parts can't be scrolled any further up, so they show at the end.
  (root ?? window).addEventListener(
    "scroll",
    () => {
      if (page.scrollTop + page.clientHeight < page.scrollHeight - 2) return;
      showAll(
        parts.filter((part) => {
          const { top, bottom } = part.getBoundingClientRect();
          return bottom > 0 && top < innerHeight;
        }),
      );
    },
    { passive: true },
  );
}
