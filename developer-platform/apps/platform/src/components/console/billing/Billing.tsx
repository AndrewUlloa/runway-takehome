"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import {
  autobillingStatus,
  type BillingExample,
  billingExample,
  CARDS,
  cardOf,
  EXAMPLES,
  isBillingExample,
} from "@repo/shared/sim/billing";
import { monthOf, requestsOf } from "@repo/shared/sim/console/ledger";
import { loadSample } from "@repo/shared/sim/console/load-sample";
import { paceOf } from "@repo/shared/sim/console/usage";
import { DAY_MS } from "@repo/shared/sim/keys";
import { may, viewerOf, whoMay } from "@repo/shared/sim/organization";
import { projectsOf } from "@repo/shared/sim/projects";
import { balance, type DemoState } from "@repo/shared/sim/store";
import { paymentsOf, purchaseLimit } from "@repo/shared/sim/tiers";
import { updateDemo } from "@repo/shared/sim/use-demo";
import { Badge, type Tone } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Plus, RefreshCw } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { Loading, Message } from "../Message";
import { Meter } from "../Meter";
import { Stat } from "../Stat";
import { takeFlag, useAccount } from "../use-account";
import { useClock } from "../use-console";
import { setQuery, useQuery } from "../use-query";
import { useAddCredits } from "./AddCredits";
import { AutobillingDialog } from "./AutobillingDialog";
import {
  BillingNotice,
  type News,
  type NoticeAction,
  needsAction,
} from "./BillingNotice";
import { History } from "./History";
import { PayDialog } from "./PayDialog";
import { type ReceiptStep, ReceiptsDialog } from "./Receipts";
import { cardName, lasts, plain, RECEIPTS_TO, type Update } from "./words";

const DAYS_ASKED = 7;
const CHARGES = 5;
const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

type Example = BillingExample | "error";

export const Billing = localized(function Billing() {
  const { t } = useText();
  const account = useAccount();
  const asked = useQuery().get("example");
  if (!account)
    return <Loading label={t("Loading your balance and payments")} />;
  if (asked === "error" || isBillingExample(asked))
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
  return <BillingPage state={account} update={updateDemo} />;
});

