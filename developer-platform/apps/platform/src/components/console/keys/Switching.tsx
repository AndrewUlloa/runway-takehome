import { capitalize } from "@repo/shared/content/format";
import { useText } from "@repo/shared/content/text";
import type { KeyActivity, KeyExample } from "@repo/shared/sim/key-activity";
import type { ApiKey, Rotation } from "@repo/shared/sim/keys";
import { Button } from "@repo/shared/ui/button";
import type { Ref, RefObject } from "react";
import { Failure } from "../settings/use-save";
import { lastUsed } from "./words";

/** Shows which of the two keys an app still uses, after a rotation. */
export function Switching({
  item,
  rotation,
  activity: { old, fresh },
  from,
  busy,
  problem,
  problemRef,
  reported,
  blocked,
  onLonger,
  onDisable,
  onRotate,
  titleRef,
}: {
  item: ApiKey;
  rotation: Rotation;
  activity: KeyActivity;
  from?: KeyExample["from"];
  /** The old key is getting more time, or it didn't work. */
  busy: boolean;
  problem: boolean;
  problemRef: RefObject<HTMLDivElement | null>;
  /** The old key may have leaked, so stopping it comes first. */
  reported: boolean;
  blocked: boolean;
  /** These are left out when the person or the key can't have them. */
  onLonger?: () => void;
  onDisable?: () => void;
  onRotate?: () => void;
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const text = useText();
  const { t, number } = text;
  const lost = rotation.copiedAt === null;
  const rows = [
    {
      name: t("New key, ending in {last4}", { last4: item.last4 }),
      short: t("New …{last4}", { last4: item.last4 }),
      ...fresh,
    },
    {
      name: t("Old key, ending in {last4}", { last4: rotation.last4 }),
      short: t("Old …{last4}", { last4: rotation.last4 }),
      ...old,
    },
  ];
  const longer = onLonger && (
    <Button
      key="longer"
      blocked={blocked}
      busy={busy}
      busyLabel={t("Saving…")}
      onClick={onLonger}
      size="lg"
      variant={onRotate || reported ? "secondary" : "primary"}
    >
      {t("Keep the old key 24 hours longer")}
    </Button>
  );
  const disable = onDisable && (
    <Button
      key="disable"
      blocked={blocked || busy}
      onClick={onDisable}
      size="lg"
      variant={(onLonger && !reported) || onRotate ? "secondary" : "primary"}
    >
      {t("Disable old key")}
    </Button>
  );
  return (
    <section aria-labelledby="key-switch" className="key-section">
      <div>
        <h2 id="key-switch" ref={titleRef} tabIndex={-1}>
          {t("Switch to the new key")}
        </h2>
        <p className="row-body">
          {lost
            ? t(
                "Nobody copied the new key, and we can't show it again. Rotate again to replace it with one you can copy.",
              )
            : from && old.hour > 0
              ? t(
                  "All {count} requests on the old key came from the {app}, version {version}.",
                  { count: number(old.hour), ...from },
                )
              : t("Both keys work until the old one stops.")}
        </p>
      </div>
      <table aria-labelledby="key-switch" className="figures">
        <thead>
          <tr>
            <th scope="col">{t("Key")}</th>
            <th scope="col">{t("Last used")}</th>
            <th data-number scope="col">
              <span className="max-md:hidden">{t("Requests, last hour")}</span>
              <span className="md:hidden">{t("Last hour")}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ name, short, lastUsedAt, hour }) => (
            <tr key={name}>
              <th scope="row">
                <span className="max-md:hidden">{name}</span>
                <span className="md:hidden">{short}</span>
              </th>
              <td>{lastUsed(lastUsedAt, text)}</td>
              <td data-number>{number(hour)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {problem && (
        <Failure ref={problemRef} title={t("The old key has no extra time")}>
          {t("The connection dropped. It still stops at the same time.")}
        </Failure>
      )}
      {(onLonger || onDisable || onRotate) && (
        <div className="key-actions">
          {onRotate && (
            <Button
              blocked={blocked}
              onClick={onRotate}
              size="lg"
              variant="primary"
            >
              {t("Rotate again")}
            </Button>
          )}
          {reported ? [disable, longer] : [longer, disable]}
        </div>
      )}
    </section>
  );
}
