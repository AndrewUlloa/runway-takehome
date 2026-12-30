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
import { Field, Input, Textarea } from "@repo/shared/ui/field";
import { useId } from "react";
import moss from "../../assets/moss.webp";
import { DetailSelect } from "./DetailSelect";

const SIZES: {
  value: ImageRequest["ratio"];
  label: string;
  detail: string;
}[] = [
  { value: "1280:720", label: "16:9, 720p", detail: "1280 × 720" },
  { value: "720:1280", label: "9:16, 720p", detail: "720 × 1280" },
];

const OUTCOMES: { value: Scenario; label: string }[] = [
  { value: "success", label: "Finishes" },
  { value: "throttled", label: "Waits in the queue" },
  { value: "moderated", label: "Gets blocked" },
  { value: "internal", label: "Fails on Runway's side" },
];

interface Props {
  title: string;
  preset: string;
  request: GenerationRequest;
  scenario: Scenario;
  errors: RequestErrors;
  locked: boolean;
  onPreset: (id: string) => void;
  onChange: (request: GenerationRequest) => void;
  onScenario: (scenario: Scenario) => void;
}

export function Settings({
  title,
  preset,
  request,
  scenario,
  errors,
  locked,
  onPreset,
  onChange,
  onScenario,
}: Props) {
  const id = useId();
  const { t } = useText();
  const models = PRESETS.map(({ id, draft: { request } }) => ({
    value: id,
    label: MODELS[request.model].name,
    ...(request.model === "aleph2"
      ? {
          detail: t("Edit video"),
          itemDetail: t("{count} credits a second", {
            count: String(MODELS.aleph2.creditsPerSecond),
          }),
        }
      : {
          detail: t("Create image"),
          itemDetail: t("{count} credits an image", {
            count: String(MODELS.gen4_image.credits),
          }),
        }),
  }));
  return (
    <div className="grid content-start gap-5 p-(--space-panel-padding)">
      <h2 className="flex min-h-10 items-center font-medium text-title">
        {title}
      </h2>
      <Field id={`${id}-model`} label={t("Model")}>
        <DetailSelect
          disabled={locked}
          id={`${id}-model`}
          onChange={onPreset}
          options={models}
          value={preset}
        />
      </Field>
      {request.model === "gen4_image" && (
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
      {request.model === "aleph2" && (
        <div className="grid gap-1.5">
          <p className="font-medium">{t("Input video")}</p>
          <div className="flex items-center gap-3 rounded-xl bg-bg-secondary p-2">
            <img
              alt=""
              className="aspect-video w-24 flex-none rounded-md object-cover"
              height={moss.height}
              src={moss.src}
              width={moss.width}
            />
            <div className="min-w-0">
              <p className="wrap-anywhere">lot-take-2.mp4</p>
              <p className="text-secondary text-text-secondary">
                {t("Sample clip, 3 seconds")}
              </p>
            </div>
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
        hint={t("Only in this demo. It sets how your next run ends.")}
        id="outcome"
        label={t("Demo outcome")}
      >
        <OptionSelect
          aria-describedby="outcome-hint"
          disabled={locked}
          id="outcome"
          onChange={onScenario}
          options={OUTCOMES.map(({ value, label }) => ({
            value,
            label: t(label),
          }))}
          value={scenario}
          variant="field"
        />
      </Field>
    </div>
  );
}
