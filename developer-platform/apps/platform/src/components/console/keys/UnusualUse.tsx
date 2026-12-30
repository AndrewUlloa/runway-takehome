import { useText } from "@repo/shared/content/text";
import type { ApiKey, Unusual } from "@repo/shared/sim/keys";
import { Button } from "@repo/shared/ui/button";
import type { ReactNode, Ref } from "react";
import { Notice } from "../Notice";

/** A key sends far more than usual. It still works. */
export function UnusualNotice({
  item,
  unusual,
  action,
}: {
  item: ApiKey;
  unusual: Unusual;
  action?: ReactNode;
}) {
  const { t, number } = useText();
  return (
    <Notice
      action={action}
      title={t("Unusual use of {name}", { name: item.name })}
      tone="warning"
    >
      {t(
        "It sent {count} requests in the last hour. It usually sends about {usual}.",
        { count: number(unusual.sent), usual: number(unusual.usual) },
      )}{" "}
      {t("We haven't disabled it, so it still works.")}
    </Notice>
  );
}

/** Asks whose traffic it is, on the key's page. */
export function YourTraffic({
  unusual,
  online,
  onReplace,
  onDisable,
  onExpected,
  titleRef,
}: {
  unusual: Unusual;
  online: boolean;
  onReplace: () => void;
  onDisable: () => void;
  onExpected: () => void;
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const { t } = useText();
  return (
    <section aria-labelledby="your-traffic" className="key-section">
      <div>
        <h2 id="your-traffic" ref={titleRef} tabIndex={-1}>
          {t("Is this traffic yours?")}
        </h2>
        <p className="row-body">
          {t("Most of it came from {app}, which is new for this key.", {
            app: unusual.app,
          })}
        </p>
      </div>
      <div className="traffic-choices">
        <div>
          <h3>{t("No, or I'm not sure")}</h3>
          <p>
            {t(
              "Create a replacement key and switch your app to it. Then disable this one.",
            )}
          </p>
          <div className="key-actions">
            <Button
              blocked={!online}
              onClick={onReplace}
              size="page"
              variant="primary"
            >
              {t("Create a replacement key")}
            </Button>
            <Button
              blocked={!online}
              onClick={onDisable}
              size="page"
              variant="secondary"
            >
              {t("Disable key")}
            </Button>
          </div>
        </div>
        <div>
          <h3>{t("Yes, this is my traffic")}</h3>
          <p>
            {t(
              "The key stays as it is, and we won't warn you about this much traffic again.",
            )}
          </p>
          <div className="key-actions">
            <Button
              blocked={!online}
              onClick={onExpected}
              size="page"
              variant="secondary"
            >
              {t("Mark as expected")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
