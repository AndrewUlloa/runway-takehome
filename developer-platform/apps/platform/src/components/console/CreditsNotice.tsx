"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { autobill, autobillingStatus } from "@repo/shared/sim/billing";
import { OUT_OF_CREDITS, requestsOf } from "@repo/shared/sim/console/ledger";
import { healthOf, paceOf } from "@repo/shared/sim/console/usage";
import { may, organizationOf, viewerOf } from "@repo/shared/sim/organization";
import { currentProject } from "@repo/shared/sim/projects";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { ButtonLink } from "@repo/shared/ui/button";
import { useSelectedLayoutSegment } from "next/navigation";
import { useEffect } from "react";
import { useOnline } from "../playground/hooks";
import { Notice } from "./Notice";
import { useClock } from "./use-console";
import { useQuery } from "./use-query";

const LOW_DAYS = 7;
/** How long the page says that requests work again. */
const RECOVERED_MS = 60 * 60 * 1000;

/** Says when credits are low or gone, on every page except Billing, which has
 * its own. */
export const CreditsNotice = localized(function CreditsNotice() {
  const state = useDemo();
  const online = useOnline();
  const page = useSelectedLayoutSegment();
  const example = useQuery().has("example");
  useAutobilling(state);
  if (!state?.account || !online || organizationOf(state).closed) return null;
  if (page === "billing" || page === "contract") return null;
  if ((page === "limits" || page === "enterprise") && example) return null;
  return <State home={page === null} state={state} />;
});

/** Adds credits when they run low, while any console page is open. */
function useAutobilling(state: DemoState | null) {
  const now = useClock(10_000);
  const due = state?.account && autobill(state, now) !== state;
  useEffect(() => {
    // Every change to the account runs autobilling.
    if (due) updateDemo((current) => ({ ...current }));
  }, [due]);
}

function State({ state, home }: { state: DemoState; home: boolean }) {
  const { t, to, credits, count, number } = useText();
  const now = useClock(10_000);
  const { paid } = balance(state, now);
  const { sample, purchasedCredits, payments } = state;
  if (!sample && purchasedCredits === 0) return null;

  const buys = may(viewerOf(state), "credits");
  const add = (
    <ButtonLink
      href={
        buys
          ? `${to(ROUTES.credits)}?add`
          : `${to(ROUTES.approvals)}?ask=credits`
      }
      size="page"
      variant="secondary"
    >
      {buys ? t("Add credits") : t("Ask for credits")}
    </ButtonLink>
  );
  const requests = requestsOf(state, currentProject(state).id, now);

  if (paid === 0) {
    const { running } = healthOf(requests, now);
    return (
      <Notice action={add} title={t("You're out of credits")} tone="danger">
        {t("New requests fail with a 402 error.")}{" "}
        {running > 0 &&
          `${count(running, "{count} running task will finish.", "{count} running tasks will finish.")} `}
        {t("Requests work again as soon as you add credits.")}
      </Notice>
    );
  }

  const pace = paceOf(state, paid, now);
  const perDay = Math.round(pace.perDay);
  const days = Math.round(pace.daysLeft ?? Number.POSITIVE_INFINITY);

  const last = payments.at(-1);
  const stopped =
    last &&
    now - last.at < RECOVERED_MS &&
    requests.some(
      ({ code, sentAt }) => code === OUT_OF_CREDITS && sentAt < last.at,
    );
  if (stopped && home)
    return (
      <Notice
        action={
          <ButtonLink
            href={`${to(ROUTES.requests)}?status=failed`}
            size="page"
            variant="secondary"
          >
            {t("See failed requests")}
          </ButtonLink>
        }
        title={t("Credits added. Requests work again")}
        tone="success"
      >
        {days === Number.POSITIVE_INFINITY
          ? t("You have {credits}.", { credits: credits(paid) })
          : count(
              days,
              "You have {credits}, about {count} day for all your projects.",
              "You have {credits}, about {count} days for all your projects.",
              { credits: credits(paid) },
            )}{" "}
        {t("Any request that failed with a 402 error needs to be sent again.")}
      </Notice>
    );

  // The balance refills, so there is nothing to warn about.
  if (autobillingStatus(state, now) === "on") return null;
  const critical = days <= 1;
  if (days > LOW_DAYS || !(home || critical)) return null;
  return (
    <Notice
      action={add}
      title={
        days < 1
          ? t("Less than a day of credits left")
          : count(
              days,
              "About {count} day of credits left",
              "About {count} days of credits left",
            )
      }
      tone={critical ? "danger" : "warning"}
    >
      {t("You have {credits}.", { credits: credits(paid) })}{" "}
      {t("Together, your projects use about {count} a day.", {
        count: number(perDay),
      })}{" "}
      {t("Requests will fail when they run out.")}
    </Notice>
  );
}
