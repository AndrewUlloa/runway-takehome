"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText, type Words } from "@repo/shared/content/text";
import {
  isTeam,
  organizationOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { type ReactNode, useEffect, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Notice } from "../Notice";
import { takeFlag } from "../use-account";
import { CloseDialog } from "./CloseDialog";
import { useInviting } from "./use-inviting";

/** Inviting the first person, from the settings of someone on their own. Gives
 * the notice for the top of the page, and the section. */
export function usePeople(state: DemoState, now: number, words?: Words) {
  const solo = !isTeam(state);
  const inviting = useInviting({ state, now, solo, canInvite: true, words });
  /** The last other person was just removed. */
  const [alone, setAlone] = useState(false);
  useEffect(() => {
    if (takeFlag("alone")) setAlone(true);
  }, []);
  if (!solo) return { notice: null, section: null, account: null };
  return {
    account: <AccountSection state={state} words={words} />,
    notice: alone ? <Alone state={state} words={words} /> : inviting.notice,
    section: (
      <PeopleSection
        dialog={inviting.dialog}
        heading={
          <PeopleTitle ref={inviting.heading} waiting={inviting.count > 0} />
        }
        invite={() => {
          setAlone(false);
          inviting.invite("invite");
        }}
        rows={inviting.rows}
        state={state}
        words={words}
      />
    ),
  };
}

const PeopleTitle = ({
  ref,
  waiting,
}: {
  ref: React.Ref<HTMLHeadingElement>;
  waiting: boolean;
}) => {
  const { t } = useText();
  return (
    <div>
      <h2 className="outline-none" id="people" ref={ref} tabIndex={-1}>
        {t("People")}
      </h2>
      {!waiting && (
        <p>
          {t(
            "Work on this project together. Roles decide who can create keys and who can buy credits.",
          )}
        </p>
      )}
    </div>
  );
};

const PeopleSection = localized(function PeopleSection({
  state,
  rows,
  heading,
  dialog,
  invite,
}: {
  state: DemoState;
  rows: ReactNode[];
  heading: ReactNode;
  dialog: ReactNode;
  invite: () => void;
}) {
  const { t } = useText();
  const online = useOnline();
  const { name, email } = viewerOf(state);
  return (
    <section aria-labelledby="people" className="setting">
      {heading}
      <ul className="console-rows">
        <li>
          <div>
            <p className="font-medium">{t("{name} (you)", { name })}</p>
            <p className="row-body">{email}</p>
          </div>
        </li>
        {rows}
        {rows.length === 0 && (
          <li>
            <div>
              <p className="font-medium">{t("Nobody else yet")}</p>
              <p className="row-body">
                {t("Invite a developer, or someone who pays the bills")}
              </p>
            </div>
            <Button
              blocked={!online}
              id="invite"
              onClick={invite}
              size="page"
              variant="primary"
            >
              {t("Invite people")}
            </Button>
          </li>
        )}
      </ul>
      {dialog}
    </section>
  );
});

const Alone = localized(function Alone({ state }: { state: DemoState }) {
  const { t, to } = useText();
  return (
    <Notice
      action={
        <ButtonLink href={to(ROUTES.keys)} size="page" variant="secondary">
          {t("See keys")}
        </ButtonLink>
      }
      title={t("You're the only person in {organization} again", {
        organization: organizationOf(state).name,
      })}
      tone="info"
    >
      {t("The team pages are hidden until you invite someone.")}
    </Notice>
  );
});

/** Someone on their own closes their account here. */
const AccountSection = localized(function AccountSection({
  state,
}: {
  state: DemoState;
}) {
  const { t } = useText();
  const online = useOnline();
  const [open, setOpen] = useState(false);
  /** A new number starts the dialog again with nothing left over. */
  const [visit, setVisit] = useState(0);
  return (
    <section aria-labelledby="account-title" className="setting">
      <div>
        <h2 id="account-title">{t("Close your account")}</h2>
        <p>{t("Every key stops. You can reopen it for 30 days.")}</p>
      </div>
      <div className="setting-actions">
        <Button
          blocked={!online}
          id="close"
          onClick={() => {
            setVisit((current) => current + 1);
            setOpen(true);
          }}
          size="page"
          variant="secondary"
        >
          {t("Close your account")}
        </Button>
      </div>
      <CloseDialog
        key={visit}
        onClose={() => setOpen(false)}
        open={open}
        state={state}
      />
    </section>
  );
});
