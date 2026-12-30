import { type Text, useText } from "@repo/shared/content/text";
import {
  type Autobilling,
  cardOf,
  changeBilling,
  MINIMUM_DOLLARS,
  monthLeft,
  nextAmount,
  pay,
  taxOn,
} from "@repo/shared/sim/billing";
import { balance, type DemoState, needsTerms } from "@repo/shared/sim/store";
import { type CardId, type Limit, purchaseLimit } from "@repo/shared/sim/tiers";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { DIALOG_TERMS, Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Hint, Input } from "@repo/shared/ui/field";
import { useEffect, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { termsStep } from "../../terms";
import { MAX_CAP_LENGTH } from "../settings/cap";
import { Failure, useSave } from "../settings/use-save";
import { NewCardFields, PayWith } from "./PayWith";
import { Totals } from "./Totals";
import {
  autobillingTerms,
  cardName,
  declines,
  lastsFor,
  PAYMENT_MS,
  plain,
  readWhole,
  totals,
  type Update,
} from "./words";

/** What a change did, for the message at the top of the page. */
export type AutobillingNews =
  | { kind: "on" | "changed"; added: number; tier: number | null }
  | { kind: "off" };

const SMALL = [50, 100, 200];
const LARGE = [1000, 2500, 5000];
/** Long enough that a new total isn't read out for each digit. */
const PAUSE_MS = 700;
const WEEK = 7;

/** About a week of credits, and a payment that fits the tier. */
const usual = (perDay: number, { cap }: Limit): Autobilling => ({
  below: Math.max(1000, Math.round((perDay * WEEK) / 1000) * 1000),
  add: cap > 200 ? 200 : 50,
  monthly: Math.min(1000, cap),
});

const lengthOf = (days: number, { t, count }: Text) =>
  Math.round(days) === WEEK
    ? t("About a week at your usual rate.")
    : days < 1
      ? t("Less than a day at your usual rate.")
      : count(
          Math.round(days),
          "About {count} day at your usual rate.",
          "About {count} days at your usual rate.",
        );

/** Turns autobilling on, changes it, or turns it off. The amount, the limits
 * and how to stop it are always right above the button that agrees to them. */
export function AutobillingDialog({
  state,
  update,
  perDay,
  now,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  update: Update;
  perDay: number;
  now: number;
  open: boolean;
  onClose: () => void;
  onDone: (news: AutobillingNews) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, number, credits, dollars, monthDay } = text;
  const online = useOnline();
  const saved = state.billing.autobilling;
  const limit = purchaseLimit(state, now);
  const start = saved ?? usual(perDay, limit);
  const amounts = LARGE.includes(start.add) ? LARGE : SMALL;

  const [step, setStep] = useState<"terms" | "form" | "card" | "off">(
    needsTerms(state) ? "terms" : "form",
  );
  const [agreed, setAgreed] = useState(false);
  const [below, setBelow] = useState(number(start.below));
  const [monthly, setMonthly] = useState(plain(start.monthly, text));
  const [choice, setChoice] = useState(
    amounts.includes(start.add) ? String(start.add) : "other",
  );
  const [other, setOther] = useState(
    amounts.includes(start.add) ? "" : String(start.add),
  );
  const [card, setCard] = useState<CardId>(cardOf(state) ?? "4242");
  const [tried, setTried] = useState(false);
  const [paying, setPaying] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [said, setSaid] = useState("");
  const { busy: saving, failed, failure, save } = useSave();
  const busy = saving || paying;

  const next = {
    below: readWhole(below) ?? 0,
    add: (choice === "other" ? readWhole(other) : Number(choice)) ?? 0,
    monthly: readWhole(monthly) ?? 0,
  };
  const paid = balance(state, now).paid;
  const smallest = `${t("Enter {count} or more.", { count: String(MINIMUM_DOLLARS) })} ${t("The smallest payment is $10.")}`;
  const errors = {
    below:
      next.below > 0
        ? ""
        : t("Enter a whole number of credits, such as {example}.", {
            example: number(15_000),
          }),
    other: next.add >= MINIMUM_DOLLARS ? "" : smallest,
    monthly:
      next.monthly < MINIMUM_DOLLARS
        ? smallest
        : next.add >= MINIMUM_DOLLARS && next.monthly < next.add
          ? t("Enter {amount} or more, so one payment fits.", {
              amount: plain(next.add, text),
            })
          : "",
  };
  const wrong = Boolean(errors.below || errors.other || errors.monthly);

  // What the card is charged when this is saved, in dollars.
  const isLow = paid < next.below;
  const room = monthLeft(changeBilling(state, { autobilling: next }), now);
  const amount = Math.floor(Math.min(nextAmount(next, state, now), room));
  const due = !wrong && isLow && amount >= MINIMUM_DOLLARS ? amount : 0;
  const total = dollars(due + taxOn(due));
  const tight = !wrong && limit.left < next.add;
  const label = saved
    ? due
      ? t("Save and pay {total}", { total })
      : t("Save changes")
    : due
      ? t("Turn on and pay {total}", { total })
      : t("Turn on autobilling");

  // The new total is said when the person stops typing.
  const words = due && step === "form" ? label : "";
  useEffect(() => {
    const timer = setTimeout(() => setSaid(words), words ? PAUSE_MS : 0);
    return () => clearTimeout(timer);
  }, [words]);

  const finish = (dollarsPaid: number) => {
    const at = Date.now();
    const change = (current: DemoState) => {
      const set = changeBilling(current, { autobilling: next, card });
      return dollarsPaid
        ? pay(set, dollarsPaid, { card, auto: true, now: at })
        : set;
    };
    const after = purchaseLimit(change(state), at).tier;
    update(change);
    onDone({
      kind: saved ? "changed" : "on",
      added: dollarsPaid * 100,
      tier: after > limit.tier ? after : null,
    });
  };
  const submit = () => {
    if (busy || !online) return;
    setTried(true);
    if (wrong) {
      const first = errors.below ? "below" : errors.monthly ? "monthly" : "add";
      document.getElementById(first)?.focus();
      return;
    }
    if (!due) return save(() => finish(0));
    setDeclined(false);
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      if (!declines(state, card)) return finish(due);
      setDeclined(true);
      requestAnimationFrame(() => document.getElementById("card")?.focus());
    }, PAYMENT_MS);
  };
  const turnOff = () =>
    save(() => {
      update((current) => changeBilling(current, { autobilling: null }));
      onDone({ kind: "off" });
    });

  const cancel = (
    <Button blocked={busy} onClick={onClose} size="lg" variant="secondary">
      {t("Cancel")}
    </Button>
  );

  const steps: Record<typeof step, () => DialogStep> = {
    terms: () =>
      termsStep({
        text,
        title: t("Before your first purchase"),
        agreed,
        setAgreed,
        onAgree: () => setStep("form"),
        onDecline: onClose,
      }),
    form: () => ({
      title: saved ? t("Change autobilling") : t("Set up autobilling"),
      description: `${t("We add credits when your balance gets low, so your app doesn't stop.")} ${t("We check every hour.")}`,
      pinned: true,
      locked: busy,
      status: paying ? t("Taking your payment") : busy ? t("Saving…") : said,
      terms: wrong
        ? t(
            "Adds the amount you choose, plus tax, when your balance is low, until you turn it off in Billing.",
          )
        : autobillingTerms(next, text),
      actions: (
        <>
          {cancel}
          <Button
            aria-describedby={DIALOG_TERMS}
            blocked={busy || !online}
            busy={busy}
            form="autobilling-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {paying
              ? t("Paying {total}…", { total })
              : busy
                ? t("Saving…")
                : failed || declined
                  ? t("Try again")
                  : label}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="autobilling-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          {failed && (
            <Failure ref={failure} title={t("Your changes weren't saved")}>
              {`${t("The connection dropped.")} ${t("What you entered is still here.")}`}
            </Failure>
          )}
          {declined && (
            <Alert
              live
              title={t("{card} was declined", { card: cardName(card, text) })}
              tone="danger"
            >
              {t("You weren't charged. Choose another card, or ask your bank.")}
            </Alert>
          )}
          {tight && (
            <Alert
              title={t("You can buy {amount} more right now", {
                amount: plain(limit.left, text),
              })}
              tone="warning"
            >
              {t("Tier {tier} allows {cap} in any 30 days.", {
                tier: String(limit.tier),
                cap: plain(limit.cap, text),
              })}{" "}
              {limit.left >= MINIMUM_DOLLARS
                ? t("The next payment will be {less} instead of {amount}.", {
                    less: plain(limit.left, text),
                    amount: plain(next.add, text),
                  })
                : t("The smallest payment is $10.")}{" "}
              {limit.next &&
                t("More frees up on {date}.", {
                  date: monthDay(limit.next.at),
                })}
            </Alert>
          )}
          <div className="form-pair">
            <Input
              data-autofocus
              error={tried ? errors.below : ""}
              hint={[
                perDay > 0 &&
                  next.below > 0 &&
                  lengthOf(next.below / perDay, text),
                isLow &&
                  (saved
                    ? t("You have {count}, so you're below this now.", {
                        count: number(paid),
                      })
                    : t("You're below this now.")),
              ]
                .filter(Boolean)
                .join(" ")}
              id="below"
              inputMode="numeric"
              label={t("When the balance drops below")}
              maxLength={MAX_CAP_LENGTH}
              onBlur={() => next.below && setBelow(number(next.below))}
              onChange={(event) => setBelow(event.target.value)}
              readOnly={busy}
              suffix={t("credits")}
              value={below}
            />
            <Input
              error={tried ? errors.monthly : ""}
              hint={t(
                "Before tax. At this amount, autobilling stops until the 1st.",
              )}
              id="monthly"
              inputMode="numeric"
              label={t("Spend at most each month")}
              maxLength={MAX_CAP_LENGTH}
              onBlur={() =>
                next.monthly && setMonthly(plain(next.monthly, text))
              }
              onChange={(event) => setMonthly(event.target.value)}
              readOnly={busy}
              value={monthly}
            />
          </div>
          <Choices
            disabled={busy}
            hint={
              next.add >= MINIMUM_DOLLARS
                ? [
                    t("{credits}, plus tax.", {
                      credits: credits(next.add * 100),
                    }),
                    perDay > 0 && lengthOf((next.add * 100) / perDay, text),
                  ]
                    .filter(Boolean)
                    .join(" ")
                : undefined
            }
            label={t("Add")}
            onChange={setChoice}
            options={[
              ...amounts.map((value) => ({
                value: String(value),
                label: plain(value, text),
              })),
              { value: "other", label: t("Other") },
            ]}
            value={choice}
          />
          {choice === "other" && (
            <Input
              error={tried ? errors.other : ""}
              hint={t("The smallest payment is $10.")}
              id="add"
              inputMode="numeric"
              label={t("Amount in US dollars")}
              maxLength={MAX_CAP_LENGTH}
              onChange={(event) => setOther(event.target.value)}
              readOnly={busy}
              value={other}
            />
          )}
          <PayWith
            disabled={busy}
            onAdd={() => setStep("card")}
            onChange={(id) => {
              setCard(id);
              setDeclined(false);
            }}
            state={state}
            value={card}
          />
          {due > 0 && <Totals rows={totals(due, t("Total today"), text)} />}
          {saved ? (
            <div className="form-end">
              <Hint>{t("Turn it off and you add credits yourself.")}</Hint>
              <Button
                blocked={busy || !online}
                onClick={() => setStep("off")}
                size="page"
                variant="secondary"
              >
                {t("Turn off autobilling")}
              </Button>
            </div>
          ) : (
            <Hint>{t("We email you a receipt for every payment.")}</Hint>
          )}
        </form>
      ),
    }),
    card: () => ({
      title: t("Add a card"),
      description: `${t("We'll use it for this payment and for autobilling.")} ${t("Your old card stays saved.")}`,
      actions: (
        <>
          <Button onClick={() => setStep("form")} size="lg" variant="secondary">
            {t("Back")}
          </Button>
          <Button
            data-autofocus
            onClick={() => {
              update((current) => changeBilling(current, { added: true }));
              setCard("8210");
              setDeclined(false);
              setStep("form");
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
    off: () => ({
      title: t("Turn off autobilling?"),
      size: "small",
      locked: busy,
      status: busy ? t("Saving…") : "",
      description: `${lastsFor(paid, perDay, text)} ${t("After that, requests fail with a 402 error until you add credits.")}`,
      actions: (
        <>
          <Button
            blocked={busy}
            data-autofocus
            onClick={onClose}
            size="lg"
            variant="secondary"
          >
            {t("Keep it on")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={turnOff}
            size="lg"
            variant="danger"
          >
            {busy ? t("Saving…") : failed ? t("Try again") : t("Turn off")}
          </Button>
        </>
      ),
      children: (
        <>
          {failed && (
            <Failure ref={failure} title={t("Autobilling is still on")}>
              {t("The connection dropped.")}
            </Failure>
          )}
          <p>
            {t("We'll still email you 7 days and 1 day before you run out.")}
          </p>
        </>
      ),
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
