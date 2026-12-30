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
  Megaphone,
  Share2,
  Type,
  WandSparkles,
} from "lucide-react";
import { useSyncExternalStore } from "react";

// Items without a preset belong to the full playground, so they are plain text.
const GROUPS = [
  {
    label: "Playground",
    items: [
      { label: "Create", Icon: WandSparkles },
      { label: "Compare", Icon: Grid2x2 },
      { label: "History", Icon: History },
      { label: "Shared", Icon: Share2 },
    ],
  },
  {
    label: "Start from",
    items: [
      { label: PRESETS[0].title, Icon: Image, start: PRESETS[0].id },
      { label: PRESETS[1].title, Icon: Clapperboard, start: PRESETS[1].id },
      { label: "Change over time", Icon: Clock },
      { label: "Turn text into a shot", Icon: Type },
      { label: "Animate a still", Icon: Images },
      { label: "Localize an ad", Icon: Megaphone },
    ],
  },
];

const RECENT = 5;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};

export const PlaygroundNav = localized(function PlaygroundNav() {
  const { t, to } = useText();
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const run = params.get("run");
  const start = params.get("start") ?? PRESETS[0].id;
  const state = useDemo();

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
                  {"start" in item ? (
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
                    <span className="nav-item">{content}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {state?.account && state.runs.length > 0 && (
        <div className="nav-group md:max-lg:[.sidebar_&]:hidden">
          <p className="nav-heading">{state.account.project}</p>
          <ul>
            {state.runs.slice(0, RECENT).map(({ id, draft }) => (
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
