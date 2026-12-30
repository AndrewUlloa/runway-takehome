import { useText } from "@repo/shared/content/text";
import type { KeyActivity } from "@repo/shared/sim/key-activity";
import { type ApiKey, isUnusual } from "@repo/shared/sim/keys";
import { viewerOf } from "@repo/shared/sim/organization";
import { changeKey, disableOld, rotationOf } from "@repo/shared/sim/rotation";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import type { ReactNode } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Facts } from "../Facts";
import { Failure } from "../settings/use-save";
import { useAnswer } from "./use-answer";

/** Disables a key, or only the old one after a rotation. */
export function DisableDialog({
  item,
  old = false,
  now,
  activity,
  open,
  onClose,
  onDone,
  onRotate,
  onReplace,
  returnTo,
  update,
}: {
  item: ApiKey;
  old?: boolean;
  now: number;
  activity: KeyActivity;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  /** Left out when the key can't be rotated. */
  onRotate?: () => void;
  onReplace?: () => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}) {
  const { t, ago, count, number } = useText();
  const online = useOnline();
  const { busy, problem, failure, send } = useAnswer();
  const { id, name, last4 } = item;
  const { spent, running } = activity;
  const { lastUsedAt } = old ? activity.old : activity;
  const disable = () =>
    send(() => {
      update((state) =>
        changeKey(state, id, (key) =>
          old
            ? disableOld(key)
            : {
                ...key,
                disabledAt: Date.now(),
                disabledBy: viewerOf(state).name,
              },
        ),
      );
      onDone();
    });
  const used = lastUsedAt
    ? t("Something used it {time}.", { time: ago(lastUsedAt) })
    : t("Nothing has used this key yet.");
  const link = (label: string, onClick: () => void) => (
    <button
      className="cursor-pointer font-medium underline underline-offset-2"
      disabled={busy}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
  const unusual = !old && isUnusual(item);
  const after: ReactNode = old ? (
    t("The new key, ending in {last4}, keeps working.", { last4 })
  ) : rotationOf(item, now) ? (
    t("Its new key and its old key both stop.")
  ) : unusual && onReplace ? (
    <>
      {t("If your app still uses this key, switch it to a new one first.")}{" "}
      {link(t("Create a replacement key"), onReplace)}
    </>
  ) : onRotate && lastUsedAt ? (
    <>
      {t("To avoid downtime, switch your app to a new key first.")}{" "}
      {link(t("Rotate key"), onRotate)}
    </>
  ) : null;
  const action = old ? t("Disable old key") : t("Disable key");

  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            data-autofocus
            onClick={onClose}
            size="lg"
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            blocked={!online}
            busy={busy}
            onClick={disable}
            size="lg"
            variant="danger"
          >
            {busy ? t("Disabling key…") : problem ? t("Try again") : action}
          </Button>
        </>
      }
      description={
        unusual
          ? t(
              "Every request that uses it will fail right away with a 401 error, including your own app's. You can't turn it back on.",
            )
          : `${used} ${t("Requests that use it will fail right away with a 401 error. You can't turn it back on.")}`
      }
      keepOpenOutside={busy}
      locked={busy}
      offline={!online}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
      size="small"
      status={busy ? t("Disabling key…") : ""}
      title={old ? t("Disable the old key?") : t("Disable {name}?", { name })}
    >
      {problem ? (
        <Failure ref={failure} title={t("The key wasn't disabled")}>
          {t("The connection dropped. {name} still works.", { name })}
        </Failure>
      ) : (
        <>
          {!old && lastUsedAt > 0 && (
            <Facts
              rows={[
                [t("Credits, last 24 hours"), number(spent)],
                [
                  t("Tasks still running"),
                  running > 0
                    ? count(
                        running,
                        "{count}, and it will finish",
                        "{count}, and they will finish",
                      )
                    : t("None running"),
                ],
              ]}
            />
          )}
          {after && <p>{after}</p>}
        </>
      )}
    </Dialog>
  );
}
