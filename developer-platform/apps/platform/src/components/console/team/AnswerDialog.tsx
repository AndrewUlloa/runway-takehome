import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import {
  type Ask,
  answer,
  asksOf,
  changeAsk,
  statusOf,
} from "@repo/shared/sim/approvals";
import {
  firstName,
  organizationOf,
  peopleOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import { CARDS, withTax } from "@repo/shared/sim/purchase";
import {
  balance,
  type DemoState,
  needsTerms,
  purchaseLimit,
} from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Textarea } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { termsStep } from "../../terms";
import { Facts } from "../Facts";
import { Failure, useSave } from "../settings/use-save";
import { MAX_NOTE } from "./AskDialog";
import { abilities, projectsFor, roleName } from "./roles";

export type AnswerDone = { id: string; what: "approved" | "declined" | "late" };

/** Someone who can act says yes or no. */
export function AnswerDialog({
  state,
  chosen,
  approve,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  chosen: Ask;
  approve: boolean;
  open: boolean;
  onClose: () => void;
  onDone: (done: AnswerDone) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, credits, dollars, list, number, monthDay } = text;
  const online = useOnline();
  const { busy, failed, failure, save, clear } = useSave();
  const [now] = useState(() => Date.now());
  const [note, setNote] = useState("");
  const [card, setCard] = useState(CARDS[0].value);
  const [declined, setDeclined] = useState(false);
  const [agreed, setAgreed] = useState(false);
  /** Paying needs the terms first, as on Billing. */
  const [terms, setTerms] = useState(
    approve && (chosen.kind === "terms" || needsTerms(state)),
  );
  const { name: organization } = organizationOf(state);
  const { id, name, email } = chosen;
  const first = firstName(name);

  const close = () => {
    if (!busy) onClose();
  };
  const finish = (approved: boolean) => {
    let late = false;
    updateDemo((current) => {
      const found = asksOf(current).find((one) => one.id === id);
      late = !found || statusOf(current, found) !== "open";
      return late ? current : answer(current, id, approved, note);
    });
    onDone({ id, what: late ? "late" : approved ? "approved" : "declined" });
  };

  const message = (label: string, hint?: string) => (
    <Textarea
      hint={hint}
      id="answer-note"
      label={label}
      maxLength={MAX_NOTE}
      onChange={(event) => setNote(event.target.value)}
      readOnly={busy}
      rows={2}
      value={note}
    />
  );
  const noteLabel = t("Message to {name} (optional)", { name: first });
  const buttons = (
    label: string,
    working: string,
    onClick: () => void,
    off = false,
  ) => (
    <>
      <Button blocked={busy} onClick={close} size="lg" variant="secondary">
        {t("Cancel")}
      </Button>
      <Button
        blocked={busy || !online || off}
        busy={busy}
        onClick={onClick}
        size="lg"
        variant="primary"
      >
        {busy ? working : failed || declined ? t("Try again") : label}
      </Button>
    </>
  );
  const dropped = (title: string) =>
    failed && (
      <Failure ref={failure} title={title}>
        {`${t("The connection dropped.")} ${t("The request is still open.")}`}
      </Failure>
    );

  const pay = (amount: number): DialogStep => {
    const price = amount / 100;
    const { tax, total } = withTax(price);
    const { left, cap, tier, resetsAt } = purchaseLimit(state, now);
    const over = price > left;
    return {
      title: t("Add {credits}?", { credits: credits(amount) }),
      description: t("{name} asked for them for {organization}.", {
        name,
        organization,
      }),
      pinned: true,
      status: busy ? t("Paying…") : "",
      actions: buttons(
        t("Pay {total}", { total: dollars(total) }),
        t("Paying…"),
        () => {
          setDeclined(false);
          save(() => {
            if (card === CARDS[0].value) finish(true);
            else {
              setDeclined(true);
              requestAnimationFrame(() => failure.current?.focus());
            }
          });
        },
        over,
      ),
      children: (
        <>
          {declined && !busy ? (
            <Failure ref={failure} title={t("Your card was declined")}>
              {t(
                "You weren't charged, and the request is still open. Choose another card, or ask your bank.",
              )}
            </Failure>
          ) : (
            dropped(t("Your payment didn't go through"))
          )}
          {over && (
            <Alert
              title={t("${amount} is more than your limit allows", {
                amount: number(price),
              })}
              tone="warning"
            >
              {t(
                "Tier {tier} can spend ${cap} in any 30 days, and you've used ${used}.",
                {
                  tier: String(tier),
                  cap: number(cap),
                  used: number(cap - left),
                },
              )}{" "}
              {t("You can add ${cap} from {date}.", {
                cap: number(cap),
                date: monthDay(resetsAt),
              })}
            </Alert>
          )}
          <Facts
            rows={[
              [t("Credits"), number(amount)],
              [t("Price"), dollars(price)],
              [t("Sales tax (8.875%)"), dollars(tax)],
              [t("Total today"), dollars(total)],
              [t("Credits after"), number(balance(state, now).paid + amount)],
            ]}
          />
          <Field
            hint={t("Sample cards. Nothing is charged.")}
            id="answer-card"
            label={t("Pay with")}
          >
            <OptionSelect
              aria-describedby="answer-card-hint"
              disabled={busy}
              id="answer-card"
              onChange={(next) => {
                setCard(next);
                setDeclined(false);
              }}
              options={CARDS.map(({ value, label }) => ({
                value,
                label: t(label),
              }))}
              value={card}
              variant="field"
            />
          </Field>
          {message(noteLabel)}
        </>
      ),
    };
  };

  const step = (): DialogStep => {
    if (!approve)
      return {
        title: t("Decline this request?"),
        description: t("{name} sees your message with the answer.", { name }),
        status: busy ? t("Declining…") : "",
        actions: buttons(t("Decline request"), t("Declining…"), () =>
          save(() => finish(false)),
        ),
        children: (
          <>
            {dropped(t("Your answer wasn't sent"))}
            {message(noteLabel, t("Say what they can do instead."))}
          </>
        ),
      };
    if (terms)
      return termsStep({
        text,
        title:
          chosen.kind === "terms"
            ? t("Accept the terms for {organization}", { organization })
            : t("Before your first purchase"),
        agreed,
        setAgreed,
        onAgree: () => {
          if (chosen.kind !== "terms") {
            clear();
            setTerms(false);
            return;
          }
          // Accepting is the answer, so nothing else has to be saved.
          updateDemo((current) =>
            changeAsk(current, id, {
              answer: {
                by: viewerOf(current).name,
                at: Date.now(),
                approved: true,
                note: "",
              },
            }),
          );
          onDone({ id, what: "approved" });
        },
        onDecline: onClose,
      });
    if (chosen.kind === "credits") return pay(chosen.credits);
    const role = chosen.kind === "role" ? chosen.role : "viewer";
    const person = peopleOf(state).find((one) => one.email === email);
    const [can, cannot] = abilities(role, text);
    return {
      title: t("Change {name}'s role to {role}?", {
        name,
        role: roleName(role, text),
      }),
      description: t("Their role is {role} now.", {
        role: roleName(person?.role ?? "viewer", text),
      }),
      status: busy ? t("Saving…") : "",
      actions: buttons(t("Change role"), t("Saving…"), () =>
        save(() => finish(true)),
      ),
      children: (
        <>
          {dropped(t("Nothing was changed"))}
          <Facts
            rows={[
              [t("They can then"), can],
              [t("They still can't"), cannot],
              [
                t("Projects"),
                role === "admin" || !person || person.projects === null
                  ? t("All projects")
                  : list(
                      projectsFor(person, projectsOf(state)).map(
                        ({ name }) => name,
                      ),
                    ),
              ],
            ]}
          />
        </>
      ),
    };
  };

  return (
    <Dialog
      {...step()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={returnTo}
    />
  );
}
