const STORAGE_KEY = "runway-dev-concept:panel";
/** The sidebars differ by 12 px between the docs and the playground, which is
 * too little to animate. In px. */
const LEAST = 16;
const LINE_KEY = "runway-dev-concept:header-line";
/** A quick start and a long, soft landing with no bounce, like a drawer. */
const LINE_MOVE = 'duration: 420, easing: "cubic-bezier(0.16, 1, 0.3, 1)"';

/** Lets the panel grow or shrink into the next page, but only where a sidebar
 * comes or goes. Between two pages with the same frame, the browser skips the
 * animation and the new page shows at once. It runs in the page head, because
 * `pagereveal` comes before the first paint. The motion is in shell-move.css.
 *
 * The line under the header's current link also slides there from the link of
 * the last page, on every page load. */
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
    const start = \`translateX(\${from.left - to.left}px) scaleX(\${from.width / to.width})\`;
    current().animate(
      { transform: [start, "none"] },
      { ${LINE_MOVE}, pseudoElement: "::after" },
    );
  });
}`;

/** Turns the animation on. It sits in the page head, because Chrome can show a
 * page before it applies this rule from a stylesheet, and then skips the
 * animation. On phones the panel never changes, so they keep plain page loads. */
export const SHELL_MOVE_STYLE =
  "@media (width >= 768px) and (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }";
