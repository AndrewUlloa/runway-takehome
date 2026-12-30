"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { addDays, requestsOf } from "@repo/shared/sim/console/ledger";
import { viewerOf } from "@repo/shared/sim/organization";
import { ButtonLink } from "@repo/shared/ui/button";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { Loading } from "../Message";
import { shortId } from "../requests/status";
import { type Console, keyName, useConsole } from "../use-console";
import { useQuery } from "../use-query";
import { SupportForm } from "./SupportForm";

const ERRORS = "https://docs.dev.runwayml.com/errors/errors/";
const KEPT_DAYS = 60;

export const Help = localized(function Help() {
  const { t } = useText();
  const view = useConsole();
  return view ? <HelpPage {...view} /> : <Loading label={t("Loading help")} />;
});

/** `?request=` is the failed request that the person came from. */
function HelpPage({ state, project, keys }: Console) {
  const text = useText();
  const { t, to, clock, day } = text;
  const id = useQuery().get("request");
  const [now] = useState(() => Date.now());
  const request = id
    ? requestsOf(state, project.id, now, KEPT_DAYS).find((one) => one.id === id)
    : undefined;
  const details = request && [
    [t("Request"), shortId(request.id), true] as const,
    ...(request.code ? [[t("Failure code"), request.code, true] as const] : []),
    [t("Key"), keyName(request.keyId, keys, text)] as const,
    [
      t("Sent"),
      request.sentAt >= addDays(now, 0)
        ? t("Today, {time}", { time: clock(request.sentAt, true) })
        : `${day(request.sentAt)}, ${clock(request.sentAt, true)}`,
    ] as const,
  ];

  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Help")}</h1>
          <p>{t("Send us a message, or find a quick answer.")}</p>
        </div>
      </div>
      <div className="help">
        <SupportForm
          back={
            request ? (
              <ButtonLink
                href={`${to(ROUTES.requests)}?request=${request.id}`}
                size="lg"
                variant="primary"
              >
                {t("Back to the request")}
              </ButtonLink>
            ) : (
              <ButtonLink href={to(ROUTES.console)} size="lg" variant="primary">
                {t("Go to console")}
              </ButtonLink>
            )
          }
          details={details}
          email={viewerOf(state).email}
          key={request?.id}
          topic={request && "request"}
        />
        <section aria-labelledby="quick-answers" className="help-answers">
          <h2 id="quick-answers">{t("Quick answers")}</h2>
          <ul>
            <li>
              <a href={ERRORS} rel="noreferrer" target="_blank">
                <span>
                  <span className="font-medium">{t("Error reference")}</span>
                  <span className="visually-hidden">
                    {" "}
                    {t("(opens in a new tab)")}
                  </span>
                  <small>{t("What each error means, and what to do.")}</small>
                </span>
                <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
              </a>
            </li>
            <li>
              <a href={to(ROUTES.status)}>
                <span>
                  <span className="font-medium">{t("API status")}</span>
                  <small>
                    {t("If something is wrong, and what we're doing about it.")}
                  </small>
                </span>
                <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
              </a>
            </li>
            <li>
              <a href={to(ROUTES.retiring)}>
                <span>
                  <span className="font-medium">
                    {t("When a model retires")}
                  </span>
                  <small>
                    {t("See an example of the notice, and how to switch.")}
                  </small>
                </span>
                <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
