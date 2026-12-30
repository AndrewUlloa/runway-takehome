"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import type { ConsoleModel } from "@repo/shared/sim/console/ledger";
import {
  atOnceLimit,
  type Capped,
  cappedOf,
  dailyLimit,
  EXAMPLES,
  type ExampleId,
  isLimitsExample,
  type LimitKind,
  type LimitsExample,
  lastCapAt,
  limitsExample,
  type ModelUse,
  modelUses,
} from "@repo/shared/sim/limits";
import { may, viewerOf, whoMay } from "@repo/shared/sim/organization";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { purchaseLimit, TIERS } from "@repo/shared/sim/tiers";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { ChevronDown, RefreshCw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { plain, type Update } from "../billing/words";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { Meter } from "../Meter";
import { takeFlag, useAccount } from "../use-account";
import { useClock } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { AskDialog, RequestDialog } from "./AskDialog";
import { CapDialog } from "./CapDialog";
import {
  LimitsNotice,
  minutesFor,
  type News,
  type NoticeAction,
} from "./LimitsNotice";
import { TierTable } from "./TierTable";
import { modelName, NEAR, shareOf } from "./words";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
/** The models that the docs and the playground use come first. */
const MAIN: readonly ConsoleModel[] = ["gen4.5", "aleph2", "muse_image"];
const UNUSED: ModelUse = {
  used: 0,
  running: 0,
  waiting: 0,
  frees: null,
  reachedAt: null,
};

export const Limits = localized(function Limits() {
  const { t } = useText();
  const account = useAccount();
  const asked = useQuery().get("example");
  if (!account) return <Loading label={t("Loading your limits")} />;
  if (asked === "error" || isLimitsExample(asked))
    return (
      <>
        <Chooser id={asked} />
        {asked === "error" ? (
          <NotLoaded />
        ) : (
          <InExample account={account} id={asked} key={asked} />
        )}
      </>
    );
  return <LimitsPage state={account} update={updateDemo} />;
});

function Chooser({ id }: { id: ExampleId | "error" }) {
  const { t } = useText();
  const names: Record<ExampleId | "error", string> = {
    near: t("A daily limit is close"),
    reached: t("A daily limit is reached"),
    "project-near": t("A project is close to its cap"),
    "project-reached": t("A project reached its cap"),
    "key-reached": t("A key reached its cap"),
    "tier-5": t("The buying limit is reached"),
    waiting: t("Requests are waiting"),
    busy: t("Runway is busy"),
    approved: t("A higher limit was approved"),
    declined: t("A higher limit was declined"),
    error: t("Limits don't load"),
  };
  return (
    <ExampleChooser<ExampleId | "error" | "own">
      hint={`${t("Nothing you do here changes your own account.")} ${t("The numbers are made up.")}`}
      options={[
        { value: "own", label: t("Your account") },
        ...[...EXAMPLES, "error" as const].map((value) => ({
          value,
          label: names[value],
        })),
      ]}
      value={id}
    />
  );
}

/** Keeps what happens in an example out of the visitor's account. */
function InExample({ account, id }: { account: DemoState; id: ExampleId }) {
  const [example] = useState(() => limitsExample(account, id, Date.now()));
  const [state, setState] = useState(example.state);
  return (
    <LimitsPage
      example={{ ...example, id }}
      state={state}
      update={(change) => setState(change)}
    />
  );
}

function NotLoaded() {
  const { t, to } = useText();
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Limits")}</h1>
          <p>{t("What your account can use, and the caps you set.")}</p>
        </div>
      </div>
      <Message
        actions={
          <>
            <Button
              onClick={() => setQuery({ example: null })}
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
        title={t("We couldn't load your limits")}
      >
        {t("Your limits and caps still apply, and requests are not affected.")}{" "}
        {t(
          "If it happens again, check the status page or contact support with request {id}.",
          { id: "2c8f-5d10" },
        )}
      </Message>
    </>
  );
}

type Opened =
  | { kind: "ask"; about: LimitKind }
  | { kind: "request" }
  | { kind: "cap"; capped: Capped };

function LimitsPage({
  state,
  update,
  example,
}: {
  state: DemoState;
  update: Update;
  example?: LimitsExample & { id: ExampleId };
}) {
  const text = useText();
  const { t, count, number, month, monthDay, clock, list } = text;
  const online = useOnline();
  const clockNow = useClock(10_000);
  // A cap can be a moment newer than the last tick of the clock.
  const now = Math.max(clockNow, lastCapAt(state));
  const query = useQuery();
  const [opened, setOpened] = useState<Opened>({ kind: "ask", about: "daily" });
  const [open, setOpen] = useState(false);
  /** A new number starts the dialog's fields again. */
  const [visit, setVisit] = useState(0);
  const [news, setNews] = useState<News | null>(null);
  const [said, setSaid] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const tiers = useRef<HTMLHeadingElement>(null);
  const opener = useRef<string | null>(null);

  const limit = purchaseLimit(state, now);
  const { tier } = limit;
  const uses = example
    ? new Map([[example.model, example.use]])
    : modelUses(state, now);
  const models = [
    ...MAIN,
    ...[...uses.keys()].filter((one) => !MAIN.includes(one)),
  ];
  const busiest = [...uses].sort(([, a], [, b]) => b.used - a.used)[0]?.[0];
  const model =
    models.find((one) => one === query.get("model")) ??
    example?.model ??
    busiest ??
    MAIN[0];
  const use = uses.get(model) ?? UNUSED;
  const raised = model === example?.model ? example.raised : undefined;
  const daily = (one: ConsoleModel) =>
    (one === example?.model ? example.raised : undefined) ?? dailyLimit(tier);
  const atOnce = atOnceLimit(tier);
  const has = (kind: LimitKind, one: ConsoleModel) =>
    kind === "daily" ? daily(one) : kind === "at-once" ? atOnce : limit.cap;
  const capped = cappedOf(state, now, example?.used);
  const { limitRequest: request } = state;
  const allowed = may(viewerOf(state), "credits");

  const show = (from: string, next: Opened) => {
    opener.current = from;
    setNews(null);
    setOpened(next);
    setVisit((current) => current + 1);
    setOpen(true);
  };
  const done = (what: News) => {
    // The button of a cap stays. Others may be gone, so the heading takes focus.
    opener.current = what.kind === "cap" ? `cap-${what.capped.id}` : null;
    setNews(what);
    setOpen(false);
  };
  const returnTo = () =>
    (opener.current && document.getElementById(opener.current)) ||
    title.current;
  const ask = (about: LimitKind, from = "ask") =>
    show(from, { kind: "ask", about });
  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    if (takeFlag("ask") && allowed) ask("buying");
  }, []);

  const act = (action: NoticeAction) => {
    if (action.kind === "options") {
      tiers.current?.scrollIntoView({ block: "start" });
      tiers.current?.focus({ preventScroll: true });
    } else show("notice-action", action);
  };

  const next = TIERS[tier];
  const full = use.used >= daily(model);
  const waits = use.waiting > 0;
  const spent = limit.cap - limit.left;
  const toneOf = (value: number, max: number) =>
    value >= max
      ? "danger"
      : shareOf(value, max) >= NEAR
        ? "warning"
        : undefined;

  return (
    <>
      <LimitsNotice
        allowed={allowed}
        capped={capped}
        daily={daily}
        example={example?.id}
        limit={limit}
        news={news}
        now={now}
        onAction={act}
        online={online}
        paid={balance(state, now).paid}
        request={request}
        uses={uses}
      />
      <div className="console-head">
        <div>
          <h1 className="outline-none" ref={title} tabIndex={-1}>
            {t("Limits")}
          </h1>
          <p>
            {t("You're on Tier {tier}.", { tier: String(tier) })}{" "}
            {t("All your projects share these limits.")}
          </p>
          {!allowed && (
            <p className="text-secondary">
              {t(
                "You can see limits, but not change them. {people} can.",
                {
                  people: list(
                    whoMay(state, "credits").map(({ name }) => name),
                  ),
                },
              )}
            </p>
          )}
        </div>
        {allowed && (
          <Button
            blocked={!online}
            className="max-md:w-full"
            id="ask"
            onClick={() => ask("daily")}
            size="page"
            variant="secondary"
          >
            {t("Ask for higher limits")}
          </Button>
        )}
      </div>
      <div className="limits-now">
        <Group
          action={
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    aria-label={t("Change model, {model}", {
                      model: modelName(model),
                    })}
                    blocked={!online}
                    size="page"
                    variant="secondary"
                  />
                }
              >
                {t("Change model")}
                <ChevronDown {...icon} />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuRadioGroup<ConsoleModel>
                  closes
                  label={t("Model")}
                  onChange={(value) => {
                    setQuery({ model: value });
                    setSaid(t("Showing {model}", { model: modelName(value) }));
                  }}
                  options={models.map((value) => ({
                    value,
                    label: modelName(value),
                  }))}
                  value={model}
                />
              </DropdownMenuContent>
            </DropdownMenu>
          }
          id="model"
          note={t("Each model has its own limits.")}
          title={modelName(model)}
        >
          <Meter
            label={t("Requests, last 24 hours")}
            max={daily(model)}
            text={t("{used} of {cap}", {
              used: number(use.used),
              cap: number(daily(model)),
            })}
            tone={toneOf(use.used, daily(model))}
            value={use.used}
          >
            {raised
              ? t("Raised today at your request")
              : full && use.frees
                ? count(
                    use.frees.count,
                    "{count} frees up at {time}",
                    "{count} free up at {time}",
                    { time: clock(use.frees.at) },
                  )
                : t("Each request stops counting after 24 hours")}
          </Meter>
          <Meter
            label={t("Running at once")}
            max={atOnce}
            text={t("{used} of {cap}", {
              used: number(use.running),
              cap: number(atOnce),
            })}
            tone={waits && use.running >= atOnce ? "warning" : undefined}
            value={use.running}
          >
            {!waits
              ? t("Extra requests wait. They don't fail")
              : use.running < atOnce
                ? t("{waiting} waiting for Runway", {
                    waiting: number(use.waiting),
                  })
                : count(
                    minutesFor(use.waiting, atOnce),
                    "{waiting} waiting, about {count} minute",
                    "{waiting} waiting, about {count} minutes",
                    { waiting: number(use.waiting) },
                  )}
          </Meter>
        </Group>
        <Group
          id="buying"
          note={t("Your tier sets how much you can buy.")}
          title={t("Buying credits")}
        >
          <Meter
            label={t("Bought in the last 30 days")}
            max={limit.cap}
            text={t("{used} of {cap}", {
              used: plain(spent, text),
              cap: plain(limit.cap, text),
            })}
            tone={spent >= limit.cap * NEAR ? "warning" : undefined}
            value={spent}
          >
            {limit.next
              ? t("{amount} frees up on {date}", {
                  amount: plain(limit.next.dollars, text),
                  date: monthDay(limit.next.at),
                })
              : t("Each payment stops counting after 30 days")}
          </Meter>
          {next ? (
            <Meter
              label={t("Progress to Tier {tier}", { tier: String(next.tier) })}
              max={next.from}
              text={t("{used} of {cap} bought", {
                used: plain(limit.total, text),
                cap: plain(next.from, text),
              })}
              value={limit.total}
            >
              {t("Buy {amount} more and it applies right away", {
                amount: plain(next.from - limit.total, text),
              })}
            </Meter>
          ) : (
            <Meter
              label={t("Tier")}
              max={tier}
              text={t("Tier {tier}, the highest", { tier: String(tier) })}
              value={tier}
            >
              {t("Ask us if you need more than this")}
            </Meter>
          )}
        </Group>
      </div>
      <section aria-labelledby="caps" className="console-section">
        <div className="limits-title">
          <h2 id="caps">{t("Caps you set")}</h2>
          <p className="row-body">
            {t("Credits used in {month}.", { month: month(now) })}{" "}
            {t("Caps start again on {date}.", {
              date: monthDay(capped[0].use.resetsAt),
            })}
          </p>
        </div>
        <ul className="console-rows cap-rows">
          {capped.map((item) => {
            const { id, keyId, name, project } = item;
            const { cap, used, stoppedAt } = item.use;
            const reached = cap !== null && stoppedAt !== null;
            return (
              <li key={id}>
                <div>
                  <p className="font-medium">{name}</p>
                  <p className="row-body">
                    {keyId ? t("Key in {project}", { project }) : t("Project")}
                  </p>
                </div>
                {cap === null ? (
                  <div>
                    <p>{t("No cap")}</p>
                    <p className="row-body">
                      {t("{used} used", { used: number(used) })}
                    </p>
                  </div>
                ) : (
                  <Meter
                    label={
                      reached
                        ? t("Cap reached")
                        : t("{share} used", {
                            share: text.percent(shareOf(used, cap), 0),
                          })
                    }
                    max={cap}
                    text={t("{used} of {cap}", {
                      used: number(used),
                      cap: number(cap),
                    })}
                    tone={reached ? "danger" : toneOf(used, cap)}
                    value={used}
                  />
                )}
                {allowed && (
                  <Button
                    aria-label={
                      cap === null
                        ? t("Set cap, {name}", { name })
                        : t("Change cap, {name}", { name })
                    }
                    blocked={!online}
                    id={`cap-${id}`}
                    onClick={() =>
                      show(`cap-${id}`, { kind: "cap", capped: item })
                    }
                    size="page"
                    variant="secondary"
                  >
                    {cap === null ? t("Set cap") : t("Change cap")}
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <TierTable heading={tiers} mine={tier} />
      {!example && (
        <p className="text-text-secondary">
          {t("Limits and caps can also be reached.")}{" "}
          <a
            href="?example=near"
            onClick={(event) => {
              event.preventDefault();
              setQuery({ example: "near", model: null }, true);
              document.getElementById("main")?.scrollTo(0, 0);
              window.scrollTo(0, 0);
            }}
          >
            {t("See what happens then")}
          </a>
          .
        </p>
      )}
      <p className="visually-hidden" role="status">
        {said}
      </p>
      {opened.kind === "ask" && (
        <AskDialog
          has={has}
          key={visit}
          models={models}
          onClose={() => setOpen(false)}
          onSent={() => done({ kind: "sent" })}
          open={open}
          returnTo={returnTo}
          start={{ kind: opened.about, model }}
          tier={tier}
          update={update}
          waiting={request}
        />
      )}
      {opened.kind === "request" && request && (
        <RequestDialog
          has={has(request.kind, request.model)}
          key={visit}
          onClose={() => setOpen(false)}
          onWithdrawn={() => done({ kind: "withdrawn" })}
          open={open}
          request={request}
          returnTo={returnTo}
          update={update}
        />
      )}
      {opened.kind === "cap" && (
        <CapDialog
          capped={opened.capped}
          key={visit}
          now={now}
          onClose={() => setOpen(false)}
          onDone={done}
          open={open}
          returnTo={returnTo}
          update={update}
        />
      )}
    </>
  );
}

const Group = ({
  id,
  title,
  note,
  action,
  children,
}: {
  id: string;
  title: string;
  note: string;
  action?: ReactNode;
  children: ReactNode;
}) => (
  <section aria-labelledby={id} className="limits-group">
    <div>
      <div className="limits-title">
        <h2 id={id}>{title}</h2>
        <p className="row-body">{note}</p>
      </div>
      {action}
    </div>
    {children}
  </section>
);
