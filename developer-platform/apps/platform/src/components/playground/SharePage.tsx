"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { presetFor } from "@repo/shared/sim/presets";
import { COMPARE_MODELS, creditCost, MODELS } from "@repo/shared/sim/request";
import {
  SAMPLE_PERSON,
  type Share,
  type SharedResult,
} from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { useEffect, useRef, useState } from "react";
import { clipOf, sampleFor } from "./clips";
import { ReportDialog } from "./ReportDialog";
import {
  inputOf,
  isSample,
  sharePath,
  shownResults,
  visibleShare,
} from "./shares";

export const SharePage = localized(function SharePage({ id }: { id: string }) {
  const { t, to } = useText();
  const state = useDemo();
  const [reporting, setReporting] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const share = visibleShare(state, id);
  const shown = useRef(share);
  // The dialog stays open over the page it just hid.
  const last = reporting ? shown.current : share;

  useEffect(() => {
    if (share) shown.current = share;
  }, [share]);

  const close = () => {
    setReporting(false);
    if (!share) requestAnimationFrame(() => title.current?.focus());
  };

  if (!last) {
    // Only the browser knows about links made in it.
    if (!state) return null;
    return (
      <div className="flex h-full items-center px-(--space-gutter) py-(--space-page-block)">
        <div className="empty">
          <h1
            className="font-medium text-heading-5 tracking-heading outline-none"
            ref={title}
            tabIndex={-1}
          >
            {t("This page isn't available")}
          </h1>
          <p>{t("The link may be turned off or removed.")}</p>
          <ButtonLink href={to(ROUTES.playground)} size="lg" variant="primary">
            {t("Open the playground")}
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <>
      <Creation onReport={() => setReporting(true)} share={last} />
      <ReportDialog
        id={id}
        title={isSample(last.id) ? t(last.title) : last.title}
        onClose={close}
        open={reporting}
      />
    </>
  );
});

function Creation({ share, onReport }: { share: Share; onReport: () => void }) {
  const { t, to, credits } = useText();
  const { id, title, alt, request, clipSeconds, showPrompt, showInput } = share;
  const { pick, showPick, by = SAMPLE_PERSON } = share;
  const own = (words: string) => (isSample(id) ? t(words) : words);
  const results = shownResults(share);
  const pair = results?.length === 2;
  const input = showInput ? inputOf(share) : undefined;
  const clip = input ? clipOf(input) : null;
  const { src, width, height } = sampleFor(request);
  const length = "duration" in request ? request.duration : clipSeconds;
  const portrait = "ratio" in request && request.ratio === "720:1280";
  const preset = presetFor(request);

  const lengths = new Set(
    results?.map((result) =>
      "duration" in result.request
        ? result.request.duration
        : result.clipSeconds,
    ),
  );
  const [each] = lengths;
  const total = results?.reduce((sum, result) => sum + creditCost(result), 0);
  const facts = results
    ? [
        [
          t("Made with AI"),
          results.map((result) => MODELS[result.request.model].name).join(", "),
        ],
        ...(each && lengths.size === 1
          ? [[t("Length"), t("{count} seconds each", { count: String(each) })]]
          : []),
        [t("Size"), "1280 × 720"],
        [
          pair
            ? t("Cost to run both")
            : t("Cost to run all {count}", { count: String(results.length) }),
          credits(total ?? 0),
        ],
      ]
    : [
        [t("Made with AI"), MODELS[request.model].name],
        ...(length
          ? [[t("Length"), t("{count} seconds", { count: String(length) })]]
          : []),
        [t("Size"), portrait ? "720 × 1280" : "1280 × 720"],
        [t("Cost to run"), credits(creditCost({ request, clipSeconds }))],
      ];

  /** The same models, with the prompt only if it is here. */
  const compare = () => {
    updateDemo((state) => ({
      ...state,
      comparison: {
        prompt: showPrompt ? request.promptText : "",
        models: COMPARE_MODELS.filter((model) =>
          results?.some((result) => result.request.model === model),
        ),
        runs: {},
        kept: null,
      },
    }));
    location.assign(to(ROUTES.compare));
  };

  /** The visitor's own draft. Nothing they can't see goes into it. */
  const remix = () => {
    updateDemo((state) => ({
      ...state,
      drafts: {
        ...state.drafts,
        [preset.id]: {
          ...request,
          ...(showPrompt ? {} : { promptText: "", seed: undefined }),
          ...("videoUri" in request && "videoUri" in preset.draft.request
            ? { videoUri: preset.draft.request.videoUri }
            : {}),
        },
      },
    }));
    location.assign(`${to(ROUTES.playground)}?start=${preset.id}`);
  };

  /** In a comparison this comes before the numbers. */
  const asked = showPrompt && (
    <div className="grid gap-1">
      <h2 className="font-medium">{t("Prompt")}</h2>
      <p className="wrap-anywhere text-text-secondary">{request.promptText}</p>
    </div>
  );

  return (
    <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,336px)]">
      <div
        className={cn(
          "grid min-h-0 content-center gap-3 p-(--space-panel-padding) md:overflow-y-auto",
          // Small pictures side by side would float above the title.
          results ? "md:max-lg:content-start" : "md:max-lg:flex-1",
        )}
      >
        {results ? (
          <>
            {/* One description covers them all, and each has its own name. */}
            <fieldset
              aria-label={own(alt) || t("AI-generated videos")}
              className="grid min-w-0 gap-4 md:grid-cols-2"
            >
              {results.map((result, index) => (
                <Result
                  key={result.request.model}
                  name={t("Video {number} of {total}, {model}", {
                    number: String(index + 1),
                    total: String(results.length),
                    model: MODELS[result.request.model].name,
                  })}
                  picked={showPick === true && pick === result.request.model}
                  result={result}
                />
              ))}
            </fieldset>
          </>
        ) : (
          <img
            alt={
              own(alt) ||
              (request.model === "gen4_image"
                ? t("AI-generated image")
                : t("AI-generated video"))
            }
            className={cn(
              "rounded-xl object-cover object-[62%_50%]",
              portrait
                ? "mx-auto aspect-9/16 w-full max-w-[360px]"
                : "aspect-video w-full",
            )}
            height={height}
            src={src}
            width={width}
          />
        )}
        <p className="text-secondary text-text-secondary">
          {results
            ? t("Sample results, shown as stills. No model ran.")
            : t("Sample result, shown as a still. No model ran.")}
        </p>
      </div>
      <div
        className={cn(
          "flex min-h-0 flex-col border-border-default max-md:flex-1 lg:border-s",
          results
            ? "md:max-lg:min-h-80 md:max-lg:flex-1"
            : "md:max-lg:flex-none",
        )}
      >
        <div className="grid min-h-0 flex-1 content-start gap-5 overflow-y-auto p-(--space-panel-padding) max-md:pt-0">
          <div className="grid gap-1">
            <h1 className="wrap-anywhere text-balance font-medium text-heading-4 tracking-heading md:text-heading-3">
              {own(title)}
            </h1>
            <p className="text-text-secondary">
              {t("Shared by {name}", { name: by })}
            </p>
          </div>
          {results && asked}
          <dl className="grid gap-2">
            {facts.map(([label, value]) => (
              <div className="flex justify-between gap-4" key={label}>
                <dt className="text-text-secondary">{label}</dt>
                <dd className="text-end">{value}</dd>
              </div>
            ))}
          </dl>
          {!results && asked}
          {clip && (
            <div className="grid gap-2">
              <h2 className="font-medium">{t("Input video")}</h2>
              <img
                alt={t(clip.still.alt)}
                className="aspect-video w-full rounded-lg object-cover"
                height={clip.still.height}
                src={clip.still.src}
                width={clip.still.width}
              />
            </div>
          )}
        </div>
        <div className="grid gap-3 border-border-default border-t bg-bg-primary p-(--space-panel-padding) max-md:sticky max-md:bottom-0 [@media(height<480px)]:max-md:static">
          <p className="text-secondary text-text-secondary">
            {results
              ? showPrompt
                ? pair
                  ? t(
                      "Opens both models with this prompt. You see the price before you run it.",
                    )
                  : t(
                      "Opens all {count} models with this prompt. You see the price before you run it.",
                      { count: String(results.length) },
                    )
                : pair
                  ? t(
                      "Opens both models. You add your own prompt, and see the price before you run it.",
                    )
                  : t(
                      "Opens all {count} models. You add your own prompt, and see the price before you run it.",
                      { count: String(results.length) },
                    )
              : showPrompt
                ? t("Opens a copy with the same model, settings and prompt.")
                : "videoUri" in request
                  ? t(
                      "Opens the model and settings. You add your own video and prompt.",
                    )
                  : t("Opens the model and settings. You add your own prompt.")}
          </p>
          <div className="grid gap-2 md:max-lg:grid-cols-3">
            <Button
              onClick={results ? compare : remix}
              size="lg"
              variant="primary"
            >
              {results ? t("Compare these models") : t("Try these settings")}
            </Button>
            <div className="flex flex-wrap gap-2 *:flex-1 md:max-lg:contents">
              <CopyButton
                label={t("Copy link")}
                text={
                  typeof location === "undefined"
                    ? ""
                    : `${location.origin}${to(sharePath(id))}`
                }
                size="lg"
                variant="secondary"
              >
                {t("Copy link")}
              </CopyButton>
              <Button onClick={onReport} size="lg" variant="secondary">
                {t("Report")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One model's result in a comparison. */
function Result({
  result: { request, clipSeconds, elapsedMs },
  picked,
  name,
}: {
  result: SharedResult;
  picked: boolean;
  name: string;
}) {
  const { t, credits, duration } = useText();
  const { src, width, height } = sampleFor(request);
  return (
    <div className="grid content-start gap-3">
      <img
        alt={name}
        className="aspect-video w-full rounded-xl object-cover object-[62%_50%]"
        height={height}
        src={src}
        width={width}
      />
      <div className="flex min-h-10 items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-medium">{MODELS[request.model].name}</h2>
          <p className="text-secondary text-text-secondary tabular-nums">
            {t("{credits}, {time}", {
              credits: credits(creditCost({ request, clipSeconds })),
              time: duration(elapsedMs),
            })}
          </p>
        </div>
        {picked && (
          <p className="flex-none rounded-full bg-bg-secondary px-2.5 py-0.5 text-secondary">
            {t("{name}'s pick", { name: SAMPLE_PERSON.split(" ")[0] })}
          </p>
        )}
      </div>
    </div>
  );
}
