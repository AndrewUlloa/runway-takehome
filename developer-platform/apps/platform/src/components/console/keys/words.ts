import { capitalize } from "@repo/shared/content/format";
import type { Text } from "@repo/shared/content/text";
import {
  type ApiKey,
  DAY_MS,
  isReported,
  isUnusual,
} from "@repo/shared/sim/keys";
import { daysUntil, HOUR_MS } from "@repo/shared/sim/rotation";

/** From here a key that expires comes with a warning. */
export const EXPIRING_DAYS = 14;

/** Such as "tomorrow, December 30, at 2:10 PM", to go inside a sentence. */
export const momentOf = (
  time: number,
  now: number,
  { t, clock, monthDay }: Text,
) => {
  const values = { time: clock(time), date: monthDay(time) };
  const days = daysUntil(time, now);
  if (days <= 0) return t("today at {time}", values);
  return days === 1
    ? t("tomorrow, {date}, at {time}", values)
    : t("on {date} at {time}", values);
};

/** The console looks back 30 days, so it gives no date before that. */
export const usedLongAgo = (time: number, now = Date.now()) =>
  now - time > 30 * DAY_MS;

/** Under a "Last used" heading, such as "2 hours ago". */
export function lastUsed(time: number | null | undefined, { t, ago }: Text) {
  if (!time) return t("Never");
  return usedLongAgo(time)
    ? t("Not in the past 30 days")
    : capitalize(ago(time));
}

/** On its own, such as "Used 2 hours ago". */
export function usedLine(time: number | null | undefined, { t, ago }: Text) {
  if (!time) return t("Never used");
  return usedLongAgo(time)
    ? t("Not used in the past 30 days")
    : t("Used {time}", { time: ago(time) });
}

/** The reminders that still come before a key expires. */
export const remindersFor = (time: number, now: number, { t }: Text) => {
  const days = (time - now) / (24 * HOUR_MS);
  if (days > 14) return t("We'll email you 14 days, 3 days and 1 day before.");
  if (days > 3) return t("We'll email you 3 days and 1 day before.");
  return days > 1 ? t("We'll email you 1 day before.") : "";
};

export const hasExpired = ({ expiresAt }: ApiKey, now: number) =>
  expiresAt !== null && expiresAt <= now;

export const KEY_STATUSES = [
  "active",
  "expiring",
  "rotating",
  "reported",
  "unusual",
  "unanswered",
  "unused",
  "capped",
  "expired",
  "disabled",
] as const;
export type KeyStatus = (typeof KEY_STATUSES)[number];

const TONES = {
  active: "success",
  expiring: "warning",
  rotating: "info",
  reported: "warning",
  unusual: "warning",
  unanswered: "warning",
  unused: "neutral",
  capped: "danger",
  expired: "danger",
  disabled: "neutral",
} as const satisfies Record<KeyStatus, string>;

/** The filter has these only while a key does. */
export const RARE: readonly KeyStatus[] = ["reported", "unusual", "unanswered"];

/** Someone has to do something about these. */
export const NEEDS_ATTENTION: readonly KeyStatus[] = [
  "reported",
  "unanswered",
  "expiring",
  "unusual",
  "capped",
  "expired",
];

export const statusName = (status: KeyStatus, { t }: Text) =>
  ({
    active: t("Active"),
    expiring: t("Expiring"),
    rotating: t("Rotating"),
    reported: t("May be leaked"),
    unusual: t("Unusual use"),
    unanswered: t("Not confirmed"),
    unused: t("Unused"),
    capped: t("Cap reached"),
    expired: t("Expired"),
    disabled: t("Disabled"),
  })[status];

interface Now {
  now: number;
  used: boolean;
  capped: boolean;
  rotating: boolean;
}

function readStatus(
  key: ApiKey,
  { now, used, capped, rotating }: Now,
): KeyStatus {
  if (key.disabledAt !== null) return "disabled";
  if (key.unanswered !== undefined) return "unanswered";
  if (hasExpired(key, now)) return "expired";
  if (isReported(key, now)) return "reported";
  if (capped) return "capped";
  if (isUnusual(key)) return "unusual";
  if (rotating) return "rotating";
  if (key.expiresAt !== null && daysUntil(key.expiresAt, now) <= EXPIRING_DAYS)
    return "expiring";
  return used ? "active" : "unused";
}

/** The badge. */
export function statusOf(key: ApiKey, at: Now, text: Text) {
  const status = readStatus(key, at);
  const tone = key.leak ? "danger" : TONES[status];
  return { status, tone, label: statusName(status, text) };
}
