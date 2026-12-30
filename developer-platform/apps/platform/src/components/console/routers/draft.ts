import type { Text } from "@repo/shared/content/text";
import {
  MAKES,
  type Makes,
  type Prefer,
  type Rules,
  routerNameError,
} from "@repo/shared/sim/routers";
import { readCap } from "../settings/cap";

/** The rules as they stand in the form, with limits as typed. */
export interface Draft extends Omit<Rules, "limits"> {
  limits: Record<Makes, string>;
}

export const LIMIT_IDS: Record<Makes, string> = {
  video: "router-video",
  image: "router-image",
  audio: "router-audio",
};

/** Errors by the ID of their field, so focus can go to the first one. */
export type Errors = Partial<Record<string, string>>;

export const toDraft = (rules: Rules, { number }: Text): Draft => {
  const typed = (makes: Makes) => {
    const limit = rules.limits[makes];
    return limit === null ? "" : number(limit);
  };
  return {
    ...rules,
    limits: {
      video: typed("video"),
      image: typed("image"),
      audio: typed("audio"),
    },
  };
};

/** The rules to save, and what has to change first. */
export function readDraft(draft: Draft, { t, number }: Text) {
  const errors: Errors = {};
  const name = routerNameError(draft.name, t);
  if (name) errors["router-name"] = name;
  if (draft.mode !== "all" && draft.models.length === 0)
    errors["router-models"] = t("Choose at least one model.");
  const limits: Rules["limits"] = { video: null, image: null, audio: null };
  for (const makes of MAKES) {
    const limit = readCap(draft.limits[makes]);
    if (limit === undefined || limit === 0)
      errors[LIMIT_IDS[makes]] = t(
        "Enter a whole number of credits, such as {example}.",
        { example: number(60) },
      );
    else limits[makes] = limit;
  }
  const rules: Rules = {
    name: draft.name.trim(),
    description: draft.description.trim(),
    mode: draft.mode,
    models: draft.mode === "all" ? [] : draft.models,
    prefer: draft.prefer,
    limits,
    fallback: draft.fallback,
  };
  return { rules, errors };
}

/** The models keep the order they were chosen in, which changes nothing. */
const inOrder = (rules: Rules) => ({
  ...rules,
  models: [...rules.models].sort(),
});

/** Whether the form differs from what is saved. */
export const isEdited = (draft: Draft, saved: Rules, text: Text) => {
  const { rules, errors } = readDraft(draft, text);
  const before = readDraft(toDraft(saved, text), text).rules;
  return (
    Object.keys(errors).length > 0 ||
    JSON.stringify(inOrder(rules)) !== JSON.stringify(inOrder(before))
  );
};

export const focusFirst = (errors: Errors) => {
  const fields = [
    "router-name",
    "router-id",
    "router-models",
    ...Object.values(LIMIT_IDS),
  ];
  const first = fields.find((id) => errors[id]);
  if (first) document.getElementById(first)?.focus();
};

export const preferName = (prefer: Prefer, { t }: Text) =>
  ({ cost: t("Lower cost"), speed: t("Speed"), quality: t("Quality") })[prefer];

export const modelsName = ({ mode, models }: Rules, { t, count }: Text) =>
  mode === "all"
    ? t("All models")
    : mode === "only"
      ? count(models.length, "Only {count} model", "Only {count} models")
      : count(models.length, "All except {count}", "All except {count}");
