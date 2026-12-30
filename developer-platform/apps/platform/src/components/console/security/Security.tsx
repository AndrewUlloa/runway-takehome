"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  auditLog,
  breaking,
  DOMAIN,
  isOutside,
  isTeam,
  may,
  organizationOf,
  PROVIDERS,
  peopleOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Clock } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Loading, Message } from "../Message";
import { Notice, NoticeActions } from "../Notice";
import { Offline } from "../Offline";
import { RoleNote } from "../RoleNote";
import { SampleButton } from "../SampleButton";
import { roleName } from "../team/roles";
import { type Console, useClock, useConsole } from "../use-console";
import { openInPlace, useQuery } from "../use-query";
import { AuditLog } from "./AuditLog";
import { AuditTable } from "./AuditTable";
import { KeyRulesDialog, type RulesStep } from "./KeyRulesDialog";
import { SignOnDialog, type SignOnDone, type SignOnStep } from "./SignOnDialog";
import { creatorsName, limitName } from "./words";

const LATEST = 5;
/** How long the page says that keys stopped. */
const STARTED_DAYS = 7;

/** The settings, or the whole audit log at `?log`. */
export const Security = localized(function Security() {
  const { t } = useText();
  const view = useConsole();
  const log = useQuery().has("log");
  const now = useClock(30_000);
  const wasLog = useRef(log);
  useEffect(() => {
    if (wasLog.current && !log) document.getElementById("see-log")?.focus();
    wasLog.current = log;
  }, [log]);
  if (!view) return <Loading label={t("Loading security settings")} />;
  if (!isTeam(view.state))
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("Security")}</h1>
          </div>
        </div>
        <Message
          actions={<SampleButton state={view.state} />}
          title={t("This page is for organizations")}
        >
          {t(
            "Load the example organization to try single sign-on, key rules and the audit log.",
          )}
        </Message>
      </>
    );
  return log && may(viewerOf(view.state), "security") ? (
    <AuditLog
      events={auditLog(view.state, now)}
      now={now}
      organization={organizationOf(view.state).name}
    />
  ) : (
    <Settings {...view} now={now} />
  );
});

type What =
  | { dialog: "sso"; step: SignOnStep }
  | { dialog: "rules"; step: RulesStep };

