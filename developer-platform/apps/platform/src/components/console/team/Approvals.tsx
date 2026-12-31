"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  type Ask,
  type AskStatus,
  answerers,
  askEndsAt,
  asksFrom,
  asksOf,
  canAnswer,
  sameWish,
  solvedAt,
  statusOf,
  waitingFor,
} from "@repo/shared/sim/approvals";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  firstName,
  isTeam,
  may,
  organizationOf,
  peopleOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import { balance, needsTerms } from "@repo/shared/sim/store";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Ban, CircleCheck, Clock, RefreshCw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { OpenAs } from "../OpenAs";
import { takeParam } from "../use-account";
import { type Console, useClock, useConsole } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { AnswerDialog, type AnswerDone } from "./AnswerDialog";
import { AskDialog, type AskDone, type AskStep } from "./AskDialog";
import { NoTeam } from "./NoTeam";
import { roleName } from "./roles";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
/** How long the page says what the answer was. */
const NEWS_DAYS = 1;

/** Requests from people whose role can't do something. `?ask=credits`,
 * `?ask=role` or `?ask=terms` opens the form, and `?example=error` shows the page when it can't
 * load. */
export const Approvals = localized(function Approvals() {
  const { t, to } = useText();
  const view = useConsole();
  const example = useQuery().get("example");
  if (!view) return <Loading label={t("Loading requests")} />;
  if (!isTeam(view.state))
    return <NoTeam state={view.state} title={t("Approvals")} />;
  // A new person sees the page without what the last one did.
  if (example !== "error")
    return <Requests key={viewerOf(view.state).email} {...view} />;
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Approvals")}</h1>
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
        title={t("We couldn't load the requests")}
      >
        {t("Nobody's request was lost or answered.")}{" "}
        {t(
          "If it happens again, check the status page or contact support with request {id}.",
          { id: "b92e-4d70" },
        )}
      </Message>
    </>
  );
});

type What =
  | { kind: "ask"; step: AskStep; ask: Ask | null }
  | { kind: "answer"; approve: boolean; ask: Ask };

