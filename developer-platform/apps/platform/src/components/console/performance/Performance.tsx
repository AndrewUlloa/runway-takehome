"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
  PLAYGROUND,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import {
  crowdedBy,
  DAYS_FOR,
  EXAMPLES,
  type ExampleId,
  FEWEST_FOR_CHART,
  FEWEST_FOR_TYPICAL,
  figuresOf,
  isPerformanceExample,
  isSlow,
  performanceExample,
  SLOW_FOR,
  SPANS,
  type Span,
  slicesOf,
  startOf,
  usualOf,
} from "@repo/shared/sim/console/performance";
import { matching } from "@repo/shared/sim/console/usage";
import { atOnceLimit } from "@repo/shared/sim/limits";
import { currentProject, keysOf } from "@repo/shared/sim/projects";
import { environmentName } from "@repo/shared/sim/settings";
import { purchaseLimit } from "@repo/shared/sim/tiers";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  ChartColumn,
  ChevronLeft,
  Pause,
  Play,
  RefreshCw,
  Table2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ExampleChooser } from "../ExampleChooser";
import { ALL, EnvironmentFilter, Filter, KeyFilter } from "../Filter";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { SampleButton } from "../SampleButton";
import { Stat } from "../Stat";
import {
  type Console,
  keyName,
  useClock,
  useConsole,
  useStill,
} from "../use-console";
import { setQuery, useEnvironment, useQuery } from "../use-query";
import { Charts, Section } from "./Charts";
import { Queue } from "./Queue";
import { EachRequest, KeyTable, successOf, TimeTable } from "./Tables";
import { moment, spanName } from "./words";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
/** The models that the docs and the playground use come first. */
const MAIN: readonly ConsoleModel[] = ["gen4.5", "aleph2", "muse_image"];
const LIVE_MS = 5000;
const STILL_MS = 60_000;

export const Performance = localized(function Performance() {
  const { t } = useText();
  const view = useConsole();
  const asked = useQuery().get("example");
  if (!view) return <Loading label={t("Loading performance")} />;
  if (asked === "error" || isPerformanceExample(asked))
    return (
      <>
        <Chooser id={asked} />
        {asked === "error" ? (
          <NotLoaded />
        ) : (
          <InExample id={asked} key={asked} {...view} />
        )}
      </>
    );
  return <PerformancePage key={view.project.id} {...view} />;
});

