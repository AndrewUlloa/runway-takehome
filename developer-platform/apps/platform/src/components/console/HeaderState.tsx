"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { balance } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { ButtonLink } from "@repo/shared/ui/button";
import { Plus } from "lucide-react";

export function ProjectName() {
  return <span className="project">{useDemo()?.account?.project}</span>;
}

/** The playground works without an account until the first run. */
export const PlaygroundAccount = localized(function PlaygroundAccount() {
  const { t, to } = useText();
  if (useDemo()?.account) return <CreditsLink />;
  return (
    <ButtonLink
      className="max-md:hidden"
      href={to(ROUTES.keys)}
      size="lg"
      variant="secondary"
    >
      {t("Get an API key")}
    </ButtonLink>
  );
});

function CreditsLink() {
  const { t, to, credits } = useText();
  const state = useDemo();
  return (
    <ButtonLink
      className="max-[359px]:px-1.5 lg:min-h-10 lg:rounded-xl lg:border-control-border-accessible lg:bg-action-secondary lg:px-4"
      href={to(ROUTES.credits)}
    >
      <Plus aria-hidden className="max-lg:hidden" size={16} strokeWidth={1.5} />
      {credits(state ? balance(state).paid : 0)}
      <span className="visually-hidden">{t(", open billing")}</span>
    </ButtonLink>
  );
}

export const Credits = localized(CreditsLink);