function Requests({ state }: Console) {
  const text = useText();
  const { t, to, ago, count, credits, dollars, list, monthDay, sinceDay } =
    text;
  const online = useOnline();
  const now = useClock(30_000);
  const [open, setOpen] = useState(false);
  const [what, setWhat] = useState<What | null>(null);
  /** A new number starts the dialogs again with nothing left over. */
  const [visit, setVisit] = useState(0);
  const [asked, setAsked] = useState<AskDone | null>(null);
  const [answered, setAnswered] = useState<AnswerDone | null>(null);
  const opener = useRef("");
  const changed = useRef(false);
  const notice = useRef<HTMLElement>(null);

  const { name: organization } = organizationOf(state);
  const viewer = viewerOf(state);
  const people = peopleOf(state);
  /** They see what is waiting. Everyone else sees what they asked for. */
  const answers = may(viewer, "credits") || may(viewer, "people");
  const manages = may(viewer, "people");
  const all = asksOf(state, now);
  const mine = asksFrom(state, viewer, now);
  const waiting = waitingFor(state, viewer, now);
  const closed = all.filter(
    (ask) => canAnswer(viewer, ask) && statusOf(state, ask, now) !== "open",
  );
  const pending = (kind: Ask["kind"]) =>
    mine.some(
      (ask) => ask.kind === kind && statusOf(state, ask, now) === "open",
    );

  const show = (id: string, next: What) => {
    opener.current = id;
    changed.current = false;
    setAsked(null);
    setAnswered(null);
    setVisit((current) => current + 1);
    setWhat(next);
    setOpen(true);
  };
  const askFor = (step: "credits" | "role" | "terms", again?: Ask) =>
    show(`ask-${step}`, {
      kind: "ask",
      step: step === "credits" && !again && sameWish(state) ? "already" : step,
      ask: again ?? null,
    });
  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    const wanted = takeParam("ask");
    if (answers) return;
    if (
      (wanted === "credits" ||
        wanted === "role" ||
        (wanted === "terms" && needsTerms(state))) &&
      !pending(wanted)
    )
      askFor(wanted);
  }, []);

  const wishText = (ask: Ask) =>
    ask.kind === "credits"
      ? credits(ask.credits)
      : ask.kind === "role"
        ? t("{role} role", { role: roleName(ask.role, text) })
        : t("Runway's terms");
  const badge = (status: AskStatus) => {
    const shown: Record<AskStatus, [Tone, string, typeof Clock]> = {
      open: ["info", t("Waiting"), Clock],
      approved: ["success", t("Approved"), CircleCheck],
      declined: ["neutral", t("Declined"), Ban],
      ended: ["neutral", t("Ended"), Clock],
      solved: ["success", t("Not needed anymore"), CircleCheck],
    };
    const [tone, label, Icon] = shown[status];
    return (
      <Badge Icon={Icon} plain tone={tone}>
        {label}
      </Badge>
    );
  };
  const quote = (words: string) =>
    words && (
      <p className="wrap-anywhere mt-1">
        {t("“{message}”", { message: words })}
      </p>
    );

  /** Who answered, and when. */
  const outcome = (ask: Ask) => {
    const status = statusOf(state, ask, now);
    if (status === "ended")
      return t("Nobody answered by {date}", { date: monthDay(askEndsAt(ask)) });
    if (status === "solved")
      return t("Closed {time}, because it was done in another way", {
        time: sinceDay(solvedAt(state, ask) ?? ask.sentAt),
      });
    if (!ask.answer) return "";
    const { by, at } = ask.answer;
    const values = { name: by, time: sinceDay(at) };
    return by === viewer.name
      ? t("You answered {time}", values)
      : t("{name} answered {time}", values);
  };

  const row = ({
    id,
    title,
    status,
    body,
    words,
    actions,
    stacked,
  }: {
    id: string;
    title: string;
    status?: AskStatus;
    body: string;
    words?: string;
    actions?: ReactNode;
    /** On phones, its buttons go under the text. */
    stacked?: boolean;
  }) => (
    <li className={stacked ? "invitation" : undefined} key={id}>
      <div>
        <p className="row-title">
          <span className="font-medium">{title}</span>
          {status && badge(status)}
        </p>
        <p className="row-body">{body}</p>
        {words && quote(words)}
      </div>
      {actions}
    </li>
  );

  const openRow = (ask: Ask) => {
    const { id, name, email } = ask;
    const wish = wishText(ask);
    const person = people.find((one) => one.email === email);
    const also = people.filter((one) => ask.also.includes(one.email));
    const label =
      ask.kind === "credits"
        ? t("Add credits")
        : ask.kind === "role"
          ? t("Change role")
          : t("Review terms");
    return row({
      id,
      title:
        ask.kind === "credits"
          ? t("{name} asks for {credits}", { name, credits: wish })
          : ask.kind === "role"
            ? t("{name} asks for the {role} role", {
                name,
                role: roleName(ask.role, text),
              })
            : t("{name} asks someone to accept the terms", { name }),
      body: [
        ask.kind === "credits"
          ? t("{price} before tax.", { price: dollars(ask.credits / 100) })
          : ask.kind === "role" && person
            ? t("Their role is {role} now.", {
                role: roleName(person.role, text),
              })
            : "",
        also.length > 0
          ? t("{people} asked too.", {
              people: list(also.map(({ name }) => name)),
            })
          : "",
        t("Sent {time}, ends {date}", {
          time: ago(ask.sentAt),
          date: monthDay(askEndsAt(ask)),
        }),
      ]
        .filter(Boolean)
        .join(" "),
      words: ask.note,
      stacked: true,
      actions: (
        <div className="row-actions">
          <Button
            aria-label={t("{action} for {name}", { action: label, name })}
            blocked={!online}
            id={`approve-${id}`}
            onClick={() =>
              show(`approve-${id}`, { kind: "answer", approve: true, ask })
            }
            size="page"
            variant={ask === waiting[0] ? "primary" : "secondary"}
          >
            {label}
          </Button>
          <Button
            aria-label={t("Decline {name}'s request: {wish}", { name, wish })}
            blocked={!online}
            id={`decline-${id}`}
            onClick={() =>
              show(`decline-${id}`, { kind: "answer", approve: false, ask })
            }
            size="page"
            variant="secondary"
          >
            {t("Decline")}
          </Button>
        </div>
      ),
    });
  };

  const myRow = (ask: Ask) => {
    const status = statusOf(state, ask, now);
    const own = ask.email === viewer.email;
    const wish = wishText(ask);
    return row({
      id: ask.id,
      title: wish,
      status,
      body:
        status === "open"
          ? own
            ? t("Sent {time} to {people}", {
                time: ago(ask.sentAt),
                people: list(
                  answerers(state, ask.kind).map(({ name }) => name),
                ),
              })
            : t("{name} sent it {time}. You asked too", {
                name: ask.name,
                time: ago(ask.sentAt),
              })
          : outcome(ask),
      words: ask.answer?.note,
      actions: status === "open" && (
        <Button
          aria-label={
            own ? t("Withdraw your request: {wish}", { wish }) : undefined
          }
          blocked={!online}
          id={`withdraw-${ask.id}`}
          onClick={() =>
            show(`withdraw-${ask.id}`, { kind: "ask", step: "withdraw", ask })
          }
          size="page"
          variant="secondary"
        >
          {own ? t("Withdraw") : t("Stop telling me")}
        </Button>
      ),
    });
  };

  const { paid } = balance(state, now);
  const answerNotice = (): ReactNode => {
    const ask = answered && all.find(({ id }) => id === answered.id);
    if (!ask) return null;
    const { name } = ask;
    const asker = people.find(({ email }) => email === ask.email);
    const action = asker && <OpenAs person={asker} />;
    const told = t("{name} sees your answer in Approvals.", {
      name: firstName(name),
    });
    if (answered.what === "late")
      return (
        <Notice ref={notice} title={t("Someone answered first")} tone="info">
          {t("Nothing changed, and you weren't charged.")}
        </Notice>
      );
    if (answered.what === "declined")
      return (
        <Notice
          action={action}
          ref={notice}
          title={t("You declined the request")}
          tone="neutral"
        >
          {told}
        </Notice>
      );
    return (
      <Notice
        action={action}
        ref={notice}
        title={
          ask.kind === "credits"
            ? t("You added {credits}", { credits: credits(ask.credits) })
            : ask.kind === "role"
              ? t("{name}'s role is now {role}", {
                  name,
                  role: roleName(ask.role, text),
                })
              : t("You accepted the terms")
        }
        tone="success"
      >
        {ask.kind === "credits" &&
          `${t("{organization} has {credits}.", { organization, credits: credits(paid) })} `}
        {told}
      </Notice>
    );
  };

  /** What happened to the newest request of theirs. */
  const askNotice = (): ReactNode => {
    if (asked?.what === "withdrawn" || asked?.what === "left")
      return (
        <Notice
          ref={notice}
          title={
            asked.what === "left"
              ? t("We won't tell you about it")
              : t("Your request was withdrawn")
          }
          tone="success"
        >
          {t("You can ask again at any time.")}
        </Notice>
      );
    const news = mine[0];
    if (!news) return null;
    const status = statusOf(state, news, now);
    const wish = wishText(news);
    if (status === "open") {
      if (!asked) return null;
      const who = answerers(state, news.kind);
      return (
        <Notice
          action={who[0] && <OpenAs person={who[0]} />}
          ref={notice}
          title={
            asked.what === "joined"
              ? t("We'll tell you too")
              : count(
                  who.length,
                  "{count} person can answer",
                  "{count} people can answer",
                )
          }
          tone="info"
        >
          {t("{people} got your request. It ends on {date}.", {
            people: list(who.map(({ name }) => name)),
            date: monthDay(askEndsAt(news)),
          })}{" "}
          {t("No email is sent in this demo, so answer it as one of them.")}
        </Notice>
      );
    }
    const at =
      news.answer?.at ??
      (status === "solved" ? solvedAt(state, news) : askEndsAt(news)) ??
      0;
    if (now - at > NEWS_DAYS * DAY_MS) return null;
    if (status === "ended")
      return (
        <Notice
          action={
            <Button
              blocked={!online}
              onClick={() => askFor(news.kind, news)}
              size="page"
              variant="secondary"
            >
              {t("Send again")}
            </Button>
          }
          quiet
          title={t("Nobody answered in 7 days")}
          tone="warning"
        >
          {t("Your request ended: {wish}.", { wish })}
        </Notice>
      );
    if (status === "declined")
      return (
        <Notice
          quiet
          title={t("{name} declined your request", {
            name: news.answer?.by ?? "",
          })}
          tone="neutral"
        >
          {news.answer?.note
            ? t("“{message}”", { message: news.answer.note })
            : t("They didn't leave a message.")}
        </Notice>
      );
    if (news.kind === "credits")
      return (
        <Notice
          action={
            <ButtonLink
              href={`${to(ROUTES.requests)}?status=failed`}
              size="page"
              variant="secondary"
            >
              {t("See failed requests")}
            </ButtonLink>
          }
          quiet
          title={
            news.answer
              ? t("{name} added {credits}", {
                  name: news.answer.by,
                  credits: wish,
                })
              : t("{organization} has more credits", { organization })
          }
          tone="success"
        >
          {news.answer
            ? t("If any requests failed, you can run them again.")
            : t("Someone added them, so we closed your request.")}
        </Notice>
      );
    if (news.kind === "role")
      return (
        <Notice
          action={
            may(viewer, "keys") && (
              <ButtonLink
                href={`${to(ROUTES.keys)}?create`}
                size="page"
                variant="secondary"
              >
                {t("Create API key")}
              </ButtonLink>
            )
          }
          quiet
          title={t("Your role is now {role}", {
            role: roleName(news.role, text),
          })}
          tone="success"
        >
          {t("It works right away.")}
        </Notice>
      );
    return (
      <Notice quiet title={t("The terms are accepted")} tone="success">
        {t("Requests can run now.")}
      </Notice>
    );
  };

  const kinds = [
    { kind: "credits" as const, title: t("Credits") },
    { kind: "role" as const, title: t("Another role") },
    ...(needsTerms(state)
      ? [{ kind: "terms" as const, title: t("Accepting the terms") }]
      : []),
  ];
  const section = (
    id: string,
    title: string,
    rows: ReactNode,
    note?: string,
  ) => (
    <section aria-labelledby={id} className="setting">
      <div>
        <h2 className="outline-none" id={id} tabIndex={-1}>
          {title}
        </h2>
        {note && <p>{note}</p>}
      </div>
      <ul className="console-rows">{rows}</ul>
    </section>
  );

  return (
    <>
      {answerNotice() ?? askNotice()}
      <Offline>
        {answers
          ? t("You can't answer until you're connected again.")
          : t("You can't ask until you're connected again.")}
      </Offline>
      <div className="console-head">
        <div>
          <h1>{t("Approvals")}</h1>
          <p>
            {!answers
              ? t("What you asked for, and the answers.")
              : manages
                ? t("What people in {organization} are asking for.", {
                    organization,
                  })
                : t(
                    "You see requests for credits. Owners and admins see the rest.",
                  )}
          </p>
        </div>
      </div>
      {answers ? (
        <div className="settings" data-wide>
          {waiting.length > 0 ? (
            section(
              "waiting-title",
              t("Waiting for an answer"),
              waiting.map(openRow),
            )
          ) : (
            <Message title={t("Nothing is waiting for you")}>
              {manages
                ? t(
                    "When someone needs credits, a role or the terms accepted, they can ask here.",
                  )
                : t("When someone needs credits, they can ask here.")}
            </Message>
          )}
          {closed.length > 0 &&
            section(
              "answered-title",
              t("Answered"),
              closed.map((ask) =>
                row({
                  id: ask.id,
                  title: t("{name}, {wish}", {
                    name: ask.name,
                    wish: wishText(ask),
                  }),
                  status: statusOf(state, ask, now),
                  body: outcome(ask),
                }),
              ),
              t("From the last 90 days."),
            )}
        </div>
      ) : (
        <div className="settings" data-wide>
          {section(
            "ask-title",
            t("Ask for something"),
            kinds.map(({ kind, title }) =>
              row({
                id: kind,
                title,
                body:
                  kind === "role"
                    ? t("Your role is {role}", {
                        role: roleName(viewer.role, text),
                      })
                    : kind === "credits"
                      ? t("{people} can add them", {
                          people: list(
                            answerers(state, kind).map(({ name }) => name),
                          ),
                        })
                      : t("{people} can accept them", {
                          people: list(
                            answerers(state, kind).map(({ name }) => name),
                          ),
                        }),
                actions: (
                  <Button
                    aria-label={t("Ask: {wish}", { wish: title })}
                    blocked={!online || pending(kind)}
                    id={`ask-${kind}`}
                    onClick={() => askFor(kind)}
                    size="page"
                    variant="secondary"
                  >
                    {t("Ask")}
                  </Button>
                ),
              }),
            ),
          )}
          {mine.length > 0 &&
            section("mine-title", t("Your requests"), mine.map(myRow))}
        </div>
      )}
      {what?.kind === "ask" ? (
        <AskDialog
          chosen={what.ask}
          first={what.step}
          key={visit}
          onClose={() => setOpen(false)}
          onDone={(done) => {
            changed.current = true;
            setAsked(done);
            setOpen(false);
          }}
          open={open}
          returnTo={() =>
            (changed.current ? notice.current : null) ??
            document.getElementById(opener.current) ??
            document.getElementById("ask-title")
          }
          state={state}
        />
      ) : (
        what && (
          <AnswerDialog
            approve={what.approve}
            chosen={what.ask}
            key={visit}
            onClose={() => setOpen(false)}
            onDone={(done) => {
              changed.current = true;
              setAnswered(done);
              setOpen(false);
            }}
            open={open}
            returnTo={() =>
              (changed.current ? notice.current : null) ??
              document.getElementById(opener.current) ??
              document.getElementById("answered-title")
            }
            state={state}
          />
        )
      )}
    </>
  );
}
