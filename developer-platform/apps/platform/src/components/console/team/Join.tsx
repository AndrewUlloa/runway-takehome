"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import {
  endOf,
  INVITATION_DAYS,
  type Invitation,
  invitationsOf,
  join,
  organizationOf,
  peopleOf,
  type Role,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Textarea } from "@repo/shared/ui/field";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Offline } from "../Offline";
import { Failure, useSave } from "../settings/use-save";
import { setQuery, useQuery } from "../use-query";
import { projectsFor, roleName } from "./roles";

/** An account that a person could be logged in with by mistake. */
const OTHER = "jonas.weber@mail.example";
const MAX_MESSAGE = 500;

const EXAMPLES = [
  "open",
  "new",
  "wrong-account",
  "ended",
  "withdrawn",
] as const;
type Example = (typeof EXAMPLES)[number];

/** An invitation, at `?invitation=`. `?example=` shows what a visitor can't
 * reach alone. */
export const Join = localized(function Join() {
  const { t } = useText();
  const state = useDemo();
  const query = useQuery();
  // The server doesn't know the address, so it waits as well.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const example =
    EXAMPLES.find((one) => one === query.get("example")) ?? "open";
  /** The page is new after each example. Focus goes to its title after a
   * button on the page, and back to the list after a choice there. */
  const before = useRef(example);
  const pressed = useRef(false);
  useEffect(() => {
    if (before.current === example) return;
    before.current = example;
    const target = pressed.current ? "invitation-title" : "example";
    pressed.current = false;
    const timer = setTimeout(() => document.getElementById(target)?.focus());
    return () => clearTimeout(timer);
  }, [example]);
  if (!(ready && state))
    return (
      <Screen
        text={t("This takes a moment.")}
        title={t("Checking your invitation")}
      />
    );
  const id = query.get("invitation");
  const invitation = state.account
    ? invitationsOf(state).find((one) => one.id === id)
    : undefined;
  const names: Record<Example, string> = {
    open: t("Logged in with the right address"),
    new: t("No account yet"),
    "wrong-account": t("Logged in with another address"),
    ended: t("The invitation has ended"),
    withdrawn: t("The invitation was withdrawn"),
  };
  return invitation ? (
    <Opened
      chooser={
        <ExampleChooser
          hint={t("In this demo, you can see what each person would see.")}
          options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
          value={example}
        />
      }
      example={example}
      invitation={invitation}
      key={example}
      proceed={() => {
        // In the example, the person moves on to the right account.
        pressed.current = true;
        setQuery({ example: null });
      }}
      state={state}
    />
  ) : (
    <Screen
      text={t(
        "Part of it may be missing. Open it from your invitation, or copy the whole link.",
      )}
      title={t("This link doesn't work")}
    >
      <OwnAccount />
    </Screen>
  );
});

