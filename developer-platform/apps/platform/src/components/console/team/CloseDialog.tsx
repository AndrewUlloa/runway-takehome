import { localized, useText } from "@repo/shared/content/text";
import { claimBy, creditsOnRecord } from "@repo/shared/sim/gifts";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  close as closeAccount,
  isTeam,
  liveLinks,
  organizationOf,
  REOPEN_DAYS,
  viewerOf,
} from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { paymentsOf } from "@repo/shared/sim/tiers";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button } from "@repo/shared/ui/button";
import { Dialog, type DialogStep } from "@repo/shared/ui/dialog";
import { Input } from "@repo/shared/ui/field";
import { useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Facts } from "../Facts";
import { Failure, useSave } from "../settings/use-save";

/** Closes the organization, or the account of someone on their own. It shows
 * what happens to everything first, then asks for the name. */
export const CloseDialog = localized(function CloseDialog({
  state,
  open,
  onClose,
}: {
  state: DemoState;
  open: boolean;
  onClose: () => void;
}) {
  const { t, count, number, monthDay } = useText();
  const online = useOnline();
  const { busy, failed, failure, save } = useSave();
  const [step, setStep] = useState<1 | 2>(1);
  const [typed, setTyped] = useState("");
  const [now] = useState(() => Date.now());

  const team = isTeam(state);
  const { name: organization } = organizationOf(state);
  const name = team ? organization : viewerOf(state).name;
  const active = state.keys.filter(
    ({ disabledAt, expiresAt }) =>
      disabledAt === null && (expiresAt === null || expiresAt > now),
  ).length;
  const { purchased, gifted, trial, sent } = creditsOnRecord(state, now);
  const links = liveLinks(state).length;
  const until = monthDay(now + REOPEN_DAYS * DAY_MS);
  const matches = typed.trim() === name;
  const safe = team ? t("Keep {organization}", { organization }) : t("Keep it");

  const close = () => {
    if (!busy) onClose();
  };
  const submit = () => {
    if (busy || !matches || !online) return;
    save(() => {
      onClose();
      updateDemo((current) => closeAccount(current));
    });
  };

  const onRecord = t("Stay on record. Contact support about them");
  const steps: Record<typeof step, () => DialogStep> = {
    1: () => ({
      step: t("Step {step} of {total}", { step: "1", total: "2" }),
      title: team
        ? t("Close {organization}?", { organization })
        : t("Close your account?"),
      description: t("Here is what happens to your credits, files and keys."),
      actions: (
        <>
          <Button onClick={close} size="lg" variant="secondary">
            {safe}
          </Button>
          <Button onClick={() => setStep(2)} size="lg" variant="primary">
            {t("Continue")}
          </Button>
        </>
      ),
      children: (
        <>
          <Facts
            rows={[
              ...(active > 0
                ? [
                    [
                      count(
                        active,
                        "{count} active key",
                        "{count} active keys",
                      ),
                      t("Stop working at once"),
                    ] as const,
                  ]
                : []),
              ...(purchased > 0
                ? [
                    [
                      t("{credits} purchased credits", {
                        credits: number(purchased),
                      }),
                      onRecord,
                    ] as const,
                  ]
                : []),
              ...(gifted > 0
                ? [
                    [
                      t("{credits} credits from gifts", {
                        credits: number(gifted),
                      }),
                      onRecord,
                    ] as const,
                  ]
                : []),
              ...(trial > 0
                ? [
                    [
                      t("{credits} trial credits", { credits: number(trial) }),
                      t("End on {date}", { date: until }),
                    ] as const,
                  ]
                : []),
              ...(sent.length > 0
                ? [
                    [
                      count(
                        sent.length,
                        "{count} gift you sent",
                        "{count} gifts you sent",
                      ),
                      t("Can be claimed until {date}", {
                        date: monthDay(Math.max(...sent.map(claimBy))),
                      }),
                    ] as const,
                  ]
                : []),
              ...(links > 0
                ? [
                    [
                      count(
                        links,
                        "{count} public link",
                        "{count} public links",
                      ),
                      t("Turn off now, and come back if you reopen"),
                    ] as const,
                  ]
                : []),
              [t("Stored files"), t("Deleted on {date}", { date: until })],
              ...(state.billing.autobilling
                ? [[t("Autobilling"), t("Stops at once")] as const]
                : []),
            ]}
          />
          <p className="text-secondary text-text-secondary">
            {team
              ? t("You can reopen {organization} until {date}.", {
                  organization,
                  date: until,
                })
              : t("You can reopen your account until {date}.", {
                  date: until,
                })}{" "}
            {paymentsOf(state).length > 0 &&
              t("You can still download receipts.")}
          </p>
        </>
      ),
    }),
    2: () => ({
      step: t("Step {step} of {total}", { step: "2", total: "2" }),
      title: team
        ? t("Close {organization} now?", { organization })
        : t("Close your account now?"),
      description:
        active > 0
          ? count(
              active,
              "{count} key stops working at once, so apps that use it stop too.",
              "{count} keys stop working at once, so apps that use them stop too.",
            )
          : t("It has no working keys, so nothing stops working."),
      status: busy ? t("Closing…") : matches ? t("The name matches.") : "",
      actions: (
        <>
          <Button blocked={busy} onClick={close} size="lg" variant="secondary">
            {safe}
          </Button>
          <Button
            aria-describedby="close-name-hint"
            blocked={busy || !matches || !online}
            busy={busy}
            form="close-form"
            size="lg"
            type="submit"
            variant="danger"
          >
            {busy
              ? t("Closing…")
              : failed
                ? t("Try again")
                : team
                  ? t("Close {organization}", { organization })
                  : t("Close account")}
          </Button>
        </>
      ),
      children: (
        <form
          className="form"
          id="close-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          {failed && (
            <Failure
              ref={failure}
              title={
                team
                  ? t("We couldn't close {organization}", { organization })
                  : t("We couldn't close your account")
              }
            >
              {`${t("The connection dropped.")} ${t("Nothing changed, and your keys still work.")}`}
            </Failure>
          )}
          <Input
            data-autofocus
            hint={t("The button works once the name matches.")}
            id="close-name"
            label={t("Type {name} to confirm", { name })}
            onChange={(event) => setTyped(event.target.value)}
            readOnly={busy}
            value={typed}
          />
        </form>
      ),
    }),
  };

  return (
    <Dialog
      {...steps[step]()}
      keepOpenOutside={busy}
      offline={!online}
      onClose={close}
      open={open}
      returnTo={() => document.getElementById("close")}
    />
  );
});
