const FADE = 32;

/** Keeps a list's end fades in step with its scrolling, in browsers that can't
 * do it in CSS. The styles are in components.css. */
export function watchFade(list: HTMLElement | null) {
  if (!list || CSS.supports("animation-timeline: scroll(self)")) return;
  const update = () => {
    const past = list.scrollTop;
    const left = list.scrollHeight - list.clientHeight - past;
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
