"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { may, ORGANIZATION, viewerOf } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { LINKS } from "../../terms";
import { ExampleChooser } from "../ExampleChooser";
import { Loading } from "../Message";
import { Offline } from "../Offline";
import { RoleNote } from "../RoleNote";
import { useWholeAccount } from "../use-account";
import { setQuery, useQuery } from "../use-query";
import { AnswerForm, AppealForm } from "./Appeal";
import { DisableKey } from "./DisableKey";
import {
  APPEALS,
  type Done,
  EXAMPLES,
  type Example,
  KEY,
  MANAGER,
  MODEL,
  PERSON,
  TAG,
  TIMES,
} from "./examples";

const APPEALS_GUIDE = "/policies/warnings-and-appeals";
const MODERATION_GUIDE = "/api-details/moderation";
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

type Fact = [name: string, value: string];
interface Row {
  title: string;
  note: string;
  href?: string;
  /** Opens in a new tab. */
  outside?: boolean;
}
interface Decision {
  tone: Tone;
  mark: string;
  title: string;
  body: string[];
  actions?: ReactNode;
  lists?: { title: string; rows: Row[] }[];
  facts: Fact[];
}

export const Policy = localized(function Policy() {
  const { t } = useText();
  const query = useQuery();
  const chosen = query.get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "clear";
  const state = useWholeAccount();
  if (!state) return <Loading label={t("Loading decisions")} />;
  const organization = { organization: ORGANIZATION };
  const names: Record<Example, string> = {
    clear: t("Nothing open"),
    notice: t("Notice: requests blocked"),
    warning: t("Warning: still being blocked"),
    model: t("A model is turned off"),
    lifted: t("A model is back on"),
    suspended: t("{organization} is suspended", organization),
    serious: t("Suspended for a serious reason"),
    removed: t("A shared creation is removed"),
    already: t("Appeal: someone sent one"),
    question: t("Appeal: we have a question"),
    restored: t("Appeal: suspension lifted"),
    stays: t("Appeal: suspension stays"),
    "model-restored": t("Appeal: model back on"),
    "model-stays": t("Appeal: model stays off"),
    "removed-restored": t("Appeal: creation is back"),
    "removed-stays": t("Appeal: creation stays removed"),
    "serious-stays": t("Appeal: serious reason, stays"),
    "contract-stays": t("Appeal: with a contract, stays"),
    "contract-serious": t("Appeal: with a contract, serious"),
  };
  return (
    <>
      <ExampleChooser
        hint={t(
          "The decisions are made up. They don't change your keys or models.",
        )}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Offline>{t("There may be something newer than this page.")}</Offline>
      <PolicyPage
        appealing={query.has("appeal") && APPEALS.includes(example)}
        example={example}
        key={example}
        state={state}
      />
    </>
  );
});

