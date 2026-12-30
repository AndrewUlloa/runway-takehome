"use client";

import { useText } from "@repo/shared/content/text";
import { firstName, organizationOf } from "@repo/shared/sim/organization";
import { FORMER_MEMBER } from "@repo/shared/sim/sample-links";
import type { DemoState, Share } from "@repo/shared/sim/store";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { useOnline } from "./hooks";
import { capital, Facts, sharedParts } from "./ShareFields";

export type LeftAction = "off" | "on" | "why";

/** Turns a link from someone who left off or on, or says why it stays off. */
export function LeftDialog({
  state,
  share,
  action,
  onClose,
  onSaved,
  returnTo,
}: {
  state: DemoState;
  share: Share;
  action: LeftAction;
  onClose: () => void;
  /** Read out behind the closed dialog. */
  onSaved: (words: string) => void;
  returnTo: () => HTMLElement | null;
}) {
  const text = useText();
  const { t, day } = text;
  const online = useOnline();
  const person = share.by ?? FORMER_MEMBER;
  const names = {
    person,
    name: firstName(person),
    organization: organizationOf(state).name,
  };
  const page = [t("Page"), share.title];
  const shared = [t("Shared on"), day(share.createdAt, true)];

  const save = (on: boolean) => {
    updateDemo((current) => ({
      ...current,
      turnedOff: on
        ? current.turnedOff.filter((id) => id !== share.id)
        : [...current.turnedOff, share.id],
    }));
    onSaved(on ? t("Link turned on.") : t("Link turned off."));
    onClose();
  };
  const cancel = (
    <Button onClick={onClose} size="lg" variant="secondary">
      {t("Cancel")}
    </Button>
  );

  const steps: Record<LeftAction, () => DialogStep> = {
    off: () => ({
      title: t("Turn off {person}'s link?", names),
      description: t(
        "{name} left {organization}, so owners and admins manage this link. You can turn it back on later, but you can't change what it shows.",
        names,
      ),
      offline: !online,
      actions: (
        <>
          {cancel}
          <Button
            blocked={!online}
            onClick={() => save(false)}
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
          <Facts rows={[page, shared]} />
        </>
      ),
    }),
    on: () => ({
      title: t("Turn {person}'s link back on?", names),
      description: t(
        "It was on when {name} left {organization}. Anyone with the link can see the page again, at the same address.",
        names,
      ),
      offline: !online,
      actions: (
        <>
          {cancel}
          <Button
            blocked={!online}
            onClick={() => save(true)}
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
            page,
            [
              t("Visible"),
              t("{parts}, {name}'s name", {
                parts: capital(sharedParts(share, text).shown),
                name: names.name,
              }),
            ],
          ]}
        />
      ),
    }),
    why: () => ({
      title: t("{name} turned this link off", names),
      description: t(
        "{name} did that before leaving {organization}, so it stays off. You can only turn on a link that was on when the person left.",
        names,
      ),
      actions: (
        <Button data-autofocus onClick={onClose} size="lg" variant="primary">
          {t("Done")}
        </Button>
      ),
      children: <Facts rows={[page, shared]} />,
    }),
  };

  return (
    <Dialog {...steps[action]()} onClose={onClose} open returnTo={returnTo} />
  );
}
