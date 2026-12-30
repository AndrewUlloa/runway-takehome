import { useText } from "@repo/shared/content/text";
import { type Capped, setCap } from "@repo/shared/sim/limits";
import { Button } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { Hint, Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import type { Update } from "../billing/words";
import { MAX_CAP_LENGTH, readCap } from "../settings/cap";
import { Failure, useSave } from "../settings/use-save";

/** What a new cap did, for the message at the top of the page. */
export interface CapNews {
  kind: "cap";
  capped: Capped;
  /** Null when it was removed. */
  cap: number | null;
}

/** Sets, changes or removes the monthly cap of a project or a key. */
export function CapDialog({
  capped,
  now,
  open,
  onClose,
  onDone,
  returnTo,
  update,
}: {
  capped: Capped;
  now: number;
  open: boolean;
  onClose: () => void;
  onDone: (news: CapNews) => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}) {
  const { t, number, credits, month, monthDay } = useText();
  const online = useOnline();
  const { name, keyId, use } = capped;
  const { cap, used, stoppedAt, resetsAt } = use;
  const [draft, setDraft] = useState(cap === null ? "" : number(cap));
  const [tried, setTried] = useState(false);
  const [removing, setRemoving] = useState(false);
  const { busy, failed, failure, save } = useSave();

  const typed = readCap(draft);
  const valid = typeof typed === "number";
  const stops = valid && (typed === 0 || typed <= used);
  const example = { example: number(60_000) };
  const effect =
    !valid || typed === cap
      ? ""
      : stops
        ? t("If you save {cap}, new requests fail right away, until {date}.", {
            cap: number(typed),
            date: monthDay(resetsAt),
          })
        : stoppedAt !== null
          ? t("With {cap}, requests work again right away.", {
              cap: number(typed),
            })
          : "";

  const change = (next: number | null) => {
    setRemoving(next === null);
    save(() => {
      update((state) => setCap(state, capped, next));
      onDone({ kind: "cap", capped, cap: next });
    });
  };
  const submit = () => {
    if (busy || !online) return;
    setTried(true);
    if (!valid) document.getElementById("cap")?.focus();
    else if (typed === cap) onClose();
    else change(typed);
  };

  const removal = busy && removing;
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
            busy={busy && !removing}
            form="cap-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy && !removing
              ? t("Saving…")
              : failed && !removing
                ? t("Try again")
                : stops && typed !== cap
                  ? t("Save and stop requests")
                  : t("Save cap")}
          </Button>
        </>
      }
      description={
        keyId
          ? t("A cap is the most credits this key can use in a calendar month.")
          : t(
              "A cap is the most credits this project can use in a calendar month.",
            )
      }
      locked={busy}
      offline={!online}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
      status={busy ? (removing ? t("Removing…") : t("Saving…")) : ""}
      title={
        cap === null
          ? t("Set a cap for {name}", { name })
          : t("Change the cap for {name}", { name })
      }
    >
      <form
        className="form"
        id="cap-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("The cap wasn't saved")}>
            {cap === null
              ? t("The connection dropped, so there is still no cap.")
              : t("The connection dropped, so the cap is still {credits}.", {
                  credits: credits(cap),
                })}
          </Failure>
        )}
        <Input
          data-autofocus
          error={
            tried && !valid
              ? t(
                  "Enter a whole number of credits, such as {example}.",
                  example,
                )
              : ""
          }
          hint={`${t("It used {count} in {month}.", { count: number(used), month: month(now) })} ${effect}`.trim()}
          id="cap"
          inputMode="numeric"
          label={t("Credits a month")}
          maxLength={MAX_CAP_LENGTH}
          onBlur={() => valid && setDraft(number(typed))}
          onChange={(event) => {
            setDraft(event.target.value);
            setTried(false);
          }}
          readOnly={busy}
          value={draft}
        />
        {cap !== null && (
          <div className="form-end">
            <Hint>
              {keyId
                ? t("Without a cap, this key can use all your credits.")
                : t("Without a cap, this project can use all your credits.")}
            </Hint>
            <Button
              blocked={busy || !online}
              busy={removal}
              onClick={() => change(null)}
              size="page"
              variant="secondary"
            >
              {removal ? t("Removing…") : t("Remove cap")}
            </Button>
          </div>
        )}
      </form>
    </Dialog>
  );
}
