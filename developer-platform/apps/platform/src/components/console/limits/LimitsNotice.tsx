import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import { MINIMUM_DOLLARS } from "@repo/shared/sim/billing";
import type { ConsoleModel } from "@repo/shared/sim/console/ledger";
import {
  atOnceLimit,
  type Capped,
  type ExampleId,
  type LimitKind,
  type LimitRequest,
  type ModelUse,
} from "@repo/shared/sim/limits";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { type Limit, TIERS } from "@repo/shared/sim/tiers";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import type { ReactNode } from "react";
import { plain } from "../billing/words";
import { Notice } from "../Notice";
import type { CapNews } from "./CapDialog";
import { askedFor, modelName, NEAR, shareOf } from "./words";

/** What the visitor just did here. */
export type News = CapNews | { kind: "sent" } | { kind: "withdrawn" };

export type NoticeAction =
  | { kind: "options" }
  | { kind: "ask"; about: LimitKind }
  | { kind: "request" }
  | { kind: "cap"; capped: Capped };

interface Props {
  news: News | null;
  example?: ExampleId;
  online: boolean;
  /** Whether the person's role can change limits. */
  allowed: boolean;
  now: number;
  paid: number;
  limit: Limit;
  uses: ReadonlyMap<ConsoleModel, ModelUse>;
  daily: (model: ConsoleModel) => number;
  capped: readonly Capped[];
  request: LimitRequest | null;
  onAction: (action: NoticeAction) => void;
}

