import { useText } from "@repo/shared/content/text";
import type { KeyActivity } from "@repo/shared/sim/key-activity";
import {
  type ApiKey,
  DAY_MS,
  isReported,
  isUnusual,
} from "@repo/shared/sim/keys";
import type { Capped } from "@repo/shared/sim/limits";
import { daysUntil, HOUR_MS, rotationOf } from "@repo/shared/sim/rotation";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import type { Ref } from "react";
import type { Update } from "../billing/words";
import type { CapNews } from "../limits/CapDialog";
import { NEAR } from "../limits/words";
import { Notice, NoticeActions } from "../Notice";
import { Leaked } from "./Leaked";
import { FalseAlarm, MayBeLeaked } from "./MayBeLeaked";
import { Unanswered } from "./Unanswered";
import { UnusualNotice } from "./UnusualUse";
import {
  EXPIRING_DAYS,
  hasExpired,
  momentOf,
  remindersFor,
  usedLongAgo,
} from "./words";

export type News =
  | {
      kind:
        | "disabled"
        | "old-disabled"
        | "expiry"
        | "longer"
        | "expected"
        | "false-alarm";
    }
  | CapNews;

/** What changed just now, or what this key needs. It shows one thing. */
export function KeyNotice({
  item,
  activity,
  capped,
  news,
  now,
  online,
  noticeRef,
  onRotate,
  onExpiry,
  onCap,
  onReplace,
  onDisable,
  onUndo,
  onDismiss,
  reportRef,
  state,
  onConfirmed,
  update,
}: {
  item: ApiKey;
  activity: KeyActivity;
  capped: Capped;
  news: News | null;
  now: number;
  online: boolean;
  /** For the message after a change, which takes focus. */
  noticeRef: Ref<HTMLElement>;
  /** These are left out for people who can't change keys. */
  onRotate?: () => void;
  onExpiry?: () => void;
  onCap?: () => void;
  onReplace?: () => void;
  onDisable?: () => void;
  /** After "Try again" found out that the key is disabled. */
  onConfirmed: () => void;
  update: Update;
  /** Sets the report of a possible leak aside. */
  onDismiss: () => void;
  /** For the report, when "Undo" brings it back. */
  reportRef: Ref<HTMLElement>;
  state: DemoState;
  /** Takes back "Mark as expected" or "Dismiss". */
  onUndo: () => void;
}) {
  const text = useText();
  const { t, count, day, credits, number, ago, monthDay, month } = text;
  const { name, last4, expiresAt, disabledAt } = item;
  const { lastUsedAt, day: today, old } = activity;
  const { cap, used, stoppedAt, resetsAt } = capped.use;
  const button = (
    label: string,
    onClick: (() => void) | undefined,
    variant: "secondary" | "ghost" = "secondary",
  ) =>
    onClick && (
      <Button blocked={!online} onClick={onClick} size="page" variant={variant}>
        {label}
      </Button>
    );
  const replace = button(t("Create a replacement key"), onReplace);

  if (news?.kind === "disabled")
    return (
      <Notice
        action={replace}
        ref={noticeRef}
        title={t("{name} is disabled", { name })}
        tone="success"
      >
        {t("Requests that use it now fail with a 401 error.")}
      </Notice>
    );
  if (item.leak)
    return (
      <Leaked
        item={item}
        leak={item.leak}
        online={online}
        onReplace={item.leak.settled ? undefined : onReplace}
        spent={activity.spent}
      />
    );
  if (item.unanswered !== undefined)
    return (
      <Unanswered
        item={item}
        noticeRef={noticeRef}
        onDone={onConfirmed}
        online={online}
        update={update}
      />
    );
  if (disabledAt !== null) return null;
  if (news?.kind === "false-alarm")
    return (
      <FalseAlarm
        name={name}
        noticeRef={noticeRef}
        online={online}
        onUndo={onUndo}
      />
    );
  if (news?.kind === "expected" && item.unusual)
    return (
      <Notice
        action={button(t("Undo"), onUndo)}
        ref={noticeRef}
        title={t("Marked as expected")}
        tone="success"
      >
        {t(
          "We won't warn you about this much traffic from {name} again. We will if it goes far above {count} requests an hour.",
          { name, count: number(item.unusual.sent) },
        )}
      </Notice>
    );
  if (news?.kind === "old-disabled")
    return (
      <Notice
        ref={noticeRef}
        title={t("Your old key is disabled")}
        tone="success"
      >
        {t("{name} now has one key, ending in {last4}.", { name, last4 })}{" "}
        {t("We've emailed you a record.")}
      </Notice>
    );
  if (news?.kind === "expiry")
    return (
      <Notice
        ref={noticeRef}
        title={
          expiresAt === null
            ? t("{name} no longer expires", { name })
            : t("{name} now expires on {date}", {
                name,
                date: day(expiresAt, true),
              })
        }
        tone="success"
      >
        {`${t("The key itself didn't change.")} ${expiresAt === null ? "" : remindersFor(expiresAt, now, text)}`.trim()}
      </Notice>
    );
  if (news?.kind === "cap") {
    const raised =
      news.capped.use.stoppedAt !== null &&
      (news.cap === null || news.cap > used);
    return (
      <Notice
        ref={noticeRef}
        title={
          raised
            ? t("{name} works again", { name })
            : news.cap === null
              ? t("Cap removed")
              : t("Cap saved")
        }
        tone="success"
      >
        {news.cap === null
          ? t("This key can now use any of your credits.")
          : `${t("Its cap is now {credits} a month.", { credits: credits(news.cap) })} ${t("It has used {count} in {month}.", { count: number(used), month: month(now) })}`}
      </Notice>
    );
  }

  if (expiresAt !== null && hasExpired(item, now)) {
    if (lastUsedAt > expiresAt)
      return (
        <Notice
          action={replace}
          title={t("{name} expired, but something still uses it", { name })}
          tone="danger"
        >
          {count(
            today,
            "{count} request failed with a 401 error in the last 24 hours.",
            "{count} requests failed with a 401 error in the last 24 hours.",
          )}{" "}
          {t("Create a replacement key and switch that app to it.")}
        </Notice>
      );
    return (
      <Notice
        quiet
        title={t("{name} expired on {date}", {
          name,
          date: monthDay(expiresAt),
        })}
        tone="neutral"
      >
        {t("Nothing has tried to use it since. You don't need to do anything.")}
      </Notice>
    );
  }

  if (stoppedAt !== null)
    return (
      <Notice
        action={button(t("Raise cap"), onCap)}
        title={t("{name} reached its cap", { name })}
        tone="danger"
      >
        {t(
          "New requests with this key fail with a 402 error until {date}, or until you raise the cap.",
          { date: monthDay(resetsAt) },
        )}{" "}
        {t(
          "Tasks already running will finish, and your other keys still work.",
        )}
      </Notice>
    );

  if (item.report && isReported(item, now) && news?.kind !== "longer")
    return (
      <MayBeLeaked
        item={item}
        noticeRef={reportRef}
        now={now}
        onDisable={onDisable}
        onDismiss={onDismiss}
        onRotate={onRotate}
        online={online}
        report={item.report}
        state={state}
      />
    );
  if (item.unusual && isUnusual(item))
    return <UnusualNotice item={item} unusual={item.unusual} />;

  const rotation = rotationOf(item, now);
  if (rotation) {
    const stops = t("It stops {time}.", {
      time: momentOf(rotation.until, now, text),
    });
    const inUse = old.hour > 0;
    if (news?.kind === "longer")
      return (
        <Notice
          ref={noticeRef}
          title={t("Your old key works for longer")}
          tone="success"
        >
          {stops}{" "}
          {inUse && t("Something still uses it. Switch that app before then.")}
        </Notice>
      );
    if (rotation.copiedAt === null) return null;
    // At first it's normal that the old key is still in use.
    const late = rotation.until - now < (rotation.until - rotation.at) / 2;
    if (inUse && late)
      return (
        <Notice title={t("Something still uses your old key")} tone="warning">
          {count(
            old.hour,
            "It made {count} request in the last hour.",
            "It made {count} requests in the last hour.",
          )}{" "}
          {stops} {t("Requests that still use it then fail with a 401 error.")}
        </Notice>
      );
    const quiet = now - Math.max(old.lastUsedAt, rotation.copiedAt);
    const hours = Math.floor(quiet / HOUR_MS);
    if (hours >= 6)
      return (
        <Notice
          title={count(
            hours,
            "Nothing has used your old key for {count} hour",
            "Nothing has used your old key for {count} hours",
          )}
          tone="info"
        >
          {stops} {t("If nothing else needs it, you can disable it now.")}
        </Notice>
      );
    return null;
  }

  const days = expiresAt === null ? null : daysUntil(expiresAt, now);
  if (expiresAt !== null && days !== null && days <= EXPIRING_DAYS) {
    const title =
      days <= 0
        ? t("{name} expires today", { name })
        : days === 1
          ? t("{name} expires tomorrow", { name })
          : count(
              days,
              "{name} expires in {count} day",
              "{name} expires in {count} days",
              { name },
            );
    if (now - lastUsedAt > EXPIRING_DAYS * DAY_MS) {
      const since = usedLongAgo(lastUsedAt, now)
        ? t(
            "Nothing has used it in the past 30 days, so you can let it expire.",
          )
        : t("Nothing has used it since {date}, so you can let it expire.", {
            date: monthDay(lastUsedAt),
          });
      return (
        <Notice
          action={button(t("Change expiry"), onExpiry)}
          title={title}
          tone="neutral"
        >
          {lastUsedAt
            ? since
            : t("Nothing has used it yet, so you can let it expire.")}{" "}
          {onExpiry && t("If you still need it, change its expiry.")}
        </Notice>
      );
    }
    const actions = onRotate && (
      <NoticeActions>
        {button(t("Change expiry"), onExpiry, "ghost")}
        {button(t("Rotate key"), onRotate)}
      </NoticeActions>
    );
    if (days <= 1)
      return (
        <Notice action={actions} title={title} tone="danger">
          {t("It stops {time}.", { time: momentOf(expiresAt, now, text) })}{" "}
          {today > 0
            ? count(
                today,
                "It made {count} request in the last 24 hours, and requests like it will fail.",
                "It made {count} requests in the last 24 hours, and requests like those will fail.",
              )
            : t("Its last request was {time}.", { time: ago(lastUsedAt) })}
        </Notice>
      );
    return (
      <Notice action={actions} title={title} tone="warning">
        {t("It stops working on {date}.", { date: day(expiresAt, true) })}{" "}
        {onRotate && t("Rotate it to switch without downtime.")}
      </Notice>
    );
  }

  if (cap !== null && used >= cap * NEAR)
    return (
      <Notice
        action={button(t("Change cap"), onCap)}
        title={t("{name} has used {share} of its cap", {
          name,
          share: text.percent(used / cap),
        })}
        tone="warning"
      >
        {t("New requests with this key stop at {credits}.", {
          credits: credits(cap),
        })}{" "}
        {t("Tasks already running will finish.")}{" "}
        {t("The cap starts again on {date}.", { date: monthDay(resetsAt) })}
      </Notice>
    );
  return null;
}
