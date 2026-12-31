import { useText } from "@repo/shared/content/text";
import type { KeyActivity } from "@repo/shared/sim/key-activity";
import { type ApiKey, isUnusual } from "@repo/shared/sim/keys";
import { viewerOf } from "@repo/shared/sim/organization";
import { changeKey, disableOld, rotationOf } from "@repo/shared/sim/rotation";
import { Badge } from "@repo/shared/ui/badge";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { type ReactNode, useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Facts } from "../Facts";
import type { Tone } from "../Notice";
import { Failure } from "../settings/use-save";
import { type Problem, useAnswer } from "./use-answer";
import { usedLongAgo } from "./words";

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
  first,
  shown,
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
  /** What happens to the first try, in an example. */
  first?: Problem;
  /** The key's badge, for when no answer comes. */
  shown?: { tone: Tone; label: string };
  returnTo: () => HTMLElement | null;
  update: Update;
}) {
  const { t, ago, clock, count, number } = useText();
  const online = useOnline();
  const { busy, problem, failure, send } = useAnswer(first);
  const { id, name, last4 } = item;
  const { spent, running } = activity;
  const { lastUsedAt } = old ? activity.old : activity;
  /** When it was tried without an answer. */
  const [asked, setAsked] = useState<number | null>(null);
  const disable = () => {
    send(
      () => {
        update((state) =>
          changeKey(state, id, (key) =>
            old
              ? disableOld(key)
              : {
                  ...key,
                  unanswered: undefined,
                  disabledAt: Date.now(),
                  disabledBy: viewerOf(state).name,
                },
          ),
        );
        onDone();
      },
      () => setAsked(Date.now()),
    );
  };
  const recent = lastUsedAt > 0 && !usedLongAgo(lastUsedAt);
  const quiet = lastUsedAt
    ? t("Nothing has used it in the past 30 days.")
    : t("Nothing has used this key yet.");
  const used = recent
    ? t("Something used it {time}.", { time: ago(lastUsedAt) })
    : quiet;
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
  ) : onRotate && recent ? (
    <>
      {t("To avoid downtime, switch your app to a new key first.")}{" "}
      {link(t("Rotate key"), onRotate)}
    </>
  ) : null;
  const action = old ? t("Disable old key") : t("Disable key");

  const close = () => {
    // The page keeps saying so after this closes.
    if (asked)
      update((state) =>
        changeKey(state, id, (key) => ({ ...key, unanswered: asked })),
      );
    onClose();
  };

  const unsure = t("We don't know if the key was disabled");
  if (asked)
    return (
      <Dialog
        actions={
          <>
            <Button
              blocked={busy}
              onClick={close}
              size="lg"
              variant="secondary"
            >
              {t("Close")}
            </Button>
            <Button
              blocked={!online}
              busy={busy}
              busyLabel={t("Disabling key…")}
              data-autofocus
              onClick={disable}
              size="lg"
              variant="primary"
            >
              {t("Try again")}
            </Button>
          </>
        }
        description={`${t("We waited 30 seconds and got no answer.")} ${t("{name} may still work.", { name })}`}
        keepOpenOutside={busy}
        locked={busy}
        offline={!online}
        onClose={close}
        open={open}
        returnTo={returnTo}
        size="small"
        // The dialog changed while it was open, so this reads out its title.
        status={busy ? t("Disabling key…") : unsure}
        title={unsure}
      >
        {shown && (
          <dl className="facts">
            <div>
              <dt>{t("Status at {time}", { time: clock(asked) })}</dt>
              <dd>
                <Badge tone={shown.tone}>{shown.label}</Badge>
              </dd>
            </div>
          </dl>
        )}
        <p>
          {t(
            "Trying again is safe. If the key is already disabled, nothing else changes.",
          )}
        </p>
      </Dialog>
    );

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
            busyLabel={t("Disabling key…")}
            onClick={disable}
            size="lg"
            variant="danger"
          >
            {problem ? t("Try again") : action}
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
          {online
            ? `${t("Something went wrong on our side.")} ${t("{name} still works.", { name })}`
            : t("The connection dropped. {name} still works.", { name })}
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
