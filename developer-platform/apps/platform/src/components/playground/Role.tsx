"use client";

import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { may, viewerOf, whoMay } from "@repo/shared/sim/organization";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { useId } from "react";

/** What a role decides in the playground. */
type Ability = "run" | "share" | "gift" | "appeal";

/** Why the person's role stops them and who can help, or null if it doesn't. */
export function useRoleStop(ability: Ability): string | null {
  const { t, list } = useText();
  const state = useDemo();
  if (!state) return null;
  const rule = {
    run: "run",
    share: "share",
    gift: "credits",
    appeal: "people",
  }[ability] as Parameters<typeof may>[1];
  if (may(viewerOf(state), rule)) return null;
  const names = (who: Parameters<typeof may>[1]) => ({
    people: list(whoMay(state, who).map(({ name }) => name)),
  });
  return {
    run: () =>
      t(
        "Your role can't run models. {people} can change your role.",
        names("people"),
      ),
    share: () =>
      t(
        "Your role can't share results. {people} can change your role.",
        names("people"),
      ),
    gift: () =>
      t(
        "Your role can't send gifts or take them back. {people} can.",
        names("credits"),
      ),
    appeal: () =>
      t("Your role can't send appeals. {people} can.", names("people")),
  }[ability]();
}

/** The reason, with a way to ask for more. A blocked control points at its id. */
export function RoleNote({ id, reason }: { id: string; reason: string }) {
  const { t, to } = useText();
  return (
    <p className="text-secondary text-text-secondary">
      <span id={id}>{reason}</span>{" "}
      <a href={`${to(ROUTES.approvals)}?ask=role`}>
        {t("Ask for another role")}
      </a>
    </p>
  );
}

/** Run, turned off. The page can show it twice, once in each pane. */
export function BlockedRun({
  label,
  reason,
}: {
  label: string;
  reason: string;
}) {
  const id = useId();
  return (
    <>
      <RoleNote id={id} reason={reason} />
      <Button
        aria-describedby={id}
        blocked
        data-run
        size="lg"
        variant="primary"
      >
        {label}
      </Button>
    </>
  );
}
