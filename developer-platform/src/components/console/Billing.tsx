import { useEffect, useRef, useState } from "react";
import { credits, dollars } from "../../docs/format";
import { ROUTES } from "../../docs/links";
import {
  balance,
  type DemoState,
  MINIMUM_PURCHASE_CREDITS,
  needsTerms,
  purchaseLimit,
  SAMPLE_EMAIL,
} from "../../sim/store";
import { updateDemo } from "../../sim/use-demo";
import { OptionSelect } from "../OptionSelect";
import { useOnline } from "../playground/hooks";
import { termsStep } from "../terms";
import { Alert } from "../ui/alert";
import { Button, ButtonLink } from "../ui/button";
import { Choices } from "../ui/choices";
import { Dialog, type DialogStep } from "../ui/dialog";
import { Field, Input } from "../ui/field";
import { Offline } from "./Offline";
import { takeFlag, useAccount } from "./use-account";

const MINIMUM = MINIMUM_PURCHASE_CREDITS / 100;
const TAX_RATE = 0.08875;
const PAYMENT_MS = 1400;

const AMOUNTS = [
  { value: "10", label: "$10" },
  { value: "25", label: "$25" },
  { value: "50", label: "$50" },
  { value: "100", label: "$100" },
  { value: "other", label: "Other" },
] as const;
type Amount = (typeof AMOUNTS)[number]["value"];

/** Sample cards. Nobody can enter a real one. */
const CARDS = [
  { value: "4242", label: "Visa ending in 4242" },
  { value: "0002", label: "Visa ending in 0002 (gets declined)" },
];

const USES = [
  { label: "Test image with Gen-4 Image", cost: 5 },
  { label: "5-second video with Gen-4.5", cost: 60 },
];

function amountError(amount: number, text: string) {
  if (text.trim() === "" || amount < MINIMUM) {
    return `Enter $${MINIMUM} or more.`;
  }
  return Number.isInteger(amount) ? "" : "Enter whole dollars, such as 15.";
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

export function Billing() {
  const state = useAccount();
  return state && <BillingPage state={state} />;
}

function BillingPage({ state }: { state: DemoState }) {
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
    ? "Enter whole dollars, such as 15."
    : amountError(amount, choice === "other" ? other : choice);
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
      }));
      setStatus("idle");
      if (hidden.current) {
        setNews(
          `Payment complete. You now have ${credits(paid + amount * 100)}`,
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
        before: "purchase",
        agreed,
        setAgreed,
        onAgree: () => setStep("form"),
        onDecline: close,
      }),
    form: () => ({
      title: "Add credits",
      description: `1 credit costs $0.01. The smallest amount is $${MINIMUM}.`,
      actions: (
        <>
          <Button
            size="lg"
            blocked={paying}
            onClick={close}
            variant="secondary"
          >
            Cancel
          </Button>
          <Button
            size="lg"
            blocked={paying || blocked || !online}
            busy={paying}
            onClick={pay}
            variant="primary"
          >
            {paying ? `Paying ${total}…` : error ? "Pay" : `Pay ${total}`}
          </Button>
        </>
      ),
      children: (
        <>
          {status === "declined" && (
            <div className="outline-none" ref={declined} tabIndex={-1}>
              <Alert live title="Your card was declined" tone="danger">
                You weren't charged. Choose another card, or ask your bank.
              </Alert>
            </div>
          )}
          {paying && (
            <Alert live title="Taking your payment" tone="info">
              You can close this and the payment still goes through. It's
              simulated, so no money moves.
            </Alert>
          )}
          {!paying && (
            <Offline>
              Nothing was charged. Reconnect to pay for your credits.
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
                    Change to ${limit.left}
                  </Button>
                )
              }
              live
              title={`$${amount} is more than your limit allows`}
              tone="warning"
            >
              Tier {limit.tier} can spend ${limit.cap} in any 30 days, and
              you've used ${limit.cap - limit.left}.
            </Alert>
          )}
          <Choices
            disabled={paying}
            hint={
              limit.tier === 1
                ? "Buying $50 in total moves you to Tier 2, with higher limits."
                : undefined
            }
            label="Amount"
            onChange={(value) => {
              setChoice(value);
              setStatus("idle");
            }}
            options={AMOUNTS}
            value={choice}
          />
          {choice === "other" && (
            <Input
              disabled={paying}
              error={other ? error : ""}
              hint={error || `That buys ${credits(amount * 100)}.`}
              id="other"
              inputMode="numeric"
              label="Other amount in dollars"
              onChange={(event) => setOther(event.target.value)}
              value={other}
            />
          )}
          <Field
            hint="Sample cards. Nothing is charged."
            id="card"
            label="Pay with"
          >
            <OptionSelect
              aria-describedby="card-hint"
              disabled={paying}
              id="card"
              onChange={(next) => {
                setCard(next);
                setStatus("idle");
              }}
              options={CARDS}
              value={card}
              variant="field"
            />
          </Field>
          {!error && (
            <Rows
              rows={[
                [credits(amount * 100), dollars(amount)],
                ["Sales tax (8.875%)", dollars(tax)],
                ["Total today", total],
              ]}
            />
          )}
        </>
      ),
    }),
    paid: () => ({
      title: `You have ${credits(paid)}`,
      description: `In the real product, a receipt goes to ${SAMPLE_EMAIL}.`,
      size: "small",
      actions: state.keys.length ? (
        <>
          <ButtonLink size="lg" variant="secondary" href={ROUTES.keys}>
            Back to API keys
          </ButtonLink>
          <ButtonLink size="lg" variant="primary" href={ROUTES.playground}>
            Make a test image
          </ButtonLink>
        </>
      ) : (
        <ButtonLink size="lg" variant="primary" href={`${ROUTES.keys}?create`}>
          Create an API key
        </ButtonLink>
      ),
      children: (
        <Rows rows={USES.map(({ label, cost }) => [label, credits(cost)])} />
      ),
    }),
  };

  return (
    <>
      <div className="console-head">
        <div>
          <h1>Billing</h1>
          <p>Credits pay for everything you generate with the API.</p>
        </div>
      </div>
      <div role="status">
        {news && (
          <Alert title={news} tone="success">
            The payment finished after you closed it.
          </Alert>
        )}
      </div>
      <section aria-labelledby="balance" className="empty">
        <h2 id="balance">
          {paid ? `You have ${credits(paid)}` : "You have no credits yet"}
        </h2>
        <p>
          {paid
            ? `That's worth ${dollars(paid / 100)}. A 5-second video with Gen-4.5 uses 60 credits.`
            : `The smallest amount is $${MINIMUM}, which buys ${credits(MINIMUM * 100)}. A 5-second video with Gen-4.5 uses 60.`}
        </p>
        <Button size="lg" id="add-credits" onClick={open} variant="primary">
          Add credits
        </Button>
      </section>
      <Dialog
        {...steps[step ?? "form"]()}
        onClose={close}
        open={step !== null}
        returnTo={() => document.getElementById("add-credits")}
      />
    </>
  );
}
