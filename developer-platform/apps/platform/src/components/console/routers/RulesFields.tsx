import { useText } from "@repo/shared/content/text";
import {
  EXAMPLE_MODELS,
  MAX_DESCRIPTION_LENGTH,
  MAX_ROUTER_NAME_LENGTH,
  modelName,
  ROUTER_MODELS,
} from "@repo/shared/sim/routers";
import { Choices } from "@repo/shared/ui/choices";
import { Hint, Input } from "@repo/shared/ui/field";
import { MultiCombobox } from "@repo/shared/ui/multi-combobox";
import { Switch } from "@repo/shared/ui/switch";
import { TriangleAlert, X } from "lucide-react";
import type { ReactNode } from "react";
import { MAX_CAP_LENGTH } from "../settings/cap";
import { type Draft, type Errors, LIMIT_IDS } from "./draft";

const PICKER = "router-models";

/** The name and every rule, for a new router and for a saved one. */
export function RulesFields({
  draft,
  onChange,
  errors,
  busy,
  autofocus,
  children,
  retiring,
}: {
  draft: Draft;
  onChange: (change: Partial<Draft>) => void;
  errors: Errors;
  busy: boolean;
  /** Starts in the name. */
  autofocus?: boolean;
  /** A model that will stop working, and when. */
  retiring?: { id: string; date: string };
  /** Goes after the name. */
  children?: ReactNode;
}) {
  const { t, count } = useText();
  const { mode, models } = draft;
  const kinds = { video: t("Video"), image: t("Image"), audio: t("Audio") };
  const limits = {
    video: t("Most for a video"),
    image: t("Most for an image"),
    audio: t("Most for audio"),
  };

  const remove = (id: string) => {
    const at = models.indexOf(id);
    const left = models.filter((one) => one !== id);
    onChange({ models: left });
    // Focus goes to the next one, or to the list when none are left.
    const next = left[Math.min(at, left.length - 1)];
    requestAnimationFrame(() =>
      document.getElementById(next ? `remove-${next}` : PICKER)?.focus(),
    );
  };

  return (
    <div className="rules" data-busy={busy || undefined}>
      <div className="rules-names">
        <Input
          // biome-ignore lint/a11y/noAutofocus: a new router starts with its name
          autoFocus={autofocus}
          error={errors["router-name"]}
          id="router-name"
          label={t("Name")}
          maxLength={MAX_ROUTER_NAME_LENGTH}
          onChange={(event) => onChange({ name: event.target.value })}
          readOnly={busy}
          value={draft.name}
        />
        {children}
        <Input
          id="router-description"
          label={t("Description (optional)")}
          maxLength={MAX_DESCRIPTION_LENGTH}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder={t("What it's for")}
          readOnly={busy}
          value={draft.description}
        />
      </div>
      <div className="rules-models">
        <Choices
          disabled={busy}
          hint={
            mode === "all"
              ? t("New models join by themselves when they launch.")
              : mode === "only"
                ? t("New models never join by themselves.")
                : t("New models still join by themselves when they launch.")
          }
          label={t("Allowed models")}
          onChange={(next) => onChange({ mode: next })}
          options={[
            { value: "all", label: t("All models") },
            { value: "only", label: t("Only these") },
            { value: "except", label: t("All except these") },
          ]}
          value={mode}
        />
        {mode !== "all" && models.length > 0 && (
          <ul aria-label={t("Chosen models")} className="chips">
            {models.map((id) => (
              <li key={id}>
                {id === retiring?.id && (
                  <TriangleAlert
                    aria-hidden
                    className="text-text-warning"
                    size={16}
                    strokeWidth={1.5}
                  />
                )}
                <span>
                  {modelName(id)}
                  {id === retiring?.id && (
                    <span className="visually-hidden">
                      {" "}
                      {t("Retires on {date}", { date: retiring.date })}
                    </span>
                  )}
                </span>
                <button
                  aria-disabled={busy || undefined}
                  aria-label={t("Remove {name}", { name: modelName(id) })}
                  id={`remove-${id}`}
                  onClick={() => !busy && remove(id)}
                  type="button"
                >
                  <X aria-hidden size={16} strokeWidth={1.5} />
                </button>
              </li>
            ))}
          </ul>
        )}
        {mode !== "all" && (
          <div className="grid gap-1.5">
            <MultiCombobox
              chosen={count(models.length, "{count} chosen", "{count} chosen")}
              describedBy={errors[PICKER] ? `${PICKER}-hint` : undefined}
              disabled={busy}
              empty={(query) =>
                t("No models match “{query}”. Check the spelling.", { query })
              }
              heading={t("Choose models")}
              id={PICKER}
              invalid={Boolean(errors[PICKER])}
              label={t("Add models")}
              onChange={(next) =>
                // New ones go last, so the others keep their place.
                onChange({
                  models: [
                    ...models.filter((id) => next.includes(id)),
                    ...next.filter((id) => !models.includes(id)),
                  ],
                })
              }
              options={[
                ...(retiring ? EXAMPLE_MODELS : []),
                ...ROUTER_MODELS,
              ].map(({ id, name, makes }) => ({
                value: id,
                label: name,
                detail: kinds[makes],
              }))}
              placeholder={t("Search models")}
              values={models}
            />
            {errors[PICKER] && (
              <Hint id={`${PICKER}-hint`} tone="danger">
                {errors[PICKER]}
              </Hint>
            )}
          </div>
        )}
      </div>
      <Choices
        disabled={busy}
        hint={
          draft.prefer === "cost"
            ? t("The cheapest model that can do the job.")
            : draft.prefer === "speed"
              ? t("The fastest model that can do the job.")
              : t("The best model that can do the job.")
        }
        label={t("Prefer")}
        onChange={(prefer) => onChange({ prefer })}
        options={[
          { value: "cost", label: t("Lower cost") },
          { value: "speed", label: t("Speed") },
          { value: "quality", label: t("Quality") },
        ]}
        value={draft.prefer}
      />
      <div className="grid gap-2">
        <div className="rules-limits">
          {(["video", "image", "audio"] as const).map((makes) => (
            <Input
              aria-describedby={
                errors[LIMIT_IDS[makes]]
                  ? `${LIMIT_IDS[makes]}-hint limits-hint`
                  : "limits-hint"
              }
              error={errors[LIMIT_IDS[makes]]}
              id={LIMIT_IDS[makes]}
              inputMode="numeric"
              key={makes}
              label={limits[makes]}
              maxLength={MAX_CAP_LENGTH}
              onChange={(event) =>
                onChange({
                  limits: { ...draft.limits, [makes]: event.target.value },
                })
              }
              placeholder={t("No limit")}
              readOnly={busy}
              suffix={draft.limits[makes] ? t("credits") : undefined}
              value={draft.limits[makes]}
            />
          ))}
        </div>
        <Hint id="limits-hint">
          {t("Models that would cost more than this are skipped.")}{" "}
          {t("Gen-4.5 costs 60 credits for 5 seconds of video.")}
        </Hint>
      </div>
      <div className="rules-switch">
        <Switch
          aria-describedby="fallback-hint"
          aria-labelledby="fallback-label"
          checked={draft.fallback}
          id="fallback"
          onCheckedChange={(fallback) => onChange({ fallback })}
          readOnly={busy}
        />
        <div>
          <label className="font-medium" htmlFor="fallback" id="fallback-label">
            {t("Try the next model when one is busy")}
          </label>
          <Hint id="fallback-hint">
            {t(
              "Otherwise requests wait their turn when you reach the most you can run at once.",
            )}
          </Hint>
        </div>
      </div>
    </div>
  );
}
