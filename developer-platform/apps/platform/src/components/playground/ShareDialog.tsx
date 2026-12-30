"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { MODELS } from "@repo/shared/sim/request";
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

/** Makes a public page for one finished result. */
export function ShareButton({
  run: { draft },
  className,
}: {
  run: Run;
  className?: string;
}) {
  const { t, to } = useText();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [alt, setAlt] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  const { request } = draft;
  const missing = title.trim() === "";

  const start = () => {
    setId(null);
    setTitle("");
    setAlt(t(sampleFor(request).alt));
    setShowPrompt(false);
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
      "Anyone with the link can see it. Search engines won't list it.",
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
          <CheckRow
            checked={rights}
            label={t("I have the rights to share this.")}
            onChange={setRights}
          />
          <p
            className="text-secondary text-text-secondary"
            id="share-rights-hint"
          >
            {t("Confirm your rights to create the link.")}
          </p>
        </div>
      </>
    ),
  };

  const ready = (id: string): DialogStep => {
    const path = to(sharePath(id));
    const link = `${location.origin}${path}`;
    return {
      title: t("Your link is ready"),
      description: t(
        "You can turn it off at any time. That doesn't remove copies other people saved.",
      ),
      actions: (
        <>
          <ButtonLink href={path} size="lg" variant="secondary">
            {t("Open page")}
          </ButtonLink>
          <Button
            data-autofocus
            onClick={() => setOpen(false)}
            size="lg"
            variant="primary"
          >
            {t("Done")}
          </Button>
        </>
      ),
      children: (
        <>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
            <Input id="share-link" label={t("Link")} readOnly value={link} />
            <div className="flex min-h-10 items-center max-lg:min-h-11">
              <CopyButton
                label={t("Copy link")}
                text={link}
                variant="secondary"
              />
            </div>
          </div>
          <p className="text-secondary text-text-secondary">
            {t("In this demo, the page opens only in this browser.")}
          </p>
          <dl className="amounts">
            {[
              [
                t("Visible"),
                showPrompt
                  ? t("Result, title, model and prompt")
                  : t("Result, title and model"),
              ],
              [t("Model"), MODELS[request.model].name],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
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
