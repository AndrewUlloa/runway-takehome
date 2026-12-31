import type { Text } from "@repo/shared/content/text";
import {
  type Autobilling,
  CARDS,
  cardOf,
  failuresOf,
  taxOn,
} from "@repo/shared/sim/billing";
import type { DemoState } from "@repo/shared/sim/store";
import type { CardId } from "@repo/shared/sim/tiers";

export const RECEIPTS_TO = "accounts@northlight.example";
export const PAYMENT_MS = 1400;

/** Where the page gets its account, and how it changes it. An example keeps
 * its changes to itself. */
export type Update = (change: (state: DemoState) => DemoState) => void;

export const cardName = (id: CardId, { t }: Text) =>
  CARDS[id].brand === "Visa"
    ? t("Visa ending in {last4}", { last4: id })
    : t("Mastercard ending in {last4}", { last4: id });

/** A card that just failed fails again. */
export const declines = (state: DemoState, card: CardId) =>
  card === "0002" || (failuresOf(state).length > 0 && card === cardOf(state));

/** The amount, its tax and the total. */
export const totals = (
  amount: number,
  total: string,
  { t, credits, dollars }: Text,
): [string, string][] => [
  [credits(amount * 100), dollars(amount)],
  [t("Sales tax (8.875%)"), dollars(taxOn(amount))],
  [total, dollars(amount + taxOn(amount))],
];

/** Whole dollars without cents. */
export const plain = (amount: number, { dollars }: Text) => dollars(amount, 0);

export const autobillingTerms = (
  { add, below, monthly }: Autobilling,
  text: Text,
  again = false,
) => {
  const { t, number } = text;
  const values = {
    amount: plain(add, text),
    count: number(below),
    limit: plain(monthly, text),
  };
  return again
    ? t(
        "Autobilling starts again. It adds {amount} plus tax when you're below {count} credits, up to {limit} a month before tax, until you turn it off in Billing.",
        values,
      )
    : t(
        "Adds {amount} plus tax when you're below {count} credits, up to {limit} a month before tax, until you turn it off in Billing.",
        values,
      );
};

/** Such as "About 6 days at your usual 2,180 a day". */
export const lasts = (
  credits: number,
  perDay: number,
  { t, count, number }: Text,
) => {
  if (perDay < 1) return "";
  const days = Math.round(credits / perDay);
  const usual = { usual: number(perDay) };
  if (days < 1) return t("Less than a day at your usual {usual} a day", usual);
  if (days > 365)
    return t("More than a year at your usual {usual} a day", usual);
  return count(
    days,
    "About {count} day at your usual {usual} a day",
    "About {count} days at your usual {usual} a day",
    usual,
  );
};

/** Reads "$1,000" or "1000". Undefined isn't a whole number. */
export const readWhole = (typed: string) => {
  const text = typed.normalize("NFKC").replace(/[$\s]|US/g, "");
  return /^(\d+|\d{1,3}([,.'’]\d{3})+)$/.test(text)
    ? Number(text.replace(/\D/g, ""))
    : undefined;
};

/** Such as "Your 32,480 credits last about 15 days." */
export const lastsFor = (left: number, perDay: number, text: Text) => {
  const { t, count, credits } = text;
  const days = Math.round(left / perDay);
  const values = { credits: credits(left) };
  return perDay < 1 || days > 365
    ? t("You have {credits}.", values)
    : days < 1
      ? t("Your {credits} last less than a day.", values)
      : count(
          days,
          "Your {credits} last about {count} day.",
          "Your {credits} last about {count} days.",
          values,
        );
};
