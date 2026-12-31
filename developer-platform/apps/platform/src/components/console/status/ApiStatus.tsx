"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { viewerOf } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { useDemo } from "@repo/shared/sim/use-demo";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft, ChevronRight, Mail, RefreshCw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { openInPlace, setQuery, useQuery } from "../use-query";
import { CancelDialog } from "./CancelDialog";
import { type Topic, UpdatesDialog } from "./UpdatesDialog";

const EXAMPLES = [
  "working",
  "slow",
  "found",
  "resolved",
  "unknown",
  "console",
] as const;
type Example = (typeof EXAMPLES)[number];
type Incident = "slow-start" | "uploads";

const at = (month: number, date: number, hours: number, minutes: number) =>
  new Date(
    month === 12 ? 2026 : 2027,
    month - 1,
    date,
    hours,
    minutes,
  ).getTime();
const STARTED = at(1, 13, 8, 5);
const FOUND = at(1, 13, 8, 40);
const FIXED = at(1, 13, 9, 30);
const UPLOADS_STARTED = at(12, 11, 15, 5);
const UPLOADS_FIXED = at(12, 11, 15, 45);
/** When the page was checked, on each day. */
const CHECKED: Partial<Record<Example, number>> = {
  slow: at(1, 13, 8, 10),
  found: at(1, 13, 8, 45),
};
const AFTERNOON = at(1, 13, 14, 10);
const LAST_REQUEST = at(1, 13, 14, 8);

/** The example account's tasks that haven't started. */
const WAITING = [
  { key: "Production web", amount: 3, oldest: at(1, 13, 8, 7) },
  { key: "Mobile app", amount: 2, oldest: at(1, 13, 8, 21) },
];

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

export const ApiStatus = localized(function ApiStatus() {
  const { t } = useText();
  const state = useDemo();
  return state ? (
    <StatusPage state={state} />
  ) : (
    <Loading label={t("Checking every service")} />
  );
});

