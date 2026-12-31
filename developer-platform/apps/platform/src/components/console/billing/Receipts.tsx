import { textFor, useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { changeBilling, type Question, taxOn } from "@repo/shared/sim/billing";
import { CONSOLE_MODELS, type Entry } from "@repo/shared/sim/console/ledger";
import { viewerOf } from "@repo/shared/sim/organization";
import { type DemoState, SAMPLE_EMAIL } from "@repo/shared/sim/store";
import type { Payment } from "@repo/shared/sim/tiers";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Hint, Input, Textarea } from "@repo/shared/ui/field";
import { type ReactNode, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { shortId } from "../requests/status";
import { Failure, useSave } from "../settings/use-save";
import { downloadReceipt } from "./pdf";
import { Totals } from "./Totals";
import { cardName, RECEIPTS_TO, totals, type Update } from "./words";

const BUSINESS = "Northlight";
const ADDRESS = "Northlight, New York, NY 10001";
export const CASE = "20420";

export type ReceiptStep =
  | { kind: "receipt"; payment: Payment }
  | { kind: "tax" }
  | { kind: "question" }
  | { kind: "case"; question: Question };

const TAX_IDS = ["", "12-3456789", "12-345678"] as const;
const TAX_DIGITS = 9;

interface Props {
  state: DemoState;
  update: Update;
  step: ReceiptStep;
  /** Requests and payments that can be questioned, newest first. */
  requests: readonly Entry[];
  payments: readonly Payment[];
  open: boolean;
  onClose: () => void;
  onDone: (done: "tax" | "sent") => void;
  returnTo: () => HTMLElement | null;
}

/** One receipt, the details on it, and questions about a charge. */
export function ReceiptsDialog({
  state,
  update,
  step,
  requests,
  payments,
  open,
  onClose,
  onDone,
  returnTo,
}: Props) {
  const text = useText();
  const { t, credits, dollars, day, clock, shortDay } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [taxId, setTaxId] = useState(state.billing.taxId);
  const [tried, setTried] = useState(false);
  const failedFirst =
    requests.find(({ outcome }) => outcome !== "succeeded") ?? requests[0];
  const [charge, setCharge] = useState(
    failedFirst?.id ?? String(payments[0]?.at ?? ""),
  );
  const [reason, setReason] = useState<Question["reason"]>(
    failedFirst && failedFirst.outcome !== "succeeded" ? "failed" : "amount",
  );

  const digits = taxId.replace(/\D/g, "").length;
  const taxError =
    tried && taxId && digits !== TAX_DIGITS
      ? t("A US tax ID has {count} digits. This one has {typed}.", {
          count: String(TAX_DIGITS),
          typed: String(digits),
        })
      : "";

  const reasons: Record<Question["reason"], string> = {
    failed: t("It failed"),
    twice: t("Charged twice"),
    amount: t("Wrong amount"),
    other: t("Something else"),
  };
  const messageFor = (why: Question["reason"], amount: string) =>
    ({
      failed: t("The task failed, but it still cost {amount}.", { amount }),
      twice: t("I see the same charge two times."),
      amount: t("I expected this to cost less."),
      other: t("Can you tell me what this charge is for?"),
    })[why];

  const request = requests.find(({ id }) => id === charge);
  const payment = payments.find(({ at }) => String(at) === charge);
  const amountOf = ({ credits: amount }: Payment) =>
    dollars(amount / 100 + taxOn(amount / 100));
  const chargeName = (one: {
    request: string | null;
    payment: number | null;
    credits: number;
  }) =>
    one.request
      ? t("Request {id}, {credits}", {
          id: shortId(one.request),
          credits: credits(one.credits),
        })
      : t("Payment on {date}, {amount}", {
          date: day(one.payment ?? 0),
          amount: dollars(one.credits / 100 + taxOn(one.credits / 100)),
        });

  const cancel = (
    <Button blocked={busy} onClick={onClose} size="lg" variant="secondary">
      {t("Cancel")}
    </Button>
  );
  const submit = (label: string, working: string) => (
    <Button
      blocked={busy || !online}
      busy={busy}
      busyLabel={working}
      form="billing-form"
      size="lg"
      type="submit"
      variant="primary"
    >
      {failed ? t("Try again") : label}
    </Button>
  );
  const form = (act: () => void, title: string, children: ReactNode) => (
    <form
      className="form"
      id="billing-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        if (!busy && online) act();
      }}
    >
      {failed && (
        <Failure ref={failure} title={title}>
          {`${t("The connection dropped.")} ${t("What you entered is still here.")}`}
        </Failure>
      )}
      {children}
    </form>
  );
  const sample = t(
    "Sample details, filled in for you. You can't type your own in this demo.",
  );

  const saveTax = () => {
    setTried(true);
    if (taxId && digits !== TAX_DIGITS) {
      document.getElementById("tax-id")?.focus();
      return;
    }
    save(() => {
      update((current) => changeBilling(current, { taxId }));
      onDone("tax");
    });
  };
  const send = () =>
    save(() => {
      const question: Question = {
        email: viewerOf(state).email,
        at: Date.now(),
        request: request?.id ?? null,
        payment: payment?.at ?? null,
        credits: request?.charged ?? payment?.credits ?? 0,
        reason,
      };
      update((current) => changeBilling(current, { question }));
      onDone("sent");
    });

  const content = (): DialogStep => {
    switch (step.kind) {
      case "receipt": {
        const { at, credits: bought, card = "4242" } = step.payment;
        const amount = bought / 100;
        const rows = (words: typeof text) => [
          ...totals(amount, words.t("Total paid"), words),
          [words.t("Billed to"), ADDRESS] as const,
          ...(state.billing.taxId
            ? [[words.t("Tax ID"), state.billing.taxId] as const]
            : []),
        ];
        const english = textFor();
        return {
          title: t("Receipt for {date}", { date: day(at, true) }),
          description: `${t("Paid with {card}.", { card: cardName(card, text) })} ${t("We emailed a copy to {email}.", { email: RECEIPTS_TO })}`,
          actions: (
            <>
              <Button onClick={onClose} size="lg" variant="secondary">
                {t("Close")}
              </Button>
              <Button
                onClick={() =>
                  downloadReceipt(
                    `sample-receipt-${new Date(at).toLocaleDateString("en-CA")}.pdf`,
                    [
                      `Receipt for ${english.day(at, true)}`,
                      `Paid with ${cardName(card, english)}`,
                      ...rows(english).map(
                        ([name, value]) => `${name}: ${value}`,
                      ),
                    ],
                  )
                }
                size="lg"
                variant="primary"
              >
                {t("Download PDF")}
              </Button>
            </>
          ),
          children: <Totals rows={rows(text)} />,
        };
      }
      case "tax":
        return {
          title: t("Receipts and tax"),
          description: `${t("These details appear on new receipts.")} ${t("Earlier receipts stay as they are.")}`,
          pinned: true,
          status: busy ? t("Saving…") : "",
          actions: (
            <>
              {cancel}
              {submit(t("Save details"), t("Saving…"))}
            </>
          ),
          children: form(
            saveTax,
            t("Your details weren't saved"),
            <>
              <Input
                id="business"
                label={t("Business name")}
                readOnly
                value={BUSINESS}
              />
              <Input
                id="country"
                label={t("Billing country")}
                readOnly
                value={t("United States")}
              />
              <Field
                error={taxError}
                hint={t("Sample numbers. One of them is too short.")}
                id="tax-id"
                label={t("Tax ID (optional)")}
              >
                <OptionSelect
                  aria-describedby="tax-id-hint"
                  aria-invalid={taxError ? true : undefined}
                  data-autofocus
                  disabled={busy}
                  id="tax-id"
                  onChange={(next: string) => {
                    setTaxId(next === "none" ? "" : next);
                    setTried(false);
                  }}
                  options={TAX_IDS.map((id) => ({
                    value: id || "none",
                    label: id || t("None"),
                  }))}
                  value={taxId || "none"}
                  variant="field"
                />
              </Field>
              <Input
                hint={sample}
                id="receipts-to"
                label={t("Send receipts to")}
                readOnly
                value={RECEIPTS_TO}
              />
            </>,
          ),
        };
      case "question":
        return {
          title: t("Question a charge"),
          description: `${t("Tell us what looks wrong.")} ${t("We'll reply to {email}.", { email: viewerOf(state).email })}`,
          pinned: true,
          status: busy ? t("Sending…") : "",
          actions: (
            <>
              {cancel}
              {submit(t("Send question"), t("Sending…"))}
            </>
          ),
          children: form(
            send,
            t("Your question wasn't sent"),
            <>
              <Field
                hint={
                  request
                    ? t("{model}, sent on {date}.", {
                        model: CONSOLE_MODELS[request.model].name,
                        date: day(request.sentAt, true),
                      })
                    : payment
                      ? t("Paid with {card}.", {
                          card: cardName(payment.card ?? "4242", text),
                        })
                      : undefined
                }
                id="charge"
                label={t("Charge")}
              >
                <OptionSelect
                  aria-describedby="charge-hint"
                  data-autofocus
                  disabled={busy}
                  id="charge"
                  onChange={(next: string) => {
                    setCharge(next);
                    const one = requests.find(({ id }) => id === next);
                    setReason(
                      one && one.outcome !== "succeeded" ? "failed" : "amount",
                    );
                  }}
                  options={[
                    ...requests.map((one) => ({
                      value: one.id,
                      label: chargeName({
                        request: one.id,
                        payment: null,
                        credits: one.charged,
                      }),
                      detail: shortDay(one.sentAt),
                    })),
                    ...payments.map((one) => ({
                      value: String(one.at),
                      label: t("Payment, {amount}", { amount: amountOf(one) }),
                      detail: shortDay(one.at),
                    })),
                  ]}
                  value={charge}
                  variant="field"
                />
              </Field>
              <Choices
                disabled={busy}
                label={t("What happened")}
                onChange={setReason}
                options={(Object.keys(reasons) as Question["reason"][])
                  .filter((id) => id !== "failed" || request)
                  .map((id) => ({ value: id, label: reasons[id] }))}
                value={reason}
              />
              <Textarea
                hint={t(
                  "A sample message. You can't type your own in this demo, and nothing is sent or saved.",
                )}
                id="more"
                label={t("Anything else we should know")}
                readOnly
                rows={3}
                value={messageFor(
                  reason,
                  request
                    ? credits(request.charged)
                    : payment
                      ? amountOf(payment)
                      : "",
                )}
              />
            </>,
          ),
        };
      case "case": {
        const { question } = step;
        return {
          title: t("Case {number}", { number: CASE }),
          description: `${t("Sent today at {time}", { time: clock(question.at) })}. ${t("We'll reply to {email}.", { email: question.email ?? SAMPLE_EMAIL })} ${t("Reply to that email to add anything else.")}`,
          actions: (
            <Button onClick={onClose} size="lg" variant="primary">
              {t("Close")}
            </Button>
          ),
          children: (
            <>
              <Totals
                rows={[
                  [t("Status"), t("Waiting for Runway")],
                  [t("Charge"), chargeName(question)],
                  [t("What happened"), reasons[question.reason]],
                ]}
              />
              <div className="written">
                <p>{t("What you wrote")}</p>
                <p>{messageFor(question.reason, credits(question.credits))}</p>
              </div>
              <Hint>{t("This is a demo, so nothing was sent.")}</Hint>
            </>
          ),
        };
      }
    }
  };

  return (
    <Dialog
      {...content()}
      offline={!online && (step.kind === "tax" || step.kind === "question")}
      onClose={() => !busy && onClose()}
      open={open}
      returnTo={returnTo}
    />
  );
}
