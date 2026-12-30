"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { MODELS } from "@repo/shared/sim/request";
import type { Share } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { useState } from "react";
import { sampleFor } from "./clips";
import { sharePath } from "./shares";

const PAGE =
  "grid content-start gap-(--space-section-gap) overflow-y-auto px-(--space-gutter) py-(--space-page-block) md:h-full";

export const SharedList = localized(function SharedList() {
  const { t, to } = useText();
  const state = useDemo();
  const [said, setSaid] = useState("");
  const anyOn = state?.shares.some(({ on }) => on);

  const turn = (on: boolean, id?: string) => {
    updateDemo((current) => ({
      ...current,
      shares: current.shares.map((share) =>
        !id || share.id === id ? { ...share, on } : share,
      ),
    }));
    setSaid(
      id
        ? on
          ? t("Link turned on.")
          : t("Link turned off.")
        : t("All links turned off."),
    );
  };

  return (
    <div className={PAGE}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="grid gap-1">
          <h1 className="font-medium text-heading-4 tracking-heading">
            {t("Your shared links")}
          </h1>
          <p className="text-text-secondary">
            {t(
              "Anyone with a link can see that result. No one needs an account.",
            )}
          </p>
        </div>
        {state && state.shares.length > 1 && (
          <Button
            blocked={!anyOn}
            onClick={() => turn(false)}
            size="lg"
            variant="secondary"
          >
            {t("Turn all off")}
          </Button>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {state?.shares.length === 0 && (
        <div className="empty">
          <h2>{t("Nothing shared yet")}</h2>
          <p>{t("Finish a run, then choose Share on its result.")}</p>
          <ButtonLink href={to(ROUTES.playground)} size="lg" variant="primary">
            {t("Open the playground")}
          </ButtonLink>
        </div>
      )}
      {state && state.shares.length > 0 && (
        <ul className="border-border-default border-t">
          {state.shares.map((share) => (
            <Row
              key={share.id}
              onTurn={(on) => turn(on, share.id)}
              reported={state.reported.includes(share.id)}
              share={share}
            />
          ))}
        </ul>
      )}
    </div>
  );
});

function Row({
  share: { id, title, request, createdAt, on },
  reported,
  onTurn,
}: {
  share: Share;
  reported: boolean;
  onTurn: (on: boolean) => void;
}) {
  const { t, to, day } = useText();
  const path = to(sharePath(id));
  const { src, width, height } = sampleFor(request);
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-3 border-border-default border-b py-4">
      <img
        alt=""
        className="aspect-video w-24 flex-none rounded-lg object-cover"
        height={height}
        src={src}
        width={width}
      />
      <div className="grid min-w-0 flex-1 basis-40 gap-1">
        <h2 className="wrap-anywhere font-medium">{title}</h2>
        <p className="text-secondary text-text-secondary">
          {MODELS[request.model].name}, {day(createdAt)}
        </p>
        {reported ? (
          <Badge tone="warning">{t("Under review")}</Badge>
        ) : (
          <Badge tone={on ? "success" : "neutral"}>
            {on ? t("On") : t("Off")}
          </Badge>
        )}
        {reported && (
          <p className="text-secondary text-text-secondary">
            {t("Someone reported this page. It's hidden while we check it.")}
          </p>
        )}
      </div>
      {!reported && (
        <div className="flex flex-wrap gap-2 max-sm:w-full">
          {on && (
            <>
              <ButtonLink
                aria-label={t("Open: {title}", { title })}
                href={path}
                variant="secondary"
              >
                {t("Open")}
              </ButtonLink>
              <CopyButton
                label={t("Copy link: {title}", { title })}
                text={`${location.origin}${path}`}
                variant="secondary"
              >
                {t("Copy link")}
              </CopyButton>
            </>
          )}
          <Button
            aria-label={
              on
                ? t("Turn off: {title}", { title })
                : t("Turn on: {title}", { title })
            }
            onClick={() => onTurn(!on)}
            variant="secondary"
          >
            {on ? t("Turn off") : t("Turn on")}
          </Button>
        </div>
      )}
    </li>
  );
}
