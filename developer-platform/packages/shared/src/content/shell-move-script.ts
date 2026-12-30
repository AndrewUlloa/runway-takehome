const STORAGE_KEY = "runway-dev-concept:panel";
/** The sidebars differ by 12 px between the docs and the playground, which is
 * too little to animate. In px. */
const LEAST = 16;
const LINE_KEY = "runway-dev-concept:header-line";
/** How long the line takes to settle, in ms, and in how many steps. */
const LINE_TIME = 600;
const LINE_FRAMES = 36;

/** Lets the panel grow or shrink into the next page, but only where a sidebar
 * comes or goes. Between two pages with the same frame, the browser skips the
 * animation and the new page shows at once. It runs in the page head, because
 * `pagereveal` comes before the first paint. The motion is in shell-move.css.
 *
 * The line under the header's current link also springs there from the link of
 * the last page, on every page load. It moves like the colored dot of Andrew's
 * portfolio: it stretches with its speed, and a longer way takes a slower
 * spring. The damping is lower, so the line passes its place a little and comes
 * back. */
export const SHELL_MOVE_SCRIPT = `{
  const edge = () =>
    document.querySelector(".surface")?.getBoundingClientRect().left;
  addEventListener("pageswap", ({ viewTransition }) => {
    if (!viewTransition) return;
    try {
      sessionStorage.setItem("${STORAGE_KEY}", edge() ?? "");
    } catch {}
  });
  addEventListener("pagereveal", ({ viewTransition }) => {
    if (!viewTransition) return;
    let from;
    try {
      from = sessionStorage.getItem("${STORAGE_KEY}");
    } catch {}
    const to = edge();
    if (!from || to === undefined || Math.abs(from - to) < ${LEAST}) {
      // Skipping rejects this, which would be an error in the console.
      viewTransition.ready.catch(() => {});
      viewTransition.skipTransition();
    }
  });

  // The playground's own links are too far away for the line to go there.
  const current = () => document.querySelector("nav.site-nav [aria-current]");
  const place = () => {
    const { left, width } = current()?.getBoundingClientRect() ?? {};
    return width ? { left, width } : undefined;
  };
  const slide = (from, to) => {
    const travel = from.left - to.left;
    const far = Math.min(1, Math.max(0, (Math.abs(travel) - 48) / 120));
    const mass = 0.3 + 0.15 * far;
    const pull = Math.sqrt((280 - 60 * far) / mass);
    const decay = (11 + 3 * far) / (2 * mass);
    const swing = Math.sqrt(pull ** 2 - decay ** 2);
    return Array.from({ length: ${LINE_FRAMES} + 1 }, (_, frame) => {
      if (frame === ${LINE_FRAMES}) return { transform: "none" };
      const time = (frame / ${LINE_FRAMES}) * ${LINE_TIME / 1000};
      const fade = Math.exp(-decay * time);
      const turn = swing * time;
      const left = travel * fade *
        (Math.cos(turn) + (decay / swing) * Math.sin(turn));
      const speed = Math.abs(travel * (pull ** 2 / swing) * fade * Math.sin(turn));
      const stretch = 1 + 0.8 * Math.min(1, Math.max(0, (speed - 40) / 1160));
      const rest = to.width +
        (from.width - to.width) * (1 - Math.min(1, time / 0.3)) ** 3;
      const width = rest * stretch;
      return {
        transform: \`translateX(\${left - (width - rest) / 2}px) scaleX(\${width / to.width})\`,
      };
    });
  };
  addEventListener("pageswap", () => {
    try {
      sessionStorage.setItem("${LINE_KEY}", JSON.stringify(place() ?? null));
    } catch {}
  });
  addEventListener("pagereveal", () => {
    let from;
    try {
      from = JSON.parse(sessionStorage.getItem("${LINE_KEY}"));
      sessionStorage.removeItem("${LINE_KEY}");
    } catch {}
    const to = place();
    if (!from || !to || Math.abs(from.left - to.left) < 1) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    current().animate(slide(from, to), {
      duration: ${LINE_TIME},
      pseudoElement: "::after",
    });
  });
}`;

/** Turns the animation on. It sits in the page head, because Chrome can show a
 * page before it applies this rule from a stylesheet, and then skips the
 * animation. On phones the panel never changes, so they keep plain page loads. */
export const SHELL_MOVE_STYLE =
  "@media (width >= 768px) and (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }";
