import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { PRESETS } from "@repo/shared/sim/presets";
import {
  type GenerationRequest,
  type ImageRequest,
  MODELS,
  type RequestErrors,
} from "@repo/shared/sim/request";
import type { Scenario } from "@repo/shared/sim/task";
import { ButtonLink } from "@repo/shared/ui/button";
import { Field, Input, Textarea } from "@repo/shared/ui/field";
import { useId } from "react";
import { clipOf } from "./clips";
import { DetailSelect } from "./DetailSelect";

const SIZES: {
  value: ImageRequest["ratio"];
  label: string;
  detail: string;
}[] = [
  { value: "1280:720", label: "16:9, 720p", detail: "1280 × 720" },
  { value: "720:1280", label: "9:16, 720p", detail: "720 × 1280" },
];

/** Gen-4.5 takes 2 to 10 seconds. */
const LENGTHS = [2, 3, 4, 5, 6, 8, 10];

/** How the next run ends. A limit stops it before it starts. */
export type Outcome = Scenario | "daily-limit" | "project-cap";

const OUTCOMES: { value: Outcome; label: string }[] = [
  { value: "success", label: "Finishes" },
  { value: "throttled", label: "Waits in the queue" },
  { value: "moderated", label: "Gets blocked" },
  { value: "withheld", label: "Isn't released" },
  { value: "internal", label: "Fails on Runway's side" },
  { value: "daily-limit", label: "Reaches the model's daily limit" },
  { value: "project-cap", label: "Reaches the project's monthly cap" },
];

interface Props {
  title: string;
  request: GenerationRequest;
  outcome: Outcome;
  errors: RequestErrors;
  locked: boolean;
  onPreset: (id: string) => void;
  onChange: (request: GenerationRequest) => void;
  onOutcome: (outcome: Outcome) => void;
}

export function Settings({
  title,
  request,
  outcome,
  errors,
  locked,
  onPreset,
  onChange,
  onOutcome,
}: Props) {
  const id = useId();
  const { t, to } = useText();
  const clip = clipOf(request);
  // A model can have more than one starting point. A run from a comparison can
  // use a model that has none.
  const offered = new Set([
    ...PRESETS.map(({ draft }) => draft.request.model),
    request.model,
  ]);
  const models = [...offered].map((model) => ({
    value: model,
    label: MODELS[model].name,
    ...(model === "gen4_image"
      ? {
          detail: t("Create image"),
          itemDetail: t("{count} credits an image", {
            count: String(MODELS.gen4_image.credits),
          }),
        }
      : {
          detail: model === "aleph2" ? t("Edit video") : t("Create video"),
          itemDetail: t("{count} credits a second", {
            count: String(MODELS[model].creditsPerSecond),
          }),
        }),
  }));
  return (
    <div className="grid content-start gap-5 p-(--space-panel-padding)">
      <h2 className="flex min-h-10 items-center font-medium text-title">
        {title}
      </h2>
      <div data-model>
        <Field id={`${id}-model`} label={t("Model")}>
          <DetailSelect
            disabled={locked}
            id={`${id}-model`}
            onChange={(model) => {
              const next = PRESETS.find(
                ({ draft }) => draft.request.model === model,
              );
              if (next && model !== request.model) onPreset(next.id);
            }}
            options={models}
            value={request.model}
          />
        </Field>
      </div>
      {"ratio" in request && (
        <Field id={`${id}-size`} label={t("Size")}>
          <DetailSelect
            disabled={locked}
            id={`${id}-size`}
            onChange={(ratio) => onChange({ ...request, ratio })}
            options={SIZES}
            value={request.ratio}
          />
        </Field>
      )}
      {"duration" in request && (
        <Field id={`${id}-length`} label={t("Length")}>
          <OptionSelect
            disabled={locked}
            id={`${id}-length`}
            onChange={(length) =>
              onChange({ ...request, duration: Number(length) })
            }
            options={LENGTHS.map((count) => ({
              value: String(count),
              label: t("{count} seconds", { count: String(count) }),
            }))}
            value={String(request.duration)}
            variant="field"
          />
        </Field>
      )}
      {clip && (
        <div className="grid gap-1.5">
          <p className="font-medium">{t("Input video")}</p>
          <div className="flex items-center gap-2 rounded-xl bg-bg-secondary p-2">
            <img
              alt=""
              className="aspect-video w-16 flex-none rounded-md object-cover"
              height={clip.still.height}
              src={clip.still.src}
              width={clip.still.width}
            />
            <div className="min-w-0 flex-1">
              <p className="wrap-anywhere">{clip.file}</p>
              <p className="text-secondary text-text-secondary">
                {t("{count} seconds, 720p", {
                  count: String(clip.seconds),
                })}
              </p>
            </div>
            {!locked && (
              <ButtonLink
                aria-label={t("Replace the input video")}
                className="flex-none"
                href={to(ROUTES.import)}
              >
                {t("Replace")}
              </ButtonLink>
            )}
          </div>
        </div>
      )}
      <Textarea
        error={errors.promptText}
        id="prompt"
        label={t("Prompt")}
        onChange={(event) =>
          onChange({ ...request, promptText: event.target.value })
        }
        readOnly={locked}
        rows={6}
        value={request.promptText}
      />
      <Input
        error={errors.seed}
        hint={t("Reuse a number to get similar results.")}
        id="seed"
        inputMode="numeric"
        label={t("Seed")}
        onChange={(event) => {
          const digits = event.target.value.replace(/\D/g, "");
          onChange({ ...request, seed: digits ? Number(digits) : undefined });
        }}
        placeholder={t("Random")}
        readOnly={locked}
        value={request.seed ?? ""}
      />
      <Field
        hint={
          <>
            {t("Only in this demo. It sets how your next run ends.")}{" "}
            <a href={to(ROUTES.idCheck)}>{t("See an ID check example")}</a>
          </>
        }
        id="outcome"
        label={t("Demo outcome")}
      >
        <OptionSelect
          aria-describedby="outcome-hint"
          disabled={locked}
          id="outcome"
          onChange={onOutcome}
          options={OUTCOMES.map(({ value, label }) => ({
            value,
            label: t(label),
          }))}
          value={outcome}
          variant="field"
        />
      </Field>
    </div>
  );
}
