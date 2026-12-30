"use client";

import { CopyButton } from "@repo/shared/CopyButton";
import { ROUTES } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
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
import { Gift, Layers, Link } from "lucide-react";
import { useRef, useState } from "react";
import { GiftDialog } from "./GiftDialog";
import { useRequest } from "./hooks";
import { useRoleStop } from "./Role";
import {
  type Choices,
  capital,
  Facts,
  FEWEST_RESULTS,
  LinkField,
  Outcome,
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
  const linkStop = useRoleStop("share");
  const giftStop = useRoleStop("gift");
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
          <DropdownMenuItem
            disabled={linkStop !== null}
            onClick={() => setOpen("link")}
          >
            <Link aria-hidden size={16} strokeWidth={1.5} />
            <ItemText reason={linkStop}>{t("Create a share link")}</ItemText>
          </DropdownMenuItem>
          <DropdownMenuItem
            disabled={giftStop !== null}
            onClick={() => setOpen("gift")}
          >
            <Gift aria-hidden size={16} strokeWidth={1.5} />
            <ItemText reason={giftStop}>{t("Send with gift credits")}</ItemText>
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

/** A menu can't hold a separate note, so the reason is part of the item. */
const ItemText = ({
  reason,
  children,
}: {
  reason: string | null;
  children: string;
}) =>
  reason ? (
    <span className="grid max-w-60 py-1.5">
      {children}
      <span className="text-secondary text-text-secondary">{reason}</span>
    </span>
  ) : (
    children
  );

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
    alt: "",
    showPrompt: false,
    showInput: false,
    ...(results && { results, pick, showPick: false }),
  });
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  // Closing the dialog throws the link away before it is made.
  const { send, working: making, failed } = useRequest();
  const [uncopied, setUncopied] = useState(false);
  const [said, setSaid] = useState("");
  const untitled = choices.title.trim() === "";
  const shown = shownResults(choices);
  const few = shown && shown.length < FEWEST_RESULTS;

  const reason = few
    ? t("A comparison needs two or more results.")
    : rights
      ? null
      : t("Check the rights box to create the link.");

  const create = () => {
    if (making) return;
    if (reason) {
      // Only a change is read out, so the same words need a difference.
      setSaid((before) => (before === reason ? `${reason}\u00a0` : reason));
      return;
    }
    setChecked(true);
    if (untitled) {
      document.getElementById("share-title")?.focus();
      return;
    }
    setSaid("");
    send(() => {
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
    });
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
    });
  };

  const form = (): DialogStep => ({
    title: shown ? t("Share this comparison") : t("Share this result"),
    description: making ? (
      t("If you cancel now, we don't make the page public.")
    ) : (
      <>
        {t(
          "Anyone with the link can see it, and that {name} shared it. Search engines won't list it.",
          { name: SAMPLE_PERSON },
        )}{" "}
        {shown &&
          (missing.length === 1
            ? t("{model} isn't included because it didn't finish.", {
                model: missing[0],
              })
            : missing.length > 1 &&
              t("{models} aren't included because they didn't finish.", {
                models: list(missing),
              }))}
      </>
    ),
    pinned: true,
    note: (
      <>
        {/* The words can include a button, so the plain reason is separate. */}
        <p className="visually-hidden" id="share-reason">
          {reason}
        </p>
        <p className="visually-hidden" role="status">
          {!making && (said || (few && reason))}
        </p>
        {reason && (
          <p className="text-secondary text-text-secondary">
            {shown?.length === 1
              ? richParts(
                  t(
                    "A comparison needs two or more results. Choose another, or [share {model} by itself].",
                    { model: MODELS[shown[0].request.model].name },
                  ),
                ).map((part) =>
                  part.kind === "link" ? (
                    <button
                      className="cursor-pointer text-text-primary underline underline-offset-2"
                      key={part.key}
                      onClick={() => alone(shown[0])}
                      type="button"
                    >
                      {part.text}
                    </button>
                  ) : (
                    part.text
                  ),
                )
              : reason}
          </p>
        )}
        <Outcome
          failed={
            failed && t("We couldn't create the link. Nothing is public.")
          }
          working={making && t("Creating link")}
        />
      </>
    ),
    actions: (
      <>
        <Button onClick={onClose} size="lg" variant="secondary">
          {t("Cancel")}
        </Button>
        <Button
          aria-describedby={reason ? "share-reason" : undefined}
          aria-disabled={Boolean(reason) || making || undefined}
          onClick={create}
          size="lg"
          variant="primary"
        >
          {making
            ? t("Creating link")
            : failed
              ? t("Try again")
              : t("Create link")}
        </Button>
      </>
    ),
    children: (
      <>
        <div className="grid gap-4" inert={making}>
          <ShareFields
            onChange={(next) => setChoices({ ...choices, ...next })}
            onRights={setRights}
            rights={rights}
            untitled={checked && untitled}
            value={choices}
          />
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
          <div className="flex gap-2 max-sm:*:flex-1">
            <ButtonLink href={path} size="lg" variant="secondary">
              {t("Preview page")}
            </ButtonLink>
            <Button onClick={onClose} size="lg" variant="secondary">
              {t("Done")}
            </Button>
          </div>
          <CopyButton
            label={t("Copy link")}
            onCopied={() => setUncopied(false)}
            onFailed={() => setUncopied(true)}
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
          <LinkField failed={uncopied} id="share-link" link={link} />
          <p className="text-secondary text-text-secondary">
            {t(
              "We keep a copy for this page, so it won't expire with your API result. In this demo, the page opens only in this browser.",
            )}
          </p>
          <Facts
            rows={[
              [t("Visible"), capital(parts.visible)],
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
