import { capitalize } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText } from "@repo/shared/content/text";
import type { ListExampleId } from "@repo/shared/sim/key-activity";
import type { ApiKey } from "@repo/shared/sim/keys";
import { isTeam, keeperOf } from "@repo/shared/sim/organization";
import { daysUntil, rotationOf } from "@repo/shared/sim/rotation";
import { environmentName } from "@repo/shared/sim/settings";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge } from "@repo/shared/ui/badge";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Ban, Ellipsis, RefreshCw } from "lucide-react";
import { useOnline } from "../../playground/hooks";
import { openInPlace, setQuery } from "../use-query";
import { hasExpired, statusOf } from "./words";

/** The badge, and the two lines under "Expires". `phone` is the one line that
 * phones have room for. */
export function describe(key: ApiKey, capped: boolean, text: Text) {
  const { t, count, day, daysLeft, sinceDay } = text;
  const { createdAt, disabledAt, expiresAt, lastUsedAt } = key;
  const now = Date.now();
  const shown = statusOf(
    key,
    {
      now,
      used: lastUsedAt !== null,
      capped,
      rotating: rotationOf(key, now) !== null,
    },
    text,
  );
  const badge = {
    tone: shown.tone,
    label: shown.label,
    status: shown.status,
    expiryTone: shown.tone as string | undefined,
  };
  const age = -daysUntil(createdAt, now);
  const created =
    age > 0
      ? count(age, "{count} day old", "{count} days old")
      : t("Created {time}", { time: sinceDay(createdAt) });
  if (disabledAt !== null) {
    const title = t("Disabled {time}", { time: sinceDay(disabledAt) });
    const byRunway = t("by Runway");
    return {
      ...badge,
      expiry: title,
      detail: key.leak ? byRunway : t("by you"),
      phone: key.leak ? byRunway : title,
    };
  }
  if (expiresAt === null) {
    const expiry = t("No expiry");
    // Nothing about the expiry needs attention.
    return {
      ...badge,
      expiryTone: undefined,
      expiry,
      detail: created,
      phone: expiry,
    };
  }
  const detail = hasExpired(key, now)
    ? capitalize(sinceDay(expiresAt))
    : daysLeft(Math.max(1, daysUntil(expiresAt, now)));
  return { ...badge, expiry: day(expiresAt), detail, phone: detail };
}

/** Not while it already has two keys that someone may use. */
export const canRotate = (item: ApiKey) => {
  const now = Date.now();
  const rotation = rotationOf(item, now);
  return !hasExpired(item, now) && (!rotation || rotation.copiedAt === null);
};

export function KeyTable({
  state,
  keys,
  read,
  spent,
  example,
  onDisable,
}: {
  state: DemoState;
  keys: readonly ApiKey[];
  read: (key: ApiKey) => ReturnType<typeof describe>;
  /** Credits in the last 24 hours, by key. */
  spent: ReadonlyMap<string, number>;
  /** Set when these aren't the visitor's own keys. */
  example?: ListExampleId;
  /** Left out for people who can't change keys. */
  onDisable?: (key: ApiKey) => void;
}) {
  const { t, to, ago, number } = useText();
  const online = useOnline();
  const team = isTeam(state);
  return (
    <table className="keys">
      <caption className="visually-hidden">{t("API keys")}</caption>
      <thead>
        <tr>
          <th scope="col">{t("Name")}</th>
          <th data-wide scope="col">
            {t("Environment")}
          </th>
          <th scope="col">{t("Status")}</th>
          <th scope="col">{t("Expires")}</th>
          <th scope="col">{t("Last used")}</th>
          <th data-spent scope="col">
            {t("Credits, 24 hours")}
          </th>
          {team && (
            <th data-keeper scope="col">
              {t("Belongs to")}
            </th>
          )}
          <th scope="col">
            <span className="visually-hidden">{t("Actions")}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {keys.map((item) => {
          const shown = read(item);
          const where = environmentName(
            state,
            state.projectId,
            item.environment,
            t,
          );
          const used = item.lastUsedAt && ago(item.lastUsedAt);
          return (
            <tr key={item.id}>
              <th scope="row">
                <a
                  className="key-name"
                  href={`${to(ROUTES.keys)}?${new URLSearchParams({ ...(example && { example }), key: item.id })}`}
                  id={`key-${item.id}`}
                  onClick={(event) => openInPlace(event, { key: item.id })}
                >
                  {item.name}
                </a>
                <span className="key-id">
                  <span>{where}</span> <code>key_…{item.last4}</code>
                </span>
              </th>
              <td data-cell="where">{where}</td>
              <td data-cell="status">
                <Badge plainOnPhones tone={shown.tone}>
                  {shown.label}
                </Badge>
              </td>
              <td data-cell="expires" data-tone={shown.expiryTone}>
                <span className="max-md:hidden">{shown.expiry}</span>
                <small className="max-md:hidden">{shown.detail}</small>
                <small className="md:hidden">{shown.phone}</small>
              </td>
              <td data-cell="used">
                <span className="max-md:hidden">
                  {used ? capitalize(used) : t("Never")}
                </span>
                <small className="md:hidden">
                  {used ? t("Used {time}", { time: used }) : t("Never used")}
                </small>
              </td>
              <td data-cell="spent" data-spent>
                {number(spent.get(item.id) ?? 0)}
              </td>
              {team && (
                <td data-cell="keeper" data-keeper>
                  {keeperOf(state, item)}
                </td>
              )}
              <td data-cell="more">
                {item.disabledAt === null && onDisable && (
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={t("More actions for {name}", {
                        name: item.name,
                      })}
                      className={buttonVariants({ size: "icon" })}
                      data-slot="button"
                      id={`more-${item.id}`}
                    >
                      <Ellipsis aria-hidden size={16} strokeWidth={1.5} />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {canRotate(item) && (
                        <DropdownMenuItem
                          disabled={!online}
                          onClick={() =>
                            setQuery({ key: item.id, rotate: "" }, true)
                          }
                        >
                          <RefreshCw aria-hidden size={16} strokeWidth={1.5} />
                          {t("Rotate")}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem
                        disabled={!online}
                        onClick={() => onDisable(item)}
                        variant="destructive"
                      >
                        <Ban aria-hidden size={16} strokeWidth={1.5} />
                        {t("Disable")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
