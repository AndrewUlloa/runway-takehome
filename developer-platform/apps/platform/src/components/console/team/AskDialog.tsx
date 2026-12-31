import { useText } from "@repo/shared/content/text";
import {
  type Ask,
  answerers,
  ask,
  askError,
  changeAsk,
  MAX_ASK_CREDITS,
  sameWish,
  type Wish,
} from "@repo/shared/sim/approvals";
import { paceOf } from "@repo/shared/sim/console/usage";
import { readCredits } from "@repo/shared/sim/gifts";
import { type Role, viewerOf } from "@repo/shared/sim/organization";
import {
  balance,
  type DemoState,
  MINIMUM_PURCHASE_CREDITS,
} from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input, Textarea } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Failure, useSave } from "../settings/use-save";
import { ROLES, roleHint, roleName } from "./roles";

export const MAX_NOTE = 300;

export type AskStep = "credits" | "already" | "role" | "terms" | "withdraw";
export type AskDone =
  | { what: "sent"; id: string }
  | { what: "joined"; id: string }
  | { what: "withdrawn" | "left" };

/** Someone asks for what their role can't do. */
export function AskDialog({
  state,
  first,
  chosen,
  open,
  onClose,
  onDone,
  returnTo,
}: {
  state: DemoState;
  first: AskStep;
  /** The request to withdraw, or to send again. */
  chosen: Ask | null;
  open: boolean;
  onClose: () => void;
  onDone: (done: AskDone) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, count, credits, dollars, list, number, ago } = text;
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [now] = useState(() => Date.now());
  const [step, setStep] = useState(first);
  const [amount, setAmount] = useState(() =>
    number(chosen?.kind === "credits" ? chosen.credits : 5000),
  );
  const [error, setError] = useState("");
  const [note, setNote] = useState(chosen?.note ?? "");
  const viewer = viewerOf(state);
  const roles = ROLES.filter((role) => role !== viewer.role);
  const [role, setRole] = useState<Role>(
    chosen?.kind === "role"
      ? chosen.role
      : roles.includes("developer")
        ? "developer"
        : "admin",
  );
  const same = sameWish(state, now);

  const wanted = readCredits(amount) ?? Number.NaN;
  const known = askError(wanted) === null;
  const { perDay } = paceOf(state, balance(state, now).paid, now);
  const days = Math.round(wanted / perDay);

  const names = (kind: Ask["kind"]) =>
    list(answerers(state, kind).map(({ name }) => name));

  const close = () => {
    if (!busy) onClose();
  };
  const send = (wish: Wish) =>
    save(() => {
      const id = crypto.randomUUID();
      updateDemo((current) => ask(current, id, wish, note.trim()));
      onDone({ what: "sent", id });
    });
  const sendCredits = () => {
    if (busy || !online) return;
    const problem = askError(wanted);
    if (problem) {
      setError(
        problem === "low"
          ? t("Ask for at least {credits}, the smallest amount to buy.", {
              credits: credits(MINIMUM_PURCHASE_CREDITS),
            })
          : problem === "high"
            ? t("Ask for {credits} or fewer.", {
                credits: credits(MAX_ASK_CREDITS),
              })
            : t("Credits are sold in hundreds, such as {count}.", {
                count: number(Math.ceil(wanted / 100) * 100),
              }),
      );
      document.getElementById("ask-amount")?.focus();
      return;
    }
    send({ kind: "credits", credits: wanted });
  };
  const joined = same?.also.includes(viewer.email) ?? false;
  const join = () =>
    save(() => {
      if (!same) return;
      updateDemo((current) =>
        changeAsk(current, same.id, { also: [...same.also, viewer.email] }),
      );
      onDone({ what: "joined", id: same.id });
    });
  const withdraw = () =>
    save(() => {
      if (!chosen) return;
      const own = chosen.email === viewer.email;
      updateDemo((current) =>
        changeAsk(
          current,
          chosen.id,
          own
            ? { withdrawn: true }
            : { also: chosen.also.filter((email) => email !== viewer.email) },
        ),
      );
      onDone({ what: own ? "withdrawn" : "left" });
    });

  const dropped = failed && (
    <Failure ref={failure} title={t("Your request wasn't sent")}>
      {`${t("The connection dropped.")} ${t("Everything you wrote is still here.")}`}
    </Failure>
  );
  const message = (
    <Textarea
      id="ask-note"
      label={t("Message (optional)")}
      maxLength={MAX_NOTE}
      onChange={(event) => setNote(event.target.value)}
      readOnly={busy}
      rows={2}
      value={note}
    />
  );
  const buttons = (onClick?: () => void) => (
    <>
      <Button blocked={busy} onClick={close} size="lg" variant="secondary">
        {t("Cancel")}
      </Button>
      <Button
        blocked={busy || !online}
        busy={busy}
        busyLabel={t("Sending…")}
        form={onClick ? undefined : "ask-form"}
        onClick={onClick}
        size="lg"
        type={onClick ? "button" : "submit"}
        variant="primary"
      >
        {failed ? t("Try again") : t("Send request")}
      </Button>
    </>
  );
  const status = busy ? t("Sending…") : "";

  const steps: Record<AskStep, () => DialogStep> = {
    credits: () => ({
      title: t("Ask for credits"),
      description: t(
        "Your role is {role}, so someone else needs to buy them.",
        { role: roleName(viewer.role, text) },
      ),
      status,
      actions: buttons(),
      children: (
        <form
          className="form"
          id="ask-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            sendCredits();
          }}
        >
          {dropped}
          <Input
            data-autofocus
            error={error}
            hint={
              known
                ? `${t("{price} before tax.", { price: dollars(wanted / 100) })}${
                    perDay > 0 && days > 0
                      ? ` ${count(
                          days,
                          "About {count} day at your usual pace.",
                          "About {count} days at your usual pace.",
                        )}`
                      : ""
                  }`
                : undefined
            }
            id="ask-amount"
            inputMode="numeric"
            label={t("Credits")}
            maxLength={11}
            onChange={(event) => {
              setAmount(event.target.value);
              setError("");
            }}
            readOnly={busy}
            suffix={t("credits")}
            value={amount}
          />
          {message}
          <p className="text-secondary text-text-secondary">
            {t("{people} can add credits, so they get your request.", {
              people: names("credits"),
            })}
          </p>
        </form>
      ),
    }),
    already: () => ({
      title: t("{name} already asked", { name: same?.name ?? "" }),
      description: same?.kind === "credits" && (
        <>
          {t("They asked for {credits} {time}, and nobody has answered yet.", {
            credits: credits(same.credits),
            time: ago(same.sentAt),
          })}
        </>
      ),
      status,
      actions: (
        <>
          <Button
            blocked={busy}
            onClick={() => setStep("credits")}
            size="lg"
            variant="secondary"
          >
            {t("Ask for a different amount")}
          </Button>
          {!joined && (
            <Button
              blocked={busy || !online}
              busy={busy}
              busyLabel={t("Tell me too")}
              onClick={join}
              size="lg"
              variant="primary"
            >
              {failed ? t("Try again") : t("Tell me too")}
            </Button>
          )}
        </>
      ),
      children: (
        <>
          {dropped}
          <p className="text-secondary text-text-secondary">
            {joined
              ? t("The answer comes to you as well.")
              : t(
                  "Tell me too sends you the answer, and shows that you need the credits as well.",
                )}
          </p>
        </>
      ),
    }),
    role: () => ({
      title: t("Ask for another role"),
      description: t(
        "You're a member with the {role} role. An owner or admin can change it.",
        { role: roleName(viewer.role, text) },
      ),
      status,
      actions: buttons(() => send({ kind: "role", role })),
      children: (
        <>
          {dropped}
          <Choices
            disabled={busy}
            hint={roleHint(role, text)}
            label={t("Role you need")}
            onChange={setRole}
            options={roles.map((value) => ({
              value: value as Role,
              label: roleName(value, text),
            }))}
            value={role}
          />
          {message}
          <p className="text-secondary text-text-secondary">
            {t("{people} get your request. It ends after 7 days.", {
              people: names("role"),
            })}
          </p>
        </>
      ),
    }),
    terms: () => ({
      title: t("Someone needs to accept the terms"),
      description: t(
        "Nobody has accepted Runway's Terms of Use yet, so requests don't run. Only an owner or admin can.",
      ),
      status,
      actions: buttons(() => send({ kind: "terms" })),
      children: (
        <>
          {dropped}
          {message}
        </>
      ),
    }),
    withdraw: () => ({
      title: t("Withdraw your request?"),
      description: t(
        "Nobody can answer it anymore. You can ask again at any time.",
      ),
      size: "small",
      status: busy ? t("Withdrawing…") : "",
      actions: (
        <>
          <Button
            blocked={busy}
            data-autofocus
            onClick={close}
            size="lg"
            variant="secondary"
          >
            {t("Keep it")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            busyLabel={t("Withdrawing…")}
            onClick={withdraw}
            size="lg"
            variant="danger"
          >
            {failed ? t("Try again") : t("Withdraw")}
          </Button>
        </>
      ),
      children: failed && (
        <Failure ref={failure} title={t("Your request wasn't withdrawn")}>
          {`${t("The connection dropped.")} ${t("They can still answer it.")}`}
        </Failure>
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
