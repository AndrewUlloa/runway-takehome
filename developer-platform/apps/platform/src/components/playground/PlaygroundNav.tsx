"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { PRESETS } from "@repo/shared/sim/presets";
import { useDemo } from "@repo/shared/sim/use-demo";
import {
  Clapperboard,
  Clock,
  Grid2x2,
  History,
  Image,
  Images,
  type LucideIcon,
  Megaphone,
  Share2,
  Type,
  WandSparkles,
} from "lucide-react";
import { useSyncExternalStore } from "react";

/** An item without an address or a preset belongs to the full playground, so it is plain text. */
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
      { label: "History", Icon: History },
      { label: "Shared", Icon: Share2, href: ROUTES.shared },
    ],
  },
  {
    label: "Start from",
    items: [
      { label: PRESETS[0].title, Icon: Image, start: PRESETS[0].id },
      { label: PRESETS[1].title, Icon: Clapperboard, start: PRESETS[1].id },
      { label: "Change over time", Icon: Clock },
      { label: PRESETS[2].title, Icon: Type, start: PRESETS[2].id },
      { label: "Animate a still", Icon: Images },
      { label: "Localize an ad", Icon: Megaphone },
    ],
  },
];

/** Pages with their own item. The import page belongs to Create. */
export type Section = "compare" | "shared" | "import";
const SECTION_ROUTES: Record<Section, string> = {
  compare: ROUTES.compare,
  shared: ROUTES.shared,
  import: ROUTES.playground,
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
  // The first preset is what the bare address opens. Shared pages and gifts
  // are nobody's starting point.
  const start =
    section || (pathname && pathname !== home && !model)
      ? null
      : (params.get("start") ??
        PRESETS.find(({ draft }) => draft.request.model === model)?.id ??
        PRESETS[0].id);
  const state = useDemo();
  // The runs of a comparison have a page of their own.
  const compared = new Set(Object.values(state?.comparison?.runs ?? {}));
  const runs =
    state?.runs.filter(
      ({ id, draft }) =>
        !compared.has(id) &&
        PRESETS.some(
          (item) => item.draft.request.model === draft.request.model,
        ),
    ) ?? [];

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
                  ) : item.href ? (
                    <a
                      aria-current={
                        section && SECTION_ROUTES[section] === item.href
                          ? "page"
                          : undefined
                      }
                      className="nav-item"
                      href={to(item.href)}
                    >
                      {content}
                    </a>
                  ) : (
                    <span className="nav-item">{content}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {state?.account && runs.length > 0 && (
        <div className="nav-group md:max-lg:[.sidebar_&]:hidden">
          <p className="nav-heading">{state.account.project}</p>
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
          </ul>
        </div>
      )}
    </>
  );
});
