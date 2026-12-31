// The category buttons of the releases and the changelog. The page has every
// item in its HTML, so all of them show when scripts are off.

import { fill } from "@repo/shared/content/locales";

interface Options {
  onChange?: () => void;
}

const CATEGORY = "type";

/** Shows the items of one category. An item with `data-group` is inside a group,
 * such as a day, which hides when nothing in it shows. */
export function watchFilters({ onChange }: Options = {}) {
  const buttons = [
    ...document.querySelectorAll<HTMLButtonElement>("[data-filter]"),
  ];
  const items = [...document.querySelectorAll<HTMLElement>("[data-category]")];
  const groups = [...document.querySelectorAll<HTMLElement>("[data-day]")];
  const empties = document.querySelectorAll<HTMLElement>("[data-empty]");
  const status = document.querySelector<HTMLElement>("[data-filter-status]");
  const older = document.querySelector<HTMLButtonElement>("[data-older]");
  const outline = document.querySelector<HTMLElement>("[data-outline]");

  /** How many groups show before "Show older changes" is pressed. */
  const step = Number(older?.dataset.step ?? Infinity);
  let limit = step;
  let category = "All";
  const matches = (item: HTMLElement) =>
    category === "All" || item.dataset.category === category;
  const inCategory = () =>
    groups.filter((group) =>
      items.some((item) => group.contains(item) && matches(item)),
    );

  const show = () => {
    for (const button of buttons)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === category),
      );
    for (const item of items) item.hidden = !matches(item);
    const days = inCategory();
    for (const group of groups) {
      const hidden = !days.slice(0, limit).includes(group);
      group.hidden = hidden;
      const line = outline?.querySelector<HTMLElement>(
        `[data-line="${group.dataset.day}"]`,
      );
      if (line) line.hidden = hidden;
    }
    const none = !items.some(matches);
    for (const empty of empties)
      empty.hidden = !(none && empty.dataset.empty === category);
    if (older) older.hidden = days.length <= limit;
    if (outline) outline.hidden = none;
    // Until now, the styles hid the later groups.
    document.documentElement.dataset.filtered = "";
    onChange?.();
  };

  const choose = (next: string) => {
    category = next;
    limit = step;
    show();
    const count = items.filter(matches).length;
    if (status) {
      const { one = "", many = "" } = status.dataset;
      const rule = new Intl.PluralRules(document.documentElement.lang);
      const text = rule.select(count) === "one" ? one : many;
      status.textContent = fill(text, { count: String(count) });
    }
    const url = new URL(location.href);
    if (next === "All") url.searchParams.delete(CATEGORY);
    else url.searchParams.set(CATEGORY, next.toLowerCase());
    url.hash = "";
    history.replaceState(history.state, "", url);
  };

  /** A link to an older day shows every day up to it. */
  const reveal = () => {
    const place = document.getElementById(location.hash.slice(1));
    const target = groups.find((group) => group.contains(place));
    if (!target?.hidden) return;
    if (!inCategory().includes(target)) category = "All";
    limit = Math.max(limit, inCategory().indexOf(target) + 1);
    show();
    place?.scrollIntoView();
  };

  for (const button of buttons)
    button.addEventListener("click", () =>
      choose(button.dataset.filter ?? "All"),
    );
  for (const button of document.querySelectorAll("[data-show-all]"))
    button.addEventListener("click", () => {
      choose("All");
      buttons[0]?.focus();
    });
  older?.addEventListener("click", () => {
    const first = inCategory()[limit];
    limit += step;
    show();
    first?.querySelector("h2")?.focus({ preventScroll: true });
  });
  addEventListener("hashchange", reveal);

  const asked = new URLSearchParams(location.search).get(CATEGORY);
  category =
    buttons.find(({ dataset }) => dataset.filter?.toLowerCase() === asked)
      ?.dataset.filter ?? "All";
  show();
  reveal();
}
