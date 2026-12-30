import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import { Button } from "@repo/shared/ui/button";
import { Notice, NoticeActions } from "../Notice";

/** Someone said that a key may be public. Runway isn't sure, so it still works. */
export function MayBeLeaked({
  item,
  report,
  online,
  onRotate,
  onDisable,
  disableId,
}: {
  item: ApiKey;
  report: { by: string; at: number };
  online: boolean;
  /** These are left out for people who can't change keys. */
  onRotate?: () => void;
  onDisable?: () => void;
  /** For the dialog, which gives the focus back. */
  disableId?: string;
}) {
  const { t, clock } = useText();
  return (
    <Notice
      action={
        (onRotate || onDisable) && (
          <NoticeActions>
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
      title={t("{name} may have leaked", { name: item.name })}
      tone="warning"
    >
      {t("{person} reported it at {time}.", {
        person: report.by,
        time: clock(report.at),
      })}{" "}
      {t(
        "The key still works. Rotate it to stay online, or disable it to stop all use now.",
      )}
    </Notice>
  );
}
