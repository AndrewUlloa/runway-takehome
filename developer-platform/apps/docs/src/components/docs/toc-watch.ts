// Marks the current section in "On this page", in the column and in the bar.

const headings = [...document.querySelectorAll<HTMLElement>(".article h2[id]")];
const links = document.querySelectorAll<HTMLAnchorElement>(".toc a");
const bar = document.querySelector<HTMLElement>(".toc-bar");
const details = bar?.querySelector("details");
const label = bar?.querySelector("summary span");
let queued = false;

const update = () => {
  queued = false;
  // A heading is current once it passes the top quarter of the window.
  const passed = headings.filter(
    (heading) => heading.getBoundingClientRect().top < innerHeight / 4,
  );
  const atEnd =
    scrollY > 0 &&
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = (atEnd ? headings : passed).at(-1) ?? headings[0];
  for (const link of links) {
    if (link.hash === `#${current.id}`)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }

  if (!(bar && label)) return;
  const stuck =
    bar.getBoundingClientRect().top <=
    Number.parseFloat(getComputedStyle(bar).insetBlockStart);
  bar.toggleAttribute("data-stuck", stuck);
  label.textContent =
    stuck && passed.length > 0
      ? current.textContent
      : (bar.dataset.label ?? "");
};

const queue = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(update);
};

if (headings.length > 0) {
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
}

for (const link of links)
  link.addEventListener("click", () => details?.removeAttribute("open"));
details?.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  details.open = false;
  details.querySelector("summary")?.focus();
});
