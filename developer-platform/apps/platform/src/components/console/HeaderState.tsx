"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { organizationOf } from "@repo/shared/sim/organization";
import { balance } from "@repo/shared/sim/store";
import { isFinished, readTask } from "@repo/shared/sim/task";
import { useDemo } from "@repo/shared/sim/use-demo";
import { ButtonLink } from "@repo/shared/ui/button";
import { Plus } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { First } from "../FirstPaint";
import { useNow } from "../playground/hooks";
import { useQuery } from "./use-query";

/** The smallest phones have no room for the credits. */
export const PlaygroundCredits = localized(function PlaygroundCredits() {
  const state = useDemo();
  return !state || state.account ? (
    <div
      className="flex min-w-0 max-[359px]:hidden"
      data-needs={state ? undefined : "account"}
    >
      <CreditsLink trial />
    </div>
  ) : null;
});

/** The playground works without an account until the first run. */
export const PlaygroundKey = localized(function PlaygroundKey() {
  const { t, to } = useText();
  const state = useDemo();
  return state?.account ? null : (
    <ButtonLink
      className="max-md:hidden"
      data-without={state ? undefined : "account"}
      href={to(ROUTES.keys)}
      size="lg"
      variant="secondary"
    >
      {t("Get an API key")}
    </ButtonLink>
  );
});

/** In the playground, someone who has bought nothing sees their trial credits. */
function CreditsLink({ trial = false }: { trial?: boolean }) {
  const { t, to, credits, trialCredits } = useText();
  const state = useDemo();
  // An open run holds its credits, and gives them back if it fails.
  useNow(state?.runs.some((run) => !isFinished(readTask(run))) ?? false);
  const funds = state && balance(state);
  return (
    <ButtonLink
      className="min-w-0 whitespace-normal text-balance text-end tabular-nums max-[389px]:px-1.5 max-[374px]:px-0 lg:min-h-10 lg:rounded-xl lg:border-border-strong lg:bg-action-secondary lg:px-4"
      href={to(ROUTES.credits)}
    >
      <Plus aria-hidden className="max-lg:hidden" size={16} strokeWidth={1.5} />
      {!funds ? (
        <First word={trial ? "trial" : "credits"} />
      ) : trial && funds.paid === 0 ? (
        trialCredits(funds.trial)
      ) : (
        credits(funds.paid)
      )}
      <span className="visually-hidden">{t(", open billing")}</span>
    </ButtonLink>
  );
}

const BEFORE_CONTRACT = ["ask", "sign", "signed"];

/** An organization that pays by contract has no balance, a closed one can't use
 * it, and an example on another page has its own. Until the contract starts, an
 * organization still uses its credits. Security is about people and keys. */
export const Credits = localized(function Credits() {
  const state = useDemo();
  const page = useSelectedLayoutSegment();
  const example = useQuery().get("example");
  const closed = state && organizationOf(state).closed;
  return closed ||
    page === "contract" ||
    page === "security" ||
    (page === "organization" && example === "contract") ||
    (page === "enterprise" && example && !BEFORE_CONTRACT.includes(example)) ||
    (example && (page === "billing" || page === "limits")) ? null : (
    <CreditsLink />
  );
});
