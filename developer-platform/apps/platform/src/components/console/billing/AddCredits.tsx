import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import {
  cardOf,
  MINIMUM_DOLLARS as MINIMUM,
  pay as payFor,
  taxOn,
} from "@repo/shared/sim/billing";
import { balance, type DemoState, needsTerms } from "@repo/shared/sim/store";
import { type CardId, purchaseLimit } from "@repo/shared/sim/tiers";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { termsStep } from "../../terms";
import { Offline } from "../Offline";
import { PayWith } from "./PayWith";
import { Totals } from "./Totals";
import {
  declines,
  PAYMENT_MS,
  RECEIPTS_TO,
  totals,
  type Update,
} from "./words";

const AMOUNTS = ["10", "25", "50", "100", "other"] as const;
type Amount = (typeof AMOUNTS)[number];

const USES = [
  { label: "Test image with Gen-4 Image", cost: 5 },
  { label: "5-second video with Gen-4.5", cost: 60 },
];

function amountError(amount: number, text: string, t: Text["t"]) {
  if (text.trim() === "" || amount < MINIMUM) {
    return t("Enter $10 or more.");
  }
  return Number.isInteger(amount) ? "" : t("Enter whole dollars, such as 15.");
}

/** The dialog that adds credits. The payment carries on when it is closed, and
 * `onLate` then says how it ended. */