function Chooser({ id }: { id: ExampleId | "error" }) {
  const { t } = useText();
  const names: Record<ExampleId | "error", string> = {
    queue: t("Requests are waiting"),
    incident: t("Runway is slow"),
    error: t("Performance doesn't load"),
  };
  return (
    <ExampleChooser<ExampleId | "error" | "own">
      hint={t("The numbers are made up.")}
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

type Example = ReturnType<typeof performanceExample> & {
  id: ExampleId;
  at: number;
};

function InExample({ state, id }: Console & { id: ExampleId }) {
  const [example] = useState<Example>(() => {
    const at = Date.now();
    return { ...performanceExample(state, id, at), id, at };
  });
  return (
    <PerformancePage
      example={example}
      keys={keysOf(example.state, example.projectId)}
      project={currentProject(example.state)}
      state={example.state}
    />
  );
}

function NotLoaded() {
  const { t, to } = useText();
  return (
    <>
      <div className="console-head">
        <div>
          <h1>{t("Performance")}</h1>
          <p>{t("How long requests take, and why.")}</p>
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
        title={t("We couldn't load performance")}
      >
        {t("Your requests are not affected.")}{" "}
        {t(
          "If it happens again, check the status page or contact support with request {id}.",
          { id: "9a3e-60b7" },
        )}
      </Message>
    </>
  );
}

function PerformancePage({
  state,
  project,
  keys,
  example,
}: Console & { example?: Example }) {
  const text = useText();
  const { t, to, clock, count, seconds } = text;
  const online = useOnline();
  const still = useStill();
  const query = useQuery();
  const environment = useEnvironment();
  const [table, setTable] = useState(false);
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const clockNow = useClock(still || table ? STILL_MS : LIVE_MS);
  const now = pausedAt ?? Math.max(clockNow, example?.at ?? 0);

  const span =
    SPANS.find((one) => one === query.get("dates")) ??
    (example ? "hour" : "day");
  const all = useMemo(() => {
    const list = requestsOf(state, project.id, now, DAYS_FOR[span]);
    return example ? example.change(list, now) : list;
  }, [state, project.id, now, span, example]);
  const used = new Set(all.map((request) => request.model));
  const models = [...MAIN, ...[...used].filter((one) => !MAIN.includes(one))];
  const model = models.find((one) => one === query.get("model")) ?? MAIN[0];
  const keyId = [...keys.map(({ id }) => id), PLAYGROUND].find(
    (id) => id === query.get("key"),
  );
  const key = keys.find(({ id }) => id === keyId);
  const name = keyId && keyName(keyId, keys, text);

  const filters = {
    model,
    keyId,
    environment: keyId ? undefined : environment,
  };
  const requests = matching(all, filters, keys);
  const from = startOf(span, now);
  const shown = requests.filter(({ sentAt }) => sentAt >= from);
  const figures = figuresOf(shown);
  const { typical, slowest, finished } = figures;
  const usual = usualOf(requests, span, now);
  const slow = isSlow(typical, usual);
  const { tier } = purchaseLimit(state, now);
  const limit = atOnceLimit(tier);
  const crowd = crowdedBy(matching(all, { model }, keys), limit, now);
  const few = finished < FEWEST_FOR_CHART;
  const slices = few ? [] : slicesOf(requests, span, now);

  const title = useRef<HTMLHeadingElement>(null);
  const shownKey = useRef(keyId);
  useEffect(() => {
    if (shownKey.current !== keyId) title.current?.focus();
    shownKey.current = keyId;
  }, [keyId]);

  if (all.length === 0 && state.runs.length === 0 && !state.sample)
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("Performance")}</h1>
          </div>
        </div>
        <Message
          actions={
            <>
              <ButtonLink
                href={`${to(ROUTES.quickstart)}#send-a-prompt`}
                size="lg"
                variant="primary"
              >
                {t("Open the quickstart")}
              </ButtonLink>
              <SampleButton state={state} />
            </>
          }
          title={t("No requests yet")}
        >
          {t("Send a request with one of your keys.")}{" "}
          {t("Its time shows up here when it finishes.")}
        </Message>
      </>
    );

  const freshness = pausedAt
    ? t("Paused at {time}", { time: clock(pausedAt) })
    : !online
      ? t("Stopped at {time}", { time: clock(now) })
      : still || table
        ? t("Updates once a minute")
        : t("Live");
  const chosen = CONSOLE_MODELS[model].name;
  const others = MAIN.filter((one) => one !== "gen4.5").map(
    (one) => CONSOLE_MODELS[one].name,
  );
  const when = slowest && moment(slowest.sentAt, now, text);
  /** The next longer time, for when this one has too few requests. */
  const longer = SPANS[SPANS.indexOf(span) + 1];
  const setSpan = (next: Span) =>
    setQuery({ dates: next === (example ? "hour" : "day") ? null : next });

  return (
    <>
      {!online && (
        <Notice id={OFFLINE_ID} title={t("You're offline")} tone="warning">
          {t("These times stopped at {time}.", { time: clock(now) })}{" "}
          {t("They catch up when you're connected again.")}
        </Notice>
      )}
      <div className="console-head">
        <div>
          {keyId && (
            <button
              className="back"
              onClick={() => setQuery({ key: null }, true)}
              type="button"
            >
              <ChevronLeft {...icon} />
              {t("Performance")}
            </button>
          )}
          <h1 ref={title} tabIndex={-1}>
            {name ?? t("Performance")}
          </h1>
          <p>
            {key &&
              `${t("{environment} key.", { environment: environmentName(state, project.id, key.environment, t) })} `}
            {keyId
              ? t("How long its requests take, and why.")
              : t("How long requests take, and why.")}
          </p>
        </div>
        {!few && (
          <div className="console-buttons">
            <Button
              blocked={!online}
              onClick={() => setPausedAt(pausedAt ? null : Date.now())}
              size="page"
              variant="secondary"
            >
              {pausedAt ? <Play {...icon} /> : <Pause {...icon} />}
              {pausedAt ? t("Resume") : t("Pause")}
            </Button>
            <Button
              onClick={() => setTable(!table)}
              size="page"
              variant="secondary"
            >
              {table ? <ChartColumn {...icon} /> : <Table2 {...icon} />}
              {table ? t("View charts") : t("View as table")}
            </Button>
          </div>
        )}
      </div>
      <p className="visually-hidden" role="status">
        {pausedAt ? t("Updates paused") : ""}
      </p>
      <div className="console-stack">
        <fieldset className="filters items-center">
          <legend className="visually-hidden">{t("Filters")}</legend>
          <Filter<Span>
            disabled={!online}
            label={t("Dates")}
            onChange={setSpan}
            options={SPANS.map((value) => ({
              value,
              label: spanName(value, text),
            }))}
            value={span}
          />
          {!keyId && (
            <span className="md:hidden">
              <EnvironmentFilter disabled={!online} />
            </span>
          )}
          <Filter<ConsoleModel>
            disabled={!online}
            label={t("Model")}
            onChange={(next) =>
              setQuery({ model: next === MAIN[0] ? null : next })
            }
            options={models.map((value) => ({
              value,
              label: CONSOLE_MODELS[value].name,
            }))}
            value={model}
          />
          <KeyFilter
            disabled={!online}
            keys={keys}
            onChange={(next) =>
              setQuery({ key: next === ALL ? null : next }, true)
            }
            playground={all.some((request) => request.keyId === PLAYGROUND)}
            value={keyId ?? ALL}
          />
          <span className="freshness">{freshness}</span>
        </fieldset>
        {crowd ? (
          <Notice
            action={
              <ButtonLink
                href={`${to(ROUTES.limits)}?model=${model}`}
                size="page"
                variant="secondary"
              >
                {t("See options")}
              </ButtonLink>
            }
            title={t(
              "Requests are waiting because you're running {limit} at once",
              {
                limit: String(limit),
              },
            )}
            tone="warning"
          >
            {t(
              "{key} sends {model} requests faster than {limit} can run. They will all finish. Spread them out, or raise your limit.",
              {
                key: keyName(crowd, keys, text),
                model: chosen,
                limit: String(limit),
              },
            )}
          </Notice>
        ) : (
          example?.id === "incident" &&
          model === "gen4.5" && (
            <Notice
              action={
                <ButtonLink
                  href={to(ROUTES.status)}
                  size="page"
                  variant="secondary"
                >
                  {t("View status")}
                </ButtonLink>
              }
              title={t("It's Runway, not your app")}
              tone="warning"
            >
              {t(
                "{model} has taken about twice as long since {time}. We're working on it. {others} are normal.",
                {
                  model: chosen,
                  time: clock(example.at - SLOW_FOR),
                  others: text.list(others),
                },
              )}
            </Notice>
          )
        )}
        <div className="performance">
          {finished >= FEWEST_FOR_TYPICAL && (
            <div className="performance-stats">
              <Stat
                label={t("Typical time to result")}
                note={
                  usual === null || typical === null
                    ? undefined
                    : seconds(usual) !== seconds(typical)
                      ? t("Usually {time}", { time: seconds(usual) })
                      : span === "month"
                        ? t("Same as the 30 days before")
                        : t("Same as last week")
                }
                tone={slow ? "warning" : undefined}
                value={typical === null ? t("Too few") : seconds(typical)}
              />
              <Stat
                label={t("Slowest")}
                note={
                  slowest &&
                  (keyId
                    ? when
                    : `${keyName(slowest.keyId, keys, text)}. ${when}`)
                }
                value={slowest ? seconds(slowest.tookMs) : t("None")}
              />
              <Stat
                label={t("Successful")}
                note={t("Refused prompts aren't counted")}
                value={successOf(figures, text)}
              />
            </div>
          )}
          {keyId && !few && (
            <Queue
              key={`${keyId} ${model}`}
              now={now}
              requests={requests}
              still={still}
              stoppedAt={pausedAt ?? (online ? null : now)}
              table={table}
            />
          )}
          {finished === 0 ? (
            <Message
              actions={
                <Buttons
                  keyId={keyId}
                  longer={longer}
                  model={model}
                  onSpan={setSpan}
                />
              }
              title={t("No finished requests")}
            >
              {t("No {model} request finished in this time.", {
                model: chosen,
              })}{" "}
              {t("Choose a longer time, another model or another key.")}
            </Message>
          ) : few ? (
            <EachRequest
              linked={!example}
              model={model}
              now={now}
              requests={shown}
              title={
                span === "hour"
                  ? count(
                      finished,
                      "{count} request in the last hour",
                      "{count} requests in the last hour",
                    )
                  : t("Each request")
              }
            >
              <Buttons
                keyId={keyId}
                longer={longer}
                model={model}
                onSpan={setSpan}
              />
            </EachRequest>
          ) : table ? (
            <Section title={t("Seconds per request")}>
              <TimeTable model={model} now={now} slices={slices} span={span} />
            </Section>
          ) : (
            <>
              <Charts
                limit={limit}
                live={online && !pausedAt && !still}
                model={model}
                now={now}
                one={Boolean(keyId)}
                slices={slices}
                span={span}
                tier={tier}
              />
              {!keyId && <KeyTable keys={keys} requests={shown} />}
            </>
          )}
        </div>
      </div>
      {!example && (
        <p className="demo-note">
          {t("Requests can also be slow.")}{" "}
          <a
            href="?example=queue"
            onClick={(event) => {
              event.preventDefault();
              setQuery(
                {
                  example: "queue",
                  dates: null,
                  environment: null,
                  key: null,
                  model: null,
                },
                true,
              );
              document.getElementById("main")?.scrollTo(0, 0);
              window.scrollTo(0, 0);
            }}
          >
            {t("See what happens then")}
          </a>
          .
        </p>
      )}
    </>
  );
}

/** Ways to see more, when a time has only a few requests. */
function Buttons({
  longer,
  model,
  keyId,
  onSpan,
}: {
  longer?: Span;
  model: ConsoleModel;
  keyId?: string;
  onSpan: (span: Span) => void;
}) {
  const { t, to } = useText();
  const online = useOnline();
  const names: Partial<Record<Span, string>> = {
    day: t("Show the last 24 hours"),
    week: t("Show the last 7 days"),
    month: t("Show the last 30 days"),
  };
  return (
    <>
      {longer && (
        <Button
          blocked={!online}
          className="max-md:w-full"
          onClick={() => onSpan(longer)}
          size="page"
          variant="secondary"
        >
          {names[longer]}
        </Button>
      )}
      <ButtonLink
        className="max-md:w-full"
        href={`${to(ROUTES.requests)}?model=${model}${keyId ? `&key=${keyId}` : ""}`}
        size="page"
        variant="ghost"
      >
        {t("Open Requests")}
      </ButtonLink>
    </>
  );
}
