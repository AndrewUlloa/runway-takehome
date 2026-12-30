import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { type ApiKey, isReplaced, type Report } from "@repo/shared/sim/keys";
import { may, viewerOf, whoMay } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import type { ReactNode, Ref } from "react";
import { Notice, NoticeActions } from "../Notice";
import { momentOf } from "./words";

/** Someone said that a key may be public. Runway isn't sure, so it still works. */
export function MayBeLeaked({
  item,
  report,
  state,
  now,
  online,
  onRotate,
  onDisable,
  onDismiss,
  review,
  disableId,
  noticeRef,
}: {
  item: ApiKey;
  report: Report;
  state: DemoState;
  now: number;
  online: boolean;
  onRotate?: () => void;
  onDisable?: () => void;
  onDismiss: () => void;
  /** Opens the key's page, once there is a new key to switch to. */
  review?: ReactNode;
  /** For the dialog, which gives the focus back. */
  disableId?: string;
  noticeRef: Ref<HTMLElement>;
}) {
  const text = useText();
  const { t, to, clock, list } = text;
  const { name, rotation } = item;
  const allowed = may(viewerOf(state), "keys");
  const reported = t("{person} reported it at {time}.", {
    person: report.by,
    time: clock(report.at),
  });
  if (rotation && isReplaced(item))
    return (
      <Notice
        action={review}
        ref={noticeRef}
        title={t("The old key of {name} may have leaked", { name })}
        tone="warning"
      >
        {reported}{" "}
        {t("It stops {time}.", { time: momentOf(rotation.until, now, text) })}
        {allowed &&
          rotation.copiedAt !== null &&
          ` ${t("Switch your app to the new key, then disable the old one.")}`}
      </Notice>
    );
  return (
    <Notice
      action={
        allowed && (
          <NoticeActions>
            <Button
              blocked={!online}
              onClick={onDismiss}
              size="page"
              variant="ghost"
            >
              {t("Dismiss")}
            </Button>
            {onDisable && (
              <Button
                blocked={!online}
                id={disableId}
                onClick={onDisable}
                size="page"
                variant="ghost"
              >
                {t("Disable key")}
              </Button>
            )}
            {onRotate && (
              <Button
                blocked={!online}
                onClick={onRotate}
                size="page"
                variant="secondary"
              >
                {t("Rotate key")}
              </Button>
            )}
          </NoticeActions>
        )
      }
      ref={noticeRef}
      title={t("{name} may have leaked", { name })}
      tone="warning"
    >
      {reported}{" "}
      {allowed ? (
        t(
          "The key still works. Rotate it to stay online, or disable it to stop all use now.",
        )
      ) : (
        <>
          {t("The key still works. {people} can rotate or disable it.", {
            people: list(whoMay(state, "keys").map((person) => person.name)),
          })}{" "}
          <a
            className="font-medium underline underline-offset-2"
            href={`${to(ROUTES.approvals)}?ask=role`}
          >
            {t("Ask for another role")}
          </a>
        </>
      )}
    </Notice>
  );
}

/** After "Dismiss", with a way back. */
export function FalseAlarm({
  name,
  online,
  onUndo,
  noticeRef,
}: {
  name: string;
  online: boolean;
  onUndo: () => void;
  noticeRef: Ref<HTMLElement>;
}) {
  const { t } = useText();
  return (
    <Notice
      action={
        <Button
          blocked={!online}
          onClick={onUndo}
          size="page"
          variant="secondary"
        >
          {t("Undo")}
        </Button>
      }
      ref={noticeRef}
      title={t("Marked as a false alarm")}
      tone="success"
    >
      {t("{name} still works, and nothing else changed.", { name })}
    </Notice>
  );
}