function Settings({ state, now }: Console & { now: number }) {
  const text = useText();
  const { t, to, count, list, monthDay, timeZone } = text;
  const online = useOnline();
  const allowed = may(viewerOf(state), "security");
  const [open, setOpen] = useState(false);
  const [what, setWhat] = useState<What>({ dialog: "sso", step: "connect" });
  /** A new number starts the dialogs again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const [done, setDone] = useState<SignOnDone | null>(null);
  const [saved, setSaved] = useState(false);
  const opener = useRef("");
  const notice = useRef<HTMLElement>(null);
  /** Set when a dialog changed the notice, which then takes focus. */
  const changed = useRef(false);

  const { name, sso, joinAs, rules, next, started } = organizationOf(state);
  const people = peopleOf(state);
  const guests = people.filter(isOutside);
  const provider = sso ? PROVIDERS[sso.provider] : "";
  const ready = sso?.step === "done";
  const names = projectsOf(state)
    .filter(({ id }) => joinAs.projects?.includes(id))
    .map(({ name }) => name);
  const late = next ? breaking(state, next, next.startsAt, now) : [];

  const show = (id: string, next: What) => {
    opener.current = id;
    changed.current = false;
    setSaved(false);
    setVisit((current) => current + 1);
    setWhat(next);
    setOpen(true);
  };
  const finish = (next: SignOnDone) => {
    setSaved(next === "saved");
    changed.current = next !== "saved";
    if (next !== "saved") setDone(next);
    setOpen(false);
  };
  const returnTo = () =>
    (changed.current ? notice.current : null) ??
    document.getElementById(opener.current) ??
    document.getElementById("sso-title");

  const row = (
    id: string,
    title: string,
    body: string,
    action: string,
    what: What,
    {
      badge,
      primary,
      more,
    }: { badge?: ReactNode; primary?: boolean; more?: string } = {},
  ) => (
    <li>
      <div>
        <p className="row-title">
          <span className="font-medium">{title}</span>
          {badge}
        </p>
        <p className="row-body">{body}</p>
      </div>
      {allowed && (
        <Button
          aria-label={more}
          blocked={!online}
          id={id}
          onClick={() => show(id, what)}
          size="page"
          variant={primary ? "primary" : "secondary"}
        >
          {action}
        </Button>
      )}
    </li>
  );
  const scheduled = next && (
    <Badge Icon={Clock} plain tone="info">
      {t("Scheduled")}
    </Badge>
  );
  const starts = next ? monthDay(next.startsAt) : "";
  const signOn = (step: SignOnStep): What => ({ dialog: "sso", step });
  const rule = (step: RulesStep): What => ({ dialog: "rules", step });

  return (
    <>
      {done === "tested" ? (
        <Notice ref={notice} title={t("Single sign-on works")} tone="success">
          {t("People can use it now, and passwords still work too.")}{" "}
          {t("Require it when everyone has tried it.")}
        </Notice>
      ) : done === "required" ? (
        <Notice
          ref={notice}
          title={t("Single sign-on is required")}
          tone="success"
        >
          {t("Everyone at {domain} logs in with {provider} from now on.", {
            domain: DOMAIN,
            provider,
          })}{" "}
          {t("API keys are not affected.")}
        </Notice>
      ) : done === "optional" ? (
        <Notice
          ref={notice}
          title={t("Single sign-on isn't required now")}
          tone="success"
        >
          {t("{provider} stays connected.", { provider })}{" "}
          {t("People can also use a password, Google or Apple.")}
        </Notice>
      ) : next ? (
        <Notice
          action={
            allowed && (
              <NoticeActions>
                <Button
                  blocked={!online}
                  id="move-rule"
                  onClick={() => show("move-rule", rule("move"))}
                  size="page"
                >
                  {t("Move the date")}
                </Button>
                {late.length > 0 && (
                  <Button
                    id="see-keys"
                    onClick={() => show("see-keys", rule("keys"))}
                    size="page"
                    variant="secondary"
                  >
                    {count(late.length, "See the key", "See the {count} keys")}
                  </Button>
                )}
              </NoticeActions>
            )
          }
          ref={notice}
          title={t("A new key rule starts on {date}", { date: starts })}
          tone="info"
        >
          {late.length === 0
            ? t("Every key already follows it.")
            : `${count(late.length, "{count} key doesn't follow it yet.", "{count} keys don't follow it yet.")} ${count(late.length, "It keeps working until then.", "They keep working until then.")}`}
        </Notice>
      ) : (
        started &&
        started.keys.length > 0 &&
        now - started.at < STARTED_DAYS * DAY_MS && (
          <Notice
            action={
              allowed && (
                <ButtonLink
                  href={`${to(ROUTES.keys)}?create`}
                  size="page"
                  variant="secondary"
                >
                  {t("Create a new key")}
                </ButtonLink>
              )
            }
            quiet
            title={count(
              started.keys.length,
              "{count} key stopped working on {date}",
              "{count} keys stopped working on {date}",
              { date: monthDay(started.at) },
            )}
            tone="warning"
          >
            {t("They lasted longer than the key rule allows.")}
          </Notice>
        )
      )}
      <Offline>
        {t("You can't change these settings until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>{t("Security")}</h1>
          <p>
            {t(
              "How people log in to {organization}, and what keys are allowed to do.",
              { organization: name },
            )}
          </p>
          <RoleNote ability="security" state={state}>
            {(people) =>
              t(
                "You can see these settings, but not change them or open the audit log. {people} can.",
                { people },
              )
            }
          </RoleNote>
        </div>
      </div>
      <p className="visually-hidden" role="status">
        {saved ? t("Saved") : ""}
      </p>
      <div className="settings" data-wide>
        <section aria-labelledby="sso-title" className="setting">
          <div>
            <h2 className="outline-none" id="sso-title" tabIndex={-1}>
              {t("Single sign-on")}
            </h2>
            <p>
              {t(
                "People log in with your company's provider, such as Okta or Microsoft Entra ID.",
              )}
            </p>
          </div>
          <ul className="console-rows">
            {ready ? (
              <>
                {row(
                  "sso-provider-row",
                  provider,
                  t("{domain}, connected {date}", {
                    domain: DOMAIN,
                    date: monthDay(sso.connectedAt),
                  }),
                  t("Edit"),
                  signOn("edit"),
                  {
                    badge: <Badge plain>{t("Connected")}</Badge>,
                    more: t("Edit {provider}", { provider }),
                  },
                )}
                {row(
                  "sso-require",
                  t("Require single sign-on"),
                  sso.required
                    ? `${count(people.length - guests.length, "{count} person uses it.", "{count} people use it.")}${
                        guests.length
                          ? ` ${count(guests.length, "{count} guest logs in with a password and a second step.", "{count} guests log in with a password and a second step.")}`
                          : ""
                      }`
                    : t("Passwords still work"),
                  sso.required ? t("Change") : t("Require it"),
                  signOn(
                    sso.required
                      ? "optional"
                      : guests.length
                        ? "outside"
                        : "codes",
                  ),
                  {
                    badge: (
                      <Badge plain tone={sso.required ? "success" : "neutral"}>
                        {sso.required ? t("On") : t("Off")}
                      </Badge>
                    ),
                    primary: !sso.required,
                    more: sso.required
                      ? t("Change whether single sign-on is required")
                      : t("Require it for single sign-on"),
                  },
                )}
                {row(
                  "sso-join",
                  t("New people join as"),
                  joinAs.projects
                    ? t("{role}, in {projects}", {
                        role: roleName(joinAs.role, text),
                        projects: list(names),
                      })
                    : t("{role}, in every project", {
                        role: roleName(joinAs.role, text),
                      }),
                  t("Change"),
                  signOn("joinAs"),
                  { more: t("Change how new people join") },
                )}
                {sso.required &&
                  row(
                    "sso-codes",
                    t("Recovery codes"),
                    t("6 left, for owners only"),
                    t("Replace"),
                    signOn("replace"),
                    { more: t("Replace the recovery codes") },
                  )}
              </>
            ) : (
              row(
                "sso-connect",
                sso ? provider : t("Login provider"),
                t("Everyone logs in with a password, Google or Apple"),
                sso ? t("Continue") : t("Connect"),
                signOn(sso ? (sso.step as "domain" | "test") : "connect"),
                {
                  badge: (
                    <Badge plain tone="neutral">
                      {sso ? t("Not finished") : t("Not connected")}
                    </Badge>
                  ),
                  primary: true,
                  more: sso
                    ? t("Continue connecting {provider}", { provider })
                    : t("Connect a login provider"),
                },
              )
            )}
          </ul>
        </section>
        <section aria-labelledby="rules-title" className="setting">
          <div>
            <h2 id="rules-title">{t("Key rules")}</h2>
            <p>{t("They apply to every project.")}</p>
          </div>
          <ul className="console-rows">
            {row(
              "rule-days",
              t("Longest time a key can last"),
              next
                ? `${t("{rule}, starts {date}.", { rule: limitName(next.days, text), date: starts })} ${t("{rule} until then.", { rule: limitName(rules.days, text) })}`
                : limitName(rules.days, text),
              t("Change"),
              rule("rules"),
              {
                badge: scheduled,
                more: t("Change the longest time a key can last"),
              },
            )}
            {row(
              "rule-creators",
              t("Who can create production keys"),
              next && next.creators !== rules.creators
                ? t("{rule}, starts {date}.", {
                    rule: creatorsName(next.creators, text),
                    date: starts,
                  })
                : creatorsName(rules.creators, text),
              t("Change"),
              rule("rules"),
              {
                badge: next?.creators !== rules.creators && scheduled,
                more: t("Change who can create production keys"),
              },
            )}
          </ul>
        </section>
        {allowed && (
          <section aria-labelledby="log-title" className="setting">
            <div className="setting-head">
              <div>
                <h2 id="log-title">{t("Audit log")}</h2>
                <p>{t("Times are in {zone}.", { zone: timeZone() })}</p>
              </div>
              <ButtonLink
                aria-label={t("See all of the audit log")}
                blocked={!online}
                href={`${to(ROUTES.security)}?log`}
                id="see-log"
                onClick={(event) => {
                  if (online) openInPlace(event, { log: "" });
                }}
                size="page"
                variant="secondary"
              >
                {t("See all")}
              </ButtonLink>
            </div>
            <AuditTable events={auditLog(state, now).slice(0, LATEST)} />
          </section>
        )}
      </div>
      {what.dialog === "sso" ? (
        <SignOnDialog
          key={visit}
          onClose={() => setOpen(false)}
          onDone={finish}
          onStep={(step) => setWhat({ dialog: "sso", step })}
          open={open}
          returnTo={returnTo}
          state={state}
          step={what.step}
        />
      ) : (
        <KeyRulesDialog
          key={visit}
          now={now}
          onClose={() => setOpen(false)}
          onDone={() => {
            setDone(null);
            changed.current = true;
            setOpen(false);
          }}
          onStep={(step) => setWhat({ dialog: "rules", step })}
          open={open}
          returnTo={returnTo}
          state={state}
          step={what.step}
        />
      )}
    </>
  );
}
