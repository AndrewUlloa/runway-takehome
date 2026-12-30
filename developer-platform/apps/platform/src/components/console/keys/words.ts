import type { Text } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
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

/** The reminders that still come before a key expires. */
export const remindersFor = (time: number, now: number, { t }: Text) => {
  const days = (time - now) / (24 * HOUR_MS);
  if (days > 14) return t("We'll email you 14 days, 3 days and 1 day before.");
  if (days > 3) return t("We'll email you 3 days and 1 day before.");
  return days > 1 ? t("We'll email you 1 day before.") : "";
};

export const hasExpired = ({ expiresAt }: ApiKey, now: number) =>
  expiresAt !== null && expiresAt <= now;

/** The badge. */
export function statusOf(
  key: ApiKey,
  {
    now,
    used,
    capped,
    rotating,
  }: { now: number; used: boolean; capped: boolean; rotating: boolean },
  { t }: Text,
) {
  if (key.disabledAt !== null)
    return { tone: "neutral", label: t("Disabled") } as const;
  if (hasExpired(key, now))
    return { tone: "danger", label: t("Expired") } as const;
  if (capped) return { tone: "danger", label: t("Cap reached") } as const;
  if (rotating) return { tone: "info", label: t("Rotating") } as const;
  if (key.expiresAt !== null && daysUntil(key.expiresAt, now) <= EXPIRING_DAYS)
    return { tone: "warning", label: t("Expiring") } as const;
  return used
    ? ({ tone: "success", label: t("Active") } as const)
    : ({ tone: "neutral", label: t("Unused") } as const);
}