export function useAddCredits({
  state,
  update,
  onLate,
}: {
  state: DemoState;
  update: Update;
  onLate: (credits: number) => void;
}) {
  const text = useText();
  const { t, to, credits, dollars, monthDay, number } = text;
  const [step, setStep] = useState<"terms" | "form" | "paid" | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [choice, setChoice] = useState<Amount>("10");
  const [other, setOther] = useState("");
  const [chosen, setCard] = useState<CardId | null>(null);
  const card = chosen ?? cardOf(state) ?? "4242";
  const hidden = useRef(false);
  const declined = useRef<HTMLDivElement>(null);
  const online = useOnline();
  const [status, setStatus] = useState<"idle" | "paying" | "declined">("idle");

  const open = () => {
    hidden.current = false;
    setAgreed(false);
    if (!paying) setStatus("idle");
    setStep(needsTerms(state) ? "terms" : "form");
  };

  const paid = balance(state).paid;
  const limit = purchaseLimit(state);
  const amount = choice === "other" ? Number(other) : Number(choice);
  const error = Number.isNaN(amount)
    ? t("Enter whole dollars, such as 15.")
    : amountError(amount, choice === "other" ? other : choice, t);
  const overLimit = !error && amount > limit.left;
  const total = dollars(amount + taxOn(amount));
  const paying = status === "paying";
  const blocked = error !== "" || overLimit;

  const pay = () => {
    setStatus("paying");
    setTimeout(() => {
      if (declines(state, card)) {
        setStatus("declined");
        setStep("form");
        requestAnimationFrame(() => declined.current?.focus());
        return;
      }
      update((current) => payFor(current, amount, { card, now: Date.now() }));
      setStatus("idle");
      if (hidden.current) onLate(paid + amount * 100);
      else setStep("paid");
    }, PAYMENT_MS);
  };

  /** The payment carries on without the dialog. */
  const close = () => {
    hidden.current = true;
    setStep(null);
  };

  const steps: Record<"terms" | "form" | "paid", () => DialogStep> = {
    terms: () =>
      termsStep({
        text,
        title: t("Before your first purchase"),
        agreed,
        setAgreed,
        onAgree: () => setStep("form"),
        onDecline: close,
      }),
    form: () => ({
      title: t("Add credits"),
      saysOffline: true,
      description: t("1 credit costs $0.01. The smallest amount is $10."),
      actions: (
        <>
          <Button
            size="lg"
            blocked={paying}
            onClick={close}
            variant="secondary"
          >
            {t("Cancel")}
          </Button>
          <Button
            size="lg"
            blocked={paying || blocked || !online}
            busy={paying}
            busyLabel={t("Paying {total}…", { total })}
            onClick={pay}
            variant="primary"
          >
            {error ? t("Pay") : t("Pay {total}", { total })}
          </Button>
        </>
      ),
      children: (
        <>
          {status === "declined" && (
            <div className="outline-none" ref={declined} tabIndex={-1}>
              <Alert live title={t("Your card was declined")} tone="danger">
                {t(
                  "You weren't charged. Choose another card, or ask your bank.",
                )}
              </Alert>
            </div>
          )}
          {!paying && (
            <Offline>
              {t("Nothing was charged. Reconnect to pay for your credits.")}
            </Offline>
          )}
          {overLimit && (
            <Alert
              action={
                limit.left >= MINIMUM && (
                  <Button
                    size="lg"
                    onClick={() => {
                      setChoice("other");
                      setOther(String(limit.left));
                    }}
                    variant="secondary"
                  >
                    {t("Change to ${amount}", { amount: number(limit.left) })}
                  </Button>
                )
              }
              live
              title={t("${amount} is more than your limit allows", {
                amount: number(amount),
              })}
              tone="warning"
            >
              {t(
                "Tier {tier} can spend ${cap} in any 30 days, and you've used ${used}.",
                {
                  tier: String(limit.tier),
                  cap: number(limit.cap),
                  used: number(limit.cap - limit.left),
                },
              )}{" "}
              {t(
                limit.left >= MINIMUM
                  ? "Add ${left} or less now, or ${cap} from {date}."
                  : "You can add ${cap} from {date}.",
                {
                  left: number(limit.left),
                  cap: number(limit.cap),
                  date: monthDay(limit.resetsAt),
                },
              )}
            </Alert>
          )}
          {/* The form can't be used during a payment, so what is happening takes
              its place. Above it, it would push the form down. */}
          <div className="grid grid-cols-[minmax(0,1fr)] *:col-start-1 *:row-start-1">
            <div
              className={cn(
                "grid grid-cols-[minmax(0,1fr)] content-start gap-4",
                paying && "invisible",
              )}
            >
              <Choices
                disabled={paying}
                hint={
                  limit.tier === 1
                    ? t(
                        "Buying $50 in total moves you to Tier 2, with higher limits.",
                      )
                    : undefined
                }
                label={t("Amount")}
                onChange={(value) => {
                  setChoice(value);
                  setStatus("idle");
                }}
                options={AMOUNTS.map((value) => ({
                  value,
                  label:
                    value === "other" ? t("Other") : dollars(Number(value), 0),
                }))}
                value={choice}
              />
              {choice === "other" && (
                <Input
                  disabled={paying}
                  error={other ? error : ""}
                  hint={
                    error ||
                    t("That buys {credits}.", {
                      credits: credits(amount * 100),
                    })
                  }
                  id="other"
                  inputMode="numeric"
                  label={t("Other amount in dollars")}
                  onChange={(event) => setOther(event.target.value)}
                  value={other}
                />
              )}
              <PayWith
                disabled={paying}
                onChange={(next) => {
                  setCard(next);
                  setStatus("idle");
                }}
                state={state}
                value={card}
              />
            </div>
            {paying && (
              <div>
                <Alert title={t("Taking your payment")} tone="info">
                  {t(
                    "You can close this and the payment still goes through. It's simulated, so no money moves.",
                  )}
                </Alert>
              </div>
            )}
          </div>
          {!error && <Totals rows={totals(amount, t("Total today"), text)} />}
        </>
      ),
    }),
    paid: () => ({
      title: t("You have {credits}", { credits: credits(paid) }),
      description: t("In the real product, a receipt goes to {email}.", {
        email: RECEIPTS_TO,
      }),
      size: "small",
      actions: state.keys.length ? (
        <>
          <ButtonLink size="lg" variant="secondary" href={to(ROUTES.keys)}>
            {t("Back to API keys")}
          </ButtonLink>
          <ButtonLink size="lg" variant="primary" href={to(ROUTES.playground)}>
            {t("Make a test image")}
          </ButtonLink>
        </>
      ) : (
        <ButtonLink
          size="lg"
          variant="primary"
          href={`${to(ROUTES.keys)}?create`}
        >
          {t("Create an API key")}
        </ButtonLink>
      ),
      children: (
        <Totals
          rows={USES.map(({ label, cost }) => [t(label), credits(cost)])}
        />
      ),
    }),
  };

  return {
    open,
    dialog: (
      <Dialog
        {...steps[step ?? "form"]()}
        onClose={close}
        open={step !== null}
        returnTo={() => document.getElementById("add-credits")}
        status={paying ? t("Taking your payment") : ""}
      />
    ),
  };
}
