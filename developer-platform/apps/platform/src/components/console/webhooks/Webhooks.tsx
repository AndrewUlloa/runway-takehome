"use client";

import { localized, useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import { cn } from "@repo/shared/lib/utils";
import type { Environment } from "@repo/shared/sim/keys";
import { may, viewerOf } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  Ban,
  ChevronLeft,
  ChevronRight,
  Ellipsis,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  Send,
  Trash2,
} from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { RoleNote } from "../RoleNote";
import { useWholeAccount } from "../use-account";
import { openInPlace, setQuery, useQuery } from "../use-query";
import { DeliveryPage, Log, momentOf } from "./Deliveries";
import { Confirm, RotateDialog, SecretDialog } from "./dialogs";
import { HookForm } from "./HookForm";
import {
  answerIn,
  DAY,
  EXAMPLES,
  type Example,
  type Hook,
  newSecret,
  sampleHooks,
  type TaskEvent,
  testDelivery,
  tryAgain,
  urlOf,
} from "./model";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
const GUIDE = "/guides/webhooks";
const ANSWER_MS = 1200;
const SILENT_MS = 3000;
const BATCH_MS = 350;
const BATCH = 24;
const HOSTS = ["api", "hooks", "jobs", "events"];

type News =
  | "test-ok"
  | "test-failed"
  | "test-silent"
  | "saved"
  | "deleted"
  | "on"
  | "sent-all"
  | "resending"
  | "resent"
  | "resend-failed"
  | "resend-silent"
  | null;
type Asking = "off" | "delete" | "stop-old" | "rotate" | null;

export const Webhooks = localized(function Webhooks() {
  const { t } = useText();
  const chosen = useQuery().get("example");
  const example = EXAMPLES.find((one) => one === chosen) ?? "working";
  const state = useWholeAccount();
  if (!state) return <Loading label={t("Loading webhooks")} />;
  const names: Record<Example, string> = {
    working: t("Everything is accepted"),
    empty: t("No webhooks yet"),
    failing: t("An endpoint is failing"),
    paused: t("Paused, and fixed now"),
    "still-failing": t("Paused, and still failing"),
    rejected: t("Tests are rejected"),
    silent: t("Tests get no answer"),
  };
  return (
    <>
      <ExampleChooser
        hint={`${t("Runway's API doesn't send webhooks yet, so this is a proposal.")} ${t("Changes last until you leave this page.")}`}
        options={EXAMPLES.map((value) => ({ value, label: names[value] }))}
        value={example}
      />
      <Pages example={example} key={example} state={state} />
    </>
  );
});

