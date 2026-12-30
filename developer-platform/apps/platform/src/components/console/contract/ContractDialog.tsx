import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import {
  COMMITMENT,
  type Contract,
  INVOICE,
  INVOICE_AMOUNT,
  INVOICE_DUE,
  NOTICE_BY,
  RATE,
  YEAR_ENDS,
} from "@repo/shared/sim/contract";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input, Textarea } from "@repo/shared/ui/field";
import { type ReactNode, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { downloadInvoice, downloadNotice } from "./files";

export type ContractStep = "cap" | "end" | "pay" | "dispute" | "contact";

/** What the visitor did in an example. */
export interface Changes {
  /** The hard cap in credits, or null for none. */
  cap: number | null;
  contact: string;
  /** Dollars that were sent. */
  paid: number | null;
  dispute: { agreed: number } | null;
  noticeSent: boolean;
}
type Reason = "amount" | "person" | "paid" | "other";

const NEW_CONTACT = "finance@northlight.example";
const DISPUTED = 800;

/** Reads "3,200" or "$3,200.00", and turns down anything else. */
const numberIn = (value: string) => {
  const digits = value.replace(/[$,\s]/g, "");
  return /^\d+(\.\d{1,2})?$/.test(digits) ? Number(digits) : null;
};

export function ContractDialog({
  contract,
  changes,
  step,
  open,
  onClose,
  onChange,
  returnTo,
}: {
  contract: Contract;
  changes: Changes;
  step: ContractStep;
  open: boolean;
  onClose: () => void;
  onChange: (change: Partial<Changes>) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, number, dollars, day, monthDay } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const { total, perDay, runsOut } = contract;
  const [remove, setRemove] = useState(changes.cap !== null);
  const [cap, setCap] = useState(number(changes.cap ?? COMMITMENT));
  const [reason, setReason] = useState<Reason>("amount");
  const [agreed, setAgreed] = useState(dollars(INVOICE_AMOUNT - DISPUTED));
  const [error, setError] = useState("");

  const close = () => {
    if (!busy) onClose();
  };
  const send = (change: Partial<Changes>) =>
    save(() => {
      onChange(change);
      onClose();
    });
  const refuse = (id: string, message: string) => {
    setError(message);
    document.getElementById(id)?.focus();
  };

  const saveCap = () => {
    if (changes.cap !== null && remove) return send({ cap: null });
    const typed = numberIn(cap);
    if (typed === null || !Number.isInteger(typed))
      return refuse("hard-cap", t("Enter a whole number of credits."));
    if (typed <= total)
      return refuse(
        "hard-cap",
        t("You've already used {count}. Enter a higher number.", {
          count: number(total),
        }),
      );
    send({ cap: typed });
  };
  const sendDispute = () => {
    if (reason !== "amount") return send({ dispute: { agreed: 0 } });
    const typed = numberIn(agreed);
    if (typed === null)
      return refuse(
        "agreed",
        t("Enter an amount, such as {amount}.", { amount: dollars(3200) }),
      );
    if (typed >= INVOICE_AMOUNT)
      return refuse(
        "agreed",
        t("Enter less than {amount}, the amount on the invoice.", {
          amount: dollars(INVOICE_AMOUNT),
        }),
      );
    send({ dispute: { agreed: typed } });
  };

  const cancel = (label = t("Cancel"), act = close) => (
    <Button blocked={busy} onClick={act} size="lg" variant="secondary">
      {label}
    </Button>
  );
  const submit = (label: string, working: string) => (
    <Button
      blocked={busy || !online}
      busy={busy}
      form="contract-form"
      size="lg"
      type="submit"
      variant="primary"
    >
      {busy ? working : failed ? t("Try again") : label}
    </Button>
  );
  const form = (title: string, act: () => void, children: ReactNode) => (
    <form
      className="form"
      id="contract-form"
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
  const facts = (rows: readonly [string, ReactNode][]) => (
    <dl className="facts" data-boxed>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
  const sample = t("This is a sample, and you can't type your own here.");
  const amount = changes.dispute?.agreed || INVOICE_AMOUNT;
  const saving = t("Saving…");
  const sending = t("Sending…");
  const stopAt = (hint: string) => (
    <Input
      error={error}
      hint={hint}
      id="hard-cap"
      inputMode="numeric"
      label={t("Stop at")}
      maxLength={14}
      onChange={(event) => {
        setCap(event.target.value);
        setError("");
      }}
      readOnly={busy}
      suffix={t("credits")}
      value={cap}
      data-autofocus={changes.cap === null || undefined}
    />
  );

  const steps: Record<ContractStep, () => DialogStep> = {
    cap: () =>
      changes.cap === null
        ? {
            title: t("Set a hard cap"),
            description: t(
              "Stop requests at a number you choose, instead of paying for extra use.",
            ),
            status: busy ? saving : "",
            actions: (
              <>
                {cancel()}
                {submit(t("Set hard cap"), saving)}
              </>
            ),
            children: form(
              t("The hard cap wasn't set"),
              saveCap,
              <>
                {stopAt(
                  t("Your commitment is {count}. You've used {used}.", {
                    count: number(COMMITMENT),
                    used: number(total),
                  }),
                )}
                <Alert
                  title={
                    runsOut
                      ? t(
                          "At today's pace, you reach your commitment around {date}",
                          { date: monthDay(runsOut) },
                        )
                      : t("A hard cap stops requests")
                  }
                  tone="warning"
                >
                  {t(
                    "When the cap is reached, new requests with every key fail with a 402 error.",
                  )}
                </Alert>
              </>,
            ),
          }
        : {
            title: t("Change your hard cap"),
            description:
              total >= changes.cap
                ? t("Requests start working again as soon as you save.")
                : t("Requests stop when you reach it."),
            status: busy ? saving : "",
            actions: (
              <>
                {cancel()}
                {submit(
                  remove ? t("Remove hard cap") : t("Save hard cap"),
                  saving,
                )}
              </>
            ),
            children: form(
              t("The hard cap wasn't changed"),
              saveCap,
              <>
                <Choices
                  disabled={busy}
                  label={t("What to do")}
                  onChange={(next) => {
                    setRemove(next === "remove");
                    setError("");
                  }}
                  options={[
                    { value: "change", label: t("Change it") },
                    { value: "remove", label: t("Remove it") },
                  ]}
                  value={remove ? "remove" : "change"}
                />
                {remove ? (
                  <p>
                    {t(
                      "Extra use is then invoiced each month at {price} a credit.",
                      { price: dollars(RATE, 3) },
                    )}{" "}
                    {t(
                      "At your usual {count} a day, that is about {cost} a day.",
                      {
                        count: number(perDay),
                        cost: dollars(perDay * RATE, 0),
                      },
                    )}
                  </p>
                ) : (
                  stopAt(t("You've used {used}.", { used: number(total) }))
                )}
              </>,
            ),
          },
    end: () => ({
      title: t("End your contract"),
      description: `${t("Runway needs notice in writing.")} ${t("Pressing a button here doesn't end the contract.")}`,
      status: busy ? saving : "",
      actions: (
        <>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={() => send({ noticeSent: true })}
            size="lg"
            variant="secondary"
          >
            {busy ? saving : failed ? t("Try again") : t("I've sent it")}
          </Button>
          <Button
            blocked={busy}
            onClick={() => downloadNotice(text)}
            size="lg"
            variant="primary"
          >
            {t("Download notice letter")}
          </Button>
        </>
      ),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("We couldn't save that")}>
              {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
            </Failure>
          )}
          {facts([
            [t("Send it to"), t("The address in your contract")],
            [t("It must arrive by"), day(NOTICE_BY, true)],
            [t("Contract ends"), day(YEAR_ENDS, true)],
            [t("After that"), t("API access stops")],
          ])}
          <p className="row-body">
            {t(
              "Someone who can sign for {organization} needs to sign the letter.",
              { organization: "Northlight" },
            )}
          </p>
        </>
      ),
    }),
    pay: () => ({
      title: t("Pay invoice {id}", { id: INVOICE }),
      description: `${t("Pay by bank transfer, with the reference below.")} ${t("The bank details are on the invoice.")}`,
      status: busy ? saving : "",
      actions: (
        <>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={() => send({ paid: amount })}
            size="lg"
            variant="secondary"
          >
            {busy
              ? saving
              : failed
                ? t("Try again")
                : t("I've sent the payment")}
          </Button>
          <Button
            blocked={busy}
            onClick={() =>
              downloadInvoice(
                {
                  id: INVOICE,
                  date: contract.day,
                  amount: INVOICE_AMOUNT,
                  part: 3,
                  extraIn: null,
                  due: INVOICE_DUE,
                },
                text,
              )
            }
            size="lg"
            variant="primary"
          >
            {t("Download invoice")}
          </Button>
        </>
      ),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("We couldn't save that")}>
              {`${t("The connection dropped.")} ${t("Nothing has changed.")}`}
            </Failure>
          )}
          {facts([
            [t("Amount"), dollars(amount)],
            [t("Due"), day(INVOICE_DUE, true)],
            [
              t("Reference"),
              <span className="flex items-center gap-3" key="reference">
                {INVOICE}
                <CopyButton
                  label={t("Copy reference")}
                  text={INVOICE}
                  variant="secondary"
                />
              </span>,
            ],
          ])}
          <p className="row-body">
            {t("We never send new bank details by email.")}{" "}
            {t("If you get any, check with Priya Nair before you pay.")}{" "}
            {t("In this demo, there is nothing to pay.")}
          </p>
        </>
      ),
    }),
    dispute: () => ({
      title: t("What's wrong with {id}?", { id: INVOICE }),
      description: t(
        "Priya Nair, your account manager, would reply. This demo sends nothing.",
      ),
      status: busy ? sending : "",
      pinned: true,
      actions: (
        <>
          {cancel()}
          {submit(t("Send"), sending)}
        </>
      ),
      children: form(
        t("Your message wasn't sent"),
        sendDispute,
        <>
          <Choices
            disabled={busy}
            label={t("Choose one")}
            onChange={(next) => {
              setReason(next);
              setError("");
            }}
            options={[
              { value: "amount" as Reason, label: t("Wrong amount") },
              { value: "person", label: t("Wrong person") },
              { value: "paid", label: t("Already paid") },
              { value: "other", label: t("Something else") },
            ]}
            value={reason}
          />
          {reason === "amount" && (
            <Input
              error={error}
              hint={`${t("You can pay this part now.")} ${t("We won't suspend access over the rest while we look into it.")}`}
              id="agreed"
              inputMode="decimal"
              label={t("Amount you agree with")}
              maxLength={12}
              onChange={(event) => {
                setAgreed(event.target.value);
                setError("");
              }}
              readOnly={busy}
              value={agreed}
            />
          )}
          <Textarea
            hint={sample}
            id="what-happened"
            label={t("What happened")}
            readOnly
            rows={3}
            value={
              {
                amount: t(
                  "100,000 credits should have been taken off for tasks that failed in October.",
                ),
                person: t("This invoice should go to our finance team."),
                paid: t("We paid this invoice on December 10."),
                other: t("The purchase order number is missing."),
              }[reason]
            }
          />
        </>,
      ),
    }),
    contact: () => ({
      title: t("Change who gets invoices"),
      description: `${t("This person gets every invoice and reminder.")} ${t("They don't need a Runway account.")}`,
      status: busy ? saving : "",
      actions: (
        <>
          {cancel()}
          {submit(t("Save"), saving)}
        </>
      ),
      children: form(
        t("The change wasn't saved"),
        () => send({ contact: NEW_CONTACT }),
        <>
          <Input
            id="contact-name"
            label={t("Name")}
            readOnly
            value="Mei Tanaka"
          />
          <Input
            hint={
              changes.contact === NEW_CONTACT
                ? sample
                : `${t("Invoices went to {email} until now.", { email: changes.contact })} ${sample}`
            }
            id="contact-email"
            label={t("Email")}
            readOnly
            value={NEW_CONTACT}
          />
        </>,
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
