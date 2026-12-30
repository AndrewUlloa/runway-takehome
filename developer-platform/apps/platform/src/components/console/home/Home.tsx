"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import {
  CONSOLE_MODELS,
  lastUpdate,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import {
  healthOf,
  lastDays,
  matching,
  paceOf,
  typicalTime,
  usageOf,
} from "@repo/shared/sim/console/usage";
import { type ApiKey, DAY_MS } from "@repo/shared/sim/keys";
import { may, viewerOf } from "@repo/shared/sim/organization";
import { FIRST_PROJECT } from "@repo/shared/sim/projects";
import { daysUntil } from "@repo/shared/sim/rotation";
import { balance } from "@repo/shared/sim/store";
import { purchaseLimit } from "@repo/shared/sim/tiers";
import { ButtonLink } from "@repo/shared/ui/button";
import {
  Ban,
  Circle,
  CircleCheck,
  type LucideIcon,
  Plus,
  TriangleAlert,
} from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { useOnline } from "../../playground/hooks";
import { usedLongAgo } from "../keys/words";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { RoleNote } from "../RoleNote";
import { SampleButton } from "../SampleButton";
import { Stat } from "../Stat";
import { UsageChart } from "../UsageChart";
import { seriesOf } from "../usage/series";
import { takeFlag } from "../use-account";
import { type Console, useClock, useConsole } from "../use-console";
import { useEnvironment, useQuery } from "../use-query";

const DAYS = 30;
const EXPIRING_DAYS = 14;
/** How many tasks each tier can run at once. */
export const AT_ONCE: Record<number, number> = { 1: 1, 2: 3, 3: 5 };

export const Home = localized(function Home() {
  const { t } = useText();
  const view = useConsole();
  return view ? (
    <HomePage key={view.project.id} {...view} />
  ) : (
    <Loading label={t("Loading your project")} />
  );
});

function HomePage({ state, project, keys }: Console) {
  const text = useText();
  const { t, to, ago, clock, count } = text;
  const now = useClock(5000);
  const online = useOnline();
  const title = useRef<HTMLHeadingElement>(null);

  // A project that was just made is read out by its name.
  const created = useQuery().has("new");
  useEffect(() => {
    if (created && takeFlag("new")) title.current?.focus();
  }, [created]);

  const requests = requestsOf(state, project.id, now).filter(
    ({ trial }) => !trial,
  );
  const used = requests.length > 0;
  const setup = !used && project.id === FIRST_PROJECT;
  const [latest] = requests;
  const makesKeys = may(viewerOf(state), "keys");

  const actions = (
    <>
      <ButtonLink
        blocked={!online}
        href={to(ROUTES.playground)}
        size="page"
        variant="secondary"
      >
        {t("Open playground")}
      </ButtonLink>
      {makesKeys && (
        <ButtonLink
          blocked={!online}
          href={`${to(ROUTES.keys)}?create`}
          size="page"
          variant="secondary"
        >
          <Plus aria-hidden size={16} strokeWidth={1.5} />
          {t("Create API key")}
        </ButtonLink>
      )}
    </>
  );

  const steps = setup ? setupSteps({ state, project, keys }, text) : [];
  const left = steps.filter(({ done }) => !done).length;

  return (
    <>
      {!online && (
        <Notice id={OFFLINE_ID} title={t("You're offline")} tone="warning">
          {t("This page is from {time}.", { time: clock(now) })}{" "}
          {t("It updates when you're connected again.")}
        </Notice>
      )}
      <div className="console-head">
        <div>
          <h1 ref={title} tabIndex={-1}>
            {project.name}
          </h1>
          <p>
            {setup
              ? stepsLeft(left, text)
              : keys.length === 0 && !used
                ? t("Your new project is ready. It has no keys yet.")
                : `${count(keys.length, "{count} key.", "{count} keys.")} ${
                    latest
                      ? t("Last request {time}.", { time: ago(latest.sentAt) })
                      : t("No requests yet.")
                  }`}
          </p>
        </div>
        {setup ? (
          <div className="console-buttons">
            <SampleButton size="page" state={state} />
          </div>
        ) : (
          (used || keys.length > 0) && (
            <div className="console-buttons">{actions}</div>
          )
        )}
      </div>
      {setup ? (
        <Rows label={t("Get set up")} rows={steps} />
      ) : used ? (
        <Activity keys={keys} now={now} project={project} state={state} />
      ) : keys.length === 0 ? (
        <Message
          actions={
            <>
              {makesKeys && (
                <ButtonLink
                  href={`${to(ROUTES.keys)}?create`}
                  size="lg"
                  variant="primary"
                >
                  <Plus aria-hidden size={16} strokeWidth={1.5} />
                  {t("Create API key")}
                </ButtonLink>
              )}
              <SampleButton state={state} />
            </>
          }
          title={t("Create a key for this project")}
        >
          {t("Keys from other projects count against those projects.")}{" "}
          {t("A new key keeps this app's usage apart.")}
          <RoleNote ability="keys" state={state}>
            {(people) =>
              t("Your role can't create keys. {people} can.", { people })
            }
          </RoleNote>
        </Message>
      ) : (
        <Message
          actions={
            <>
              <ButtonLink
                href={`${to(ROUTES.quickstart)}#3-generate-an-image`}
                size="lg"
                variant="primary"
              >
                {t("Open the quickstart")}
              </ButtonLink>
              <SampleButton state={state} />
            </>
          }
          title={t("Send your first request")}
        >
          {t("Its usage and speed show up here.")}
        </Message>
      )}
    </>
  );
}

