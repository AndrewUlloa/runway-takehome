import { useText } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
} from "@repo/shared/sim/console/ledger";
import type { LimitKind, LimitRequest } from "@repo/shared/sim/limits";
import { viewerOf } from "@repo/shared/sim/organization";
import { SAMPLE_EMAIL } from "@repo/shared/sim/store";
import { Alert } from "@repo/shared/ui/alert";
import { Button } from "@repo/shared/ui/button";
import { Choices } from "@repo/shared/ui/choices";
import { Dialog } from "@repo/shared/ui/dialog";
import { Field, Hint, Input, Textarea } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { plain, readWhole, type Update } from "../billing/words";
import { MAX_CAP_LENGTH } from "../settings/cap";
import { Failure, useSave } from "../settings/use-save";
import { askedFor, kindName, limitOf, modelName } from "./words";

const KINDS: readonly LimitKind[] = ["daily", "at-once", "buying"];

/** Fixed, because a demo shouldn't collect a real message. */
const SAMPLE_WHY =
  "We're adding video to our app in March, so we expect more requests.";

interface Props {
  open: boolean;
  onClose: () => void;
  returnTo: () => HTMLElement | null;
  update: Update;
}

/** Asks for more than the next tier gives. */
export function AskDialog({
  tier,
  start,
  models,
  has,
  waiting,
  open,
  onClose,
  onSent,
  returnTo,
  update,
}: Props & {
  tier: number;
  start: { kind: LimitKind; model: ConsoleModel };
  models: readonly ConsoleModel[];
  /** What the account has now. */
  has: (kind: LimitKind, model: ConsoleModel) => number;
  /** A request that is already in review. */
  waiting: LimitRequest | null;
  onSent: () => void;
}) {
  const text = useText();
  const { t, number, monthDay } = text;
  const online = useOnline();
  const [kind, setKind] = useState(start.kind);
  const [model, setModel] = useState(start.model);
  const [amount, setAmount] = useState("");
  const [tried, setTried] = useState(false);
  const { busy, failed, failure, save } = useSave();

  const buying = kind === "buying";
  const show = (value: number) => (buying ? plain(value, text) : number(value));
  const now = has(kind, model);
  const typed = readWhole(amount);
  const more = tier < 5 ? limitOf(kind, tier + 1) : 0;
  const next = { tier: String(tier + 1), more: show(more) };
  const hint = [
    buying
      ? t("You can buy up to {amount} now.", { amount: show(now) })
      : t("You have {count} now.", { count: show(now) }),
    more > now &&
      (kind === "daily"
        ? t("Tier {tier} gives you at least {more}.", next)
        : t("Tier {tier} gives you {more}.", next)),
  ]
    .filter(Boolean)
    .join(" ");
  const errors = {
    amount:
      typed === undefined
        ? t("Enter a whole number, such as {example}.", {
            example: show(now * 2),
          })
        : typed <= now
          ? t("You already have {count}. Enter a higher number.", {
              count: show(now),
            })
          : "",
  };

  const submit = () => {
    if (busy || !online) return;
    setTried(true);
    if (errors.amount) {
      document.getElementById("amount")?.focus();
      return;
    }
    save(() => {
      const limitRequest = {
        kind,
        model,
        amount: typed ?? 0,
        at: Date.now(),
      };
      update((state) => ({
        ...state,
        limitRequest: { ...limitRequest, email: viewerOf(state).email },
      }));
      onSent();
    });
  };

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
            busy={busy}
            form="ask-form"
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy ? t("Sending…") : failed ? t("Try again") : t("Send request")}
          </Button>
        </>
      }
      description={
        tier === 5
          ? t(
              "You're on the highest tier, so we look at each request. We'll reply by email.",
            )
          : t("Use this if the next tier isn't enough. We'll reply by email.")
      }
      locked={busy}
      offline={!online}
      onClose={onClose}
      open={open}
      pinned
      returnTo={returnTo}
      status={busy ? t("Sending…") : ""}
      title={t("Ask for higher limits")}
    >
      <form
        className="form"
        id="ask-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {failed && (
          <Failure ref={failure} title={t("Your request wasn't sent")}>
            {`${t("The connection dropped.")} ${t("What you wrote is still here.")}`}
          </Failure>
        )}
        {waiting && (
          <Alert title={t("You already have a request in review")} tone="info">
            {t("This one replaces your request from {date}.", {
              date: monthDay(waiting.at),
            })}
          </Alert>
        )}
        <Choices
          disabled={busy}
          label={t("What you need more of")}
          onChange={(value) => {
            setKind(value);
            setAmount("");
            setTried(false);
          }}
          options={KINDS.map((value) => ({
            value,
            label: kindName(value, text),
          }))}
          value={kind}
        />
        {!buying && (
          <Field id="ask-model" label={t("Model")}>
            <Select
              disabled={busy}
              items={models.map((value) => ({
                value,
                label: modelName(value),
              }))}
              onValueChange={(value) => value && setModel(value)}
              value={model}
            >
              <SelectTrigger id="ask-model" variant="field">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {models.map((value) => (
                  <SelectItem key={value} value={value}>
                    {CONSOLE_MODELS[value].name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        )}
        <Input
          data-autofocus
          error={tried ? errors.amount : ""}
          hint={hint}
          id="amount"
          inputMode="numeric"
          label={buying ? t("Dollars in 30 days") : kindName(kind, text)}
          maxLength={MAX_CAP_LENGTH}
          onBlur={() => typed && setAmount(show(typed))}
          onChange={(event) => setAmount(event.target.value)}
          readOnly={busy}
          value={amount}
        />
        <Textarea
          hint={t(
            "A sample message. You can't type your own in this demo, and nothing is sent or saved.",
          )}
          id="why"
          label={t("What it's for")}
          readOnly
          rows={3}
          value={t(SAMPLE_WHY)}
        />
      </form>
    </Dialog>
  );
}

/** Shows a request that is in review, and withdraws it. */
export function RequestDialog({
  request,
  has,
  open,
  onClose,
  onWithdrawn,
  returnTo,
  update,
}: Props & { request: LimitRequest; has: number; onWithdrawn: () => void }) {
  const text = useText();
  const { t, day, number } = text;
  const online = useOnline();
  const [asking, setAsking] = useState(false);
  const { busy, failed, failure, save } = useSave();
  const { kind, model, amount, at } = request;
  const show = (value: number) =>
    kind === "buying" ? plain(value, text) : number(value);

  if (asking)
    return (
      <Dialog
        actions={
          <>
            <Button
              blocked={busy}
              data-autofocus
              onClick={onClose}
              size="lg"
              variant="secondary"
            >
              {t("Keep request")}
            </Button>
            <Button
              blocked={busy || !online}
              busy={busy}
              onClick={() =>
                save(() => {
                  update((state) => ({ ...state, limitRequest: null }));
                  onWithdrawn();
                })
              }
              size="lg"
              variant="danger"
            >
              {busy
                ? t("Withdrawing…")
                : failed
                  ? t("Try again")
                  : t("Withdraw request")}
            </Button>
          </>
        }
        description={`${t("We stop reviewing it, and your limits stay as they are.")} ${t("If you change your mind, you need to send a new one.")}`}
        locked={busy}
        offline={!online}
        onClose={onClose}
        open={open}
        returnTo={returnTo}
        size="small"
        status={busy ? t("Withdrawing…") : ""}
        title={t("Withdraw your request?")}
      >
        {failed && (
          <Failure ref={failure} title={t("Your request is still in review")}>
            {t("The connection dropped.")}
          </Failure>
        )}
        <p>{askedFor(request, text)}</p>
      </Dialog>
    );
  return (
    <Dialog
      actions={
        <>
          <Button
            blocked={!online}
            onClick={() => setAsking(true)}
            size="lg"
            variant="secondary"
          >
            {t("Withdraw request")}
          </Button>
          <Button onClick={onClose} size="lg" variant="primary">
            {t("Close")}
          </Button>
        </>
      }
      description={`${t("Sent on {date}.", { date: day(at, true) })} ${t("We'll email {email} with an answer.", { email: request.email ?? SAMPLE_EMAIL })}`}
      offline={!online}
      onClose={onClose}
      open={open}
      returnTo={returnTo}
      title={t("Your request")}
    >
      <dl className="facts">
        {[
          [t("Status"), t("In review")],
          ...(kind === "buying" ? [] : [[t("Model"), modelName(model)]]),
          [
            kindName(kind, text),
            t("{count}. You have {has} now", {
              count: show(amount),
              has: show(has),
            }),
          ],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="written">
        <p>{t("What it's for")}</p>
        <p>{t(SAMPLE_WHY)}</p>
      </div>
      <Hint>{t("This is a demo, so nothing was sent.")}</Hint>
    </Dialog>
  );
}
