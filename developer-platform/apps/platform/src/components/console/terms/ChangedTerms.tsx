"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { taxOn } from "@repo/shared/sim/billing";
import { may, ORGANIZATION, viewerOf } from "@repo/shared/sim/organization";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Checkbox } from "@repo/shared/ui/checkbox";
import {
  ChevronLeft,
  CircleCheck,
  Download,
  ExternalLink,
  Pause,
  RefreshCw,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { LINKS, PolicyText } from "../../terms";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Notice } from "../Notice";
import { Offline } from "../Offline";
import { useSave } from "../settings/use-save";
import { save as saveFile } from "../usage/csv";
import { useWholeAccount } from "../use-account";
import { useQuery } from "../use-query";
import {
  ADMIN,
  AGREED_LATE,
  EXAMPLES,
  type Example,
  MEMBER,
  OWNER,
  REJECT_BY,
  SITUATIONS,
  STARTS,
} from "./examples";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
/** What autobilling in the examples is set to, in dollars and credits. */
const AUTOBILLING = { add: 200, below: 15_000, monthly: 1000 };
const RELOAD_MS = 900;

interface Change {
  title: string;
  before: string;
  after: string;
  note?: string;
}

export const ChangedTerms = localized(function ChangedTerms() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const state = useWholeAccount();
  if (!state) return <Loading label={t("Loading the changes")} />;
  // Only an owner or admin can agree for an organization.
  const example =
    EXAMPLES.find((one) => one === chosen) ??
    (may(viewerOf(state), "people") ? "review" : "member");
  const names: Record<Example, string> = {
    review: t("Before the date"),
    prices: t("Before the date: a price changes"),
    autobilling: t("Before the date: autobilling changes"),
    failed: t("Your answer isn't saved"),
    unknown: t("No reply after you agree"),
    passed: t("After the date"),
    "passed-prices": t("After the date: a price changed"),
    "passed-autobilling": t("After the date: autobilling changed"),
    organization: t("Organization: an owner"),
    member: t("Organization: a member"),
    "passed-organization": t("Organization: an owner, after the date"),
    "passed-member": t("Organization: a member, after the date"),
    "passed-waiting": t("Organization: waiting for an owner"),
    error: t("The page doesn't load"),
  };
  return (
    <>
      <ExampleChooser
        hint={`${t("Runway's terms aren't really changing, and these changes are made up.")} ${t("Your answer isn't saved and binds you to nothing.")}`}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Terms example={example} key={example} state={state} />
    </>
  );
});