/** `?new`, `?webhook=` with `&edit` or `&delivery=`, or the list. */
function Pages({ example, state }: { example: Example; state: DemoState }) {
  const text = useText();
  const { t, to, clock, monthDay, ago, number } = text;
  const online = useOnline();
  const allowed = may(viewerOf(state), "connections");
  const query = useQuery();
  const [loadedAt] = useState(() => Date.now());
  const [hooks, setHooks] = useState(() => sampleHooks(example, loadedAt));
  const [news, setNews] = useState<News>(null);
  const [removed, setRemoved] = useState("");
  const [testing, setTesting] = useState(false);
  const [sending, setSending] = useState(false);
  const [sentAll, setSentAll] = useState<{ done: number; of: number } | null>(
    null,
  );
  /** Missed deliveries are being sent now. */
  const catching = sentAll !== null && sentAll.done < sentAll.of;
  const [asking, setAsking] = useState<Asking>(null);
  const [target, setTarget] = useState("");
  const [visit, setVisit] = useState(0);
  const [secret, setSecret] = useState<{ value: string; hook: string } | null>(
    null,
  );
  const [showSecret, setShowSecret] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const opener = useRef("");
  const timers = useRef(new Set<number>());

  const hook = hooks.find(({ id }) => id === query.get("webhook"));
  const delivery = hook?.deliveries.find(
    ({ id }) => id === query.get("delivery"),
  );
  const view =
    allowed && query.has("new")
      ? "new"
      : !hook
        ? "list"
        : allowed && query.has("edit")
          ? "edit"
          : delivery
            ? "delivery"
            : "hook";
  const place = `${view} ${hook?.id} ${delivery?.id}`;

  // A new page moves focus to its title, unless its form takes focus.
  const last = useRef(place);
  useEffect(() => {
    if (last.current === place) return;
    last.current = place;
    if (view !== "new" && view !== "edit") heading.current?.focus();
  }, [place, view]);
  useEffect(() => {
    const running = timers.current;
    return () => {
      for (const id of running) clearTimeout(id);
    };
  }, []);

  const later = (ms: number, run: () => void) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      run();
    }, ms);
    timers.current.add(id);
  };
  const change = (id: string, next: (hook: Hook) => Partial<Hook>) =>
    setHooks((current) =>
      current.map((one) => (one.id === id ? { ...one, ...next(one) } : one)),
    );
  const go = (changes: Record<string, string | null>, push = true) => {
    setNews(null);
    setQuery(
      { new: null, webhook: null, edit: null, delivery: null, ...changes },
      push,
    );
    document.getElementById("main")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  };
  const answer = answerIn(example);
  const wait = answer === null ? SILENT_MS : ANSWER_MS;

  const test = (id: string) => {
    if (testing || !online) return;
    setNews(null);
    setTesting(true);
    later(wait, () => {
      setTesting(false);
      change(id, (one) => ({
        deliveries: [testDelivery(answer, Date.now()), ...one.deliveries],
        tested: answer === 200,
      }));
      setNews(
        answer === 200
          ? "test-ok"
          : answer === null
            ? "test-silent"
            : "test-failed",
      );
    });
  };
  const resend = (id: string, deliveryId: string) => {
    if (sending || !online) return;
    setSending(true);
    setNews("resending");
    later(wait, () => {
      setSending(false);
      change(id, (one) => ({
        deliveries: one.deliveries.map((item) =>
          item.id === deliveryId ? tryAgain(item, answer, Date.now()) : item,
        ),
      }));
      setNews(
        answer === 200
          ? "resent"
          : answer === null
            ? "resend-silent"
            : "resend-failed",
      );
    });
  };
  /** Oldest first, a few at a time. */
  const sendMissed = (id: string, of: number) => {
    setNews(null);
    const step = (done: number) => {
      setSentAll({ done, of });
      later(BATCH_MS, () => {
        const next = Math.min(of, done + BATCH);
        change(id, ({ deliveries }) => {
          let left = next - done;
          const list = [...deliveries];
          for (let index = list.length - 1; index >= 0 && left > 0; index--)
            if (list[index].result === "missed") {
              list[index] = tryAgain(list[index], 200, Date.now());
              left--;
            }
          return { deliveries: list };
        });
        if (next < of) step(next);
        else {
          setSentAll({ done: of, of });
          setNews("sent-all");
        }
      });
    };
    step(0);
  };
  const turnOn = (id: string) => {
    change(id, () => ({ status: "on", since: null }));
    setNews("on");
  };
  const ask = (id: string, what: Asking, from: string) => {
    opener.current = from;
    setTarget(id);
    setVisit((current) => current + 1);
    setAsking(what);
  };
  const returnTo = () =>
    document.getElementById(opener.current) ?? heading.current;

  const environments: Record<string, string> = {
    production: t("Production"),
    staging: t("Staging"),
    development: t("Development"),
  };
  const environmentOf = (environment: Environment) =>
    environments[environment] ?? environment;
  const statusOf = ({ status }: Hook): { tone: Tone; label: string } =>
    ({
      on: { tone: "success", label: t("On") } as const,
      off: { tone: "neutral", label: t("Off") } as const,
      failing: { tone: "warning", label: t("Failing") } as const,
      paused: { tone: "danger", label: t("Paused") } as const,
    })[status];
  const missedIn = ({ deliveries }: Hook) =>
    deliveries.filter(({ result }) => result === "missed").length;
  const later24 = (time: number) =>
    t("{day}, {time}", { day: monthDay(time), time: clock(time) });
  const lastAccepted = ({ deliveries }: Hook) =>
    deliveries.find(({ result }) => result === "accepted")?.at;
  const fine = t("Your generations aren't affected.");

  const bar = (
    tone: "success" | "danger" | "warning" | "info" | "neutral",
    title: string,
    body: string,
    action?: ReactNode,
    id?: string,
  ) => (
    <Notice action={action} id={id} key={title} title={title} tone={tone}>
      {body}
    </Notice>
  );
  const offline =
    !online &&
    bar(
      "warning",
      t("You're offline"),
      `${t("This page is from {time}.", { time: clock(loadedAt) })} ${t("You can't change webhooks until you're connected again.")}`,
      undefined,
      OFFLINE_ID,
    );

  const noticeFor = (one: Hook) => {
    const paused = one.status === "paused";
    const missed = missedIn(one);
    if (sentAll && catching)
      return bar(
        "info",
        t("Sending missed deliveries"),
        t("{done} of {total} sent, oldest first.", {
          done: number(sentAll.done),
          total: number(sentAll.of),
        }),
      );
    switch (news) {
      case "test-ok":
        return bar(
          "success",
          t("Your endpoint accepted the test"),
          `${t("It answered 200 in 0.2 seconds.")} ${
            paused
              ? t("You can turn the webhook back on.")
              : one.status === "off"
                ? t("The webhook stays off.")
                : t("The next finished task is sent here too.")
          }`,
        );
      case "test-failed":
        return paused
          ? bar(
              "danger",
              t("Your endpoint still isn't answering"),
              `${t("It answered the test with 503, so the webhook stays paused.")} ${fine}`,
            )
          : bar(
              "danger",
              t("Your endpoint didn't accept the test"),
              `${t("It answered 503.")} ${t("Check that your server is running, then send another.")}`,
            );
      case "test-silent":
        return bar(
          "danger",
          t("Your endpoint didn't answer in 10 seconds"),
          `${t("Answer with 200 first, then do the work.")} ${t("If a firewall protects your server, let Runway through.")}`,
        );
      case "saved":
        return bar(
          "success",
          t("Changes saved"),
          t("New deliveries use them from now on."),
        );
      case "sent-all":
        return bar(
          "success",
          t("All {count} missed deliveries were accepted", {
            count: number(sentAll?.of ?? 0),
          }),
          t("Nothing else is waiting."),
        );
      case "on":
        return missed > 0
          ? bar(
              "success",
              t("The webhook is back on"),
              `${t("{count} deliveries were missed while your endpoint was failing.", { count: number(missed) })} ${t("You can send them now, or leave them.")}`,
              allowed && (
                <Button
                  blocked={!online}
                  onClick={() => {
                    sendMissed(one.id, missed);
                    heading.current?.focus();
                  }}
                  size="page"
                  variant="secondary"
                >
                  {t("Send all {count}", { count: number(missed) })}
                </Button>
              ),
            )
          : bar(
              "success",
              t("The webhook is back on"),
              t("Tasks that finish from now on are sent here."),
            );
    }
    if (one.status === "failing" && one.since !== null)
      return bar(
        "warning",
        t("Your endpoint isn't accepting deliveries"),
        `${t("It has answered 503 since {time}.", { time: momentOf(one.since, text) })} ${fine} ${t("If this lasts 24 hours, we'll pause the webhook.")}`,
      );
    if (paused)
      return bar(
        "danger",
        t("This webhook is paused"),
        `${t("Your endpoint hasn't accepted a delivery in 24 hours.")} ${fine} ${t("Fix the endpoint, send a test, then turn it back on.")}`,
      );
    if (one.status === "off")
      return bar(
        "neutral",
        t("This webhook is off"),
        `${t("Tasks that finish now aren't sent here, and won't be sent later.")} ${t("You can still get results from the API.")}`,
        allowed && (
          <Button
            blocked={!online}
            onClick={() => {
              turnOn(one.id);
              heading.current?.focus();
            }}
            size="page"
            variant="secondary"
          >
            {t("Turn on")}
          </Button>
        ),
      );
    if (one.oldUntil !== null)
      return bar(
        "info",
        t("Your old secret works until {time}", {
          time: later24(one.oldUntil),
        }),
        `${t("Add the new one to your server before then.")} ${t("Until then, we sign each delivery with both.")}`,
        allowed && (
          <Button
            blocked={!online}
            id="stop-old"
            onClick={() => ask(one.id, "stop-old", "stop-old")}
            size="page"
            variant="secondary"
          >
            {t("Stop old secret now")}
          </Button>
        ),
      );
    return null;
  };
  const deliveryNotice = () => {
    switch (news) {
      case "resending":
        return bar(
          "info",
          t("Sending it again…"),
          t("This takes up to 10 seconds."),
        );
      case "resent":
        return bar(
          "success",
          t("Your endpoint accepted it"),
          t("It answered 200 in 0.2 seconds."),
        );
      case "resend-failed":
        return bar(
          "danger",
          t("Your endpoint didn't accept it"),
          `${t("It answered 503 again.")} ${t("Check that your server is running, then try once more.")}`,
        );
      case "resend-silent":
        return bar(
          "danger",
          t("Your endpoint didn't answer in 10 seconds"),
          `${t("Answer with 200 first, then do the work.")} ${t("If a firewall protects your server, let Runway through.")}`,
        );
      default:
        return null;
    }
  };

  const add = (primary: "page" | "lg") =>
    allowed && (
      <Button
        blocked={!online}
        className="max-md:w-full"
        onClick={() => go({ new: "" })}
        size={primary}
        variant="primary"
      >
        <Plus {...icon} />
        {t("New webhook")}
      </Button>
    );

  const note = <RoleNote ability="connections" state={state} />;

  const list = () => {
    const paused = hooks.find(({ status }) => status === "paused");
    const top = (
      <>
        {offline}
        {news === "deleted"
          ? bar(
              "success",
              t("The webhook was deleted"),
              t("We've stopped sending to {host}.", { host: removed }),
            )
          : paused &&
            bar(
              "danger",
              t("We paused a failing webhook"),
              `${t("{host} hasn't accepted a delivery in 24 hours.", { host: paused.host })} ${fine}`,
              <Button
                onClick={() => go({ webhook: paused.id })}
                size="page"
                variant="secondary"
              >
                {t("View webhook")}
              </Button>,
            )}
      </>
    );
    if (hooks.length === 0)
      return (
        <>
          {top}
          <div className="console-head">
            <div>
              <h1 ref={heading} tabIndex={-1}>
                {t("Webhooks")}
              </h1>
              {note}
            </div>
          </div>
          <Message
            actions={
              <>
                {add("lg")}
                <ButtonLink href={to(GUIDE)} size="lg" variant="ghost">
                  {t("Read about webhooks")}
                </ButtonLink>
              </>
            }
            title={t("Know when a task finishes")}
          >
            {t("Give us an address on your server.")}{" "}
            {t(
              "We'll tell it when a task succeeds, fails or is canceled, so your app doesn't have to keep asking.",
            )}
          </Message>
        </>
      );
    return (
      <>
        {top}
        <div className="console-head">
          <div>
            <h1 ref={heading} tabIndex={-1}>
              {t("Webhooks")}
            </h1>
            <p>
              {t(
                "We tell your server when a task finishes, so your app doesn't have to keep asking.",
              )}
            </p>
            {note}
          </div>
          {add("page")}
        </div>
        <table className="figures" data-kind="webhooks">
          <caption className="visually-hidden">{t("Webhooks")}</caption>
          <thead className="max-md:hidden">
            <tr>
              <th scope="col">{t("Endpoint")}</th>
              <th scope="col">{t("Environment")}</th>
              <th scope="col">{t("Status")}</th>
              <th className="max-lg:hidden" scope="col">
                {t("Last delivery")}
              </th>
              <td />
            </tr>
          </thead>
          <tbody>
            {hooks.map((one) => {
              const { tone, label } = statusOf(one);
              const accepted = lastAccepted(one);
              const when = accepted
                ? t("Accepted {time}", { time: ago(accepted) })
                : one.deliveries.length
                  ? t("None accepted lately")
                  : t("Nothing sent yet");
              return (
                <tr key={one.id}>
                  <th scope="row">
                    <a
                      className="row-link"
                      href={`?${new URLSearchParams({ ...(example !== "working" && { example }), webhook: one.id })}`}
                      onClick={(event) => {
                        setNews(null);
                        openInPlace(event, { webhook: one.id });
                      }}
                    >
                      {one.host}
                    </a>
                    <small className="font-mono max-md:hidden">
                      {one.path}
                    </small>
                    <small className="md:hidden">
                      {environmentOf(one.environment)}. {when}
                    </small>
                    <span className="row-status">
                      <Badge plain tone={tone}>
                        {label}
                      </Badge>
                    </span>
                  </th>
                  <td className="max-md:hidden">
                    {environmentOf(one.environment)}
                  </td>
                  <td className="max-md:hidden">
                    <Badge plain tone={tone}>
                      {label}
                    </Badge>
                  </td>
                  <td className="max-lg:hidden">{when}</td>
                  <td>
                    <ChevronRight className="md:hidden" {...icon} />
                    {allowed && (
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          aria-label={t("More actions for {name}", {
                            name: one.host,
                          })}
                          className={cn(
                            buttonVariants({ size: "icon" }),
                            "max-md:hidden",
                          )}
                          data-slot="button"
                          id={`more-${one.id}`}
                        >
                          <Ellipsis {...icon} />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem
                            disabled={!online}
                            onClick={() => {
                              go({ webhook: one.id });
                              test(one.id);
                            }}
                          >
                            <Send {...icon} />
                            {t("Send a test")}
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            disabled={!online}
                            onClick={() => go({ webhook: one.id, edit: "" })}
                          >
                            <Pencil {...icon} />
                            {t("Edit")}
                          </DropdownMenuItem>
                          {one.status === "off" ? (
                            <DropdownMenuItem
                              disabled={!online}
                              onClick={() => {
                                go({ webhook: one.id });
                                turnOn(one.id);
                              }}
                            >
                              <Power {...icon} />
                              {t("Turn on")}
                            </DropdownMenuItem>
                          ) : (
                            one.status !== "paused" && (
                              <DropdownMenuItem
                                disabled={!online}
                                onClick={() =>
                                  ask(one.id, "off", `more-${one.id}`)
                                }
                              >
                                <Ban {...icon} />
                                {t("Turn off")}
                              </DropdownMenuItem>
                            )
                          )}
                          <DropdownMenuItem
                            disabled={!online}
                            onClick={() =>
                              ask(one.id, "delete", `more-${one.id}`)
                            }
                            variant="destructive"
                          >
                            <Trash2 {...icon} />
                            {t("Delete")}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );
  };

  const form = () => {
    const free = HOSTS.map((name) => `${name}.northlight.example`).find(
      (host) => hooks.every((one) => one.host !== host),
    );
    const host = hook?.host ?? free ?? `${HOSTS[0]}.northlight.example`;
    const cancel = () => go(hook ? { webhook: hook.id } : {});
    return (
      <>
        {offline}
        <div className="grid gap-1">
          <button className="back" onClick={cancel} type="button">
            <ChevronLeft {...icon} />
            {hook ? hook.host : t("Webhooks")}
          </button>
          <div className="console-head">
            <div>
              <h1 id="page-title">
                {hook ? t("Edit webhook") : t("New webhook")}
              </h1>
              {hook && <p>{environmentOf(hook.environment)}</p>}
            </div>
          </div>
        </div>
        <div className="status-content">
          <HookForm
            hook={hook}
            onCancel={cancel}
            onSave={(environment, events: TaskEvent[]) => {
              if (hook) {
                change(hook.id, () => ({ events }));
                go({ webhook: hook.id }, false);
                setNews("saved");
                return;
              }
              const value = newSecret();
              const id = `new-${Date.now()}`;
              setHooks((current) => [
                ...current,
                {
                  id,
                  host,
                  path: "/rw",
                  environment,
                  events,
                  status: "on",
                  secret: value.slice(-4),
                  oldUntil: null,
                  since: null,
                  tested: false,
                  deliveries: [],
                },
              ]);
              setSecret({ value, hook: id });
              opener.current = "send-test";
              setVisit((current) => current + 1);
              setShowSecret(true);
              go({ webhook: id }, false);
            }}
            url={hook ? urlOf(hook) : `https://${host}/rw`}
          />
        </div>
      </>
    );
  };

  const hookPage = (one: Hook) => {
    const { tone, label } = statusOf(one);
    const paused = one.status === "paused";
    const missed = missedIn(one);
    const waiting = one.deliveries.filter(
      ({ result }) => result === "retrying",
    ).length;
    const eventNames: Record<TaskEvent, string> = {
      "task.succeeded": t("Succeeded"),
      "task.failed": t("Failed"),
      "task.cancelled": t("Canceled"),
    };
    const facts: [string, string, boolean?][] = [
      ...(one.since !== null
        ? ([
            [t("Last response"), "503"],
            paused
              ? [t("Missed deliveries"), number(missed)]
              : [t("Waiting to be sent"), number(waiting)],
            [
              paused ? t("Paused") : t("Failing since"),
              momentOf(one.since, text),
            ],
          ] as [string, string][])
        : missed > 0 && !catching
          ? ([
              [
                t("Missed, not sent"),
                t("{count} deliveries", { count: number(missed) }),
              ],
            ] as [string, string][])
          : []),
      [t("Endpoint"), urlOf(one), true],
      [t("Environment"), environmentOf(one.environment)],
      [t("Sends"), one.events.map((event) => eventNames[event]).join(", ")],
      [t("Signing secret"), t("Ends in {last}", { last: one.secret })],
      [t("Created by"), "Maya Chen"],
    ];
    const main =
      one.deliveries.length === 0 ||
      (one.status !== "on" && !one.tested) ||
      news === "test-failed" ||
      news === "test-silent";
    const off = one.status === "off";
    return (
      <>
        {offline}
        {noticeFor(one)}
        <div className="grid gap-1">
          <button className="back" onClick={() => go({})} type="button">
            <ChevronLeft {...icon} />
            {t("Webhooks")}
          </button>
          <Badge tone={tone}>{label}</Badge>
          <div className="console-head">
            <div>
              <h1 ref={heading} tabIndex={-1}>
                {one.host}
              </h1>
              {note}
            </div>
            {allowed && (
              <div className="console-buttons max-md:flex-col">
                <Button
                  blocked={!online || testing || catching}
                  busy={testing}
                  id="send-test"
                  onClick={() => test(one.id)}
                  size="page"
                  variant={main && !off ? "primary" : "secondary"}
                >
                  {testing
                    ? t("Sending…")
                    : one.deliveries[0]?.event === "test"
                      ? t("Send another test")
                      : t("Send a test")}
                </Button>
                {paused && (
                  <>
                    <Button
                      aria-describedby={one.tested ? undefined : "test-first"}
                      blocked={!online || !one.tested}
                      onClick={() => {
                        turnOn(one.id);
                        heading.current?.focus();
                      }}
                      size="page"
                      variant={one.tested ? "primary" : "secondary"}
                    >
                      {t("Turn on")}
                    </Button>
                    {!one.tested && (
                      <span className="visually-hidden" id="test-first">
                        {t(
                          "Fix the endpoint, send a test, then turn it back on.",
                        )}
                      </span>
                    )}
                  </>
                )}
              </div>
            )}
          </div>
          <p className="visually-hidden" role="status">
            {testing ? t("Sending a test…") : ""}
          </p>
        </div>
        <div className="webhook">
          <Log
            environment={environmentOf(one.environment)}
            hook={one}
            key={one.id}
            testing={testing}
          />
          <div>
            <section aria-labelledby="details" className="console-section">
              <h2 id="details">{t("Details")}</h2>
              <dl className="facts">
                {facts.map(([name, value, code]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd data-code={code || undefined}>{value}</dd>
                  </div>
                ))}
              </dl>
              {allowed && (
                <div className="row-buttons">
                  {missed > 0 && !paused && !catching && news !== "on" && (
                    <Button
                      blocked={!online}
                      onClick={() => {
                        sendMissed(one.id, missed);
                        heading.current?.focus();
                      }}
                      size="page"
                      variant="secondary"
                    >
                      {t("Send all {count}", { count: number(missed) })}
                    </Button>
                  )}
                  <Button
                    blocked={!online}
                    onClick={() => go({ webhook: one.id, edit: "" })}
                    size="page"
                    variant="secondary"
                  >
                    <Pencil {...icon} />
                    {t("Edit")}
                  </Button>
                  <Button
                    blocked={!online}
                    id="rotate"
                    onClick={() => ask(one.id, "rotate", "rotate")}
                    size="page"
                    variant="secondary"
                  >
                    <RefreshCw {...icon} />
                    {t("New secret")}
                  </Button>
                </div>
              )}
            </section>
            {allowed && (
              <section aria-labelledby="stop" className="console-section">
                <div>
                  <h2 id="stop">
                    {paused || off
                      ? t("Delete webhook")
                      : t("Turn off or delete")}
                  </h2>
                  <p className="row-body">
                    {t("Tasks still run either way.")}{" "}
                    {t("Deleting also removes the delivery log.")}
                  </p>
                </div>
                <div className="row-buttons">
                  {!(paused || off) && (
                    <Button
                      blocked={!online}
                      id="turn-off"
                      onClick={() => ask(one.id, "off", "turn-off")}
                      size="page"
                      variant="secondary"
                    >
                      {t("Turn off")}
                    </Button>
                  )}
                  <Button
                    blocked={!online}
                    id="delete"
                    onClick={() => ask(one.id, "delete", "delete")}
                    size="page"
                    variant="secondary"
                  >
                    {t("Delete webhook")}
                  </Button>
                </div>
              </section>
            )}
          </div>
        </div>
      </>
    );
  };

  const about = hooks.find(({ id }) => id === target);
  const close = () => setAsking(null);
  const dialog = { onClose: close, returnTo };
  return (
    <>
      {view === "list" && list()}
      {(view === "new" || view === "edit") && form()}
      {view === "hook" && hook && hookPage(hook)}
      {view === "delivery" && hook && delivery && (
        <DeliveryPage
          delivery={delivery}
          heading={heading}
          hook={hook}
          notice={
            <>
              {offline}
              {deliveryNotice()}
            </>
          }
          onSend={allowed ? () => resend(hook.id, delivery.id) : undefined}
          sending={sending}
        />
      )}
      <Confirm
        {...dialog}
        action={t("Turn off")}
        busyAction={t("Turning off…")}
        description={`${t("We'll stop telling your server about finished tasks.")} ${t("Tasks still run, and you can still get results from the API.")}`}
        failedBody={t("It still works as before.")}
        failedTitle={t("The webhook wasn't turned off")}
        key={`off ${visit}`}
        onDone={() => {
          change(target, () => ({ status: "off", since: null }));
          setNews(null);
          close();
        }}
        open={asking === "off"}
        title={t("Turn off this webhook?")}
      />
      <Confirm
        {...dialog}
        action={t("Stop old secret")}
        busyAction={t("Stopping…")}
        danger
        description={t(
          "If your server still uses it, it will reject our deliveries until you add the new one.",
        )}
        failedBody={t("It still works.")}
        failedTitle={t("The old secret wasn't stopped")}
        key={`stop ${visit}`}
        onDone={() => {
          change(target, () => ({ oldUntil: null }));
          close();
        }}
        open={asking === "stop-old"}
        title={t("Stop the old secret now?")}
      />
      <Confirm
        {...dialog}
        action={t("Delete webhook")}
        busyAction={t("Deleting…")}
        danger
        description={`${t("We'll stop sending to {host} right away.", { host: about?.host ?? "" })} ${t("Its delivery log goes too, and this can't be undone.")}`}
        failedBody={t("It still works as before.")}
        failedTitle={t("The webhook wasn't deleted")}
        key={`delete ${visit}`}
        onDone={() => {
          setRemoved(about?.host ?? "");
          opener.current = "";
          close();
          go({}, false);
          setHooks((current) => current.filter(({ id }) => id !== target));
          setNews("deleted");
        }}
        open={asking === "delete"}
        title={t("Delete this webhook?")}
      >
        {about && (
          <dl className="facts" data-boxed>
            <div>
              <dt>{t("Environment")}</dt>
              <dd>{environmentOf(about.environment)}</dd>
            </div>
            <div>
              <dt>{t("Last delivery")}</dt>
              <dd>
                {about.deliveries.length
                  ? ago(about.deliveries[0].at)
                  : t("Nothing sent yet")}
              </dd>
            </div>
          </dl>
        )}
      </Confirm>
      <RotateDialog
        {...dialog}
        key={`rotate ${visit}`}
        onDone={(keepOld) => {
          const value = newSecret();
          change(target, () => ({
            secret: value.slice(-4),
            oldUntil: keepOld ? Date.now() + DAY : null,
          }));
          setNews(null);
          setSecret({ value, hook: target });
          close();
          setShowSecret(true);
        }}
        open={asking === "rotate"}
      />
      {secret && (
        <SecretDialog
          description={`${t("This is the only time you'll see it.")} ${
            asking === null && about?.id === secret.hook && about.oldUntil
              ? t("Your old secret works until {time}.", {
                  time: later24(about.oldUntil),
                })
              : ""
          }`.trim()}
          key={secret.value}
          onDone={(sendTest) => {
            setShowSecret(false);
            if (sendTest) test(secret.hook);
          }}
          open={showSecret}
          returnTo={returnTo}
          secret={secret.value}
        />
      )}
    </>
  );
}
