"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { YEAR_ENDS } from "@repo/shared/sim/contract";
import {
  isTeam,
  may,
  organizationOf,
  ownerOf,
  transferOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Clock, RefreshCw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { OpenAs } from "../OpenAs";
import { takeFlag } from "../use-account";
import { type Console, useClock, useConsole } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { CloseDialog } from "./CloseDialog";
import { MemberDialog } from "./MemberDialog";
import { NoTeam } from "./NoTeam";
import {
  OrganizationDialog,
  type OrganizationDone,
  type OrganizationStep,
} from "./OrganizationDialog";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** `?transfer` opens the form to choose a new owner. `?example=error` shows the
 * page when it can't load, and `?example=contract` with a contract, which only
 * the account manager can end. */
export const OrganizationSettings = localized(function OrganizationSettings() {
  const { t, to } = useText();
  const view = useConsole();
  const example = useQuery().get("example");
  if (!view) return <Loading label={t("Loading organization settings")} />;
  if (!isTeam(view.state))
    return <NoTeam state={view.state} title={t("Organization settings")} />;
  // A new person sees the page without what the last one did.
  if (example !== "error")
    return (
      <Settings
        contract={example === "contract"}
        key={viewerOf(view.state).email}
        {...view}
      />
    );
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Organization settings")}</h1>
        </div>
      </div>
      <Message
        actions={
          <>
            <Button
              onClick={() => {
                setQuery({ example: null });
                document.getElementById("main")?.focus();
              }}
              size="lg"
              variant="primary"
            >
              <RefreshCw {...icon} />
              {t("Try again")}
            </Button>
            <ButtonLink href={to(ROUTES.status)} size="lg" variant="ghost">
              {t("View status")}
            </ButtonLink>
          </>
        }
        title={t("We couldn't load these settings")}
      >
        {t("Nothing changed in {organization}.", {
          organization: organizationOf(view.state).name,
        })}{" "}
        {t(
          "If it happens again, check the status page or contact support with request {id}.",
          { id: "3a6d-f1b8" },
        )}
      </Message>
    </>
  );
});

