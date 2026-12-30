import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import type { Capped } from "@repo/shared/sim/limits";
import { Button } from "@repo/shared/ui/button";
import type { ReactNode } from "react";
import { NEAR, shareOf } from "../limits/words";
import { Meter } from "../Meter";

/** When a key expires and how much it can use. */
export function KeySettings({
  item,
  capped,
  now,
  online,
  onExpiry,
  onCap,
  onWarn,
}: {
  item: ApiKey;
  capped: Capped;
  now: number;
  online: boolean;
  /** These are left out when the person or the key can't have them. */
  onExpiry?: () => void;
  onCap?: () => void;
  /** Takes back "Mark as expected". */
  onWarn?: () => void;
}) {
  const { t, day, sinceDay, credits, number, month, monthDay } = useText();
  const { cap, used, stoppedAt, resetsAt } = capped.use;
  const { expiresAt } = item;
  const reached = stoppedAt !== null;
  const row = (
    id: string,
    name: string,
    value: string,
    action: string,
    label: string,
    onClick?: () => void,
    more?: ReactNode,
  ) => (
    <li>
      <div>
        <h3>{name}</h3>
        <p className="row-body">{value}</p>
      </div>
      {onClick && (
        <Button
          aria-label={label}
          blocked={!online}
          id={id}
          onClick={onClick}
          size="page"
          variant="secondary"
        >
          {action}
        </Button>
      )}
      {more}
    </li>
  );
  return (
    <section aria-labelledby="key-settings" className="key-section">
      <h2 id="key-settings">{t("Settings")}</h2>
      <ul className="console-rows key-settings">
        {row(
          "change-expiry",
          t("Expiry"),
          expiresAt === null
            ? t("No expiry")
            : expiresAt <= now
              ? t("Expired {date}, {time}", {
                  date: day(expiresAt, true),
                  time: sinceDay(expiresAt),
                })
              : `${day(expiresAt, true)}, ${sinceDay(expiresAt)}`,
          t("Change"),
          t("Change expiry"),
          onExpiry,
        )}
        {row(
          "change-cap",
          t("Monthly cap"),
          cap === null
            ? t("No cap")
            : `${credits(cap)}. ${t("Starts again on {date}", { date: monthDay(resetsAt) })}`,
          cap === null ? t("Set") : t("Change"),
          cap === null ? t("Set cap") : t("Change cap"),
          onCap,
          cap !== null && (
            <Meter
              label={t("Used in {month}", { month: month(now) })}
              max={cap}
              text={t("{used} of {cap}", {
                used: number(used),
                cap: number(cap),
              })}
              tone={
                reached
                  ? "danger"
                  : shareOf(used, cap) >= NEAR
                    ? "warning"
                    : undefined
              }
              value={used}
            />
          ),
        )}
        {item.unusual?.expected &&
          row(
            "warn-again",
            t("Unusual use"),
            t("Up to {count} requests an hour is expected.", {
              count: number(item.unusual.sent),
            }),
            t("Undo"),
            t("Undo marking this as expected"),
            onWarn,
          )}
      </ul>
    </section>
  );
}