function stepsLeft(left: number, { t }: Text) {
  if (left === 1) return t("One step left before your first API request.");
  if (left === 2) return t("Two steps left before your first API request.");
  return t("Three steps left before your first API request.");
}

interface Row {
  id: string;
  Icon: LucideIcon;
  tone?: "success" | "warning" | "danger" | "next";
  title: string;
  body: string;
  done?: boolean;
  action?: { label: string; href: string; primary?: boolean };
}

/** Things to do, each with one button. */
function Rows({ label, rows }: { label: string; rows: readonly Row[] }) {
  const { t } = useText();
  const online = useOnline();
  return (
    <section aria-label={label} className="console-section">
      <h2>{label}</h2>
      <ul className="console-rows" data-list>
        {rows.map(({ id, Icon, tone, title, body, done, action }) => (
          <li key={id}>
            <Icon aria-hidden data-tone={tone} size={16} strokeWidth={1.5} />
            <div>
              <p className="font-medium">
                {title}
                {done && <span className="row-done">{t(", done")}</span>}
              </p>
              <p className="row-body">{body}</p>
            </div>
            {action && (
              <ButtonLink
                aria-label={`${action.label}, ${title}`}
                blocked={!online}
                href={action.href}
                size="page"
                variant={action.primary ? "primary" : "secondary"}
              >
                {action.label}
              </ButtonLink>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function setupSteps(
  { state, project, keys }: Console,
  { t, to, credits, clock }: Text,
): Row[] {
  const key = keys.find(({ disabledAt }) => disabledAt === null);
  const { paid } = balance(state);
  const list = [
    {
      id: "project",
      title: t("Create a project"),
      body: t("{name} is ready.", { name: project.name }),
      done: true,
      action: undefined,
    },
    {
      id: "key",
      title: t("Create an API key"),
      body: !key
        ? t("Your app sends it with every request. Creating one is free.")
        : key.lastUsedAt
          ? t("{name} works. We checked it at {time}.", {
              name: key.name,
              time: clock(key.lastUsedAt),
            })
          : t("{name} is ready.", { name: key.name }),
      done: Boolean(key),
      action: {
        label: t("Create API key"),
        href: `${to(ROUTES.keys)}?create`,
      },
    },
    {
      id: "credits",
      title: t("Add credits"),
      body: paid
        ? t("You have {credits}.", { credits: credits(paid) })
        : t("You need at least $10 in credits before you can use the API."),
      done: paid > 0,
      action: { label: t("Add credits"), href: `${to(ROUTES.credits)}?add` },
    },
    {
      id: "request",
      title: t("Send your first request"),
      body: t(
        "Copy a request from the quickstart, or build one in the playground.",
      ),
      done: false,
      action: {
        label: t("Open quickstart"),
        href: `${to(ROUTES.quickstart)}#3-generate-an-image`,
      },
    },
  ];
  const next = list.find(({ done }) => !done)?.id;
  return list.map(({ action, ...step }) => ({
    ...step,
    Icon: step.done ? CircleCheck : Circle,
    tone: step.done ? "success" : step.id === next ? "next" : undefined,
    action:
      step.done || !action
        ? undefined
        : { ...action, primary: step.id === next },
  }));
}

/** Keys that are about to stop working, or just did. */
function attention(keys: readonly ApiKey[], now: number, text: Text): Row[] {
  const { t, to, ago, sinceDay, count, monthDay } = text;
  return keys.flatMap((key): Row[] => {
    const { id, name, disabledAt, expiresAt, lastUsedAt } = key;
    if (disabledAt !== null || expiresAt === null) return [];
    const days = Math.max(
      expiresAt > now ? 1 : -Infinity,
      daysUntil(expiresAt, now),
    );
    if (days > EXPIRING_DAYS || days < -DAYS) return [];
    const action = {
      label: t("View key"),
      href: `${to(ROUTES.keys)}?key=${encodeURIComponent(id)}`,
    };
    if (expiresAt <= now)
      return [
        {
          id,
          Icon: Ban,
          tone: "danger",
          title: t("{name} expired {time}", {
            name,
            time: sinceDay(expiresAt),
          }),
          body:
            lastUsedAt && lastUsedAt > expiresAt
              ? t("Requests that use it fail.")
              : t("Nothing has used it since."),
          action,
        },
      ];
    return [
      {
        id,
        Icon: TriangleAlert,
        tone: "warning",
        title: count(
          days,
          "{name} expires in {count} day",
          "{name} expires in {count} days",
          { name },
        ),
        body: !lastUsedAt
          ? t("Nothing has used it yet.")
          : usedLongAgo(lastUsedAt, now)
            ? t(
                "Nothing has used it in the past 30 days, so you can let it expire.",
              )
            : `${t("Its last request was {time}.", { time: ago(lastUsedAt) })} ${t("Replace it before {date} to avoid downtime.", { date: monthDay(expiresAt) })}`,
        action,
      },
    ];
  });
}

function Activity({ state, project, keys, now }: Console & { now: number }) {
  const text = useText();
  const { t, to, clock, count, dollars, duration, number, percent } = text;
  const online = useOnline();
  const environment = useEnvironment();
  const requests = matching(
    requestsOf(state, project.id, now),
    { environment },
    keys,
  ).filter(({ trial }) => !trial);
  const usage = usageOf(
    state,
    project.id,
    lastDays(DAYS, now),
    { environment },
    now,
  );
  const today = requests.filter(({ sentAt }) => sentAt > now - DAY_MS);
  const { finished, failed, unpaid, running } = healthOf(requests, now);
  const typical = typicalTime(today) ?? typicalTime(requests);
  const { paid } = balance(state, now);
  const { tier } = purchaseLimit(state, now);
  const rows = attention(
    keys.filter((key) => !environment || key.environment === environment),
    now,
    text,
  );
  const daysLeft = Math.round(paceOf(state, paid, now).daysLeft ?? 0);
  const series = seriesOf(usage, keys, text);

  return (
    <>
      {rows.length > 0 && <Rows label={t("Needs attention")} rows={rows} />}
      <div className="activity">
        <section
          aria-label={t("Credits, last 30 days")}
          className="activity-chart"
        >
          <div className="report-head">
            <Stat
              label={t("Credits, last 30 days")}
              note={`${dollars(usage.credits / 100)}. ${t("Updated at {time}", { time: clock(lastUpdate(now)) })}`}
              value={number(usage.credits)}
            />
            <ButtonLink
              blocked={!online}
              href={`${to(ROUTES.usage)}${environment ? `?environment=${environment}` : ""}`}
              size="page"
              variant="secondary"
            >
              {t("See usage")}
            </ButtonLink>
          </div>
          {usage.credits > 0 && (
            <UsageChart
              dates={t("last 30 days")}
              series={series}
              size="home"
              usage={usage}
            />
          )}
        </section>
        <div className="activity-stats">
          <Stat
            label={t("Successful, last 24 hours")}
            note={
              finished === 0
                ? t("No requests finished")
                : unpaid > 0
                  ? t("{failed} of {count} failed, {unpaid} with a 402", {
                      failed: number(failed),
                      count: number(finished),
                      unpaid: number(unpaid),
                    })
                  : failed > 0
                    ? count(
                        failed,
                        "{count} of {all} requests failed",
                        "{count} of {all} requests failed",
                        { all: number(finished) },
                      )
                    : count(
                        finished,
                        "The only request worked",
                        "All {count} requests worked",
                      )
            }
            value={
              finished === 0 ? "–" : percent((finished - failed) / finished, 1)
            }
          />
          <Stat
            label={t("Typical time to result")}
            note={typical ? modelNote(typical, text) : t("No results yet")}
            value={typical ? duration(typical.ms) : "–"}
          />
          {state.sample ? (
            <Stat
              label={t("Running now")}
              note={t("Up to {count} at once for each model", {
                count: number(AT_ONCE[tier]),
              })}
              value={number(running)}
            />
          ) : (
            <Stat
              label={t("Credits left")}
              note={
                paid > 0 && daysLeft > 0
                  ? count(
                      daysLeft,
                      "Enough for about {count} day",
                      "Enough for about {count} days",
                    )
                  : undefined
              }
              value={number(paid)}
            />
          )}
        </div>
      </div>
    </>
  );
}

/** Such as "Gen-4.5, 5 seconds long". Times aren't mixed across models. */
const modelNote = (
  {
    model,
    seconds,
  }: { model: keyof typeof CONSOLE_MODELS; seconds: number | null },
  { count }: Text,
): ReactNode =>
  seconds === null
    ? CONSOLE_MODELS[model].name
    : `${CONSOLE_MODELS[model].name}, ${count(seconds, "{count} second long", "{count} seconds long")}`;