function Settings({ state, contract }: Console & { contract: boolean }) {
  const text = useText();
  const { t, to, day, monthDay } = text;
  const online = useOnline();
  const now = useClock(30_000);
  const [dialog, setDialog] = useState<"organization" | "leave" | "close">(
    "organization",
  );
  const [step, setStep] = useState<OrganizationStep>("rename");
  const [open, setOpen] = useState(false);
  /** A new number starts the dialogs again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const [done, setDone] = useState<OrganizationDone | null>(null);
  const opener = useRef("");
  const changed = useRef(false);
  const notice = useRef<HTMLElement>(null);

  const { name: organization } = organizationOf(state);
  const viewer = viewerOf(state);
  const owner = ownerOf(state);
  const owns = may(viewer, "organization");
  const transfer = transferOf(state, now);
  const waiting = transfer?.status === "open";
  const asked = waiting && transfer.to === viewer.email;

  const show = (id: string, next: typeof dialog, first?: OrganizationStep) => {
    opener.current = id;
    changed.current = false;
    setDone(null);
    setVisit((current) => current + 1);
    setDialog(next);
    if (first) setStep(first);
    setOpen(true);
  };
  const close = () => setOpen(false);
  const returnTo = () =>
    (changed.current ? notice.current : null) ??
    document.getElementById(opener.current) ??
    document.getElementById("general-title");

  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    if (takeFlag("transfer") && owns && !waiting)
      show("owner", "organization", "transfer");
  }, []);

  const transferButton = (label: string) => (
    <Button
      blocked={!online}
      onClick={() => show("owner", "organization", "transfer")}
      size="page"
      variant="secondary"
    >
      {label}
    </Button>
  );
  const message = (): ReactNode => {
    if (done === "accepted" && owns)
      return (
        <Notice
          action={
            <ButtonLink
              href={to(ROUTES.credits)}
              size="page"
              variant="secondary"
            >
              {t("Open billing")}
            </ButtonLink>
          }
          ref={notice}
          title={t("You're the owner of {organization}", { organization })}
          tone="success"
        >
          {t("Check the card that pays for credits, and who can buy them.")}
        </Notice>
      );
    if (done === "declined")
      return (
        <Notice
          action={<OpenAs person={owner} />}
          ref={notice}
          title={t("You declined to take over {organization}", {
            organization,
          })}
          tone="neutral"
        >
          {t("Nothing changed. {name} sees your answer here.", {
            name: owner.name,
          })}
        </Notice>
      );
    if (done === "renamed")
      return (
        <Notice ref={notice} title={t("Name saved")} tone="success">
          {t("It's called {name} now. Your keys and code stay the same.", {
            name: organization,
          })}
        </Notice>
      );
    if (done === "cancelled")
      return (
        <Notice
          ref={notice}
          title={t("The request was canceled")}
          tone="success"
        >
          {t("You're still the owner.")}
        </Notice>
      );
    if (!transfer) return null;
    const { person, status, endsAt } = transfer;
    const date = monthDay(endsAt);
    if (asked)
      return (
        <Notice
          action={
            <Button
              blocked={!online}
              id="answer"
              onClick={() => show("answer", "organization", "accept")}
              size="page"
              variant="secondary"
            >
              {t("See the request")}
            </Button>
          }
          title={t("{name} asks you to become the owner", { name: owner.name })}
          tone="info"
        >
          {t("Nothing changes until you accept. The request ends on {date}.", {
            date,
          })}
        </Notice>
      );
    if (!owns) return null;
    if (status === "open")
      return (
        <Notice
          action={<OpenAs person={person} />}
          ref={notice}
          title={t("Waiting for {name}", { name: person.name })}
          tone="info"
        >
          {t(
            "You stay the owner until they accept. The request ends on {date}.",
            { date },
          )}{" "}
          {t("No email is sent in this demo, so answer it as {name}.", {
            name: person.name,
          })}
        </Notice>
      );
    return status === "declined" ? (
      <Notice
        action={transferButton(t("Choose someone else"))}
        quiet
        title={t("{name} declined", { name: person.name })}
        tone="warning"
      >
        {t(
          "You are still the owner. Choose someone else, or talk to them first.",
        )}
      </Notice>
    ) : (
      <Notice
        action={transferButton(t("Ask again"))}
        quiet
        title={t("{name} didn't answer", { name: person.name })}
        tone="warning"
      >
        {t("The request ended after 7 days. You are still the owner.")}
      </Notice>
    );
  };

  const row = (
    id: string,
    title: string,
    body: string,
    action?: { label: string; more?: string; off?: boolean; run: () => void },
    badge?: ReactNode,
  ) => (
    <li>
      <div>
        <p className="row-title">
          <span className="font-medium">{title}</span>
          {badge}
        </p>
        <p className="row-body" id={`${id}-text`}>
          {body}
        </p>
      </div>
      {action && (
        <Button
          aria-describedby={action.off ? `${id}-text` : undefined}
          aria-label={action.more}
          blocked={!online || action.off}
          id={id}
          onClick={action.run}
          size="page"
          variant="secondary"
        >
          {action.label}
        </Button>
      )}
    </li>
  );

  return (
    <>
      {message()}
      <Offline>
        {t("You can't change anything until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>{t("Organization settings")}</h1>
          <p>{organization}</p>
        </div>
      </div>
      <div className="settings" data-wide>
        <section aria-labelledby="general-title" className="setting">
          <h2 className="outline-none" id="general-title" tabIndex={-1}>
            {t("General")}
          </h2>
          <ul className="console-rows">
            {row(
              "rename",
              t("Name"),
              t("{name}. People see it on invitations and invoices", {
                name: organization,
              }),
              owns
                ? {
                    label: t("Rename"),
                    more: t("Rename {organization}", { organization }),
                    run: () => show("rename", "organization", "rename"),
                  }
                : undefined,
            )}
            {row(
              "owner",
              t("Owner"),
              owns
                ? waiting
                  ? t("{name} (you). You asked {person} to take over", {
                      name: owner.name,
                      person: transfer.person.name,
                    })
                  : t("{name} (you)", { name: owner.name })
                : owner.name,
              owns
                ? waiting
                  ? {
                      label: t("Cancel request"),
                      run: () => show("owner", "organization", "cancel"),
                    }
                  : {
                      label: t("Transfer"),
                      more: t("Transfer {organization}", { organization }),
                      run: () => show("owner", "organization", "transfer"),
                    }
                : undefined,
              owns && waiting && (
                <Badge Icon={Clock} plain tone="info">
                  {t("Waiting")}
                </Badge>
              ),
            )}
          </ul>
        </section>
        <section aria-labelledby="leave-title" className="setting">
          <h2 id="leave-title">{t("Leave or close")}</h2>
          <ul className="console-rows">
            {row(
              "leave",
              t("Leave {organization}", { organization }),
              owns
                ? t("Someone else needs to be the owner first")
                : t("The keys you manage keep working"),
              {
                label: t("Leave"),
                more: t("Leave {organization}", { organization }),
                run: () =>
                  owns
                    ? show("leave", "organization", "needs-owner")
                    : show("leave", "leave"),
              },
            )}
            {owns && contract ? (
              <li>
                <div>
                  <p className="font-medium">
                    {t("Close {organization}", { organization })}
                  </p>
                  <p className="row-body">
                    {t(
                      "Your contract runs until {date}. Priya Nair can tell you what closing means for it",
                      { date: day(YEAR_ENDS, true) },
                    )}
                  </p>
                </div>
                <ButtonLink
                  href={to(ROUTES.help)}
                  size="page"
                  variant="secondary"
                >
                  {t("Talk to Priya")}
                </ButtonLink>
              </li>
            ) : (
              row(
                "close",
                t("Close {organization}", { organization }),
                owns
                  ? t("Every key stops. You can reopen it for 30 days")
                  : t("Only the owner, {name}, can do this", {
                      name: owner.name,
                    }),
                {
                  // Its own text: other languages have one word for closing an
                  // organization and another for closing a dialog.
                  label: t("Close{organization}", { organization: "" }),
                  more: t("Close {organization}", { organization }),
                  off: !owns,
                  run: () => show("close", "close"),
                },
              )
            )}
          </ul>
        </section>
      </div>
      {dialog === "organization" ? (
        <OrganizationDialog
          first={step}
          key={visit}
          onClose={close}
          onDone={(next) => {
            changed.current = true;
            // The waiting notice says it was sent.
            setDone(next === "sent" ? null : next);
            close();
          }}
          open={open}
          returnTo={returnTo}
          state={state}
        />
      ) : dialog === "leave" ? (
        <MemberDialog
          key={visit}
          onClose={close}
          onDone={() => {
            location.assign(to(ROUTES.left));
            close();
          }}
          open={open}
          person={viewer}
          returnTo={returnTo}
          state={state}
          step="leave"
        />
      ) : (
        <CloseDialog key={visit} onClose={close} open={open} state={state} />
      )}
    </>
  );
}
