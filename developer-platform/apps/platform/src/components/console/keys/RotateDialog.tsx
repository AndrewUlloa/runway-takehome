import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import {
  changeKey,
  HOUR_MS,
  latestExpiry,
  markCopied,
  type OVERLAPS,
  oldKeyUntil,
  rotateKey,
  rotationOf,
} from "@repo/shared/sim/rotation";
import type { DemoState } from "@repo/shared/sim/store";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { Failure } from "../settings/use-save";
import { ExpiryFields, useExpiry } from "./Expiry";
import { Secret } from "./Secret";
import { type Problem, useAnswer } from "./use-answer";
import { momentOf } from "./words";

type Overlap = `${(typeof OVERLAPS)[number]}`;
type Step = "form" | "copy" | "leave" | "unknown";

/** Makes a new key with the same settings, while the old one keeps working. */
export function RotateDialog({
  item,
  state,
  now,
  first,
  open,
  onClose,
  returnTo,
  update,
}: {
  item: ApiKey;
  state: DemoState;
  now: number;
  first?: Problem;
  open: boolean;
  onClose: () => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}) {
  const text = useText();
  const { t, day } = text;
  const online = useOnline();
  // The page changes with the key, but these words are about the one before.
  const [before] = useState(item);
  const { id, name } = before;
  const [step, setStep] = useState<Step>("form");
  const [overlap, setOverlap] = useState<Overlap>("24");
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);
  /** Kept in memory while the dialog is open, and never saved. */
  const [secret, setSecret] = useState("");
  const { busy, problem, failure, send } = useAnswer(first);
  const expiry = useExpiry("90", latestExpiry(state, now));
  const { value } = expiry;

  // Nobody copied the last new key, so the one before it stays in use.
  const again = rotationOf(before, now)?.copiedAt === null;
  const last4 = again ? (before.rotation?.last4 ?? "") : before.last4;
  const until =
    item.rotation && step !== "form"
      ? item.rotation.until
      : oldKeyUntil(before, Number(overlap) * HOUR_MS, now);
  const moment = momentOf(until, now, text);

  const make = () => {
    const made = rotateKey(before, {
      overlap: Number(overlap) * HOUR_MS,
      expiresAt: value ?? null,
    });
    update((current) => changeKey(current, id, () => made.key));
    return made.secret;
  };
  const submit = () => {
    if (busy || !online) return;
    setTried(true);
    if (value === undefined) {
      document.getElementById("key-date")?.focus();
      return;
    }
    send(
      () => {
        setSecret(make());
        setStep("copy");
      },
      () => {
        make();
        setStep("unknown");
      },
    );
  };
  const close = () => {
    if (busy) return;
    if (step === "leave") setStep("copy");
    else if (step === "copy" && !copied) setStep("leave");
    else onClose();
  };
  const onCopied = () => {
    setCopied(true);
    update((current) => changeKey(current, id, (key) => markCopied(key)));
  };

  const steps: Record<Step, () => DialogStep> = {
    form: () => ({
      title: t("Rotate {name}", { name }),
      description: t(
        "You get a new key with the same settings. The old one keeps working for a while, so you can switch without downtime.",
      ),
      pinned: true,
      status: busy ? t("Creating new key…") : "",
      actions: (
        <>
          <Button blocked={busy} onClick={close} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            form="rotate-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy
              ? t("Creating new key…")
              : problem
                ? t("Try again")
                : t("Create new key")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="rotate-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          {problem === "failed" && (
            <Failure ref={failure} title={t("The new key wasn't created")}>
              {`${t("Something went wrong on our side.")} ${t("{name} still works as before.", { name })}`}
            </Failure>
          )}
          {again ? (
            <Alert title={t("This replaces the key nobody copied")} tone="info">
              {t("The key your app uses, ending in {last4}, stops {time}.", {
                last4,
                time: moment,
              })}
            </Alert>
          ) : (
            <Choices
              disabled={busy}
              hint={`${t("It stops {time}.", { time: moment })} ${t("You can change this later.")}`}
              label={t("Keep the old key working for")}
              onChange={setOverlap}
              options={[
                { value: "1", label: t("1 hour") },
                { value: "24", label: t("24 hours") },
                { value: "72", label: t("3 days") },
                { value: "168", label: t("7 days") },
              ]}
              value={overlap}
            />
          )}
          <ExpiryFields
            busy={busy}
            expiry={expiry}
            hint={
              value
                ? t("On {date}.", { date: day(value, true) })
                : t("It works until you disable it.")
            }
            label={t("The new key expires")}
            tried={tried}
          />
        </form>
      ),
    }),
    copy: () => ({
      title: t("Copy your new key now"),
      description: `${t("This is the only time you'll see the full key.")} ${t("Your old key stops {time}.", { time: moment })}`,
      actions: (
        <Button onClick={close} size="lg" variant="primary">
          {t("Done")}
        </Button>
      ),
      children: (
        <Secret onCopied={onCopied} secret={secret} title={t("New API key")}>
          <Alert
            title={t("Replace it everywhere you use the old key")}
            tone="info"
          >
            {t(
              "After you close this, the key's page shows which requests still use the old one.",
            )}
          </Alert>
        </Secret>
      ),
    }),
    leave: () => ({
      title: t("Close without copying the new key?"),
      description: t("You won't be able to see it again."),
      size: "small",
      actions: (
        <>
          <Button onClick={onClose} size="lg" variant="secondary">
            {t("Close anyway")}
          </Button>
          <Button
            data-autofocus
            onClick={() => setStep("copy")}
            size="lg"
            variant="primary"
          >
            {t("Go back and copy")}
          </Button>
        </>
      ),
      children: (
        <p>
          {t(
            "If you close now, rotate again to replace it with one you can copy.",
          )}{" "}
          {t("The key your app uses, ending in {last4}, stops {time}.", {
            last4,
            time: moment,
          })}
        </p>
      ),
    }),
    unknown: () => ({
      title: t("We don't know if the new key was created"),
      description: t(
        "We waited 30 seconds and got no answer. Your current key still works.",
      ),
      size: "small",
      actions: (
        <Button data-autofocus onClick={onClose} size="lg" variant="primary">
          {t("Check this key")}
        </Button>
      ),
      children: (
        <p>
          {t(
            "If {name} says Rotating, a new key exists, but we can't show it again. Rotate again to replace it with one you can copy.",
            { name },
          )}{" "}
          {t("The key your app uses, ending in {last4}, keeps working.", {
            last4,
          })}
        </p>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy || step !== "form"}
      locked={busy}
      offline={step === "form" && !online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
