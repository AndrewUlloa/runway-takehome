import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import {
  autobillingStatus,
  cardOf,
  failuresOf,
  MINIMUM_DOLLARS,
} from "@repo/shared/sim/billing";
import { monthOf } from "@repo/shared/sim/console/ledger";
import { DAY_MS } from "@repo/shared/sim/keys";
import { type DemoState, SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { purchaseLimit } from "@repo/shared/sim/tiers";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import type { ReactNode } from "react";
import { Notice } from "../Notice";
import { shortId } from "../requests/status";
import type { AutobillingNews } from "./AutobillingDialog";
import type { PayNews } from "./PayDialog";
import { CASE } from "./Receipts";
import { autobillingTerms, cardName, lastsFor, plain } from "./words";

/** What the visitor just did here. */
export type News =
  | AutobillingNews
  | PayNews
  | { kind: "tax" }
  | { kind: "sent" }
  | { kind: "late"; credits: number };

export type NoticeAction = "pay" | "card" | "set-up" | "case";

/** The page has one main button, so Add credits steps back for these. */
export const needsAction = (state: DemoState, now: number) =>
  !["off", "on"].includes(autobillingStatus(state, now));

/** The most important message for the top of the page, if there is one. */
export function BillingNotice({
  state,
  news,
  expired,
  online,
  allowed,
  paid,
  perDay,
  now,
  onAction,
}: {
  state: DemoState;
  news: News | null;
  expired: boolean;
  online: boolean;
  /** Whether the person's role can pay and change settings. */
  allowed: boolean;
  paid: number;
  perDay: number;
  now: number;
  onAction: (action: NoticeAction) => void;
}) {
  const text = useText();
  const { t, count, credits, clock, month, monthDay, number, sinceDay } = text;
  const { autobilling, question } = state.billing;
  const button = (action: NoticeAction, label: string) =>
    allowed && (
      <Button
        id={`notice-${action}`}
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

  if (!online)
    return show(
      "warning",
      t("You're offline"),
      `${t("This balance is from {time}.", { time: clock(now) })} ${t("You can't pay or change settings until you're connected again.")}`,
    );

  const movedTo = (tier: number | null, long: string) =>
    tier === null ? "" : ` ${t(long, { tier: String(tier) })}`;
  switch (news?.kind) {
    case "on":
    case "changed":
      return show(
        "success",
        news.kind === "on" ? t("Autobilling is on") : t("Autobilling is saved"),
        news.added && autobilling
          ? t("You were below {count} credits, so we added {added} now.", {
              count: number(autobilling.below),
              added: number(news.added),
            }) +
              movedTo(
                news.tier,
                "That also moves you to Tier {tier}, with higher limits.",
              )
          : autobilling && autobillingTerms(autobilling, text),
      );
    case "off":
      return show(
        "info",
        t("Autobilling is off"),
        `${lastsFor(paid, perDay, text)} ${t("We'll email you 7 days and 1 day before they run out.")}`,
        button("set-up", t("Turn on again")),
      );
    case "restored":
      return show(
        "success",
        t("Payment went through"),
        t("We added {credits} and turned autobilling back on.", {
          credits: credits(news.added),
        }) +
          movedTo(news.tier, "You're now on Tier {tier}, with higher limits."),
      );
    case "card":
      return show(
        "success",
        t("Your card is changed"),
        t("{card} now pays for credits you add, and for autobilling.", {
          card: cardName(news.card, text),
        }),
      );
    case "tax":
      return show(
        "success",
        t("Your details are saved"),
        t("They appear on new receipts."),
      );
    case "sent":
      if (question)
        return show(
          "success",
          t("We got your question"),
          `${
            question.request
              ? t(
                  "It's about request {id}, and your case number is {number}.",
                  {
                    id: shortId(question.request),
                    number: CASE,
                  },
                )
              : t("Your case number is {number}.", { number: CASE })
          } ${t("We'll reply to {email}.", { email: question.email ?? SAMPLE_EMAIL })}`,
          button("case", t("View case")),
        );
      break;
    case "late":
      return show(
        "success",
        t("Payment complete. You now have {credits}.", {
          credits: credits(news.credits),
        }),
        t("The payment finished after you closed it."),
      );
  }

  if (!autobilling) return null;
  const status = autobillingStatus(state, now);
  const card = cardName(cardOf(state) ?? "4242", text);

  if (status === "stopped") {
    const days = Math.round(paid / perDay);
    return show(
      "danger",
      t("Autobilling stopped after 3 failed tries"),
      `${
        perDay < 1 || days > 365
          ? t("Requests still work.")
          : count(
              days,
              "Requests work until your {credits} run out, in about {count} day.",
              "Requests work until your {credits} run out, in about {count} days.",
              { credits: credits(paid) },
            )
      } ${t("Pay now or use another card to start it again.")}`,
      button("pay", t("Update payment")),
      true,
    );
  }
  if (status === "retrying") {
    const failures = failuresOf(state);
    const next = (failures.at(-1)?.at ?? now) + DAY_MS;
    const when = { when: sinceDay(next), time: clock(next) };
    if (expired)
      return show(
        "danger",
        t("Your card has expired"),
        `${t("Autobilling couldn't charge {card}.", { card })} ${t("Requests still work.")} ${t("Add a new card before we try again {when} at {time}.", when)}`,
        button("card", t("Add a new card")),
        true,
      );
    return failures.length === 1
      ? show(
          "danger",
          t("Autobilling couldn't charge {card}", { card }),
          `${t("Your bank said there wasn't enough money.")} ${t("Requests still work.")} ${t("We'll try again {when} at {time}, then once more.", when)}`,
          button("pay", t("Update payment")),
          true,
        )
      : show(
          "danger",
          t("Autobilling couldn't charge your card a second time"),
          `${t("Requests still work.")} ${t("We'll try {card} one last time {when} at {time}.", { card, ...when })} ${t("If that fails, autobilling stops.")}`,
          button("pay", t("Update payment")),
          true,
        );
  }
  const limit = purchaseLimit(state, now);
  if (status === "tier")
    return show(
      "warning",
      t("Autobilling is waiting for your buying limit"),
      `${t(
        "{left} is left of the {cap} Tier {tier} allows in 30 days, and the smallest payment is {smallest}.",
        {
          left: plain(limit.left, text),
          cap: plain(limit.cap, text),
          tier: String(limit.tier),
          smallest: plain(MINIMUM_DOLLARS, text),
        },
      )} ${t("Your card is fine.")} ${
        limit.next
          ? t("{amount} frees up on {date}.", {
              amount: plain(limit.next.dollars, text),
              date: monthDay(limit.next.at),
            })
          : ""
      }`,
      allowed && (
        <ButtonLink
          href={`${text.to(ROUTES.limits)}?ask`}
          size="page"
          variant="secondary"
        >
          {t("Ask for more")}
        </ButtonLink>
      ),
      true,
    );
  if (status === "month")
    return show(
      "warning",
      t("Autobilling reached your {amount} limit for {month}", {
        amount: plain(autobilling.monthly, text),
        month: month(now),
      }),
      `${t("It starts again on {date}.", { date: monthDay(monthOf(now, 1)) })} ${lastsFor(paid, perDay, text)} ${t("You can still add more yourself.")}`,
      button("set-up", t("Change limit")),
      true,
    );
  return null;
}
