import { useText } from "@repo/shared/content/text";
import { type ApiKey, DAY_MS } from "@repo/shared/sim/keys";
import { organizationOf } from "@repo/shared/sim/organization";
import { changeKey, latestExpiry } from "@repo/shared/sim/rotation";
import type { DemoState } from "@repo/shared/sim/store";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Failure } from "../settings/use-save";
import { ExpiryFields, useExpiry } from "./Expiry";
import { type Problem, useAnswer } from "./use-answer";
import { remindersFor } from "./words";

interface Props {
  item: ApiKey;
  state: DemoState;
  now: number;
  first?: Problem;
  open: boolean;
  onClose: () => void;
  onDone: () => void;
  onRotate: () => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}

/** Changes when a key expires. The key itself stays the same. */
export function ExpiryDialog(props: Props) {
  const { item, state } = props;
  const latest = latestExpiry(state, item.createdAt);
  const longest =
    latest !== null &&
    item.expiresAt !== null &&
    latest - item.expiresAt < DAY_MS;
  return longest ? (
    <Longest {...props} latest={latest} />
  ) : (
    <Change {...props} latest={latest} />
  );
}

/** The organization's rule doesn't leave any more time. */
function Longest({
  item,
  state,
  latest,
  open,
  onClose,
  onRotate,
  returnTo,
}: Props & { latest: number }) {
  const { t, day } = useText();
  const { name, rules } = organizationOf(state);
  const days = String(rules.days);
  return (
    <Dialog
      actions={
        <>
          <Button onClick={onClose} size="lg" variant="secondary">
            {t("Close")}
          </Button>
          <Button onClick={onRotate} size="lg" variant="primary">
            {t("Rotate key")}
          </Button>
        </>
      }
      description={t(
        "{organization} lets a key last {days} days at most. {name} reaches that on {date}.",
        { organization: name, days, name: item.name, date: day(latest, true) },
      )}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
      size="small"
      title={t("This key can't last longer")}
    >
      <p>
        {t("Rotate it to get a new key that lasts up to {days} days.", {
          days,
        })}{" "}
        {t("An owner or admin can change the rule in Security.")}
      </p>
    </Dialog>
  );
}

function Change({
  item,
  latest,
  now,
  first,
  open,
  onClose,
  onDone,
  returnTo,
  update,
}: Props & { latest: number | null }) {
  const text = useText();
  const { t, day, sinceDay } = text;
  const online = useOnline();
  const [tried, setTried] = useState(false);
  const { busy, problem, failure, send } = useAnswer(first);
  const expiry = useExpiry(item.expiresAt === null ? "90" : "never", latest);
  const { value } = expiry;
  const { name, expiresAt } = item;

  const submit = () => {
    if (busy || !online) return;
    setTried(true);
    if (value === undefined) document.getElementById("key-date")?.focus();
    else
      send(() => {
        update((state) =>
          changeKey(state, item.id, (key) => ({ ...key, expiresAt: value })),
        );
        onDone();
      });
  };

  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={busy}
            onClick={onClose}
            size="lg"
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={t("Saving…")}
            form="expiry-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {problem ? t("Try again") : t("Save expiry")}
          </Button>
        </>
      }
      description={
        expiresAt === null
          ? t("It works until you disable it.")
          : t("It stops working on {date}, {time}.", {
              date: day(expiresAt, true),
              time: sinceDay(expiresAt),
            })
      }
      keepOpenOutside={busy}
      locked={busy}
      offline={!online}
      onClose={onClose}
      open={open}
      pinned={expiry.choice === "date"}
      returnTo={returnTo}
      status={busy ? t("Saving…") : ""}
      title={t("Change when {name} expires", { name })}
    >
      <form
        className="form"
        id="expiry-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {problem === "failed" && (
          <Failure ref={failure} title={t("The date wasn't changed")}>
            {`${t("Something went wrong on our side.")} ${
              expiresAt === null
                ? t("{name} still has no expiry.", { name })
                : t("{name} still expires on {date}.", {
                    name,
                    date: day(expiresAt, true),
                  })
            }`}
          </Failure>
        )}
        {problem === "unknown" && (
          <Failure
            ref={failure}
            title={t("We don't know if the date was changed")}
            tone="warning"
          >
            {t(
              "We waited 30 seconds and got no answer. The key still works, and trying again is safe.",
            )}
          </Failure>
        )}
        <ExpiryFields
          busy={busy}
          expiry={expiry}
          hint={
            value === null
              ? t("It works until you disable it.")
              : value
                ? `${t("It stops working on {date}.", { date: day(value, true) })} ${remindersFor(value, now, text)}`.trim()
                : ""
          }
          label={t("New expiry")}
          pastNote={t("To stop the key today, disable it.")}
          tried={tried}
        />
      </form>
    </Dialog>
  );
}