/** The most important message for the top of the page, if there is one. */
export function LimitsNotice({
  news,
  example,
  online,
  allowed,
  now,
  paid,
  limit,
  uses,
  daily,
  capped,
  request,
  onAction,
}: Props) {
  const text = useText();
  const { t, to, count, credits, number, percent, clock, month, monthDay } =
    text;
  const button = (action: NoticeAction, label: string) =>
    (allowed || action.kind === "options") && (
      <Button
        id="notice-action"
        onClick={() => onAction(action)}
        size="page"
        variant="secondary"
      >
        {label}
      </Button>
    );
  const show = (
    tone: "success" | "warning" | "danger" | "info",
    title: string,
    body: ReactNode,
    action?: ReactNode,
    quiet = false,
  ) => (
    <Notice
      action={action}
      id={online ? undefined : OFFLINE_ID}
      key={title}
      quiet={quiet}
      title={title}
      tone={tone}
    >
      {body}
    </Notice>
  );
  const link = (href: string, label: string) => (
    <ButtonLink href={to(href)} size="page" variant="secondary">
      {label}
    </ButtonLink>
  );
  const review = (quiet: boolean) =>
    request &&
    show(
      "info",
      t("We're reviewing your request"),
      `${askedFor(request, text)} ${t("We'll email {email} with an answer.", { email: request.email ?? SAMPLE_EMAIL })}`,
      button({ kind: "request" }, t("View request")),
      quiet,
    );

  if (!online)
    return show(
      "warning",
      t("You're offline"),
      `${t("These numbers are from {time}.", { time: clock(now) })} ${t("You can't change caps or ask for more until you're connected again.")}`,
    );

  if (news?.kind === "sent") return review(false);
  if (news?.kind === "withdrawn")
    return show(
      "success",
      t("You withdrew your request"),
      `${t("Your limits stay as they are.")} ${t("You can ask again at any time.")}`,
    );
  if (news?.kind === "cap") {
    const { capped: item, cap } = news;
    const { name, keyId, use } = item;
    if (cap === null)
      return show(
        "success",
        t("The cap for {name} is removed", { name }),
        keyId
          ? t("This key can now use any of your credits.")
          : t("This project can now use any of your credits."),
      );
    const date = { date: monthDay(use.resetsAt) };
    if (cap === 0 || cap <= use.used)
      return show(
        "warning",
        t("{name} can't send new requests", { name }),
        t("Its cap is now {credits}. New requests fail until {date}.", {
          credits: credits(cap),
          ...date,
        }),
      );
    return show(
      "success",
      t("The cap for {name} is now {credits}", {
        name,
        credits: credits(cap),
      }),
      `${
        use.stoppedAt === null
          ? ""
          : keyId
            ? t("Requests with this key work again.")
            : t("Requests in this project work again.")
      } ${t("The cap starts over on {date}.", date)}`.trim(),
    );
  }

  if (example === "approved")
    return show(
      "success",
      t("You can now send {count} Muse Image requests a day", {
        count: number(15_000),
      }),
      `${t("It started today at {time}.", { time: clock(now) })} ${t("You don't need to change your code.")}`,
      undefined,
      true,
    );
  if (example === "declined") {
    const next = TIERS[limit.tier];
    return show(
      "warning",
      t("We couldn't raise your Muse Image limit to {count}", {
        count: number(15_000),
      }),
      `${t("We'd like you to try Tier {tier} first, which allows at least {count} a day.", { tier: String(next.tier), count: number(next.daily[0]) })} ${t("Add {amount} in credits to reach it, and the limit rises right away.", { amount: plain(next.from - limit.total, text) })}`,
      allowed && link(`${ROUTES.credits}?add`, t("Add credits")),
      true,
    );
  }

  const change = (item: Capped) =>
    button({ kind: "cap", capped: item }, t("Change cap"));
  const stopped = capped.find(
    ({ use }) => use.cap !== null && use.stoppedAt !== null,
  );
  if (stopped) {
    const { name, keyId, use } = stopped;
    const values = {
      credits: credits(use.used),
      month: month(now),
      date: monthDay(use.resetsAt),
    };
    return show(
      "danger",
      t("{name} reached its cap", { name }),
      `${t("It used {credits} in {month}.", values)} ${
        keyId
          ? t(
              "New requests with this key fail with a 402 error until {date}.",
              values,
            )
          : t(
              "New requests in this project fail with a 402 error until {date}.",
              values,
            )
      } ${
        keyId
          ? t("Tasks already running will finish, and other keys still work.")
          : t(
              "Tasks already running will finish, and other projects still work.",
            )
      }`,
      change(stopped),
      true,
    );
  }

  const options = button({ kind: "options" }, t("See options"));
  const models = [...uses];
  const full = models.find(([model, { used }]) => used >= daily(model));
  if (full) {
    const [model, { frees }] = full;
    const values = { model: modelName(model) };
    return show(
      "danger",
      t("You've reached today's limit for {model}", values),
      `${t("New {model} requests fail with a 429 error.", values)} ${
        frees
          ? count(
              frees.count,
              "{count} frees up at {time}, and more after that.",
              "{count} free up at {time}, and more after that.",
              { time: clock(frees.at) },
            )
          : ""
      } ${t("Other models still work.")}`,
      options,
      true,
    );
  }

  if (limit.left < MINIMUM_DOLLARS)
    return show(
      "warning",
      t("You've bought all that Tier {tier} allows for now", {
        tier: String(limit.tier),
      }),
      `${t("The limit is {amount} in any 30 days.", { amount: plain(limit.cap, text) })} ${t("Your {credits} still work.", { credits: credits(paid) })} ${
        limit.next
          ? t("You can buy {amount} more on {date}.", {
              amount: plain(limit.next.dollars, text),
              date: monthDay(limit.next.at),
            })
          : ""
      }`,
      button({ kind: "ask", about: "buying" }, t("Ask for more")),
      true,
    );

  if (request) return review(true);

  const near = capped.find(
    ({ use }) => use.cap !== null && shareOf(use.used, use.cap) >= NEAR,
  );
  if (near) {
    const { name, keyId, use } = near;
    const cap = use.cap ?? 0;
    return show(
      "warning",
      t("{name} has used {share} of its cap", {
        name,
        share: percent(shareOf(use.used, cap), 0),
      }),
      `${t("{used} of {cap} this month.", { used: number(use.used), cap: credits(cap) })} ${
        keyId
          ? t(
              "When it reaches the cap, new requests with this key fail with a 402 error.",
            )
          : t(
              "When it reaches the cap, new requests in this project fail with a 402 error.",
            )
      }`,
      change(near),
      true,
    );
  }

  const close = models.find(
    ([model, { used }]) => shareOf(used, daily(model)) >= NEAR,
  );
  if (close) {
    const [model, { used, reachedAt }] = close;
    return show(
      "warning",
      t("You've used {share} of today's {model} requests", {
        share: percent(shareOf(used, daily(model)), 0),
        model: modelName(model),
      }),
      `${
        reachedAt
          ? `${t("At this rate you reach {count} around {time}.", { count: number(daily(model)), time: clock(reachedAt) })} `
          : ""
      }${t("New requests would then fail with a 429 error.")}`,
      options,
      true,
    );
  }

  const held = models.find(([, { waiting }]) => waiting > 0);
  if (held) {
    const [model, { waiting, running }] = held;
    const most = atOnceLimit(limit.tier);
    const values = { model: modelName(model), running: number(running) };
    if (running < most)
      return show(
        "info",
        count(
          waiting,
          "Runway is busy, so {count} {model} request is waiting",
          "Runway is busy, so {count} {model} requests are waiting",
          values,
        ),
        `${t("You're running {running}, which is below your limit.", values)} ${t("The rest start by themselves.")} ${t("Nothing has failed, and a higher tier wouldn't change this.")}`,
        link(ROUTES.status, t("View status")),
        true,
      );
    return show(
      "info",
      count(
        waiting,
        "{count} {model} request is waiting",
        "{count} {model} requests are waiting",
        values,
      ),
      `${t("You're running {running}, the most Tier {tier} allows at once.", { ...values, tier: String(limit.tier) })} ${count(minutesFor(waiting, most), "The rest start by themselves, in about {count} minute.", "The rest start by themselves, in about {count} minutes.")} ${t("Nothing has failed.")}`,
      link(`${ROUTES.requests}?status=queued`, t("See requests")),
      true,
    );
  }
  return null;
}

/** A video takes about 45 seconds. */
export const minutesFor = (waiting: number, atOnce: number) =>
  Math.max(1, Math.round(Math.ceil(waiting / atOnce) * 0.75));
