const FADE = 32;

/** Keeps a list's end fades in step with its scrolling, in browsers that can't
 * do it in CSS. The styles are in components.css. "x" is for one that scrolls
 * sideways. */
export function watchFade(list: HTMLElement | null, axis: "x" | "y" = "y") {
  if (!list || CSS.supports("animation-timeline: scroll(self)")) return;
  const update = () => {
    const [past, all, seen] =
      axis === "x"
        ? [list.scrollLeft, list.scrollWidth, list.clientWidth]
        : [list.scrollTop, list.scrollHeight, list.clientHeight];
    const left = all - seen - past;
    const size = (distance: number) =>
      `${Math.max(0, Math.min(FADE, distance))}px`;
    list.style.setProperty("--fade-start", size(past));
    list.style.setProperty("--fade-end", size(left));
  };
  const resize = new ResizeObserver(update);
  resize.observe(list);
  for (const child of list.children) resize.observe(child);
  list.addEventListener("scroll", update, { passive: true });
  return () => {
    resize.disconnect();
    list.removeEventListener("scroll", update);
  };
}
