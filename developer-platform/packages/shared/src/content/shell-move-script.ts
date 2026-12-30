const STORAGE_KEY = "runway-dev-concept:panel";
/** The sidebars differ by 12 px between the docs and the playground, which is
 * too little to animate. In px. */
const LEAST = 16;

/** Lets the panel grow or shrink into the next page, but only where a sidebar
 * comes or goes. Between two pages with the same frame, the browser skips the
 * animation and the new page shows at once. It runs in the page head, because
 * `pagereveal` comes before the first paint. The motion is in shell-move.css. */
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
    if (!from || to === undefined || Math.abs(from - to) < ${LEAST})
      viewTransition.skipTransition();
  });
}`;

/** Turns the animation on. It sits in the page head, because Chrome can show a
 * page before it applies this rule from a stylesheet, and then skips the
 * animation. On phones the panel never changes, so they keep plain page loads. */
export const SHELL_MOVE_STYLE =
  "@media (width >= 768px) and (prefers-reduced-motion: no-preference) { @view-transition { navigation: auto; } }";