function Chooser({ id }: { id: Example }) {
  const { t } = useText();
  const names: Record<Example, string> = {
    failed: t("A payment failed"),
    second: t("It failed a second time"),
    stopped: t("Autobilling stopped"),
    expired: t("The card has expired"),
    month: t("The monthly limit is reached"),
    tier: t("The buying limit is reached"),
    returned: t("Credits were returned"),
    error: t("Billing doesn't load"),
  };
  return (
    <ExampleChooser<Example | "own">
      hint={`${t("Nothing you do here changes your own account.")} ${t("The payments are made up.")}`}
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
function InExample({
  account,
  id,
}: {
  account: DemoState;
  id: BillingExample;
}) {
  const [state, setState] = useState(() => {
    const now = Date.now();
    return billingExample(loadSample(account, now), id, now);
  });
  return (
    <BillingPage
      example={id}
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
          <h1>{t("Billing")}</h1>
          <p>{t("All your projects share these credits.")}</p>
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
            <ButtonLink href={to(ROUTES.support)} size="lg" variant="ghost">
              {t("Contact support")}
            </ButtonLink>
          </>
        }
        title={t("We couldn't load your billing")}
      >
        {t("Your credits and your requests are not affected.")}{" "}
        {t("If it happens again, contact support with request {id}.", {
          id: "7e20-91ac",
        })}
      </Message>
    </>
  );
}

type Opened =
  | { kind: "autobilling" }
  | { kind: "pay"; adding: boolean }
  | { kind: "change-card" }
  | { kind: "receipts"; step: ReceiptStep };

function BillingPage({
  state,
  update,
  example,
}: {
  state: DemoState;
  update: Update;
  example?: BillingExample;
}) {
  const text = useText();
  const { t, to, number, monthDay, sinceDay, list } = text;
  const allowed = may(viewerOf(state), "credits");
  const online = useOnline();
  const clock = useClock(10_000);
  // A payment can be a moment newer than the last tick of the clock.
  const payments = paymentsOf(state);
  const now = Math.max(clock, payments[0]?.at ?? 0);
  const [opened, setOpened] = useState<Opened>({ kind: "autobilling" });
  const [open, setOpen] = useState(false);
  /** A new number starts the dialog's fields again. */
  const [visit, setVisit] = useState(0);
  const [news, setNews] = useState<News | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<string | null>(null);

  const add = useAddCredits({
    state,
    update,
    onLate: (credits) => setNews({ kind: "late", credits }),
  });
  const addCredits = () => {
    setNews(null);
    add.open();
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: only on arrival
  useEffect(() => {
    if (takeFlag("add") && allowed) add.open();
  }, []);

  const { paid } = balance(state, now);
  const perDay = Math.round(paceOf(state, paid, now).perDay);
  const limit = purchaseLimit(state, now);
  const status = autobillingStatus(state, now);
  const { autobilling, question } = state.billing;
  const card = cardOf(state);
  const expired = example === "expired" && card === "4242";
  const trouble = status === "retrying" || status === "stopped";

  const show = (from: string, next: Opened) => {
    opener.current = from;
    setOpened(next);
    setVisit((current) => current + 1);
    setOpen(true);
  };
  /** The button's own label may have changed, so the heading takes focus. */
  const done = (what: News) => {
    opener.current = null;
    setNews(what);
    setOpen(false);
  };
  const returnTo = () =>
    (opener.current && document.getElementById(opener.current)) ||
    title.current;

  const act = (action: NoticeAction) => {
    const from = `notice-${action}`;
    if (action === "case") {
      if (question)
        show(from, { kind: "receipts", step: { kind: "case", question } });
    } else if (action === "set-up") show(from, { kind: "autobilling" });
    else show(from, { kind: "pay", adding: action === "card" });
  };

  const [tone, badge]: [Tone, string] = {
    off: ["neutral", t("Off")] as const,
    on: ["success", t("On")] as const,
    retrying: [
      "warning",
      t("Trying again {when}", {
        when: sinceDay((state.billing.tries.at(-1)?.at ?? now) + DAY_MS),
      }),
    ] as const,
    stopped: ["danger", t("Stopped")] as const,
    month: [
      "warning",
      t("Waiting for {date}", { date: monthDay(monthOf(now, 1)) }),
    ] as const,
    tier: ["warning", t("Waiting")] as const,
  }[status] as [Tone, string];

  const setting = (
    id: string,
    name: string,
    body: string,
    action?: { label: string; more: string; open: Opened },
    status?: ReactNode,
  ) => (
    <li>
      <div>
        <div className="row-title">
          <p className="font-medium">{name}</p>
          {status}
        </div>
        <p className="row-body">{body}</p>
      </div>
      {action && allowed && (
        <Button
          aria-label={action.more}
          blocked={!online}
          id={id}
          onClick={() => show(id, action.open)}
          size="page"
          variant="secondary"
        >
          {action.label}
        </Button>
      )}
    </li>
  );

  /** Only read when someone questions a charge. */
  const charges =
    open && opened.kind === "receipts"
      ? projectsOf(state)
          .flatMap(({ id }) => requestsOf(state, id, now, DAYS_ASKED))
          .filter(
            ({ charged, trial, status: at }) =>
              charged > 0 && !trial && at !== "running" && at !== "queued",
          )
          .sort((a, b) => b.sentAt - a.sentAt)
      : [];
  // One that failed is the most likely to be asked about.
  const failed = charges.find(({ outcome }) => outcome !== "succeeded");
  const asked = failed
    ? [failed, ...charges.filter((one) => one !== failed).slice(0, CHARGES - 1)]
    : charges.slice(0, CHARGES);

  return (
    <>
      <BillingNotice
        allowed={allowed}
        expired={expired}
        news={news}
        now={now}
        onAction={act}
        online={online}
        paid={paid}
        perDay={perDay}
        state={state}
      />
      <div className="console-head">
        <div>
          <h1 className="outline-none" ref={title} tabIndex={-1}>
            {t("Billing")}
          </h1>
          <p>{t("All your projects share these credits.")}</p>
          {!allowed && (
            <p className="text-secondary">
              {t(
                "You can see billing, but not change it. {people} can add credits.",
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
            id="add-credits"
            onClick={addCredits}
            size="page"
            variant={
              needsAction(state, now) && !news && online
                ? "secondary"
                : "primary"
            }
          >
            <Plus {...icon} />
            {t("Add credits")}
          </Button>
        )}
      </div>
      <div className="contract-summary">
        <div className="billing-balance">
          <Stat
            label={t("Credits left")}
            large
            note={
              paid === 0
                ? t("Requests need credits to run")
                : lasts(paid, perDay, text) ||
                  t("A 5-second video with Gen-4.5 uses 60")
            }
            value={number(paid)}
          />
          <Meter
            label={t("Bought in the last 30 days")}
            max={limit.cap}
            text={t("{used} of {cap}", {
              used: plain(limit.cap - limit.left, text),
              cap: plain(limit.cap, text),
            })}
            tone={limit.left < limit.cap * 0.1 ? "warning" : undefined}
            value={limit.cap - limit.left}
          >
            {t("Your Tier {tier} limit.", { tier: String(limit.tier) })}{" "}
            {limit.next &&
              t("{amount} frees up on {date}.", {
                amount: plain(limit.next.dollars, text),
                date: monthDay(limit.next.at),
              })}
          </Meter>
        </div>
        <ul className="console-rows billing-settings">
          {setting(
            "set-autobilling",
            t("Autobilling"),
            autobilling
              ? t(
                  "Adds {amount} when below {count} credits, up to {limit} a month",
                  {
                    amount: plain(autobilling.add, text),
                    count: number(autobilling.below),
                    limit: plain(autobilling.monthly, text),
                  },
                )
              : t("Add credits before you run out"),
            {
              label: autobilling ? t("Change") : t("Set up"),
              more: autobilling
                ? t("Change autobilling")
                : t("Set up autobilling"),
              open: { kind: "autobilling" },
            },
            <Badge plain tone={tone}>
              {badge}
            </Badge>,
          )}
          {setting(
            "set-card",
            t("Card"),
            card
              ? expired
                ? t("{card}, expired", { card: cardName(card, text) })
                : t("{card}, expires {date}", {
                    card: cardName(card, text),
                    date: CARDS[card].expires,
                  })
              : t("You add one with your first purchase"),
            card
              ? {
                  label: trouble ? t("Update") : t("Change"),
                  more: trouble ? t("Update card") : t("Change card"),
                  open: trouble
                    ? { kind: "pay", adding: expired }
                    : { kind: "change-card" },
                }
              : undefined,
          )}
          {setting("set-receipts", t("Receipts and tax"), RECEIPTS_TO, {
            label: t("Change"),
            more: t("Change receipts and tax"),
            open: { kind: "receipts", step: { kind: "tax" } },
          })}
          {allowed && (
            <li>
              <div>
                <p className="font-medium">{t("Gifts and rewards")}</p>
                <p className="row-body">
                  {t("Give credits to someone new, or see what you've earned")}
                </p>
              </div>
              <ButtonLink
                aria-label={t("Open gifts and rewards")}
                blocked={!online}
                href={to(ROUTES.gifts)}
                size="page"
                variant="secondary"
              >
                {t("Open")}
              </ButtonLink>
            </li>
          )}
        </ul>
      </div>
      <History
        onQuestion={
          allowed
            ? () =>
                show("question", {
                  kind: "receipts",
                  step: { kind: "question" },
                })
            : undefined
        }
        onReceipt={(payment, from) =>
          show(from, { kind: "receipts", step: { kind: "receipt", payment } })
        }
        online={online}
        state={state}
      />
      {!example && (
        <p className="text-text-secondary">
          {t("Some organizations pay by contract.")}{" "}
          <a href={to(ROUTES.contract)}>{t("See an example")}</a>,{" "}
          <a href={to(ROUTES.enterprise)}>{t("or ask about Enterprise")}</a>.{" "}
          {t("Payments can also fail.")}{" "}
          <a
            href="?example=failed"
            onClick={(event) => {
              event.preventDefault();
              setQuery({ example: "failed" }, true);
              document.getElementById("main")?.scrollTo(0, 0);
              window.scrollTo(0, 0);
            }}
          >
            {t("See what happens then")}
          </a>
          .
        </p>
      )}
      {add.dialog}
      {opened.kind === "autobilling" && (
        <AutobillingDialog
          key={visit}
          now={now}
          onClose={() => setOpen(false)}
          onDone={done}
          open={open}
          perDay={perDay}
          returnTo={returnTo}
          state={state}
          update={update}
        />
      )}
      {(opened.kind === "pay" || opened.kind === "change-card") && (
        <PayDialog
          adding={opened.kind === "pay" && opened.adding}
          key={visit}
          now={now}
          onClose={() => setOpen(false)}
          onDone={done}
          open={open}
          restart={opened.kind === "pay" ? autobilling : null}
          returnTo={returnTo}
          state={state}
          update={update}
        />
      )}
      {opened.kind === "receipts" && (
        <ReceiptsDialog
          key={visit}
          onClose={() => setOpen(false)}
          onDone={(kind) => done({ kind })}
          open={open}
          payments={payments.slice(0, CHARGES)}
          requests={asked}
          returnTo={returnTo}
          state={state}
          step={opened.step}
          update={update}
        />
      )}
    </>
  );
}
