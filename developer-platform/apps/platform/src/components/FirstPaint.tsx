"use client";

import {
  type FirstWord,
  FLAGS,
  type Flag,
  FRAME_KEY,
  type Frame,
} from "@repo/shared/content/first-paint";
import { localized, useText } from "@repo/shared/content/text";
import { isTeam, organizationOf } from "@repo/shared/sim/organization";
import { currentProject } from "@repo/shared/sim/projects";
import { balance } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { keepOutline } from "../outline";
import { overviewOf } from "./console/team/roles";

/** Long enough for charts and lists to be in place. */
const SETTLED_MS = 1500;

/** Keeps what the next page needs for its first paint. content/first-paint.ts
 * in the shared package reads it. */
export const FirstPaint = localized(function FirstPaint() {
  const { credits, trialCredits } = useText();
  const state = useDemo();
  const path = usePathname();

  // In the same frame as the parts that show the account, so nothing is hidden
  // or shown twice.
  useLayoutEffect(() => {
    if (!state) return;
    const root = document.documentElement;
    const team = Boolean(state.account) && isTeam(state);
    const has: Record<Flag, boolean> = {
      "has-account": Boolean(state.account),
      "has-team": team,
      // Overview compares projects, so it needs more than one.
      "has-projects": team && overviewOf(state) !== "one",
    };
    for (const flag of FLAGS) root.toggleAttribute(`data-${flag}`, has[flag]);
    const { trial, paid } = balance(state);
    const frame: Frame = {
      flags: FLAGS.filter((flag) => has[flag]),
      lang: root.lang,
      words: {
        organization: organizationOf(state).name,
        project: currentProject(state).name,
        credits: credits(paid),
        trial: paid === 0 ? trialCredits(trial) : credits(paid),
      },
    };
    try {
      localStorage.setItem(FRAME_KEY, JSON.stringify(frame));
    } catch {
      // The next page finds out when the app has started.
    }
  }, [credits, state, trialCredits]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: each page has its own
  useEffect(() => {
    const timer = setTimeout(keepOutline, SETTLED_MS);
    addEventListener("pagehide", keepOutline);
    return () => {
      clearTimeout(timer);
      removeEventListener("pagehide", keepOutline);
    };
  }, [path]);
  return null;
});

/** A word of the frame before the app has read the account. */
export const First = ({ word }: { word: FirstWord }) => (
  <span className="truncate" data-first={word} />
);
