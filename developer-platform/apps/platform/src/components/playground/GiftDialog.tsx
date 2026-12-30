"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import {
  claimBy,
  GIFT_REWARD_CREDITS,
  type GiftOutcome,
  giftable,
  giftStatus,
  MAX_GIFT_CREDITS,
  MIN_GIFT_CREDITS,
  readCredits,
  type SentGift,
} from "@repo/shared/sim/gifts";
import { MINIMUM_PURCHASE_CREDITS } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Field, Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { flushSync } from "react-dom";
import { giftPath } from "./gifts";
import { useRequest } from "./hooks";
import { Facts, LinkField, Outcome } from "./ShareFields";

const MAX_NOTE = 120;
type Step = "form" | "ready" | "ask" | "back" | "claimed";

interface Props {
  /** A gift to take back. Leave it out to make a new one. */
  code?: string;
  onClose: () => void;
  returnTo?: () => HTMLElement | null;
}

/** Makes a gift from bought credits, or takes one back. Render it only while
 * it is open. */
export function GiftDialog({ code, onClose, returnTo }: Props) {
  const text = useText();
  const { t, to, credits, dollars, number, day } = text;
  const state = useDemo();
  const [step, setStep] = useState<Step>(code ? "ask" : "form");
  const [made, setMade] = useState(code);
  const [typed, setTyped] = useState("500");
  const [note, setNote] = useState("");
  const [outcome, setOutcome] = useState<GiftOutcome>("waits");
  const [checked, setChecked] = useState(false);
  const [uncopied, setUncopied] = useState(false);
  // Closing cancels a new gift, but it can't stop one from being taken back.
  const making = useRequest();
  const taking = useRequest(true);
  if (!state) return null;

  const most = giftable(state);
  const amount = readCredits(typed);
  const over = amount !== null && amount > most;
  const problem =
    amount === null || amount < MIN_GIFT_CREDITS
      ? t("Enter {count} credits or more.", { count: number(MIN_GIFT_CREDITS) })
      : amount > MAX_GIFT_CREDITS
        ? t("Enter {count} credits or fewer.", {
            count: number(MAX_GIFT_CREDITS),
          })
        : over
          ? t("You can gift up to {credits}.", { credits: credits(most) })
          : undefined;
  const error = checked ? problem : undefined;
  const gift = state.sentGifts.find((item) => item.code === made);
  const size = credits(gift?.credits ?? 0);
  const link = `${location.origin}${to(giftPath(made ?? ""))}`;

  const create = () => {
    setChecked(true);
    if (problem || amount === null) {
      document.getElementById("gift-credits")?.focus();
      return;
    }
    making.send(() => {
      const sent: SentGift = {
        code: crypto.randomUUID().slice(0, 8),
        credits: amount,
        note: note.trim(),
        createdAt: Date.now(),
        outcome,
        takenBackAt: null,
      };
      updateDemo((current) => ({
        ...current,
        sentGifts: [sent, ...current.sentGifts],
      }));
      setMade(sent.code);
      setStep("ready");
    });
  };

  const takeBack = () => {
    if (!gift) return;
    taking.send(() => {
      const next = { ...gift, takenBackAt: Date.now() };
      updateDemo((current) => ({
        ...current,
        sentGifts: current.sentGifts.map((item) =>
          item.code === gift.code ? next : item,
        ),
      }));
      setStep(giftStatus(next) === "claimed" ? "claimed" : "back");
    });
  };

  const close = () => {
    // The list has to change first, so focus doesn't go to a menu that's gone.
    if (taking.working) flushSync(taking.leave);
    onClose();
  };

  const again = () => {
    setMade(undefined);
    setTyped("500");
    setNote("");
    setOutcome("waits");
    setChecked(false);
    setStep("form");
  };

  const done = (
    <Button onClick={onClose} size="lg" variant="primary">
      {t("Done")}
    </Button>
  );

  /** The way back to a gift, to copy its link again or take it back. */
  const sent = state.sentGifts.length > 0 && (
    <p className="text-secondary">
      <a href={to(ROUTES.gifts)}>{t("See gifts you've sent")}</a>
    </p>
  );

  const buy: DialogStep = {
    title: t("Buy credits to send a gift"),
    description: t(
      "Gifts come from credits you've bought, so trial and gifted credits don't count. The smallest purchase is {amount}.",
      { amount: dollars(MINIMUM_PURCHASE_CREDITS / 100, 0) },
    ),
    children: sent,
    actions: (
      <>
        <Button onClick={onClose} size="lg" variant="secondary">
          {t("Not now")}
        </Button>
        <ButtonLink
          href={`${to(ROUTES.credits)}?add`}
          size="lg"
          variant="primary"
        >
          {t("Add credits")}
        </ButtonLink>
      </>
    ),
  };

  const steps: Record<Step, () => DialogStep> = {
    form: () => ({
      title: t("Gift credits"),
      note: (
        <Outcome
          failed={
            making.failed &&
            t(
              "We couldn't create the gift. Your {credits} are still in your balance.",
              { credits: credits(amount ?? 0) },
            )
          }
          working={making.working && t("Creating link")}
        />
      ),
      description:
        making.working &&
        t("If you cancel now, your {credits} stay in your balance.", {
          credits: credits(amount ?? 0),
        }),
      pinned: true,
      actions: (
        <>
          <Button onClick={onClose} size="lg" variant="secondary">
            {t("Cancel")}
          </Button>
          <Button
            blocked={making.working}
            onClick={create}
            size="lg"
            variant="primary"
          >
            {making.working
              ? t("Creating link")
              : making.failed
                ? t("Try again")
                : t("Create gift link")}
          </Button>
        </>
      ),
      children: (
        <>
          <div className="grid gap-4" inert={making.working}>
            <Input
              aria-describedby={error ? "gift-credits-hint" : "gift-worth"}
              data-autofocus
              error={error}
              id="gift-credits"
              inputMode="numeric"
              label={t("Credits")}
              maxLength={7}
              onChange={(event) => setTyped(event.target.value)}
              suffix={amount === null ? undefined : dollars(amount / 100)}
              value={typed}
            />
            <p className="visually-hidden" id="gift-worth">
              {amount !== null &&
                t("Worth {amount}", { amount: dollars(amount / 100) })}
            </p>
            <Input
              id="gift-note"
              label={t("Note (optional)")}
              maxLength={MAX_NOTE}
              onChange={(event) => setNote(event.target.value)}
              value={note}
            />
            <Field
              hint={t("Only in this demo. It sets what happens to your gift.")}
              id="gift-outcome"
              label={t("Demo outcome")}
            >
              <OptionSelect
                aria-describedby="gift-outcome-hint"
                id="gift-outcome"
                onChange={(value) => setOutcome(value as GiftOutcome)}
                options={[
                  { value: "waits", label: t("Nobody claims it yet") },
                  { value: "claimed", label: t("Someone claims it") },
                  {
                    value: "raced",
                    label: t("Someone claims it before you take it back"),
                  },
                ]}
                value={outcome}
                variant="field"
              />
            </Field>
          </div>

          <div className="grid gap-2 text-secondary text-text-secondary">
            <p>
              {t(
                "You have {count} purchased credits you can gift. Gifted and trial credits can't be gifted.",
                { count: number(most) },
              )}{" "}
              {error && over && (
                <a href={`${to(ROUTES.credits)}?add`}>{t("Add credits")}</a>
              )}
            </p>
            <p>
              {t(
                "You earn {count} promotional credits if someone new signs up with your gift and later buys credits. They expire after 12 months.",
                { count: number(GIFT_REWARD_CREDITS) },
              )}
            </p>
            <p>
              {t(
                "If the payment behind a gift is refunded or disputed, we cancel the gift. If someone has claimed it, we take the credits from your purchased credits.",
              )}
            </p>
          </div>
          {sent}
        </>
      ),
    }),
    ready: () => ({
      title: t("{credits} are waiting", { credits: size }),
      description: t(
        "Send the link to someone. In this demo, it opens only in this browser.",
      ),
      actions: (
        <>
          <div className="flex gap-2 max-sm:*:flex-1">
            <Button
              onClick={() => setStep("ask")}
              size="lg"
              variant="secondary"
            >
              {t("Take back gift")}
            </Button>
            <Button onClick={onClose} size="lg" variant="secondary">
              {t("Done")}
            </Button>
          </div>
          <CopyButton
            label={t("Copy link")}
            onCopied={() => setUncopied(false)}
            onFailed={() => setUncopied(true)}
            size="lg"
            text={link}
            variant="primary"
          >
            {t("Copy link")}
          </CopyButton>
        </>
      ),
      children: gift && (
        <>
          <LinkField failed={uncopied} id="gift-link" link={link} />
          <Facts
            rows={[
              [t("Created"), day(gift.createdAt, true)],
              [t("Claim by"), day(claimBy(gift), true)],
              [t("Your reward"), t("Not started")],
            ]}
          />
          <p className="text-secondary text-text-secondary">
            {t(
              "If nobody claims them, all {credits} come back to your balance.",
              {
                credits: size,
              },
            )}
          </p>
          {sent}
        </>
      ),
    }),
    ask: () => ({
      title: t("Take back this gift?"),
      note: (
        <Outcome
          failed={
            taking.failed &&
            t(
              "We couldn't take the gift back. Its link still works, and the gift still holds the {credits}.",
              { credits: size },
            )
          }
          working={taking.working && t("Taking back gift")}
        />
      ),
      description: taking.working
        ? t("You can close this. We'll keep going, and Gifts shows the result.")
        : t(
            "Its link stops working right away, and all {credits} return to your balance. You can't turn the link back on, but you can make a new gift.",
            { credits: size },
          ),
      actions: (
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {taking.working ? t("Close") : t("Keep gift")}
          </Button>
          <Button
            blocked={taking.working}
            onClick={takeBack}
            size="lg"
            variant="danger"
          >
            {taking.working
              ? t("Taking back gift")
              : taking.failed
                ? t("Try again")
                : t("Take back gift")}
          </Button>
        </>
      ),
      children: gift && (
        <>
          <Facts
            rows={[
              [t("Gift"), size],
              [t("Claim by"), day(claimBy(gift), true)],
            ]}
          />
        </>
      ),
    }),
    back: () => ({
      title: t("Your {credits} are back", { credits: size }),
      description: t(
        "The gift link no longer works. Anyone who opens it sees that the gift isn't available.",
      ),
      actions: (
        <>
          <Button onClick={again} size="lg" variant="secondary">
            {t("Create another gift")}
          </Button>
          {done}
        </>
      ),
      children: <Facts rows={[[t("Purchased credits"), number(most)]]} />,
    }),
    claimed: () => ({
      title: t("Someone just claimed this gift"),
      description: t(
        "They claimed it before you took it back, so the credits are in their balance now.",
      ),
      actions: done,
      children: (
        <Facts
          rows={[
            [t("Gift"), size],
            [t("Your reward"), t("Pending")],
          ]}
        />
      ),
    }),
  };

  const screen =
    step === "form" && most < MIN_GIFT_CREDITS ? buy : steps[step]();
  return <Dialog {...screen} onClose={close} open returnTo={returnTo} />;
}
