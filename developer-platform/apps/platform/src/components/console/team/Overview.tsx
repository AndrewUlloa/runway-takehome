"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { requestsOf } from "@repo/shared/sim/console/ledger";
import { lastDays } from "@repo/shared/sim/console/usage";
import {
  isTeam,
  may,
  organizationOf,
  peopleOf,
  viewerOf,
  whoMay,
} from "@repo/shared/sim/organization";
import { keysOf, projectsOf } from "@repo/shared/sim/projects";
import { isArchived } from "@repo/shared/sim/settings";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { ButtonLink } from "@repo/shared/ui/button";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { SampleButton } from "../SampleButton";
import { takeFlag } from "../use-account";
import { type Console, useClock, useConsole } from "../use-console";
import { projectsFor, roleName } from "./roles";

const DAYS = 30;

/** What an organization has, and what this person can do in it. */
export const Overview = localized(function Overview() {
  const { t, to } = useText();
  const view = useConsole();
  if (!view) return <Loading label={t("Loading overview")} />;
  if (isTeam(view.state)) return <Team {...view} />;
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Overview")}</h1>
        </div>
      </div>
      <Message
        actions={
          <>
            <ButtonLink
              href={`${to(ROUTES.settings)}#people`}
              size="lg"
              variant="primary"
            >
              {t("Invite people")}
            </ButtonLink>
            <SampleButton state={view.state} />
          </>
        }
        title={t("You're the only person here")}
      >
        {t("This page appears once someone joins your team.")}
      </Message>
    </>
  );
});

interface Row {
  id: string;
  title: string;
  body: string;
  action?: ReactNode;
}

function Team({ state }: Console) {
  const text = useText();
  const { t, to, count, credits, list } = text;
  const now = useClock(30_000);
  const notice = useRef<HTMLElement>(null);
  /** They just accepted an invitation, which this page then confirms. */
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    if (takeFlag("joined")) setArrived(true);
  }, []);
  useEffect(() => {
    if (arrived) notice.current?.focus();
  }, [arrived]);

  const { name: organization, joined } = organizationOf(state);
  const people = peopleOf(state);
  const viewer = viewerOf(state);
  const manages = may(viewer, "people");
  const makesKeys = may(viewer, "keys");
  const projects = projectsFor(viewer, projectsOf(state)).filter(
    ({ id }) => !isArchived(state, id),
  );
  const names = list(projects.map(({ name }) => name));
  const newest = joined.at(-1);
  const helper = whoMay(state, "people")[0];
  const { from } = lastDays(DAYS, now);

  const can: Row[] = [
    ...(makesKeys
      ? [
          {
            id: "key",
            title: t("Create your own key"),
            body: t(
              "Give each app its own key, so you can turn one off without touching the rest",
            ),
            action: (
              <ButtonLink
                href={`${to(ROUTES.keys)}?create`}
                size="page"
                variant="secondary"
              >
                {t("Create API key")}
              </ButtonLink>
            ),
          },
        ]
      : []),
    ...(may(viewer, "credits")
      ? [
          {
            id: "credits",
            title: t("Buy credits"),
            body: t("Every project shares them"),
            action: (
              <ButtonLink
                href={to(ROUTES.credits)}
                size="page"
                variant="secondary"
              >
                {t("Open billing")}
              </ButtonLink>
            ),
          },
        ]
      : []),
    {
      id: "running",
      title: t("See what is running"),
      body: t("Usage and requests in {projects}", { projects: names }),
      action: (
        <ButtonLink href={to(ROUTES.usage)} size="page" variant="secondary">
          {t("See usage")}
        </ButtonLink>
      ),
    },
    {
      id: "ask",
      title: t("Ask when you need more"),
      body: t("{name} can change your role and your projects", {
        name: helper?.name ?? "",
      }),
    },
  ];
  const team: Row[] = [
    {
      id: "roles",
      title: t("Roles"),
      body: t("Choose who can buy credits, create keys and invite people"),
      action: (
        <ButtonLink href={to(ROUTES.members)} size="page" variant="primary">
          {t("Set up roles")}
        </ButtonLink>
      ),
    },
    {
      id: "keys",
      title: t("Who each key belongs to"),
      body: t("The API keys page says who manages each one"),
      action: (
        <ButtonLink href={to(ROUTES.keys)} size="page" variant="secondary">
          {t("See keys")}
        </ButtonLink>
      ),
    },
  ];

  const rows = (items: readonly Row[]) => (
    <ul className="console-rows">
      {items.map(({ id, title, body, action }) => (
        <li key={id}>
          <div>
            <p className="font-medium">{title}</p>
            <p className="row-body">{body}</p>
          </div>
          {action}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {arrived ? (
        <Notice
          ref={notice}
          title={t("You're in {organization}", { organization })}
          tone="success"
        >
          {makesKeys
            ? t("You can create keys and see usage in {projects}.", {
                projects: names,
              })
            : t("You can see usage and requests in {projects}.", {
                projects: names,
              })}{" "}
          {t("In this demo, the account menu takes you back to someone else.")}
        </Notice>
      ) : (
        manages &&
        !state.sample &&
        newest && (
          <Notice
            action={
              <ButtonLink
                href={to(ROUTES.members)}
                size="page"
                variant="secondary"
              >
                {t("See members")}
              </ButtonLink>
            }
            quiet
            title={t("{organization} is now a team", { organization })}
            tone="success"
          >
            {t("{name} joined. Their role is {role}.", {
              name: newest.name,
              role: roleName(newest.role, text),
            })}
          </Notice>
        )
      )}
      <div className="console-head">
        <div>
          <h1>{organization}</h1>
          <p>
            {`${count(people.length, "{count} person", "{count} people")}, ${count(projects.length, "{count} project", "{count} projects")}.`}
          </p>
        </div>
      </div>
      <div className="settings" data-wide>
        <section aria-labelledby="first-title" className="setting">
          <h2 id="first-title">
            {manages ? t("New for your team") : t("What you can do")}
          </h2>
          {rows(manages ? team : can)}
        </section>
        <section aria-labelledby="projects-title" className="setting">
          <h2 id="projects-title">{t("Projects")}</h2>
          {rows(
            projects.map(({ id, name }) => {
              const used = requestsOf(state, id, now)
                .filter(({ trial, sentAt }) => !trial && sentAt >= from)
                .reduce((sum, { charged }) => sum + charged, 0);
              return {
                id,
                title: name,
                body: `${count(keysOf(state, id).length, "{count} key", "{count} keys")}. ${t("{credits} in the last 30 days", { credits: credits(used) })}`,
                action: (
                  <ButtonLink
                    aria-label={t("Open {project}", { project: name })}
                    href={to(ROUTES.console)}
                    onClick={() =>
                      updateDemo((before) => ({ ...before, projectId: id }))
                    }
                    size="page"
                    variant="secondary"
                  >
                    {t("Open")}
                  </ButtonLink>
                ),
              };
            }),
          )}
        </section>
      </div>
    </>
  );
}
