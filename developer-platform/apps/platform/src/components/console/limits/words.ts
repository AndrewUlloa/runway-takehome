import type { Text } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
} from "@repo/shared/sim/console/ledger";
import {
  atOnceLimit,
  dailyLimit,
  type LimitKind,
  type LimitRequest,
} from "@repo/shared/sim/limits";
import { TIERS } from "@repo/shared/sim/tiers";
import { plain } from "../billing/words";

export const modelName = (model: ConsoleModel) => CONSOLE_MODELS[model].name;

/** From here a limit or a cap comes with a warning. */
export const NEAR = 0.8;

/** The part that is used, in whole percent. It says 100% only when it's so. */
export const shareOf = (used: number, max: number) =>
  used >= max ? 1 : Math.min(0.99, Math.round((used / max) * 100) / 100);

/** What a tier gives of one kind. */
export const limitOf = (kind: LimitKind, tier: number) =>
  kind === "daily"
    ? dailyLimit(tier)
    : kind === "at-once"
      ? atOnceLimit(tier)
      : TIERS[tier - 1].monthly;

export const kindName = (kind: LimitKind, { t }: Text) =>
  ({
    daily: t("Requests a day"),
    "at-once": t("Running at once"),
    buying: t("Buying credits"),
  })[kind];

/** What someone asked for, as a sentence. */
export const askedFor = (
  { kind, model, amount }: Omit<LimitRequest, "why" | "at">,
  text: Text,
) => {
  const { t, number } = text;
  const values = { count: number(amount), model: modelName(model) };
  return kind === "daily"
    ? t("You asked for {count} {model} requests a day.", values)
    : kind === "at-once"
      ? t("You asked to run {count} {model} requests at once.", values)
      : t("You asked to buy {amount} in 30 days.", {
          amount: plain(amount, text),
        });
};