/** `?appeal` opens the form. */
function PolicyPage({
  example,
  appealing,
  state,
}: {
  example: Example;
  appealing: boolean;
  state: DemoState;
}) {
  const { t, to, clock, monthDay } = useText();
  const [done, setDone] = useState<Done>(null);
  const [open, setOpen] = useState(false);
  const [visit, setVisit] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const appeals = may(viewerOf(state), "people");
  const formOpen = appealing && appeals && done === null;

  // The form takes focus itself. Everything else moves it to the decision.
  const last = useRef({ done, formOpen });
  useEffect(() => {
    const { current } = last;
    if (current.done === done && current.formOpen === formOpen) return;
    last.current = { done, formOpen };
    if (!formOpen) heading.current?.focus();
  }, [done, formOpen]);

  const top = () => {
    document.getElementById("main")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  };
  const appeal = () => {
    setQuery({ appeal: "" }, true);
    top();
  };
  const leave = () => {
    setQuery({ appeal: null }, true);
    top();
  };

  if (formOpen)
    return (
      <>
        <div className="grid gap-1">
          <button className="back" onClick={leave} type="button">
            <ChevronLeft {...icon} />
            {t("Policy")}
          </button>
          <div className="console-head">
            <div>
              <h1 id="page-title">{t("Appeal this decision")}</h1>
            </div>
          </div>
        </div>
        <div className="status-content">
          <AppealForm
            example={example}
            onCancel={leave}
            onSent={() => {
              setDone("sent");
              setQuery({ appeal: null });
              top();
            }}
          />
        </div>
      </>
    );

  const model = { model: MODEL, organization: ORGANIZATION };
  const org = { organization: ORGANIZATION };
  const key = { key: KEY };
  const moment = (time: number) =>
    t("{day}, {time}", { day: monthDay(time), time: clock(time) });
  const rule: Fact = [
    t("Rule"),
    t("Content that may violate the rights of others"),
  ];
  const blocked = `${to(ROUTES.requests)}?status=failed`;
  const guide = to(APPEALS_GUIDE);

  const link = (label: string, href: string, primary = false) => (
    <ButtonLink
      href={href}
      key={label}
      size="page"
      variant={primary ? "primary" : "secondary"}
    >
      {label}
    </ButtonLink>
  );
  const usagePolicy = (
    <ButtonLink
      href={LINKS.usage}
      rel="noreferrer"
      size="page"
      target="_blank"
      variant="secondary"
    >
      {t("Read the Usage Policy")}
      <span className="visually-hidden"> {t("(opens in a new tab)")}</span>
    </ButtonLink>
  );
  const appealButton = (label: string, primary = false) =>
    appeals && (
      <Button
        onClick={appeal}
        size="page"
        variant={primary ? "primary" : "secondary"}
      >
        {label}
      </Button>
    );
  const disable = may(viewerOf(state), "keys") && (
    <Button
      id="disable-key"
      onClick={() => {
        setVisit((current) => current + 1);
        setOpen(true);
      }}
      size="page"
      variant="secondary"
    >
      {t("Disable this key")}
    </Button>
  );

  const still = (name: string): Row[] => [
    {
      title: name,
      note: t("Your history stays here."),
      href: to(ROUTES.usage),
    },
    {
      title: t("Get invoices"),
      note: t("Autobilling is off."),
      href: to(ROUTES.credits),
    },
    {
      title: t("Disable keys"),
      note: t("All keys return a 401 error while the suspension lasts."),
      href: to(ROUTES.keys),
    },
  ];
  const challenge: Row = {
    title: t("Challenge this decision"),
    note: t(
      "If you're in the EU, you may be able to use an independent dispute body or go to court.",
    ),
  };
  const support = (id: string): Row => ({
    title: t("Contact support"),
    note: t("Give them case {id}.", { id }),
    href: to(ROUTES.help),
  });
  const noKeys: Row = {
    title: t("API keys no longer work"),
    note: t("They return a 401 error."),
  };
  const closed: Row[] = [
    {
      title: t("Your plan is canceled"),
      note: t("Fees already paid aren't refunded."),
    },
    noKeys,
    {
      title: t("Your access ends on {date}", {
        date: monthDay(TIMES.accessEnds),
      }),
      note: t("After that you can't open the account or its assets."),
    },
    {
      title: t("You can't use your remaining credits"),
      note: t("Contact support with questions about them."),
    },
  ];
  const byContract: Row[] = [
    noKeys,
    {
      title: t("Your contract sets the rest"),
      note: `${t("It covers fees, credits and when access ends.")} ${t("{name} can go through it with you.", { name: MANAGER })}`,
    },
  ];

  const CASE = "58213";
  const REMOVED_CASE = "58240";
  const caseOf = (id: string): Fact => [t("Case"), id];
  const byPerson: Fact = [t("Decision"), t("Reviewed by a person")];
  const automated: Fact = [t("Decision"), t("Automated")];
  const decided = (time: number): Fact => [t("Decided"), moment(time)];
  const sentBy: Fact[] = [
    [t("Sent by"), PERSON],
    [t("Received"), moment(TIMES.received)],
  ];
  const review: Fact = [t("Status"), t("Waiting for review")];
  const keyFacts: Fact[] = [
    [t("Key"), t("{key}, ending {last}", { ...key, last: "4f2a" })],
    [t("Project"), "Storyboard app"],
    [t("Tag"), TAG],
    [t("Model"), MODEL],
    rule,
  ];
  const between = (end: number) =>
    t("{from} to {to}", {
      from: monthDay(TIMES.firstBlock),
      to: monthDay(end),
    });
  const off = moment(TIMES.modelOff);
  const waiting = { tone: "info", mark: t("Waiting for review") } as const;
  const restored = { tone: "success", mark: t("Restored") } as const;
  const suspended = { tone: "danger", mark: t("Suspended") } as const;
  const suspendedOn = { date: monthDay(TIMES.suspended) };
  const sorry = t("We're sorry for the disruption.");
  const confirmed = t(
    "We reviewed your appeal of the suspension on {date} and confirmed that requests from {organization} broke the Usage Policy on content that may violate the rights of others.",
    { ...suspendedOn, ...org },
  );
  const inPlace = [
    t("We reviewed your appeal."),
    t("The suspension from {date} stays in place.", suspendedOn),
  ];
  const now = t("What happens now");
  const options = t("Your options");
  const whatToDo = t("What to do");
  const stillCan = t("What you can still do");
  const manager = link(
    t("Contact {name}", { name: MANAGER }),
    to(ROUTES.contract),
    true,
  );

  const decision = (): Decision | null => {
    if (done === "disabled")
      return {
        tone: "warning",
        mark: t("Warning"),
        title: t("{key} is off", key),
        body: [
          t("No more requests can come from this key."),
          t("Find what sent the blocked requests, then create a new key."),
          t("The warning stays here for your records."),
        ],
        actions: (
          <>
            {link(t("Create API key"), to(ROUTES.keys), true)}
            {link(t("Review blocked requests"), blocked)}
          </>
        ),
        facts: [
          ...keyFacts,
          [
            t("Blocked"),
            between(example === "notice" ? TIMES.noticeEnd : TIMES.warningEnd),
          ],
          [
            t("Key disabled"),
            t("{time}, by {name}", {
              time: moment(TIMES.disabled),
              name: PERSON,
            }),
          ],
        ],
      };
    if (done === "answered")
      return {
        ...waiting,
        title: t("We got your answer"),
        body: [
          t("It's part of your appeal now."),
          t("We'll email you when there's a decision."),
          t("{organization} stays suspended until then.", org),
        ],
        facts: [
          caseOf(CASE),
          ...sentBy,
          [t("You replied"), moment(TIMES.answered)],
          review,
        ],
      };
    if (done === "sent")
      return {
        ...waiting,
        title: t("We got your appeal"),
        body: [
          t("We'll review it and email you when there's a decision."),
          ...(example === "removed"
            ? [t("The public link stays off until then.")]
            : example === "model"
              ? [
                  t(
                    "{model} stays off for {organization} until then, and your other models still work.",
                    model,
                  ),
                ]
              : example === "serious"
                ? [t("This account stays suspended until then.")]
                : [t("{organization} stays suspended until then.", org)]),
          t("To add something, reply to the email about this case."),
        ],
        facts:
          example === "removed"
            ? [
                caseOf(REMOVED_CASE),
                [t("Received"), moment(TIMES.removedReceived)],
                review,
              ]
            : [caseOf(CASE), ...sentBy, review],
      };
    switch (example) {
      case "clear":
        return null;
      case "notice":
        return {
          tone: "warning",
          mark: t("Notice"),
          title: t("Some requests are being blocked"),
          body: [
            t(
              "Several requests from the key {key} were blocked between {from} and {to} under the Usage Policy.",
              {
                ...key,
                from: monthDay(TIMES.firstBlock),
                to: monthDay(TIMES.noticeEnd),
              },
            ),
            t(
              "Blocked requests can use credits, and continued blocks can lead to suspension.",
            ),
          ],
          actions: (
            <>
              {link(t("Review blocked requests"), blocked, true)}
              {disable}
            </>
          ),
          lists: [
            {
              title: whatToDo,
              rows: [
                {
                  title: t("Look at the blocked requests"),
                  note: `${t("Each one shows why it was blocked.")} ${t("Retrying the same request won't help.")}`,
                },
                {
                  title: t("Check what your app sends"),
                  note: t("Add your own moderation before you call the API."),
                },
              ],
            },
          ],
          facts: [
            ...keyFacts,
            [t("Blocked"), between(TIMES.noticeEnd)],
            automated,
          ],
        };
      case "warning":
        return {
          tone: "warning",
          mark: t("Warning"),
          title: t("Requests are still being blocked"),
          body: [
            t("Requests from the key {key} are still being blocked.", key),
            t(
              "If this continues, we may turn off {model} for {organization} or suspend the organization.",
              model,
            ),
          ],
          actions: (
            <>
              {link(t("Review blocked requests"), blocked, true)}
              {disable}
            </>
          ),
          lists: [
            {
              title: whatToDo,
              rows: [
                {
                  title: t("Find what's sending these requests"),
                  note: t("They all carry the tag {tag}.", { tag: TAG }),
                },
                {
                  title: t("If you can't fix it right away, disable the key"),
                  note: t("Your other keys keep working while you look."),
                },
              ],
            },
          ],
          facts: [
            ...keyFacts,
            [t("Blocked"), between(TIMES.warningEnd)],
            automated,
          ],
        };
      case "model":
        return {
          tone: "danger",
          mark: t("Turned off"),
          title: t("{model} is off for {organization}", model),
          body: [
            t(
              "Requests from {organization} to {model} kept breaking the Usage Policy, so that model is off for now.",
              model,
            ),
            t("Your other models and all your keys still work."),
            t("If you think this is a mistake, you can appeal."),
          ],
          actions: (
            <>
              {link(t("Review blocked requests"), blocked, true)}
              {appealButton(t("Appeal"))}
            </>
          ),
          lists: [{ title: options, rows: [challenge] }],
          facts: [
            [
              t("Key behind the blocks"),
              t("{key}, ending {last}", { ...key, last: "4f2a" }),
            ],
            [t("Tag"), TAG],
            [t("Model"), MODEL],
            rule,
            [t("Since"), off],
            [t("Until"), t("Further notice")],
            automated,
          ],
        };
      case "lifted":
        return {
          tone: "success",
          mark: t("Lifted"),
          title: t("{model} is back on", model),
          body: [
            t(
              "We lifted the restriction from {date}, so {organization} can use {model} again.",
              { ...model, date: monthDay(TIMES.modelOff) },
            ),
            t("There's nothing to change in your code."),
            t(
              "Keep checking what your app sends, because new blocks can lead to another restriction.",
            ),
          ],
          actions: link(t("Open Requests"), to(ROUTES.requests), true),
          facts: [
            [t("Model"), MODEL],
            [t("Restricted"), off],
            [t("Lifted"), moment(TIMES.modelOn)],
          ],
        };
      case "suspended":
        return {
          ...suspended,
          title: t("{organization} is suspended", org),
          body: [
            t(
              "We suspended {organization} on {date} for breaking the Usage Policy on content that may violate the rights of others.",
              { ...org, ...suspendedOn },
            ),
            t("API requests and the playground are off until further notice."),
            t("If you think this is a mistake, you can appeal."),
          ],
          actions: (
            <>
              {appealButton(t("Appeal this decision"), true)}
              {usagePolicy}
            </>
          ),
          lists: [
            { title: stillCan, rows: still(t("See usage and requests")) },
            { title: options, rows: [challenge] },
          ],
          facts: [
            [t("Affects"), t("All projects, keys and the playground")],
            rule,
            [t("Since"), moment(TIMES.suspended)],
            [t("Until"), t("Further notice")],
            [t("Found by"), t("Automated checks")],
            byPerson,
            [t("Autobilling"), t("Off")],
          ],
        };
      case "serious":
        return {
          ...suspended,
          title: t("This account is suspended"),
          body: [
            t(
              "We suspended this account on {date} for breaking the Usage Policy.",
              suspendedOn,
            ),
            t("The API and playground are off until further notice."),
          ],
          actions: (
            <>
              {link(t("How appeals work"), guide, true)}
              {appealButton(t("Appeal this decision"))}
            </>
          ),
          lists: [
            {
              title: stillCan,
              rows: [
                ...still(t("See usage")),
                { ...support(CASE), note: t("Ask about this decision.") },
              ],
            },
            { title: options, rows: [challenge] },
          ],
          facts: [
            [t("Affects"), t("The API and playground")],
            [t("Since"), moment(TIMES.suspended)],
            [t("Until"), t("Further notice")],
            [t("Autobilling"), t("Off")],
          ],
        };
      case "removed":
        return {
          tone: "danger",
          mark: t("Removed"),
          title: t("We removed a creation you shared"),
          body: [
            t(
              "The public page for the creation you shared on {date} is off, because it breaks the Usage Policy on content that may violate the rights of others.",
              { date: monthDay(TIMES.shared) },
            ),
            t("Your account isn't affected."),
          ],
          actions: (
            <>
              {appealButton(t("Appeal this decision"), true)}
              {usagePolicy}
            </>
          ),
          lists: [{ title: options, rows: [challenge] }],
          facts: [
            [t("Shared"), monthDay(TIMES.shared)],
            [t("Removed"), moment(TIMES.removed)],
            automated,
            rule,
            [t("What is off"), t("The public page and its link")],
          ],
        };
      case "already":
        return {
          ...waiting,
          title: t("This suspension already has an appeal"),
          body: [
            t("{name} sent one on {date}, so you don't need to send another.", {
              name: PERSON,
              date: monthDay(TIMES.received),
            }),
            t("You can add to it by replying to the email about this case."),
          ],
          actions: (
            <Button
              onClick={() => setDone("sent")}
              size="page"
              variant="primary"
            >
              {t("View appeal")}
            </Button>
          ),
          facts: [caseOf(CASE), ...sentBy, review],
        };
      case "question":
        return {
          tone: "warning",
          mark: t("Waiting for your reply"),
          title: t("We need a bit more from you"),
          body: [
            t(
              "We're reviewing your appeal and need one more answer before we can decide.",
            ),
            t("{organization} stays suspended until then.", org),
          ],
          facts: [
            caseOf(CASE),
            ...sentBy,
            [t("Status"), t("Waiting for your reply")],
          ],
        };
      case "restored":
        return {
          ...restored,
          title: t("{organization} is restored", org),
          body: [
            t(
              "We reviewed your appeal and lifted the suspension from {date}.",
              suspendedOn,
            ),
            sorry,
            t("API requests and the playground are back on."),
          ],
          actions: (
            <>
              {link(t("Turn on autobilling"), to(ROUTES.credits), true)}
              {link(t("Review API keys"), to(ROUTES.keys))}
            </>
          ),
          lists: [
            {
              title: t("Check these"),
              rows: [
                {
                  title: t("Autobilling is still off"),
                  note: t("Turn it on again if you want automatic top-ups."),
                },
                {
                  title: t("Requests made during the suspension weren't run"),
                  note: t("Send them again if you still need them."),
                },
              ],
            },
          ],
          facts: [caseOf(CASE), decided(TIMES.decided), byPerson],
        };
      case "model-restored":
        return {
          ...restored,
          title: t("{model} is back on", model),
          body: [
            t(
              "We reviewed your appeal and lifted the restriction from {date}.",
              { date: monthDay(TIMES.modelOff) },
            ),
            sorry,
            t("All your keys can use {model} again.", model),
          ],
          actions: link(t("Open Requests"), to(ROUTES.requests), true),
          lists: [
            {
              title: t("Check this"),
              rows: [
                {
                  title: t("Requests made during the restriction weren't run"),
                  note: t("Send them again if you still need them."),
                },
              ],
            },
          ],
          facts: [caseOf(CASE), decided(TIMES.decided), byPerson],
        };
      case "removed-restored":
        return {
          ...restored,
          title: t("Your creation is public again"),
          body: [
            t(
              "We reviewed your appeal and restored the public page for the creation you shared on {date}.",
              { date: monthDay(TIMES.shared) },
            ),
            sorry,
            t("The same link works again."),
          ],
          facts: [
            caseOf(REMOVED_CASE),
            decided(TIMES.removedDecided),
            byPerson,
          ],
        };
      case "stays":
        return {
          ...suspended,
          title: t("The suspension stays in place"),
          body: [confirmed],
          lists: [
            { title: now, rows: closed },
            { title: options, rows: [challenge, support(CASE)] },
          ],
          facts: [caseOf(CASE), rule, decided(TIMES.decided), byPerson],
        };
      case "serious-stays":
        return {
          ...suspended,
          title: t("The suspension stays in place"),
          body: inPlace,
          lists: [
            { title: now, rows: closed },
            { title: options, rows: [challenge, support(CASE)] },
          ],
          facts: [caseOf(CASE), decided(TIMES.decided)],
        };
      case "contract-stays":
      case "contract-serious": {
        const serious = example === "contract-serious";
        return {
          ...suspended,
          title: t("The suspension stays in place"),
          body: serious ? inPlace : [confirmed],
          actions: manager,
          lists: [
            { title: now, rows: byContract },
            { title: options, rows: [challenge] },
          ],
          facts: [
            caseOf(CASE),
            ...(serious ? [] : [rule]),
            decided(TIMES.decided),
            ...(serious ? [] : [byPerson]),
            [t("Account manager"), MANAGER],
          ],
        };
      }
      case "model-stays":
        return {
          tone: "danger",
          mark: t("Turned off"),
          title: t("{model} stays off for {organization}", model),
          body: [
            t(
              "We reviewed your appeal of the restriction on {date} and confirmed that requests from {organization} broke the Usage Policy on content that may violate the rights of others.",
              { ...org, date: monthDay(TIMES.modelOff) },
            ),
            t("Your other models and all your keys still work."),
          ],
          actions: link(t("Review blocked requests"), blocked, true),
          lists: [
            {
              title: options,
              rows: [
                challenge,
                {
                  title: t("Use another model"),
                  note: t("Your other models work with the same keys."),
                  href: to(ROUTES.playground),
                },
              ],
            },
          ],
          facts: [caseOf(CASE), rule, decided(TIMES.decided), byPerson],
        };
      case "removed-stays":
        return {
          tone: "danger",
          mark: t("Removed"),
          title: t("The creation stays removed"),
          body: [
            t(
              "We reviewed your appeal and confirmed that the creation you shared on {date} broke the Usage Policy on content that may violate the rights of others.",
              { date: monthDay(TIMES.shared) },
            ),
            t("Your account isn't affected."),
          ],
          lists: [{ title: options, rows: [challenge, support(REMOVED_CASE)] }],
          facts: [
            caseOf(REMOVED_CASE),
            rule,
            decided(TIMES.removedDecided),
            byPerson,
          ],
        };
    }
  };

  const shown = decision() ?? {
    tone: "success" as const,
    mark: t("Nothing open"),
    title: t("Nothing needs your attention"),
    body: [
      t(
        "If we block a pattern of requests, turn off a model or suspend your account, you'll see it here with what to do next.",
      ),
      t("We'll email you too."),
    ],
    facts: [],
  };
  const more =
    done !== "sent" &&
    ["clear", "notice", "warning", "model", "lifted"].includes(example);

  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Policy")}</h1>
          <p>{t("Decisions about your account under the Usage Policy.")}</p>
          {APPEALS.includes(example) && (
            <RoleNote ability="people" state={state}>
              {(people) =>
                t("Your role can't appeal a decision. {people} can.", {
                  people,
                })
              }
            </RoleNote>
          )}
          {example === "question" && (
            <RoleNote ability="people" state={state}>
              {(people) =>
                t("Your role can't answer this question. {people} can.", {
                  people,
                })
              }
            </RoleNote>
          )}
        </div>
      </div>
      <div className="status-content">
        <section aria-labelledby="decision" className="decision">
          <Badge tone={shown.tone}>{shown.mark}</Badge>
          <h2 id="decision" ref={heading} tabIndex={-1}>
            {shown.title}
          </h2>
          <p>{shown.body.join(" ")}</p>
          {"actions" in shown && shown.actions && (
            <div className="decision-actions">{shown.actions}</div>
          )}
        </section>
        {example === "question" && done === null && appeals && (
          <AnswerForm
            onSent={() => {
              setDone("answered");
              top();
            }}
          />
        )}
        {"lists" in shown &&
          shown.lists?.map(({ title, rows }) => (
            <Rows key={title} rows={rows} title={title} />
          ))}
        {shown.facts.length > 0 && (
          <section aria-labelledby="details" className="console-section">
            <h2 id="details">{t("Details")}</h2>
            <dl className="facts">
              {shown.facts.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {more && (
          <Rows
            rows={[
              {
                title: t("Changes to our Terms of Use"),
                note: t("An example of how we'd ask you to agree."),
                href: to(ROUTES.terms),
              },
              {
                title: t("Usage Policy"),
                note: t("What Runway allows, and what it doesn't."),
                href: LINKS.usage,
                outside: true,
              },
              {
                title: t("How blocks are charged"),
                note: t("Some blocked requests use credits."),
                href: to(MODERATION_GUIDE),
              },
              {
                title: t("How appeals work"),
                note: t("Who can appeal, and what happens next."),
                href: guide,
              },
            ]}
            title={t("Read more")}
          />
        )}
      </div>
      <DisableKey
        key={visit}
        onClose={() => setOpen(false)}
        onDone={() => {
          setOpen(false);
          setDone("disabled");
        }}
        open={open}
        returnTo={() =>
          document.getElementById("disable-key") ?? heading.current
        }
      />
    </>
  );
}

function Rows({ title, rows }: { title: string; rows: readonly Row[] }) {
  const { t } = useText();
  return (
    <section aria-label={title} className="console-section">
      <h2>{title}</h2>
      <ul className="console-rows">
        {rows.map(({ title, note, href, outside }) => (
          <li key={title}>
            <div>
              {href ? (
                <a
                  className="row-link font-medium"
                  href={href}
                  {...(outside && { rel: "noreferrer", target: "_blank" })}
                >
                  {title}
                  {outside && (
                    <span className="visually-hidden">
                      {" "}
                      {t("(opens in a new tab)")}
                    </span>
                  )}
                </a>
              ) : (
                <p className="font-medium">{title}</p>
              )}
              <p className="row-body">{note}</p>
            </div>
            {href && <ChevronRight {...icon} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
