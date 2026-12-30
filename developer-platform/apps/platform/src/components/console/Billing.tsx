"use client";

import { keepHyphens } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import {
  balance,
  type DemoState,
  MINIMUM_PURCHASE_CREDITS,
  needsTerms,
  purchaseLimit,
  SAMPLE_EMAIL,
} from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Input } from "@repo/shared/ui/field";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import { Offline } from "./Offline";
import { takeFlag, useAccount } from "./use-account";

const MINIMUM = MINIMUM_PURCHASE_CREDITS / 100;
const TAX_RATE = 0.08875;
const PAYMENT_MS = 1400;

const AMOUNTS = ["10", "25", "50", "100", "other"] as const;
type Amount = (typeof AMOUNTS)[number];

/** Sample cards. Nobody can enter a real one. */
const CARDS = [
  { value: "4242", label: "Visa ending in 4242" },
  { value: "0002", label: "Visa ending in 0002 (gets declined)" },
];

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

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="amounts">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const Billing = localized(function Billing() {
  const state = useAccount();
  return state && <BillingPage state={state} />;
});

function BillingPage({ state }: { state: DemoState }) {
  const text = useText();
  const { t, to, credits, dollars, monthDay, number } = text;
  const [step, setStep] = useState<"terms" | "form" | "paid" | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [choice, setChoice] = useState<Amount>("10");
  const [other, setOther] = useState("");
  const [card, setCard] = useState(CARDS[0].value);
  /** Said on the page when a payment ends after the dialog was closed. */
  const [news, setNews] = useState("");
  const hidden = useRef(false);
  const declined = useRef<HTMLDivElement>(null);
  const online = useOnline();
  const [status, setStatus] = useState<"idle" | "paying" | "declined">("idle");

  const open = () => {
    hidden.current = false;
    setNews("");
    setAgreed(false);
    if (!paying) setStatus("idle");
    setStep(needsTerms(state) ? "terms" : "form");
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    if (takeFlag("add")) open();
  }, []);

  const paid = balance(state).paid;
  const limit = purchaseLimit(state);
  const amount = choice === "other" ? Number(other) : Number(choice);
  const error = Number.isNaN(amount)
    ? t("Enter whole dollars, such as 15.")
    : amountError(amount, choice === "other" ? other : choice, t);
  const overLimit = !error && amount > limit.left;
  const tax = Math.round(amount * TAX_RATE * 100) / 100;
  const total = dollars(amount + tax);
  const paying = status === "paying";
  const blocked = error !== "" || overLimit;

  const pay = () => {
    setStatus("paying");
    setTimeout(() => {
      if (card !== CARDS[0].value) {
        setStatus("declined");
        setStep("form");
        requestAnimationFrame(() => declined.current?.focus());
        return;
      }
      updateDemo((current) => ({
        ...current,
        purchasedCredits: current.purchasedCredits + amount * 100,
        lastPurchaseAt: Date.now(),
      }));
      setStatus("idle");
      if (hidden.current) {
        setNews(
          t("Payment complete. You now have {credits}.", {
            credits: credits(paid + amount * 100),
          }),
        );
      } else setStep("paid");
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
            onClick={pay}
            variant="primary"
          >
            {paying
              ? t("Paying {total}…", { total })
              : error
                ? t("Pay")
                : t("Pay {total}", { total })}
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
          {paying && (
            <Alert title={t("Taking your payment")} tone="info">
              {t(
                "You can close this and the payment still goes through. It's simulated, so no money moves.",
              )}
            </Alert>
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
              label: value === "other" ? t("Other") : dollars(Number(value), 0),
            }))}
            value={choice}
          />
          {choice === "other" && (
            <Input
              disabled={paying}
              error={other ? error : ""}
              hint={
                error ||
                t("That buys {credits}.", { credits: credits(amount * 100) })
              }
              id="other"
              inputMode="numeric"
              label={t("Other amount in dollars")}
              onChange={(event) => setOther(event.target.value)}
              value={other}
            />
          )}
          <Field
            hint={t("Sample cards. Nothing is charged.")}
            id="card"
            label={t("Pay with")}
          >
            <OptionSelect
              aria-describedby="card-hint"
              disabled={paying}
              id="card"
              onChange={(next) => {
                setCard(next);
                setStatus("idle");
              }}
              options={CARDS.map(({ value, label }) => ({
                value,
                label: t(label),
              }))}
              value={card}
              variant="field"
            />
          </Field>
          {!error && (
            <Rows
              rows={[
                [credits(amount * 100), dollars(amount)],
                [t("Sales tax (8.875%)"), dollars(tax)],
                [t("Total today"), total],
              ]}
            />
          )}
        </>
      ),
    }),
    paid: () => ({
      title: t("You have {credits}", { credits: credits(paid) }),
      description: t("In the real product, a receipt goes to {email}.", {
        email: SAMPLE_EMAIL,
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
        <Rows rows={USES.map(({ label, cost }) => [t(label), credits(cost)])} />
      ),
    }),
  };

  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Billing")}</h1>
          <p>{t("Credits pay for everything you generate with the API.")}</p>
        </div>
      </div>
      <div role="status">
        {news && (
          <Alert title={news} tone="success">
            {t("The payment finished after you closed it.")}
          </Alert>
        )}
      </div>
      <section aria-labelledby="balance" className="empty">
        <h2 id="balance">
          {paid
            ? t("You have {credits}", { credits: credits(paid) })
            : t("You have no credits yet")}
        </h2>
        <p>
          {keepHyphens(
            paid
              ? t(
                  "That's worth {amount}. A 5-second video with Gen-4.5 uses 60 credits.",
                  { amount: dollars(paid / 100) },
                )
              : t(
                  "The smallest amount is $10, which buys 1,000 credits. A 5-second video with Gen-4.5 uses 60.",
                ),
          )}
        </p>
        <Button size="lg" id="add-credits" onClick={open} variant="primary">
          {t("Add credits")}
        </Button>
      </section>
      <p className="text-text-secondary">
        {t("Some organizations pay by contract.")}{" "}
        <a href={to(ROUTES.contract)}>{t("See an example")}</a>
      </p>
      <Dialog
        {...steps[step ?? "form"]()}
        onClose={close}
        open={step !== null}
        returnTo={() => document.getElementById("add-credits")}
        status={paying ? t("Taking your payment") : ""}
      />
    </>
  );
}
