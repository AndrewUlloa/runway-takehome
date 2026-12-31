import { useText } from "@repo/shared/content/text";
import {
  type Autobilling,
  cardOf,
  changeBilling,
  failuresOf,
  MINIMUM_DOLLARS,
  nextAmount,
  pay,
  taxOn,
} from "@repo/shared/sim/billing";
import type { DemoState } from "@repo/shared/sim/store";
import { type CardId, purchaseLimit } from "@repo/shared/sim/tiers";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { DIALOG_TERMS, Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { NewCardFields, PayWith } from "./PayWith";
import { Totals } from "./Totals";
import {
  autobillingTerms,
  cardName,
  declines,
  PAYMENT_MS,
  totals,
  type Update,
} from "./words";

export type PayNews =
  | { kind: "restored"; added: number; tier: number | null }
  | { kind: "card"; card: CardId };

interface Props {
  state: DemoState;
  update: Update;
  /** Pays now to start autobilling again. Without it, only the card changes. */
  restart: Autobilling | null;
  /** Starts on the form for another card. */
  adding: boolean;
  now: number;
  open: boolean;
  onClose: () => void;
  onDone: (news: PayNews) => void;
  returnTo: () => HTMLElement | null;
}

/** Changes the card, or pays and starts autobilling again. */
export function PayDialog({
  state,
  update,
  restart,
  adding,
  now,
  open,
  onClose,
  onDone,
  returnTo,
}: Props) {
  const text = useText();
  const { t, count, dollars, monthDay } = text;
  const online = useOnline();
  const [step, setStep] = useState<"pay" | "card">(adding ? "card" : "pay");
  const [card, setCard] = useState<CardId>(cardOf(state) ?? "4242");
  const [paying, setPaying] = useState(false);
  const [declined, setDeclined] = useState(false);
  const { busy: saving, failed, failure, save } = useSave();
  const busy = paying || saving;

  const limit = purchaseLimit(state, now);
  const amount = restart ? nextAmount(restart, state, now) : 0;
  const short = restart !== null && amount < MINIMUM_DOLLARS;
  const total = dollars(amount + taxOn(amount));
  const failures = failuresOf(state).length;
  const stopped = failures >= 3;

  const submit = () => {
    if (busy || short || !online) return;
    if (!restart)
      return save(() => {
        update((current) => changeBilling(current, { card }));
        onDone({ kind: "card", card });
      });
    setDeclined(false);
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      if (declines(state, card)) {
        setDeclined(true);
        requestAnimationFrame(() => document.getElementById("card")?.focus());
        return;
      }
      const at = Date.now();
      const change = (current: DemoState) =>
        pay(current, amount, { card, now: at });
      const { tier } = purchaseLimit(change(state), at);
      update(change);
      onDone({
        kind: "restored",
        added: amount * 100,
        tier: tier > limit.tier ? tier : null,
      });
    }, PAYMENT_MS);
  };

  const steps: Record<typeof step, () => DialogStep> = {
    pay: () => ({
      title: restart ? t("Pay and restart autobilling") : t("Change card"),
      description: restart
        ? `${t("We charge your card now.")} ${t("If it works, autobilling starts again with the same settings.")}`
        : t("This card pays for credits you add, and for autobilling."),
      pinned: true,
      locked: busy,
      status: paying ? t("Taking your payment") : saving ? t("Saving…") : "",
      terms: restart ? autobillingTerms(restart, text, true) : undefined,
      actions: (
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
            aria-describedby={restart ? DIALOG_TERMS : undefined}
            blocked={busy || short || !online}
            busy={busy}
            busyLabel={
              paying || (restart && !saving)
                ? t("Paying {total}…", { total })
                : t("Saving…")
            }
            onClick={submit}
            size="lg"
            variant="primary"
          >
            {declined || failed
              ? t("Try again")
              : restart
                ? t("Pay {total}", { total })
                : t("Save card")}
          </Button>
        </>
      ),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("Your card wasn't changed")}>
              {t("The connection dropped.")}
            </Failure>
          )}
          {declined && (
            <Alert
              live
              title={t("{card} was declined", { card: cardName(card, text) })}
              tone="danger"
            >
              {stopped
                ? t("You weren't charged, and autobilling is still off.")
                : t("You weren't charged.")}{" "}
              {t("Use another card, or ask your bank about this payment.")}
            </Alert>
          )}
          {short && limit.next && (
            <Alert title={t("You've reached your buying limit")} tone="warning">
              {t("More frees up on {date}.", { date: monthDay(limit.next.at) })}
            </Alert>
          )}
          <PayWith
            autoFocus
            disabled={busy}
            hint={
              failures > 0 && card === cardOf(state) && !declined
                ? `${count(failures, "This card failed {count} time.", "This card failed {count} times.")} ${state.billing.added ? "" : t("Choose Add a card to use another one.")}`
                : undefined
            }
            onAdd={() => setStep("card")}
            onChange={(id) => {
              setCard(id);
              setDeclined(false);
            }}
            state={state}
            value={card}
          />
          {restart && !short && (
            <Totals rows={totals(amount, t("Total today"), text)} />
          )}
        </>
      ),
    }),
    card: () => ({
      title: t("Add a card"),
      description: `${restart ? t("We'll use it for this payment and for autobilling.") : t("This card pays for credits you add, and for autobilling.")} ${t("Your old card stays saved.")}`,
      actions: (
        <>
          <Button onClick={() => setStep("pay")} size="lg" variant="secondary">
            {t("Back")}
          </Button>
          <Button
            data-autofocus
            onClick={() => {
              update((current) => changeBilling(current, { added: true }));
              setCard("8210");
              setDeclined(false);
              setStep("pay");
            }}
            size="lg"
            variant="primary"
          >
            {t("Use this card")}
          </Button>
        </>
      ),
      children: <NewCardFields />,
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      offline={!online}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
    />
  );
}
