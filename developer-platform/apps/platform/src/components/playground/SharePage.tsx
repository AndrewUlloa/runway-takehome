"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { presetFor } from "@repo/shared/sim/presets";
import { creditCost, MODELS } from "@repo/shared/sim/request";
import { SAMPLE_PERSON, type Share } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { useEffect, useRef, useState } from "react";
import { clipOf, sampleFor } from "./clips";
import { ReportDialog } from "./ReportDialog";
import { SAMPLE_SHARE, sharePath, visibleShare } from "./shares";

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
        title={last.id === SAMPLE_SHARE.id ? t(last.title) : last.title}
        onClose={close}
        open={reporting}
      />
    </>
  );
});

function Creation({ share, onReport }: { share: Share; onReport: () => void }) {
  const { t, to, credits } = useText();
  const { id, title, alt, request, clipSeconds, showPrompt, showInput } = share;
  const clip = showInput ? clipOf(request) : null;
  const { src, width, height } = sampleFor(request);
  const length = "duration" in request ? request.duration : clipSeconds;
  const portrait = "ratio" in request && request.ratio === "720:1280";
  const preset = presetFor(request);

  const facts = [
    [t("Made with AI"), MODELS[request.model].name],
    ...(length
      ? [[t("Length"), t("{count} seconds", { count: String(length) })]]
      : []),
    [t("Size"), portrait ? "720 × 1280" : "1280 × 720"],
    [t("Cost to run"), credits(creditCost({ request, clipSeconds }))],
  ];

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

  return (
    <div className="flex h-full flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,336px)]">
      <div className="grid min-h-0 content-center gap-3 p-(--space-panel-padding) md:max-lg:flex-1 md:overflow-y-auto">
        <img
          alt={id === SAMPLE_SHARE.id ? t(alt) : alt}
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
        <p className="text-secondary text-text-secondary">
          {t("Sample result, shown as a still. No model ran.")}
        </p>
      </div>
      <div className="flex min-h-0 flex-col border-border-default max-lg:flex-none max-md:flex-1 lg:border-s">
        <div className="grid min-h-0 flex-1 content-start gap-5 overflow-y-auto p-(--space-panel-padding) max-md:pt-0">
          <div className="grid gap-1">
            <h1 className="wrap-anywhere text-balance font-medium text-heading-4 tracking-heading md:text-heading-3">
              {id === SAMPLE_SHARE.id ? t(title) : title}
            </h1>
            <p className="text-text-secondary">
              {t("Shared by {name}", { name: SAMPLE_PERSON })}
            </p>
          </div>
          <dl className="grid gap-2">
            {facts.map(([label, value]) => (
              <div className="flex justify-between gap-4" key={label}>
                <dt className="text-text-secondary">{label}</dt>
                <dd className="text-end">{value}</dd>
              </div>
            ))}
          </dl>
          {showPrompt && (
            <div className="grid gap-1">
              <h2 className="font-medium">{t("Prompt")}</h2>
              <p className="wrap-anywhere text-text-secondary">
                {request.promptText}
              </p>
            </div>
          )}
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
            {showPrompt
              ? t("Opens a copy with the same model, settings and prompt.")
              : "videoUri" in request
                ? t(
                    "Opens the model and settings. You add your own video and prompt.",
                  )
                : t("Opens the model and settings. You add your own prompt.")}
          </p>
          <div className="grid gap-2 md:max-lg:grid-cols-3">
            <Button onClick={remix} size="lg" variant="primary">
              {t("Try these settings")}
            </Button>
            <div className="grid grid-cols-2 gap-2 md:max-lg:contents">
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
