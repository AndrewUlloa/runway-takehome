"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  isTeam,
  may,
  organizationOf,
  ownerOf,
  peopleOf,
  reopen,
  reopenUntil,
  viewerOf,
} from "@repo/shared/sim/organization";
import { creditsOnRecord, type DemoState } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Dialog } from "@repo/shared/ui/dialog";
import { useSelectedLayoutSegment } from "next/navigation";
import {
  type ReactNode,
  type RefObject,
  useEffect,
  useRef,
  useState,
} from "react";
import { useOnline } from "../playground/hooks";
import { Facts } from "./Facts";
import { Message } from "./Message";
import { Notice } from "./Notice";
import { Offline } from "./Offline";
import { OpenAs } from "./OpenAs";
import { Failure, useSave } from "./settings/use-save";
import { useClock } from "./use-console";

/** These say nothing about the account. */
const ALWAYS = ["help", "status", "retiring", "contract"];

/** While an account is closed, its pages say so and offer to open it again. */
export const ClosedGate = localized(function ClosedGate({
  children,
}: {
  children: ReactNode;
}) {
  const { t, to } = useText();
  const state = useDemo();
  const page = useSelectedLayoutSegment();
  /** The page it was opened again from, which confirms it. */
  const [reopened, setReopened] = useState<string | null | false>(false);
  const notice = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const closed = Boolean(state?.account && organizationOf(state).closed);
  const was = useRef<boolean>(undefined);
  const ready = state !== null;
  useEffect(() => {
    if (!ready) return;
    // The page changed in place, so focus goes to what it says now.
    if (was.current !== undefined && was.current !== closed)
      (closed ? title : notice).current?.focus();
    was.current = closed;
  }, [closed, ready]);

  if (state && closed && !ALWAYS.includes(page ?? ""))
    return (
      <Closed onReopen={() => setReopened(page)} state={state} title={title} />
    );
  return (
    <>
      {state && reopened !== false && reopened === page && (
        <Notice
          action={
            may(viewerOf(state), "keys") && (
              <ButtonLink
                href={`${to(ROUTES.keys)}?create`}
                size="page"
                variant="secondary"
              >
                {t("Create API key")}
              </ButtonLink>
            )
          }
          ref={notice}
          title={
            isTeam(state)
              ? t("{organization} is open again", {
                  organization: organizationOf(state).name,
                })
              : t("Your account is open again")
          }
          tone="success"
        >
          {t(
            "Your projects and credits are back. Create new keys for your apps, because the old ones stay off.",
          )}
        </Notice>
      )}
      {children}
    </>
  );
});

function Closed({
  state,
  title,
  onReopen,
}: {
  state: DemoState;
  title: RefObject<HTMLHeadingElement | null>;
  onReopen: () => void;
}) {
  const { t, to, count, day, monthDay, number } = useText();
  const online = useOnline();
  const now = useClock(30_000);
  const { busy, failed, failure, save, clear } = useSave();
  const [open, setOpen] = useState(false);
  const { closed, closedKeys, name: organization } = organizationOf(state);
  if (!closed) return null;

  const team = isTeam(state);
  const viewer = viewerOf(state);
  const owner = ownerOf(state);
  const mine = may(viewer, "organization");
  const until = reopenUntil(closed);
  const late = until <= now;
  const date = monthDay(until);
  const { purchased, gifted, trial } = creditsOnRecord(state, closed.at);

  const close = () => {
    if (!busy) setOpen(false);
  };
  return (
    <>
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1 className="outline-none" ref={title} tabIndex={-1}>
            {team
              ? t("{organization} is closed", { organization })
              : t("Your account is closed")}
          </h1>
          <p>
            {closed.by === viewer.name
              ? t("You closed it on {date}.", { date: day(closed.at, true) })
              : t("{name} closed it on {date}.", {
                  name: closed.by,
                  date: day(closed.at, true),
                })}
          </p>
        </div>
      </div>
      {!mine ? (
        <Message
          actions={!late && <OpenAs person={owner} />}
          title={t("You can't use {organization} right now", { organization })}
        >
          {t(
            "Its keys have stopped working, so apps that use them get a 401 error.",
          )}{" "}
          {!late &&
            t("{name} can reopen it until {date}.", { name: owner.name, date })}
        </Message>
      ) : late ? (
        <Message
          actions={
            <ButtonLink href={to(ROUTES.support)} size="lg" variant="primary">
              {t("Contact support")}
            </ButtonLink>
          }
          title={t("It can't be reopened anymore")}
        >
          {t(
            "The 30 days ended on {date}, and its stored files were deleted. Contact support about purchased credits.",
            { date: day(until, true) },
          )}
        </Message>
      ) : (
        <Message
          actions={
            <Button
              blocked={!online}
              id="reopen"
              onClick={() => {
                clear();
                setOpen(true);
              }}
              size="lg"
              variant="primary"
            >
              {team
                ? t("Reopen {organization}", { organization })
                : t("Reopen account")}
            </Button>
          }
          title={t("You can reopen it until {date}", { date })}
        >
          {t(
            "After that, stored files are deleted and trial credits end. Contact support about purchased credits.",
          )}
        </Message>
      )}
      {mine && (
        <section
          aria-labelledby="record-title"
          className="setting mt-[clamp(2rem,1.5rem+2vw,3rem)]"
        >
          <h2 id="record-title">{t("What stays on record")}</h2>
          <Facts
            rows={[
              [t("Purchased credits"), number(purchased)],
              ...(gifted > 0
                ? [[t("Credits from gifts"), number(gifted)] as const]
                : []),
              ...(trial > 0 && !late
                ? [
                    [
                      t("Trial credits"),
                      t("{credits}, until {date}", {
                        credits: number(trial),
                        date,
                      }),
                    ] as const,
                  ]
                : []),
              [
                t("Keys"),
                late
                  ? t("Deleted")
                  : closedKeys.length === 0
                    ? t("None")
                    : count(
                        closedKeys.length,
                        "{count}, turned off",
                        "{count}, all off",
                      ),
              ],
            ]}
          />
        </section>
      )}
      <Dialog
        actions={
          <>
            <Button
              blocked={busy}
              onClick={close}
              size="lg"
              variant="secondary"
            >
              {t("Cancel")}
            </Button>
            <Button
              blocked={busy || !online}
              busy={busy}
              onClick={() =>
                save(() => {
                  setOpen(false);
                  onReopen();
                  updateDemo((current) => reopen(current));
                })
              }
              size="lg"
              variant="primary"
            >
              {busy ? t("Reopening…") : failed ? t("Try again") : t("Reopen")}
            </Button>
          </>
        }
        description={t("Projects, credits and files come back as they were.")}
        keepOpenOutside={busy}
        offline={!online}
        onClose={close}
        open={open}
        returnTo={() => document.getElementById("reopen")}
        status={busy ? t("Reopening…") : ""}
        title={
          team
            ? t("Reopen {organization}?", { organization })
            : t("Reopen your account?")
        }
      >
        {failed && (
          <Failure ref={failure} title={t("It's still closed")}>
            {`${t("The connection dropped.")} ${t("Nothing was lost.")}`}
          </Failure>
        )}
        <Facts
          rows={[
            [t("API keys"), t("Stay off. Create new ones for your apps")],
            ...(team
              ? [
                  [
                    t("Members"),
                    count(
                      peopleOf(state).length,
                      "{count} person can use it again",
                      "{count} people can use it again",
                    ),
                  ] as const,
                ]
              : []),
          ]}
        />
      </Dialog>
    </>
  );
}
