"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import { type Draft, MODELS } from "@repo/shared/sim/request";
import { SAMPLE_PERSON, type SharedResult } from "@repo/shared/sim/store";
import type { Run } from "@repo/shared/sim/task";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Input } from "@repo/shared/ui/field";
import { Gift, Layers, Link } from "lucide-react";
import { useRef, useState } from "react";
import { sampleFor } from "./clips";
import { GiftDialog } from "./GiftDialog";
import {
  type Choices,
  capital,
  Facts,
  FEWEST_RESULTS,
  ShareFields,
  sharedParts,
} from "./ShareFields";
import { newShareId, sharePath, shownResults } from "./shares";

/** Everything someone can do with a finished result. */
export function ShareButton({
  run,
  className,
}: {
  run: Run;
  className?: string;
}) {
  const { t, to } = useText();
  const [open, setOpen] = useState<"link" | "gift" | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const dialog = {
    onClose: () => setOpen(null),
    returnTo: () => button.current,
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              className={className}
              ref={button}
              size="lg"
              variant="secondary"
            >
              {t("Share")}
            </Button>
          }
        />
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setOpen("link")}>
            <Link aria-hidden size={16} strokeWidth={1.5} />
            {t("Create a share link")}
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setOpen("gift")}>
            <Gift aria-hidden size={16} strokeWidth={1.5} />
            {t("Send with gift credits")}
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href={to(ROUTES.shared)} />}>
            <Layers aria-hidden size={16} strokeWidth={1.5} />
            {t("See shared links")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {open === "link" && <ShareDialog draft={run.draft} {...dialog} />}
      {open === "gift" && <GiftDialog {...dialog} />}
    </>
  );
}

interface Props {
  /** The result, or the first one of a comparison. */
  draft: Draft;
  /** A comparison's finished results. */
  results?: SharedResult[];
  /** Models that didn't finish, by name. Only the person sharing hears this. */
  missing?: string[];
  /** The model that the person kept. */
  pick?: string | null;
  onClose: () => void;
  returnTo?: () => HTMLElement | null;
}

/** Makes a public page. Render it only while it is open. */
export function ShareDialog({
  draft: first,
  results,
  missing = [],
  pick = null,
  onClose,
  returnTo,
}: Props) {
  const text = useText();
  const { t, to, list } = text;
  const [id, setId] = useState<string | null>(null);
  const [draft, setDraft] = useState(first);
  const [choices, setChoices] = useState<Choices>({
    request: first.request,
    title: "",
    alt: results ? "" : t(sampleFor(first.request).alt),
    showPrompt: false,
    showInput: false,
    ...(results && { results, pick, showPick: false }),
  });
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  const untitled = choices.title.trim() === "";
  const shown = shownResults(choices);
  const few = shown && shown.length < FEWEST_RESULTS;

  const create = () => {
    setChecked(true);
    if (untitled) {
      document.getElementById("share-title")?.focus();
      return;
    }
    const next = newShareId();
    updateDemo((state) => ({
      ...state,
      shares: [
        {
          ...draft,
          ...choices,
          id: next,
          title: choices.title.trim(),
          alt: choices.alt.trim(),
          createdAt: Date.now(),
          on: true,
        },
        ...state.shares,
      ],
    }));
    setId(next);
  };

  /** Leaves the comparison for its one chosen result. */
  const alone = ({ request, clipSeconds }: SharedResult) => {
    setDraft({ request, clipSeconds });
    setChoices({
      ...choices,
      request,
      results: undefined,
      pick: undefined,
      showPick: undefined,
      alt: choices.alt || t(sampleFor(request).alt),
    });
  };

  const who = { name: SAMPLE_PERSON };
  const form = (): DialogStep => ({
    title: shown ? t("Share this comparison") : t("Share this result"),
    description: shown ? (
      <>
        {t(
          "Anyone with the link can see it, and that {name} shared it. Search engines won't list it.",
          who,
        )}{" "}
        {missing.length === 1
          ? t("{model} isn't included because it didn't finish.", {
              model: missing[0],
            })
          : missing.length > 1 &&
            t("{models} aren't included because they didn't finish.", {
              models: list(missing),
            })}
      </>
    ) : (
      t(
        "Anyone with the link can see it, and that {name} shared it. Search engines won't list it. Confirm your rights below to create the link.",
        who,
      )
    ),
    pinned: true,
    actions: (
      <>
        <Button onClick={onClose} size="lg" variant="secondary">
          {t("Cancel")}
        </Button>
        <Button
          aria-describedby={few ? "share-few" : "share-rights-hint"}
          blocked={!rights || few}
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
        <ShareFields
          onChange={(next) => setChoices({ ...choices, ...next })}
          onRights={setRights}
          rights={rights}
          untitled={checked && untitled}
          value={choices}
        />
        <p className="visually-hidden" id="share-rights-hint">
          {t("Confirm your rights to create the link.")}
        </p>
        <div
          className="grid justify-items-start gap-3 empty:hidden"
          role="status"
        >
          {few && (
            <p className="text-text-secondary" id="share-few">
              {shown.length === 1
                ? t(
                    "A comparison needs two or more results. Choose another, or share {model} by itself.",
                    { model: MODELS[shown[0].request.model].name },
                  )
                : t("A comparison needs two or more results.")}
            </p>
          )}
          {few && shown.length === 1 && (
            <Button
              onClick={() => alone(shown[0])}
              size="lg"
              variant="secondary"
            >
              {t("Share only {model}", {
                model: MODELS[shown[0].request.model].name,
              })}
            </Button>
          )}
        </div>
      </>
    ),
  });

  const ready = (id: string): DialogStep => {
    const path = to(sharePath(id));
    const link = `${location.origin}${path}`;
    const parts = sharedParts(choices, text);
    const left = (choices.results ?? [])
      .filter((result) => !result.shown)
      .map(({ request }) => MODELS[request.model].name);
    const out = [
      ...left,
      ...(choices.results && missing.length > 0
        ? [t("{models}, didn't finish", { models: list(missing) })]
        : []),
    ];
    return {
      title: t("Your link is ready"),
      actions: (
        <>
          <ButtonLink href={path} size="lg" variant="secondary">
            {t("Preview page")}
          </ButtonLink>
          <CopyButton
            autofocus
            label={t("Copy link")}
            size="lg"
            text={link}
            variant="primary"
          >
            {t("Copy link")}
          </CopyButton>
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
          <Facts
            rows={[
              [
                t("Visible"),
                capital(t("{parts}, your name", { parts: parts.shown })),
              ],
              ...(parts.hidden ? [[t("Hidden"), capital(parts.hidden)]] : []),
              ...(out.length > 0 ? [[t("Not included"), out.join("; ")]] : []),
            ]}
          />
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
    <Dialog
      {...(id ? ready(id) : form())}
      onClose={onClose}
      open
      returnTo={returnTo}
    />
  );
}
