"use client";

import { useText } from "@repo/shared/content/text";
import type { Share } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useState } from "react";
import { useOnline } from "./hooks";
import { useRoleStop } from "./Role";
import {
  type Choices,
  capital,
  Facts,
  FEWEST_RESULTS,
  ShareFields,
  sharedParts,
} from "./ShareFields";
import { inputOf, sharePath, shownResults } from "./shares";

export type LinkAction = "edit" | "off" | "on";
type Step = LinkAction | "done";

/** Changes one link, or turns it off or on. Render it only while it is open. */
export function LinkDialog({
  share,
  action,
  onClose,
  onSaved,
  returnTo,
}: {
  share: Share;
  action: LinkAction;
  onClose: () => void;
  /** Read out behind the closed dialog. */
  onSaved: (words: string) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, to } = text;
  const [step, setStep] = useState<Step>(action);
  const [choices, setChoices] = useState<Choices>(share);
  const [rights, setRights] = useState(false);
  const [checked, setChecked] = useState(false);
  const [failed, setFailed] = useState(false);
  const online = useOnline();
  const stop = useRoleStop("share");

  const change = (next: Partial<Share>) =>
    updateDemo((current) => ({
      ...current,
      shares: current.shares.map((item) =>
        item.id === share.id ? { ...item, ...next } : item,
      ),
    }));

  const untitled = choices.title.trim() === "";
  const shown = shownResults(choices);
  const few = shown && shown.length < FEWEST_RESULTS;
  const before = new Set(
    shownResults(share)?.map(({ request }) => request.model),
  );
  const added = {
    prompt: choices.showPrompt && !share.showPrompt,
    input: Boolean(
      choices.showInput &&
        inputOf(choices) &&
        !(share.showInput && inputOf(share)),
    ),
    video: Boolean(shown?.some(({ request }) => !before.has(request.model))),
  };
  const news = Object.values(added).filter(Boolean).length;
  const needed = few
    ? t("A comparison needs two or more results.")
    : news === 0 || rights
      ? null
      : news > 1
        ? t(
            "Some of this wasn't on this page before. Confirm your rights to save.",
          )
        : added.prompt
          ? t(
              "Your prompt wasn't on this page before. Confirm your rights to save.",
            )
          : added.input
            ? t(
                "Your input video wasn't on this page before. Confirm your rights to save.",
              )
            : t(
                "This video wasn't on this page before. Confirm your rights to save.",
              );

  const save = () => {
    setChecked(true);
    if (untitled) {
      document.getElementById("share-title")?.focus();
      return;
    }
    if (!navigator.onLine) {
      setFailed(true);
      return;
    }
    change({
      ...choices,
      title: choices.title.trim(),
      alt: choices.alt.trim(),
    });
    onSaved(t("Changes saved."));
    onClose();
  };

  const cancel = (
    <Button onClick={onClose} size="lg" variant="secondary">
      {t("Cancel")}
    </Button>
  );
  const parts = sharedParts(share, text);

  const steps: Record<Step, () => DialogStep> = {
    edit: () => ({
      title: failed
        ? t("We couldn't save your changes")
        : t("Change what people see"),
      description: failed
        ? t(
            "The page still shows what it did before. Your edits are here, so you can try again.",
          )
        : t(
            "Your changes show on the page right away. The address stays the same.",
          ),
      pinned: true,
      actions: (
        <>
          {cancel}
          <Button
            aria-describedby={needed ? "share-needed" : undefined}
            blocked={Boolean(needed)}
            onClick={save}
            size="lg"
            variant="primary"
          >
            {failed ? t("Try again") : t("Save changes")}
          </Button>
        </>
      ),
      children: (
        <>
          <ShareFields
            onChange={(next) => {
              // Rights cover only what was there when they were confirmed.
              if (!("title" in next || "alt" in next)) setRights(false);
              setChoices({ ...choices, ...next });
            }}
            onRights={news > 0 ? setRights : undefined}
            rights={rights}
            untitled={checked && untitled}
            value={choices}
          />
          <p
            className="text-text-secondary empty:hidden"
            id="share-needed"
            role="status"
          >
            {needed}
          </p>
        </>
      ),
    }),
    off: () => ({
      title: t("Turn off this link?"),
      description: stop
        ? t("The page stops working for everyone right away.")
        : t(
            "The page stops working for everyone right away. You can turn it back on later, with the same address.",
          ),
      offline: !online,
      actions: (
        <>
          {cancel}
          <Button
            blocked={!online}
            onClick={() => {
              change({ on: false });
              setStep("done");
            }}
            size="lg"
            variant="danger"
          >
            {t("Turn off link")}
          </Button>
        </>
      ),
      children: (
        <>
          <p className="text-text-secondary">
            {t(
              "This doesn't remove copies other people saved, and Runway may keep content that was public.",
            )}
          </p>
          <Facts
            rows={[
              [t("Page"), share.title],
              [t("Page address"), `${location.host}${to(sharePath(share.id))}`],
            ]}
          />
        </>
      ),
    }),
    done: () => ({
      title: t("The link is off"),
      description: t(
        "Anyone who opens it sees that the page isn't available. Your result is still in History.",
      ),
      actions: (
        <>
          {!stop && (
            <Button
              onClick={() => {
                change({ on: true });
                onSaved(t("Link turned on."));
                onClose();
              }}
              size="lg"
              variant="secondary"
            >
              {t("Turn back on")}
            </Button>
          )}
          <Button data-autofocus onClick={onClose} size="lg" variant="primary">
            {t("Done")}
          </Button>
        </>
      ),
    }),
    on: () => ({
      title: t("Turn this link back on?"),
      description: t(
        "Anyone with the link can see the page again, at the same address.",
      ),
      offline: !online,
      actions: (
        <>
          {cancel}
          <Button
            blocked={!online}
            onClick={() => {
              change({ on: true });
              onSaved(t("Link turned on."));
              onClose();
            }}
            size="lg"
            variant="primary"
          >
            {t("Turn on link")}
          </Button>
        </>
      ),
      children: (
        <Facts
          rows={[
            [t("Page"), share.title],
            [t("Visible"), capital(parts.visible)],
            ...(parts.hidden ? [[t("Hidden"), capital(parts.hidden)]] : []),
          ]}
        />
      ),
    }),
  };

  return (
    <Dialog {...steps[step]()} onClose={onClose} open returnTo={returnTo} />
  );
}
