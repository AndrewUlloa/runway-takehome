import { CodeBlock } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { stopwatch } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
import { type Text, useText } from "@repo/shared/content/text";
import {
  type ApiRequest,
  addDays,
  CAP_REACHED,
  CONSOLE_MODELS,
  capUse,
  isOpen,
  KEY_CAP_REACHED,
  NO_ROUTER,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import { balance } from "@repo/shared/sim/store";
import { purchaseLimit } from "@repo/shared/sim/tiers";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft, Eye, EyeOff, Info } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { AT_ONCE } from "../home/Home";
import { Message } from "../Message";
import { type Console, keyName, useClock } from "../use-console";
import { setQuery } from "../use-query";
import { chargeOf, shortId, statusName, TONES } from "./status";

const FAILURES = "https://docs.dev.runwayml.com/errors/task-failures/";
const POLICY = "https://runway.com/safety/usage-policy";
const KEPT_DAYS = 30;

export function RequestDetail({
  id,
  state,
  project,
  keys,
}: Console & { id: string }) {
  const text = useText();
  const { t, clock, count, day } = text;
  const now = useClock(1000);
  const [shown, setShown] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);

  const request = requestsOf(state, project.id, now, KEPT_DAYS * 2).find(
    (one) => one.id === id,
  );
  const back = (
    <button
      className="back"
      onClick={() => setQuery({ request: null }, true)}
      type="button"
    >
      <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
      {t("Requests")}
    </button>
  );

  if (!request)
    return (
      <div className="console-stack" data-one-key>
        <div>{back}</div>
        <section className="empty">
          <h1 ref={title} tabIndex={-1}>
            {t("We can't find this request")}
          </h1>
          <p>
            {t(
              "It may belong to another project, or the link may be incomplete.",
            )}{" "}
            {t("You're in {project}.", { project: project.name })}
          </p>
          <div className="empty-actions">
            <Button
              onClick={() => setQuery({ request: null }, true)}
              size="lg"
              variant="secondary"
            >
              {t("Search requests")}
            </Button>
          </div>
        </section>
      </div>
    );

  const { status, model, seconds, sentAt, code, tag, keyId } = request;
  const { name, size } = CONSOLE_MODELS[model];
  const kept = sentAt >= addDays(now, 1 - KEPT_DAYS);
  const explained = explain(request, { state, now, text, kept });
  const sentToday = sentAt >= addDays(now, 0);

  const facts = [
    [t("Failure code"), code ?? t("None")],
    [t("Key"), keyName(keyId, keys, text)],
    [t("Tag"), tag ?? t("None")],
    [
      t("Model"),
      [
        name,
        seconds !== null && count(seconds, "{count} second", "{count} seconds"),
        size,
      ]
        .filter(Boolean)
        .join(", "),
    ],
    [
      t("Sent"),
      sentToday
        ? t("Today, {time}", { time: clock(sentAt, true) })
        : `${day(sentAt)}, ${clock(sentAt, true)}`,
    ],
    [
      t("Time"),
      isOpen(request)
        ? t("{time} so far", { time: stopwatch(request.elapsedMs) })
        : request.tookMs === 0
          ? t("Didn't start")
          : text.duration(request.elapsedMs),
    ],
    [t("Charged"), charged(request, text)],
  ];

  const sameKey =
    status === "refused" &&
    requestsOf(state, project.id, now, 1).some(
      (one) => one.id !== id && one.keyId === keyId && one.status === "refused",
    );

  return (
    <>
      <div className="console-head" data-one-key>
        <div>
          {back}
          <div className="request-title">
            <h1 ref={title} tabIndex={-1}>
              {t("Request {id}", { id: shortId(id) })}
            </h1>
            <span aria-live="polite">
              <Badge tone={TONES[status]}>{statusName(status, text)}</Badge>
            </span>
          </div>
        </div>
        <div className="request-copy">
          <CopyButton
            label={t("Copy ID")}
            size="page"
            text={id}
            variant="secondary"
          >
            {t("Copy ID")}
          </CopyButton>
        </div>
      </div>
      <div className="request-body">
        <div className="request-story">
          <Message actions={explained.actions} title={explained.title}>
            {explained.body}
            {explained.help && (
              <span className="mt-2 block">
                {richParts(explained.help).map((part) =>
                  part.kind === "link" ? (
                    <a
                      className="whitespace-nowrap text-text-primary underline underline-offset-2"
                      href={`${text.to(ROUTES.help)}?request=${id}`}
                      key={part.key}
                    >
                      {part.text}
                    </a>
                  ) : (
                    part.text
                  ),
                )}
              </span>
            )}
          </Message>
          {sameKey && (
            <section className="request-note">
              <Info aria-hidden size={16} strokeWidth={1.5} />
              <div>
                <p className="font-medium">
                  {t("Other requests from this key were refused today")}
                </p>
                <p className="text-secondary">
                  {t(
                    "Repeated refusals can lead to a model being turned off for your account.",
                  )}{" "}
                  {t("Check prompts from your users before you send them.")}
                </p>
              </div>
              <Button
                onClick={() =>
                  setQuery(
                    { request: null, status: "refused", key: keyId },
                    true,
                  )
                }
                size="page"
                variant="secondary"
              >
                {t("See refused requests")}
              </Button>
            </section>
          )}
          {kept && (
            <section aria-label={t("What you sent")} className="grid gap-2">
              <div className="request-sent">
                <div>
                  <p className="font-medium">{t("What you sent")}</p>
                  <p className="text-secondary text-text-secondary">
                    {shown
                      ? t("Shown until you leave this page.")
                      : t("Hidden, because it can include personal details.")}
                  </p>
                </div>
                <Button
                  onClick={() => setShown(!shown)}
                  size="page"
                  variant="secondary"
                >
                  {shown ? (
                    <EyeOff aria-hidden size={16} strokeWidth={1.5} />
                  ) : (
                    <Eye aria-hidden size={16} strokeWidth={1.5} />
                  )}
                  {shown ? t("Hide") : t("Show")}
                </Button>
              </div>
              <p className="visually-hidden" role="status">
                {shown ? t("What you sent is shown") : ""}
              </p>
              {shown && (
                <CodeBlock
                  code={JSON.stringify(request.body, null, 2)}
                  copyLabel={t("Copy the request body")}
                  copyText={t("Copy")}
                  language="javascript"
                  title={t("Request body")}
                  wrap
                />
              )}
            </section>
          )}
        </div>
        <section aria-label={t("Details")} className="grid">
          <dl className="facts">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd data-code={value === code || undefined}>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}

