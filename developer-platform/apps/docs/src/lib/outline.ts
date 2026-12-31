import { pageScroller } from "@repo/shared/lib/page-scroll";

/** Marks the heading being read in the "On this page" list. A hidden heading
 * doesn't count. Returns the update, for when the page itself changes. */
export function watchOutline() {
  const headings = [
    ...document.querySelectorAll<HTMLElement>(".article h2[id]"),
  ];
  const links = document.querySelectorAll<HTMLAnchorElement>(".toc a");
  const page = pageScroller();
  const fromTop = (heading: HTMLElement) =>
    heading.getBoundingClientRect().top - page.getBoundingClientRect().top;
  let queued = false;

  const update = () => {
    queued = false;
    const shown = headings.filter((heading) => heading.checkVisibility());
    // A heading is current once it passes the top quarter of the page.
    const passed = shown.filter(
      (heading) => fromTop(heading) < page.clientHeight / 4,
    );
    const atEnd =
      page.scrollTop > 0 &&
      page.clientHeight + page.scrollTop >= page.scrollHeight - 2;
    const current = (atEnd ? shown : passed).at(-1) ?? shown[0];
    for (const link of links) {
      if (!current || link.hash !== `#${current.id}`) {
        link.removeAttribute("aria-current");
        continue;
      }
      if (link.hasAttribute("aria-current")) continue;
      link.setAttribute("aria-current", "location");
      // Keeps the marked line in view in a long list, without moving the page.
      const list = link.closest<HTMLElement>(".toc");
      if (!list) continue;
      const line = link.offsetTop - list.offsetTop;
      if (
        line < list.scrollTop + 32 ||
        line > list.scrollTop + list.clientHeight - 64
      )
        list.scrollTop = line - list.clientHeight / 2;
    }
  };

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  page.addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
  return update;
}