/** `?example=` is the day, and `?incident=` opens one incident. */
function StatusPage({ state }: { state: DemoState }) {
  const { email } = viewerOf(state);
  const text = useText();
  const { t, to, clock, monthDay, count } = text;
  const query = useQuery();
  const online = useOnline();
  const chosen = query.get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "working";
  const busyDay = ["slow", "found", "resolved"].includes(example);
  const asked = query.get("incident");
  const incident: Incident | null =
    asked === "uploads" || (asked === "slow-start" && busyDay) ? asked : null;

  const [topics, setTopics] = useState<Topic[] | null>(null);
  const [dialog, setDialog] = useState<"updates" | "cancel" | null>(null);
  const [visit, setVisit] = useState(0);
  const [key, setKey] = useState(WAITING[0]);
  const [canceled, setCanceled] = useState<string[]>([]);
  const [news, setNews] = useState<"updates" | "canceled" | null>(null);
  const notice = useRef<HTMLElement>(null);
  const opener = useRef("");
  const done = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const last = useRef(incident);

  // Opening an incident, or going back, moves focus to the new title.
  useEffect(() => {
    if (last.current === incident) return;
    last.current = incident;
    setNews(null);
    heading.current?.focus();
  }, [incident]);

  const show = (from: string, next: "updates" | "cancel") => {
    opener.current = from;
    done.current = false;
    setVisit((current) => current + 1);
    setDialog(next);
  };
  const returnTo = () =>
    (done.current ? notice.current : null) ??
    document.getElementById(opener.current);
  const loggedIn = state.account !== null;
  const slow = example === "slow" || example === "found";
  const resolved = example === "resolved" || incident === "uploads";
  const moment = (time: number) =>
    t("{day}, {time}", { day: monthDay(time), time: clock(time) });
  const names: Record<Example, string> = {
    working: t("Everything works"),
    slow: t("A model is slow"),
    found: t("The cause is found"),
    resolved: t("The problem is over"),
    unknown: t("The status isn't known"),
    console: t("The console has a problem"),
  };

  const get = loggedIn && (
    <Button
      blocked={!online}
      className="max-md:w-full"
      id="get-updates"
      onClick={() => show("get-updates", "updates")}
      size="page"
      variant="secondary"
    >
      <Mail {...icon} />
      {topics ? t("Change updates") : t("Get updates")}
    </Button>
  );
  const head = (title: string, body?: string, action?: ReactNode) => (
    <div className="console-head">
      <div>
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        {body && <p>{body}</p>}
      </div>
      {action}
    </div>
  );
  const incidentLink = (id: Incident, title: string) => (
    <a
      className="row-link font-medium"
      href={`?${new URLSearchParams({ ...(example !== "working" && { example }), incident: id })}`}
      onClick={(event) => openInPlace(event, { incident: id })}
    >
      {title}
    </a>
  );
  const works = (
    <Badge plain tone="success">
      {t("Working")}
    </Badge>
  );

  const listPage = () => (
    <>
      {head(
        t("API status"),
        slow
          ? t("One model has a problem. Everything else is working.")
          : t("Everything is working."),
        get,
      )}
      <div className="status-content">
        <section aria-labelledby="now" className="console-section">
          <div>
            <h2 id="now">{t("Now")}</h2>
            <p className="row-body">
              {t("Checked at {time}.", {
                time: clock(CHECKED[example] ?? AFTERNOON),
              })}
            </p>
          </div>
          <ul className="console-rows" data-list>
            <li>
              <div>
                {slow ? (
                  <>
                    {incidentLink("slow-start", "Gen-4.5")}
                    <p className="row-body">{t("Tasks are slow to start")}</p>
                  </>
                ) : (
                  <p className="font-medium">Gen-4.5</p>
                )}
              </div>
              {slow ? (
                <Badge plain tone="warning">
                  {t("Slow")}
                </Badge>
              ) : (
                works
              )}
              {slow && <ChevronRight {...icon} />}
            </li>
            {[
              t("Other models"),
              t("Uploads and results"),
              t("Console"),
              t("Billing"),
            ].map((name) => (
              <li key={name}>
                <div>
                  <p className="font-medium">{name}</p>
                </div>
                {works}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="past" className="console-section">
          <h2 id="past">{t("Past 30 days")}</h2>
          <ul className="console-rows" data-list>
            {example === "resolved" && (
              <li>
                <div>
                  {incidentLink(
                    "slow-start",
                    t("Gen-4.5 tasks were slow to start"),
                  )}
                  <p className="row-body">
                    {t("{day}, {count} minutes", {
                      day: monthDay(STARTED),
                      count: "85",
                    })}
                  </p>
                </div>
                <Badge plain>{t("Resolved")}</Badge>
                <ChevronRight {...icon} />
              </li>
            )}
            <li>
              <div>
                {incidentLink("uploads", t("Uploads failed for some files"))}
                <p className="row-body">
                  {t("{day}, {count} minutes", {
                    day: monthDay(UPLOADS_STARTED),
                    count: "40",
                  })}
                </p>
              </div>
              <Badge plain>{t("Resolved")}</Badge>
              <ChevronRight {...icon} />
            </li>
          </ul>
        </section>
        {!loggedIn && (
          <Message
            actions={
              <ButtonLink
                href={`${to(ROUTES.logIn)}?next=${encodeURIComponent(to(ROUTES.status))}`}
                size="lg"
                variant="primary"
              >
                {t("Log in")}
              </ButtonLink>
            }
            title={t("Get told when this changes")}
          >
            {t(
              "Log in to get status updates by email, and to see your own waiting tasks.",
            )}
          </Message>
        )}
      </div>
    </>
  );

  const waiting = WAITING.filter((one) => !canceled.includes(one.key));
  const updates =
    incident === "uploads"
      ? [
          {
            at: UPLOADS_FIXED,
            name: t("Resolved"),
            body: t(
              "Uploads have been working since {time}. Send any file that failed again.",
              { time: clock(UPLOADS_FIXED) },
            ),
          },
          {
            at: UPLOADS_STARTED,
            name: t("Investigating"),
            body: t(
              "Some uploads fail before they finish. We're looking into it.",
            ),
          },
        ]
      : [
          ...(example === "resolved"
            ? [
                {
                  at: FIXED,
                  name: t("Resolved"),
                  body: `${t("Gen-4.5 tasks have been starting at their usual speed since {time}.", { time: clock(FIXED) })} ${t("There's nothing you need to do.")}`,
                },
              ]
            : []),
          ...(example === "slow"
            ? []
            : [
                {
                  at: FOUND,
                  name: t("Cause found"),
                  body: `${t("We know why Gen-4.5 tasks are slow to start, and we're working on a fix.")} ${t("There's still nothing to change in your code.")}`,
                },
              ]),
          {
            at: STARTED,
            name: t("Investigating"),
            body: `${t("Gen-4.5 tasks are taking longer than usual to start. We're looking into it.")} ${t("Tasks you've already sent stay in the queue.")}`,
          },
        ];

  const facts: [string, string][] =
    incident === "uploads"
      ? [
          [t("Started"), moment(UPLOADS_STARTED)],
          [t("Ended"), moment(UPLOADS_FIXED)],
          [t("Affected"), t("Uploads and results")],
        ]
      : example === "resolved"
        ? [
            [t("Started"), moment(STARTED)],
            [t("Ended"), moment(FIXED)],
            [t("Affected"), "Gen-4.5"],
          ]
        : [
            [t("Started"), moment(STARTED)],
            [t("Affects"), "Gen-4.5"],
            [t("Not affected"), t("Other models, the console and billing")],
          ];

  const incidentPage = () => (
    <>
      <div className="grid gap-1">
        <button
          className="back"
          onClick={() => setQuery({ incident: null }, true)}
          type="button"
        >
          <ChevronLeft {...icon} />
          {t("API status")}
        </button>
        <Badge tone={resolved ? "success" : "warning"}>
          {resolved
            ? t("Resolved")
            : example === "found"
              ? t("Cause found")
              : t("Investigating")}
        </Badge>
        {incident === "uploads"
          ? head(
              t("Uploads are back to normal"),
              t("Files that failed need to be sent again."),
            )
          : resolved
            ? head(
                t("Gen-4.5 is back to normal"),
                t("There's nothing you need to do."),
              )
            : head(
                t("Gen-4.5 tasks are slow to start"),
                `${t("This is on our side.")} ${t("There's nothing to change in your code.")}`,
                get,
              )}
      </div>
      <div className="status-content">
        {incident === "slow-start" &&
          example === "found" &&
          state.sample &&
          waiting.length > 0 && (
            <section aria-labelledby="waiting" className="console-section">
              <div>
                <h2 id="waiting">{t("Your waiting tasks")}</h2>
                <p className="row-body">
                  {t("These start by themselves, oldest first.")}{" "}
                  {t("Sending them again only makes the wait longer.")}
                </p>
              </div>
              <ul className="console-rows" data-list>
                {waiting.map((one) => (
                  <li key={one.key}>
                    <div>
                      <p className="font-medium">{one.key}</p>
                      <p className="row-body">
                        {t("{count} waiting. The oldest was sent at {time}", {
                          count: String(one.amount),
                          time: clock(one.oldest),
                        })}
                      </p>
                    </div>
                    <Button
                      aria-label={t("Cancel these, {key}", { key: one.key })}
                      blocked={!online}
                      id={`cancel-${one.amount}`}
                      onClick={() => {
                        setKey(one);
                        show(`cancel-${one.amount}`, "cancel");
                      }}
                      size="page"
                      variant="secondary"
                    >
                      {t("Cancel these")}
                    </Button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        <section aria-labelledby="updates" className="console-section">
          <div>
            <h2 id="updates">{t("Updates")}</h2>
            <p className="row-body">{t("Times are in Eastern Time.")}</p>
          </div>
          <ol className="console-rows" data-list>
            {updates.map((one) => (
              <li key={one.at}>
                <div>
                  <p className="font-medium">
                    {t("{status}, {time}", {
                      status: one.name,
                      time: clock(one.at),
                    })}
                  </p>
                  <p className="row-body">{one.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="details" className="console-section">
          <h2 id="details">{t("Details")}</h2>
          <dl className="facts">
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );

  const again = (
    <Button
      onClick={() => {
        setQuery({ example: null });
        heading.current?.focus();
      }}
      size="lg"
      variant="primary"
    >
      <RefreshCw {...icon} />
      {t("Try again")}
    </Button>
  );
  const unknownPage = () => (
    <>
      {head(t("API status"))}
      <Message
        actions={
          <>
            {again}
            {loggedIn && (
              <ButtonLink href={to(ROUTES.requests)} size="lg">
                {t("See your requests")}
              </ButtonLink>
            )}
          </>
        }
        title={t("We can't tell you the status right now")}
      >
        {`${t("This page didn't get an answer from our checks.")} ${t("That doesn't mean the API is down.")} ${t("Your last request succeeded at {time}.", { time: clock(LAST_REQUEST) })}`}
      </Message>
    </>
  );
  const consolePage = () => (
    <>
      {head(t("Home"), "Storyboard app")}
      <Message
        actions={
          <>
            {again}
            <Button
              onClick={() => {
                setQuery({ example: null });
                heading.current?.focus();
              }}
              size="lg"
            >
              {t("View status")}
            </Button>
          </>
        }
        title={t("We couldn't load your project")}
      >
        {`${t("We're working on it.")} ${t("You can still send requests, and nothing in your account has changed.")}`}
      </Message>
    </>
  );

  return (
    <>
      <ExampleChooser
        hint={t(
          "Made-up examples. This isn't the real status of Runway's API.",
        )}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      {example === "console" && !incident && (
        <Notice
          title={t("The console is having a problem. The API isn't")}
          tone="warning"
        >
          {`${t("Your keys and requests work as usual.")} ${t("Some pages here may not load, and new changes may not save.")}`}
        </Notice>
      )}
      {news === "updates" && (
        <Notice
          ref={notice}
          title={t("You'll get status updates")}
          tone="success"
        >
          {`${t("We'd email {email}.", { email })} ${t("This demo sends no email.")}`}
        </Notice>
      )}
      {news === "canceled" && (
        <Notice
          ref={notice}
          title={count(
            key.amount,
            "{count} task canceled",
            "{count} tasks canceled",
          )}
          tone="success"
        >
          {waiting.length > 0
            ? `${t("They hadn't started.")} ${t("Other keys still have tasks waiting.")}`
            : t("They hadn't started.")}
        </Notice>
      )}
      <Offline>
        {t("This page may have changed since you lost your connection.")}
      </Offline>
      {incident
        ? incidentPage()
        : example === "unknown"
          ? unknownPage()
          : example === "console"
            ? consolePage()
            : listPage()}
      <UpdatesDialog
        email={email}
        key={`updates-${visit}`}
        onClose={() => setDialog(null)}
        onSave={(next) => {
          done.current = true;
          setTopics(next);
          setNews("updates");
        }}
        open={dialog === "updates"}
        returnTo={returnTo}
        topics={topics ?? ["mine", "console"]}
      />
      <CancelDialog
        amount={key.amount}
        key={`cancel-${visit}`}
        name={key.key}
        onClose={() => setDialog(null)}
        onDone={() => {
          done.current = true;
          setCanceled([...canceled, key.key]);
          setNews("canceled");
          setDialog(null);
        }}
        open={dialog === "cancel"}
        returnTo={returnTo}
      />
    </>
  );
}