function charged(request: ApiRequest, text: Text) {
  const { t, number } = text;
  const amount = chargeOf(request, text);
  if (isOpen(request))
    return t("{credits} when it finishes", { credits: amount });
  const returned = request.tookMs > 0 ? request.cost - request.charged : 0;
  return returned > 0
    ? t("{credits}, {count} returned", {
        credits: amount,
        count: number(returned),
      })
    : amount;
}

/** What happened to this one request, and what to do about it. */
function explain(
  request: ApiRequest,
  {
    state,
    now,
    text,
    kept,
  }: { state: Console["state"]; now: number; text: Text; kept: boolean },
): {
  title: string;
  body: string;
  actions?: ReactNode;
  /** A sentence with a [link] to Help. */
  help?: string;
} {
  const { t, to, credits, count, duration, monthDay, number } = text;
  const { status, code, model, cost, tookMs } = request;
  const { name, kind } = CONSOLE_MODELS[model];
  const amount = request.trial ? text.trialCredits(cost) : credits(cost);
  const image = kind === "Image";

  const playground = (label: string) => (
    <ButtonLink href={to(ROUTES.playground)} size="lg" variant="primary">
      {label}
    </ButtonLink>
  );
  const read = (label: string, href: string) => (
    <ButtonLink
      href={href}
      rel="noreferrer"
      size="lg"
      target="_blank"
      variant="secondary"
    >
      {label}
      <span className="visually-hidden">{t("(opens in a new tab)")}</span>
    </ButtonLink>
  );

  if (!kept)
    return {
      title: t("The input and output are no longer kept"),
      body: `${t("We keep them for 30 days.")} ${t("The cost, status and timing stay in your history.")}`,
    };

  switch (status) {
    case "refused": {
      const actions = (
        <>
          {playground(t("Edit in playground"))}
          {read(t("Read the policy"), POLICY)}
        </>
      );
      return code?.startsWith("SAFETY.INPUT")
        ? {
            title: t("This request wasn't allowed"),
            body: `${t("The prompt appears to break the Usage Policy.")} ${t("It used {credits}.", { credits: amount })} ${t("Sending the same prompt again won't help.")}`,
            actions,
            help: t("Think this is a mistake? [Contact support]."),
          }
        : {
            title: t("The video wasn't allowed"),
            body: `${t("The video appears to break the Usage Policy.")} ${t("We returned your {credits}.", { credits: amount })} ${t("A clearer prompt may help.")}`,
            actions,
            help: t("Think this is a mistake? [Contact support]."),
          };
    }
    case "failed":
      if (code === CAP_REACHED || code === KEY_CAP_REACHED) {
        const ofKey = code === KEY_CAP_REACHED;
        const { stoppedAt, resetsAt } = capUse(
          state,
          request.projectId,
          now,
          ofKey ? request.keyId : undefined,
        );
        return {
          title: ofKey
            ? t("This key had reached its cap")
            : t("This project had reached its cap"),
          body: `${t("This request didn't start and cost nothing.")} ${
            stoppedAt === null
              ? ofKey
                ? t("The key can send requests again, so you can send it now.")
                : t(
                    "The project can send requests again, so you can send it now.",
                  )
              : t("Raise the cap, or wait for it to reset on {date}.", {
                  date: monthDay(resetsAt),
                })
          }`,
          actions: (
            <>
              {stoppedAt === null ? (
                playground(t("Run again"))
              ) : (
                <ButtonLink
                  href={to(ofKey ? ROUTES.limits : ROUTES.settings)}
                  size="lg"
                  variant="primary"
                >
                  {ofKey ? t("Limits") : t("Project settings")}
                </ButtonLink>
              )}
              {read(
                t("Read about this error"),
                "https://docs.dev.runwayml.com/errors/errors/",
              )}
            </>
          ),
        };
      }
      if (code === NO_ROUTER)
        return {
          title: t("This request named a deleted router"),
          body: `${t("This request didn't start and cost nothing.")} ${t("Take the router's ID out of your code, or send a different one.")}`,
          actions: (
            <ButtonLink href={to(ROUTES.routers)} size="lg" variant="primary">
              {t("Model Routers")}
            </ButtonLink>
          ),
        };
      if (code?.startsWith("402")) {
        const { paid } = balance(state, now);
        return {
          title: t("You were out of credits"),
          body: `${t("This request didn't start and cost nothing.")} ${
            paid > 0
              ? t("You have credits again, so you can send it now.")
              : t("Add credits, then send it again.")
          }`,
          actions: (
            <>
              {paid > 0 ? (
                playground(t("Run again"))
              ) : (
                <ButtonLink
                  href={`${to(ROUTES.credits)}?add`}
                  size="lg"
                  variant="primary"
                >
                  {t("Add credits")}
                </ButtonLink>
              )}
              {read(
                t("Read about this error"),
                "https://docs.dev.runwayml.com/errors/errors/",
              )}
            </>
          ),
        };
      }
      return {
        title: image
          ? t("We couldn't make this image")
          : t("We couldn't make this video"),
        body: `${t("The model returned something we couldn't use, so we returned your {credits}.", { credits: amount })} ${t("A logo, a watermark or a request for text can cause this, so try changing the input first.")}`,
        help: t("Still failing? [Contact support]."),
        actions: (
          <>
            {playground(t("Edit in playground"))}
            {read(t("Read about this error"), FAILURES)}
          </>
        ),
      };
    case "cancelled":
      return {
        title: t("This request was canceled"),
        body: `${t("It was canceled after {time}.", { time: duration(tookMs) })} ${
          request.charged > 0
            ? t("The model had already started, so it used {credits}.", {
                credits: amount,
              })
            : t("We returned your {credits}.", { credits: amount })
        }`,
        actions: playground(t("Run again")),
      };
    case "queued": {
      const { tier } = purchaseLimit(state, now);
      return {
        title: t("This request is waiting its turn"),
        body: `${count(
          AT_ONCE[tier],
          "Tier {tier} can run {count} {model} task at once.",
          "Tier {tier} can run {count} {model} tasks at once.",
          { tier: number(tier), model: name },
        )} ${t("This is not an error.")} ${t("It will start by itself.")}`,
      };
    }
    case "running":
      return {
        title: image
          ? t("We're making this image")
          : t("We're making this video"),
        body: t("It will use {credits} if it finishes.", { credits: amount }),
      };
    case "succeeded":
      return {
        title: t("This request worked"),
        body: t("It used {credits} and took {time}.", {
          credits: amount,
          time: duration(tookMs),
        }),
      };
  }
}