function Terms({ example, state }: { example: Example; state: DemoState }) {
  const text = useText();
  const { t, to, day, monthDay, clock, number, dollars, list, timeZone } = text;
  const online = useOnline();
  const { passed, about, who, fault, ...start } = SITUATIONS[example];
  const member = who === "member";
  const [agreedAt, setAgreedAt] = useState(start.agreed ? AGREED_LATE : null);
  const [ticked, setTicked] = useState(false);
  const [tries, setTries] = useState(0);
  const [reminded, setReminded] = useState(false);
  const [load, setLoad] = useState<"error" | "loading" | "done">(
    fault === "load" ? "error" : "done",
  );
  const { busy, failed, save, clear } = useSave();
  const message = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const agreed = agreedAt !== null;
  const problem = failed
    ? "failed"
    : tries === 1 && !agreed && fault !== "load" && !busy
      ? fault
      : undefined;
  const answered = agreed && !start.agreed;
  useEffect(() => {
    if (problem || answered) message.current?.focus();
  }, [problem, answered]);

  const reload = () => {
    setLoad("loading");
    setTimeout(() => setLoad("done"), RELOAD_MS);
  };
  useEffect(() => {
    if (fault === "load" && load === "done") title.current?.focus();
  }, [fault, load]);
  const agree = () =>
    save(() => {
      setTries(tries + 1);
      if (!((fault === "failed" || fault === "unknown") && tries === 0))
        setAgreedAt(passed ? AGREED_LATE : Date.now());
    });

  const date = { date: monthDay(STARTS) };
  const org = { organization: ORGANIZATION };
  const { paid } = balance(state);
  const price = about === "prices";
  const billing = about === "autobilling";
  const people = list([OWNER, ADMIN].map((name) => name.split(" ")[0]));

  const changes: Change[] = [
    ...(price
      ? [
          {
            title: t("Price of Gen-4.5 video"),
            before: t("60 credits for 5 seconds."),
            after: `${t("65 credits for 5 seconds.")} ${t("Other models stay the same.")}`,
            note: agreed
              ? undefined
              : t("Until you agree, your keys use the old price."),
          },
        ]
      : []),
    ...(billing
      ? [
          {
            title: t("Autobilling"),
            before: t(
              "We charge your card when the balance drops below your number.",
            ),
            after: t(
              "We can also charge it when a batch needs more credits than you have.",
            ),
            note: agreed
              ? undefined
              : passed
                ? t("Autobilling is paused until you agree.")
                : t("Autobilling pauses on {date} unless you agree.", date),
          },
        ]
      : []),
    {
      title: t("How we tell you about changes"),
      before: t("By email."),
      after: t("By email, and with a notice in the console."),
    },
    {
      title: t("Settling disputes"),
      before: t("Arbitration takes place in New York."),
      after: t("Arbitration can also take place online."),
      note: `${t("You can reject this change by mailing us a letter by {date}.", { date: day(REJECT_BY, true) })} ${t("Agreeing here doesn't give up that right.")}`,
    },
  ];
  const columns = passed
    ? [t("Before"), t("Since {date}", date)]
    : [t("Now"), t("From {date}", date)];

  const download = () => {
    const lines = changes.flatMap(({ title, before, after, note }) => [
      title,
      `${columns[0]}: ${before}`,
      `${columns[1]}: ${after}`,
      ...(note ? [note] : []),
      "",
    ]);
    const content = [
      t("An example from a demo. These aren't Runway's terms."),
      "",
      ...lines,
    ].join("\n");
    saveFile(
      "example-terms-comparison.txt",
      new Blob([content], { type: "text/plain;charset=utf-8" }),
    );
  };

  const heading = (
    <div className="grid gap-1">
      <a className="back" href={to(ROUTES.policy)}>
        <ChevronLeft {...icon} />
        {t("Policy")}
      </a>
      <div className="console-head">
        <div>
          <h1 ref={title} tabIndex={-1}>
            {load === "error"
              ? t("We couldn't load the changes")
              : passed
                ? t("Our Terms of Use have changed")
                : t("Our Terms of Use are changing")}
          </h1>
          <p>
            {load === "error"
              ? `${t("Your keys aren't affected, and nothing was agreed to.")} ${t("If it happens again, contact support.")}`
              : `${
                  passed
                    ? t("They took effect on {date}.", {
                        date: day(STARTS, true),
                      })
                    : t("The updated terms take effect on {date}.", {
                        date: day(STARTS, true),
                      })
                } ${t("This is a summary, and the full document applies.")}`}
          </p>
        </div>
      </div>
    </div>
  );
  if (load === "loading") return <Loading label={t("Loading the changes")} />;
  if (load === "error")
    return (
      <>
        <Offline>{t("You can load them when you're connected again.")}</Offline>
        {heading}
        <div className="row-buttons">
          <Button
            blocked={!online}
            onClick={reload}
            size="page"
            variant="primary"
          >
            <RefreshCw {...icon} />
            {t("Try again")}
          </Button>
          <ButtonLink href={to(ROUTES.help)} size="page" variant="ghost">
            {t("Contact support")}
          </ButtonLink>
        </div>
      </>
    );

  // Under the title of a paused account, and once someone has agreed.
  const waits = member && agreed && example !== "passed-member";
  const remind = waits && (
    <Button
      blocked={reminded || !online}
      onClick={() => setReminded(true)}
      size="page"
      variant="secondary"
    >
      {reminded ? t("Reminder sent") : t("Remind {people}", { people })}
    </Button>
  );
  const low = paid < AUTOBILLING.below;
  const charge = {
    amount: dollars(AUTOBILLING.add + taxOn(AUTOBILLING.add), 2),
  };
  const alert = problem
    ? problem === "unknown"
      ? ({
          tone: "warning",
          title: t("We don't know if your answer was saved"),
          body: `${t("We waited, and got no reply.")} ${t("Trying again is safe.")}`,
        } as const)
      : ({
          tone: "danger",
          title: t("Your answer wasn't saved"),
          body: `${failed ? t("The connection dropped.") : t("Something went wrong on our side.")} ${t("Nothing has changed, so you can try again.")}`,
        } as const)
    : agreed
      ? waits
        ? passed
          ? ({
              tone: "warning",
              title: t("The playground and new keys are still paused"),
              body: `${t("You agreed, but an owner or admin still needs to accept the terms for {organization}.", org)} ${t("Existing keys still work.")}`,
            } as const)
          : ({
              tone: "success",
              title: t("You agreed to the updated Terms of Use"),
              body: t(
                "An owner or admin still needs to accept them for {organization} by {date}.",
                { ...org, ...date },
              ),
            } as const)
        : passed
          ? ({
              tone: "success",
              title: t("Everything works again"),
              body: member
                ? t("The playground and new keys are back on.")
                : about
                  ? `${t("The playground, new keys, buying credits and autobilling are back on.")} ${low ? t("We'll charge {amount} at the next hourly check.", charge) : ""}`
                  : t(
                      "The playground, new keys and buying credits are back on.",
                    ),
            } as const)
          : ({
              tone: "success",
              title: t("You agreed to the updated Terms of Use"),
              body: t("They take effect on {date}.", {
                date: day(STARTS, true),
              }),
            } as const)
      : passed
        ? about
          ? ({
              tone: "danger",
              title: price
                ? t("Agree to the new prices to turn autobilling back on")
                : t("Agree to the updated terms to turn autobilling back on"),
              body: `${t("They took effect on {date}.", date)} ${
                price
                  ? t(
                      "Your keys still work at the old prices, until your {count} credits run out.",
                      { count: number(paid) },
                    )
                  : t(
                      "Your keys still work, until your {count} credits run out.",
                      { count: number(paid) },
                    )
              }`,
            } as const)
          : member
            ? ({
                tone: "danger",
                title: t("The playground and new keys are paused for you"),
                body: `${t("{organization} accepted the terms that took effect on {date}, but you still need to agree.", { ...org, ...date })} ${t("Your existing keys still work.")}`,
              } as const)
            : who
              ? ({
                  tone: "danger",
                  title: t(
                    "The playground, new keys and buying credits are paused for {organization}",
                    org,
                  ),
                  body: `${t("Nobody has accepted the terms that took effect on {date} for your organization.", date)} ${t("Existing keys and autobilling still work.")}`,
                } as const)
              : ({
                  tone: "danger",
                  title: t(
                    "The playground, new keys and buying credits are paused",
                  ),
                  body: `${t("Agree to the terms that took effect on {date} to turn them back on.", date)} ${t("Your existing keys and autobilling still work.")}`,
                } as const)
        : null;

  const works = [
    {
      on: false,
      title: member
        ? t("Playground and new keys")
        : t("Playground, new keys and buying credits"),
      note: waits
        ? t("Paused until an owner or admin agrees for {organization}.", org)
        : member
          ? t("Paused for you until you agree.")
          : who
            ? t(
                "Paused for everyone in {organization} until an owner or admin agrees.",
                org,
              )
            : t("Paused until you agree."),
    },
    ...(about
      ? [
          {
            on: false,
            title: t("Autobilling"),
            note: price
              ? t("Paused, because the new terms change what we charge.")
              : t(
                  "Paused, because the new terms change when we charge your card.",
                ),
          },
        ]
      : []),
    {
      on: true,
      title: t("Existing keys"),
      note: price
        ? t("They use the old prices until you agree.")
        : `${t("They work as before.")} ${
            member && !waits
              ? t("{organization} has accepted the updated terms.", org)
              : billing
                ? t(
                    "Under our terms, using them after {date} counts as accepting, but it doesn't turn autobilling back on.",
                    date,
                  )
                : t(
                    "Under our terms, using them after {date} counts as accepting.",
                    date,
                  )
          }`,
    },
    ...(about || member
      ? []
      : [
          {
            on: true,
            title: t("Autobilling"),
            note: t("It works as before."),
          },
        ]),
  ];

  // Said beside the button, so nobody agrees or leaves without knowing what
  // happens next.
  const otherwise = [
    member
      ? t(
          "If you don't agree by {date}, the playground and new keys pause for you.",
          date,
        )
      : who
        ? t(
            "If you don't agree by {date}, the playground, new keys and buying credits pause for everyone in {organization}.",
            { ...date, ...org },
          )
        : t(
            "If you don't agree by {date}, the playground, new keys and buying credits pause.",
            date,
          ),
    about && t("Autobilling pauses too."),
    price
      ? t("Existing keys keep working at the old prices.")
      : about || member
        ? t("Existing keys keep working.")
        : t("Existing keys and autobilling keep working."),
    !price &&
      (billing
        ? t(
            "Under our terms, using them after that date counts as accepting, but it doesn't turn autobilling back on.",
          )
        : t(
            "Under our terms, using them after that date counts as accepting.",
          )),
  ].filter(Boolean);

  const blocked = !(ticked && online) || busy;
  return (
    <>
      <Offline>
        {t(
          "You can read the changes, but you can't agree until you're connected again.",
        )}
      </Offline>
      {alert && (
        <Notice
          action={remind}
          quiet
          ref={problem || answered ? message : undefined}
          title={alert.title}
          tone={alert.tone}
        >
          {alert.body}
        </Notice>
      )}
      {heading}
      <div className="terms-page">
        <div>
          {passed && (!agreed || waits) && (
            <section aria-labelledby="works" className="console-section">
              <h2 id="works">
                {waits || (who && !member)
                  ? t("Until someone accepts for {organization}", org)
                  : t("Until you agree")}
              </h2>
              <ul className="console-rows" data-list>
                {works.map(({ on, title, note }) => (
                  <li key={title}>
                    {on ? (
                      <CircleCheck {...icon} data-tone="success" />
                    ) : (
                      <Pause {...icon} data-tone="warning" />
                    )}
                    <div>
                      <p className="font-medium">{title}</p>
                      <p className="row-body">{note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section aria-labelledby="changes" className="console-section">
            <h2 id="changes">{t("What changes")}</h2>
            <ul className="terms-changes">
              {changes.map(({ title, before, after, note }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <dl>
                    <div>
                      <dt>{columns[0]}</dt>
                      <dd>{before}</dd>
                    </div>
                    <div>
                      <dt>{columns[1]}</dt>
                      <dd>{after}</dd>
                    </div>
                  </dl>
                  {note && <p className="row-body">{note}</p>}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section aria-labelledby="answer" className="terms-answer">
          {agreed ? (
            <div className="grid justify-items-start gap-2">
              <h2 className="visually-hidden" id="answer">
                {t("Your answer")}
              </h2>
              <Badge tone="success">{t("Agreed")}</Badge>
              <p>
                {t("{name} agreed on {date} at {time}, {zone}.", {
                  name: member ? MEMBER : OWNER,
                  date: day(agreedAt, true),
                  time: clock(agreedAt),
                  zone: timeZone(),
                })}{" "}
                {member && t("This is for {name} only.", { name: MEMBER })}
              </p>
            </div>
          ) : (
            <form
              className="grid gap-4"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                if (blocked) return;
                clear();
                agree();
              }}
            >
              <div>
                <h2 id="answer">
                  {passed ? t("Agree to continue") : t("Do you agree?")}
                </h2>
                <p className="text-text-secondary">
                  {passed
                    ? t("It takes effect right away.")
                    : t("You have until {date}.", { date: day(STARTS, true) })}
                </p>
              </div>
              <div className="agree">
                <Checkbox
                  aria-describedby={member ? "agree-member" : undefined}
                  aria-labelledby="agree-label"
                  checked={ticked}
                  disabled={busy || !online}
                  id="agree"
                  onCheckedChange={setTicked}
                />
                <label htmlFor="agree" id="agree-label">
                  <PolicyText
                    links={["terms"]}
                    text={
                      who === "owner"
                        ? t(
                            "I agree to the updated [Terms of Use], and I'm allowed to accept them for {organization}.",
                            org,
                          )
                        : t("I agree to the updated [Terms of Use].")
                    }
                  />
                </label>
                {member && (
                  <p className="row-body" id="agree-member">
                    {t("This is for you only.")}{" "}
                    {!passed &&
                      t("An owner or admin accepts for {organization}.", org)}
                  </p>
                )}
              </div>
              {!passed && <p className="row-body">{otherwise.join(" ")}</p>}
              {passed && about && (
                <p className="row-body" id="agree-billing">
                  {t("Autobilling starts again.")}{" "}
                  {t(
                    "It adds {add} plus tax when you're below {below} credits, up to {monthly} a month before tax, until you turn it off in Billing.",
                    {
                      add: dollars(AUTOBILLING.add, 0),
                      below: number(AUTOBILLING.below),
                      monthly: dollars(AUTOBILLING.monthly, 0),
                    },
                  )}{" "}
                  {low &&
                    t(
                      "You're below that now, so we'll charge {amount}, including tax, at the next hourly check.",
                      charge,
                    )}
                </p>
              )}
              <div className="grid gap-2">
                <Button
                  aria-describedby={ticked ? undefined : "agree-hint"}
                  blocked={blocked}
                  busy={busy}
                  size="lg"
                  type="submit"
                  variant="primary"
                >
                  {busy
                    ? t("Saving…")
                    : problem
                      ? t("Try again")
                      : t("Agree and continue")}
                </Button>
                <ButtonLink
                  blocked={busy}
                  href={`${to(ROUTES.console)}?terms=${passed ? "paused" : "changing"}`}
                  size="lg"
                  variant="secondary"
                >
                  {t("Not now")}
                </ButtonLink>
              </div>
              {!ticked && online && (
                <p className="row-body text-center" id="agree-hint">
                  {t("Check the box to continue.")}
                </p>
              )}
              <p className="visually-hidden" role="status">
                {busy ? t("Saving…") : ""}
              </p>
            </form>
          )}
          <div className="terms-documents">
            <a href={LINKS.terms} rel="noreferrer" target="_blank">
              {t("Read the terms that apply today")}
              <span className="visually-hidden">
                {" "}
                {t("(opens in a new tab)")}
              </span>
              <ExternalLink {...icon} />
            </a>
            <button onClick={download} type="button">
              {t("Download the comparison")}
              <Download {...icon} />
            </button>
          </div>
        </section>
      </div>
      <p className="visually-hidden" role="status">
        {reminded ? t("Reminder sent") : ""}
      </p>
    </>
  );
}