function Screen({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(title);
  // The page changes in place, so the new title is read out.
  useEffect(() => {
    if (first.current !== title) heading.current?.focus();
    first.current = title;
  }, [title]);
  return (
    <div className="auth" data-invitation>
      <div className="auth-head">
        <h1 id="invitation-title" ref={heading} tabIndex={-1}>
          {title}
        </h1>
        <p className="wrap-anywhere">{text}</p>
      </div>
      {children}
    </div>
  );
}

function OwnAccount() {
  const { t, to } = useText();
  return (
    <ButtonLink href={to(ROUTES.console)} size="lg" variant="secondary">
      {t("Go to your own account")}
    </ButtonLink>
  );
}

const Facts = ({ rows }: { rows: readonly (readonly [string, string])[] }) => (
  <dl className="facts">
    {rows.map(([term, value]) => (
      <div key={term}>
        <dt>{term}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

/** What a role allows, and what it doesn't. */
const abilities = (role: Role, { t }: Text): readonly [string, string] =>
  ({
    owner: [t("Do everything"), ""] as const,
    admin: [
      t("Invite people, buy credits and create keys"),
      t("Transfer or close the organization"),
    ] as const,
    billing: [
      t("Buy credits, set caps and see invoices"),
      t("Create keys or invite people"),
    ] as const,
    developer: [
      t("Create keys, see usage and requests"),
      t("Buy credits or invite people"),
    ] as const,
    viewer: [t("See usage and requests"), t("Change anything")] as const,
  })[role];

function Opened({
  state,
  invitation,
  example,
  chooser,
  proceed,
}: {
  proceed: () => void;
  chooser: ReactNode;
  state: DemoState;
  invitation: Invitation;
  example: Example;
}) {
  const text = useText();
  const { t, to, list, monthDay } = text;
  const online = useOnline();
  const { busy: saving, failed, failure, save } = useSave();
  /** They joined, and the next page is on its way. */
  const [gone, setGone] = useState(false);
  const busy = saving || gone;
  const [asked, setAsked] = useState("");
  const [now] = useState(() => Date.now());

  const { name: organization } = organizationOf(state);
  const { by, email, role } = invitation;
  const from = peopleOf(state).find(({ name }) => name === by);
  const sender = from ? `${by} (${from.email})` : by;
  const projects = list(
    projectsFor(invitation, projectsOf(state)).map(({ name }) => name),
  );
  const [can, cannot] = abilities(role, text);
  const facts = [
    [t("Your role"), roleName(role, text)],
    [t("Projects"), invitation.projects ? projects : t("All projects")],
  ] as const;
  const all = [
    ...facts,
    [t("You can"), can],
    [t("You can't"), cannot],
  ] as const;
  const ends = t("The invitation ends on {date}.", {
    date: monthDay(endOf(invitation)),
  });

  if (asked)
    return (
      <Screen
        text={t(
          "You'll get an email at {email} when they send a new invitation. No email is sent in this demo.",
          { email: asked },
        )}
        title={t("We asked {name}", { name: by })}
      >
        <OwnAccount />
      </Screen>
    );
  if (invitation.state === "withdrawn" || example === "withdrawn")
    return (
      <Screen
        text={t(
          "Someone at {organization} canceled it. If you still need access, ask the person who invited you.",
          { organization },
        )}
        title={t("This invitation was withdrawn")}
      >
        <OwnAccount />
        {invitation.state === "open" && chooser}
      </Screen>
    );
  if (invitation.state === "joined" && !gone)
    return (
      <Screen
        text={t("You joined with {email}.", { email })}
        title={t("You're already in {organization}", { organization })}
      >
        <Facts rows={facts} />
        <ButtonLink href={to(ROUTES.overview)} size="lg" variant="primary">
          {t("Open {organization}", { organization })}
        </ButtonLink>
      </Screen>
    );

  const ask = (address: string) => save(() => setAsked(address));
  const notAsked = failed && (
    <Failure ref={failure} title={t("Your message wasn't sent")}>
      {`${t("The connection dropped.")} ${t("Try again in a moment.")}`}
    </Failure>
  );

  if (example === "ended" || endOf(invitation) <= now)
    return (
      <Screen
        text={t(
          "Invitations last {days} days, and this one ended on {date}. Ask for a new one to join {organization}.",
          {
            days: String(INVITATION_DAYS),
            date: monthDay(Math.min(endOf(invitation), now)),
            organization,
          },
        )}
        title={t("This invitation has ended")}
      >
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault();
            if (online) ask(email);
          }}
        >
          {notAsked}
          <Offline>
            {t("You can't send this until you're connected again.")}
          </Offline>
          <Textarea
            hint={t("Your message stays in this browser.")}
            id="invitation-message"
            label={t("Message to {name} (optional)", { name: by })}
            maxLength={MAX_MESSAGE}
            readOnly={busy}
            rows={3}
          />
          <Button
            blocked={busy || !online}
            busy={busy}
            size="lg"
            type="submit"
            variant="primary"
          >
            {busy ? t("Sending…") : t("Ask for a new invitation")}
          </Button>
        </form>
        {chooser}
      </Screen>
    );
  if (example === "wrong-account")
    return (
      <Screen
        text={t(
          "You're logged in as {email}, but {organization} invited a different address.",
          { email: OTHER, organization },
        )}
        title={t("This invitation is for another address")}
      >
        {notAsked}
        <Facts
          rows={[
            [t("Logged in as"), OTHER],
            [
              t("Invited"),
              // Not the whole address, because anyone could open the link.
              t("An address at {domain}", { domain: email.split("@")[1] }),
            ],
          ]}
        />
        <div className="stack">
          <Button onClick={proceed} size="lg" variant="primary">
            {t("Log in with another account")}
          </Button>
          <Button
            blocked={busy || !online}
            busy={busy}
            onClick={() => ask(OTHER)}
            size="lg"
          >
            {t("Ask for an invitation to this address")}
          </Button>
        </div>
        {chooser}
      </Screen>
    );
  if (example === "new")
    return (
      <Screen
        text={t(
          "{sender} invited you. Sign up or log in with {email} to join.",
          { sender, email },
        )}
        title={t("Join {organization}", { organization })}
      >
        <Facts rows={all} />
        <div className="stack">
          <Button onClick={proceed} size="lg" variant="primary">
            {t("Sign up")}
          </Button>
          <Button onClick={proceed} size="lg" variant="secondary">
            {t("Log in")}
          </Button>
        </div>
        <p className="row-body">
          {ends}{" "}
          {t(
            "If you don't know {name} or {organization}, you can close this page.",
            { name: by, organization },
          )}
        </p>
        {chooser}
      </Screen>
    );
  return (
    <Screen
      text={t("{sender} invited you to work on the Runway API together.", {
        sender,
      })}
      title={t("Join {organization}", { organization })}
    >
      {failed && (
        <Failure
          ref={failure}
          title={t("We couldn't add you to {organization}", { organization })}
        >
          {`${t("Your invitation still works.")} ${t("Try again in a moment.")}`}
        </Failure>
      )}
      <Offline>{t("You can join when you're connected again.")}</Offline>
      <Facts rows={all} />
      <div className="stack">
        <Button
          blocked={busy || !online}
          busy={busy}
          onClick={() =>
            save(() => {
              setGone(true);
              updateDemo((before) => join(before, invitation));
              location.assign(`${to(ROUTES.overview)}?joined`);
            })
          }
          size="lg"
          variant="primary"
        >
          {busy
            ? t("Joining…")
            : failed
              ? t("Try again")
              : t("Join {organization}", { organization })}
        </Button>
        <ButtonLink
          blocked={busy}
          href={to(ROUTES.console)}
          size="lg"
          variant="secondary"
        >
          {t("Not now")}
        </ButtonLink>
      </div>
      <p className="row-body wrap-anywhere">
        {t("You're logged in as {email}.", { email })} {ends}
      </p>
      <p className="visually-hidden" role="status">
        {busy ? t("Joining…") : ""}
      </p>
      {chooser}
    </Screen>
  );
}
