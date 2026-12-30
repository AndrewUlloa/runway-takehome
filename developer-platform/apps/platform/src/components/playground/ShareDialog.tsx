"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { type Text, useText } from "@repo/shared/content/text";
import { SAMPLE_PERSON, type Share } from "@repo/shared/sim/store";
import type { Run } from "@repo/shared/sim/task";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input, Textarea } from "@repo/shared/ui/field";
import { useState } from "react";
import { CheckRow } from "./CheckRow";
import { sampleFor } from "./clips";
import { newShareId, sharePath } from "./shares";

const MAX_TITLE = 80;

/** What a shared page shows or keeps back, as one list. */
export function sharedParts(
  {
    request,
    showPrompt,
    showInput,
  }: Pick<Share, "request" | "showPrompt" | "showInput">,
  { t, lang }: Text,
) {
  const join = (parts: string[]) => parts.join(lang === "ja" ? "、" : ", ");
  const extras = [
    { on: showPrompt, name: t("prompt") },
    ...("videoUri" in request
      ? [{ on: Boolean(showInput), name: t("input video") }]
      : []),
  ];
  return {
    shown: join([
      request.model === "gen4_image" ? t("image") : t("video"),
      t("title"),
      t("model"),
      ...extras.filter(({ on }) => on).map(({ name }) => name),
    ]),
    hidden: join(extras.filter(({ on }) => !on).map(({ name }) => name)),
  };
}

/** Makes a public page for one finished result. */
export function ShareButton({
  run: { draft },
  className,
}: {
  run: Run;
  className?: string;
}) {
  const text = useText();
  const { t, to } = text;
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [alt, setAlt] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  const { request } = draft;
  const missing = title.trim() === "";

  const start = () => {
    setId(null);
    setTitle("");
    setAlt(t(sampleFor(request).alt));
    setShowPrompt(false);
    setShowInput(false);
    setRights(false);
    setChecked(false);
    setOpen(true);
  };

  const create = () => {
    setChecked(true);
    if (missing) {
      document.getElementById("share-title")?.focus();
      return;
    }
    const next = newShareId();
    updateDemo((state) => ({
      ...state,
      shares: [
        {
          ...draft,
          id: next,
          title: title.trim(),
          alt: alt.trim(),
          showPrompt,
          showInput,
          createdAt: Date.now(),
          on: true,
        },
        ...state.shares,
      ],
    }));
    setId(next);
  };

  const form: DialogStep = {
    title: t("Share this result"),
    description: t(
      "Anyone with the link can see it, and that {name} shared it. Search engines won't list it. Confirm your rights below to create the link.",
      { name: SAMPLE_PERSON },
    ),
    pinned: true,
    actions: (
      <>
        <Button onClick={() => setOpen(false)} size="lg" variant="secondary">
          {t("Cancel")}
        </Button>
        <Button
          aria-describedby="share-rights-hint"
          blocked={!rights}
          onClick={create}
          size="lg"
          variant="primary"
        >
          {t("Create link")}
        </Button>
      </>
    ),
    children: (
      <>
        <Input
          data-autofocus
          error={checked && missing ? t("Enter a title.") : undefined}
          id="share-title"
          label={t("Title")}
          maxLength={MAX_TITLE}
          onChange={(event) => setTitle(event.target.value)}
          value={title}
        />
        <Textarea
          id="share-alt"
          label={t("Description for screen readers")}
          onChange={(event) => setAlt(event.target.value)}
          rows={2}
          value={alt}
        />
        <div className="grid gap-2">
          <CheckRow
            checked={showPrompt}
            label={t("Show my prompt")}
            onChange={setShowPrompt}
          />
          {"videoUri" in request && (
            <CheckRow
              checked={showInput}
              label={t("Show my input video")}
              onChange={setShowInput}
            />
          )}
          <CheckRow
            checked={rights}
            label={t(
              "I have the rights to share this, and permission from everyone shown or heard.",
            )}
            onChange={setRights}
          />
          <p className="visually-hidden" id="share-rights-hint">
            {t("Confirm your rights to create the link.")}
          </p>
        </div>
      </>
    ),
  };

  const ready = (id: string): DialogStep => {
    const path = to(sharePath(id));
    const link = `${location.origin}${path}`;
    const { shown, hidden } = sharedParts(
      { request, showPrompt, showInput },
      text,
    );
    return {
      title: t("Your link is ready"),
      actions: (
        <>
          <ButtonLink href={path} size="lg" variant="secondary">
            {t("Preview page")}
          </ButtonLink>
          <span className="flex *:min-h-10 *:flex-1 *:rounded-xl *:px-4">
            <CopyButton
              autofocus
              label={t("Copy link")}
              text={link}
              variant="primary"
            >
              {t("Copy link")}
            </CopyButton>
          </span>
        </>
      ),
      children: (
        <>
          <Input
            hint={t(
              "We keep a copy for this page, so it won't expire with your API result. In this demo, the page opens only in this browser.",
            )}
            id="share-link"
            label={t("Link")}
            readOnly
            value={link}
          />
          <dl className="amounts">
            {[
              [t("Visible"), t("{parts}, your name", { parts: shown })],
              ...(hidden ? [[t("Hidden"), hidden]] : []),
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-secondary text-text-secondary">
            {t(
              "You can turn the link off at any time. That doesn't remove copies other people saved, and Runway may keep content that was public.",
            )}
          </p>
        </>
      ),
    };
  };

  return (
    <>
      <Button
        className={className}
        onClick={start}
        size="lg"
        variant="secondary"
      >
        {t("Share")}
      </Button>
      {open && (
        <Dialog
          {...(id ? ready(id) : form)}
          onClose={() => setOpen(false)}
          open
        />
      )}
    </>
  );
}
