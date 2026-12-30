"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { BLANK, PRESETS, presetById } from "@repo/shared/sim/presets";
import { currentProject } from "@repo/shared/sim/projects";
import { useDemo } from "@repo/shared/sim/use-demo";
import {
  Clapperboard,
  Clock,
  Grid2x2,
  History,
  Image,
  type LucideIcon,
  Share2,
  Type,
  WandSparkles,
} from "lucide-react";
import { useSyncExternalStore } from "react";
import { playgroundRuns } from "./runs";

/** An item has an address of its own, or a starting point. */
interface Item {
  label: string;
  Icon: LucideIcon;
  href?: string;
  start?: string;
}

const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: "Playground",
    items: [
      { label: "Create", Icon: WandSparkles, href: ROUTES.playground },
      { label: "Compare", Icon: Grid2x2, href: ROUTES.compare },
      { label: "History", Icon: History, href: ROUTES.history },
      { label: "Shared", Icon: Share2, href: ROUTES.shared },
    ],
  },
  {
    label: "Start from",
    items: [
      { label: "Create a still", Icon: Image, start: "create-a-still" },
      { label: "Swap an object", Icon: Clapperboard, start: "swap-an-object" },
      { label: "Change over time", Icon: Clock, start: "change-over-time" },
      {
        label: "Turn text into a shot",
        Icon: Type,
        start: "turn-text-into-a-shot",
      },
    ],
  },
];

/** Pages with their own item. The import page belongs to Create. */
/** Gifts and the ID check have no item, so nothing is marked there. */
export type Section =
  | "compare"
  | "history"
  | "shared"
  | "import"
  | "gifts"
  | "id-check";
const SECTION_ROUTES: Record<Section, string | null> = {
  compare: ROUTES.compare,
  history: ROUTES.history,
  shared: ROUTES.shared,
  import: ROUTES.playground,
  gifts: null,
  "id-check": null,
};

const RECENT = 5;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};

export const PlaygroundNav = localized(function PlaygroundNav({
  section,
}: {
  section?: Section;
}) {
  const { t, to } = useText();
  const address = useSyncExternalStore(
    subscribe,
    () => location.pathname + location.search,
    () => "",
  );
  const [pathname, search] = address.split("?");
  const params = new URLSearchParams(search);
  const run = params.get("run");
  const home = to(ROUTES.playground);
  const model = pathname.startsWith(`${home}/`)
    ? pathname.slice(home.length + 1)
    : null;
  // The bare address is the start page, which belongs to Create. So does a
  // blank draft. Shared pages and gifts are nobody's starting point.
  const asked = presetById(params.get("start"))?.id;
  const start =
    section || !pathname || (pathname !== home && !model)
      ? null
      : (asked ??
        PRESETS.find(({ draft }) => draft.request.model === model)?.id ??
        BLANK.id);
  const state = useDemo();
  // The runs of a comparison have a page of their own.
  const compared = new Set(Object.values(state?.comparison?.runs ?? {}));
  const runs = state
    ? playgroundRuns(state).filter(({ id }) => !compared.has(id))
    : [];

  return (
    <>
      {GROUPS.map(({ label, items }) => (
        <div className="nav-group" key={label}>
          <p className="nav-heading">{t(label)}</p>
          <ul>
            {items.map(({ label, Icon, ...item }) => {
              const content = (
                <>
                  <Icon className="lg:hidden" {...icon} />
                  <span className="nav-label">{t(label)}</span>
                </>
              );
              return (
                <li key={label}>
                  {item.start ? (
                    <a
                      aria-current={
                        !run && item.start === start ? "page" : undefined
                      }
                      className="nav-item"
                      href={`${to(ROUTES.playground)}?start=${item.start}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <a
                      aria-current={
                        (section && SECTION_ROUTES[section] === item.href) ||
                        (item.href === ROUTES.playground &&
                          !run &&
                          start === BLANK.id)
                          ? "page"
                          : undefined
                      }
                      className="nav-item"
                      href={to(item.href ?? ROUTES.playground)}
                    >
                      {content}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {state?.account && runs.length > 0 && (
        <div className="nav-group md:max-lg:[.sidebar_&]:hidden">
          <p className="nav-heading">{currentProject(state).name}</p>
          <ul>
            {runs.slice(0, RECENT).map(({ id, draft }) => (
              <li key={id}>
                <a
                  aria-current={id === run ? "page" : undefined}
                  className="nav-item"
                  href={`${to(ROUTES.playground)}?run=${id}`}
                >
                  <span className="truncate">{draft.request.promptText}</span>
                </a>
              </li>
            ))}
            <li>
              <a className="nav-item" href={to(ROUTES.history)}>
                {t("All runs")}
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
});
