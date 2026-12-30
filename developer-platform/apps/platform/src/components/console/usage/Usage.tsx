"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, type Text, useText } from "@repo/shared/content/text";
import { OFFLINE_ID } from "@repo/shared/lib/use-online";
import { cn } from "@repo/shared/lib/utils";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
  lastUpdate,
  PLAYGROUND,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import {
  change,
  daysIn,
  type Total,
  type Usage as UsageData,
  usageOf,
} from "@repo/shared/sim/console/usage";
import { environmentName } from "@repo/shared/sim/settings";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  ChartColumn,
  ChevronDown,
  ChevronLeft,
  Download,
  Table2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ALL, EnvironmentFilter, Filter, KeyFilter } from "../Filter";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { SampleButton } from "../SampleButton";
import { Stat } from "../Stat";
import type { Series } from "../UsageChart";
import { UsageChart } from "../UsageChart";
import { type Console, keyName, useClock, useConsole } from "../use-console";
import { setQuery, useEnvironment, useQuery } from "../use-query";
import { CustomDates } from "./CustomDates";
import { download, usageCsv } from "./csv";
import {
  DEFAULT_DATES,
  namesOf,
  PRESETS,
  rangeOf,
  readDates,
  writeDates,
} from "./dates";
import { modelSeries, seriesOf } from "./series";

const CUSTOM = "custom";
const SHORT_LIST = 7;

export const Usage = localized(function Usage() {
  const { t } = useText();
  const view = useConsole();
  return view ? (
    <UsagePage key={view.project.id} {...view} />
  ) : (
    <Loading label={t("Loading usage")} />
  );
});

function UsagePage(view: Console) {
  const { state, project, keys } = view;
  const text = useText();
  const { t, to, clock, credits, dollars, number, count } = text;
  const online = useOnline();
  const now = useClock(30_000);
  const query = useQuery();
  const environment = useEnvironment();
  const [table, setTable] = useState(false);
  const [custom, setCustom] = useState(false);

  const recent = requestsOf(state, project.id, now, 90);
  const all = recent.filter(({ trial }) => !trial);
  const playground = all.some(({ keyId }) => keyId === PLAYGROUND);

  const dates = readDates(query.get("dates"), now);
  const range = rangeOf(dates, now);
  const names = namesOf(dates, text);
  const keyId = [...keys.map(({ id }) => id), PLAYGROUND].find(
    (id) => id === query.get("key"),
  );
  const model = (Object.keys(CONSOLE_MODELS) as ConsoleModel[]).find(
    (id) => id === query.get("model"),
  );
  const tag = query.get("tag") ?? undefined;
  const filters = {
    environment: keyId ? undefined : environment,
    keyId,
    model,
    tag,
  };
  const usage = usageOf(state, project.id, range, filters, now);
  const whole = usageOf(state, project.id, range, {}, now);
  const key = keys.find(({ id }) => id === keyId);
  const name = keyId && keyName(keyId, keys, text);

  // A key keeps its color when a filter takes others away.
  const colors = new Map(
    seriesOf(whole, keys, text).map(({ id, color }) => [id, color]),
  );
  const series = seriesOf(usage, keys, text).map((one) => ({
    ...one,
    color: colors.get(one.id) ?? one.color,
  }));

  const title = useRef<HTMLHeadingElement>(null);
  const shownKey = useRef(keyId);
  useEffect(() => {
    if (shownKey.current !== keyId) title.current?.focus();
    shownKey.current = keyId;
  }, [keyId]);

  const clear = () =>
    setQuery({
      dates: null,
      key: null,
      model: null,
      tag: null,
      environment: null,
    });

  if (all.length === 0)
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("Usage")}</h1>
          </div>
        </div>
        <Message
          actions={
            <>
              {recent.length > 0 ? (
                <ButtonLink
                  href={to(ROUTES.requests)}
                  size="lg"
                  variant="primary"
                >
                  {t("See requests")}
                </ButtonLink>
              ) : (
                <ButtonLink
                  href={`${to(ROUTES.quickstart)}#3-generate-an-image`}
                  size="lg"
                  variant="primary"
                >
                  {t("Open the quickstart")}
                </ButtonLink>
              )}
              <SampleButton state={state} />
            </>
          }
          title={recent.length > 0 ? t("No paid usage yet") : t("No usage yet")}
        >
          {recent.length > 0
            ? t(
                "Your playground runs used trial credits, so they don't count here. You can see them in Requests.",
              )
            : `${t("Send a request with one of your keys.")} ${t("It shows up here within an hour, and in Requests right away.")}`}
        </Message>
      </>
    );

  const updated = t("Credits update hourly, last at {time}.", {
    time: clock(lastUpdate(now)),
  });
  const days = daysIn(range);
  const { previous } = usage;
  const before = { cost: dollars(previous / 100) };
  // Today has only just begun, so comparing it with a whole day misleads.
  const compared =
    previous === 0 || dates.preset === "today"
      ? ""
      : usage.credits >= previous
        ? count(
            days,
            "up from {cost} the day before",
            "up from {cost} the {count} days before",
            before,
          )
        : count(
            days,
            "down from {cost} the day before",
            "down from {cost} the {count} days before",
            before,
          );

  return (
    <>
      {!online && (
        <Notice id={OFFLINE_ID} title={t("You're offline")} tone="warning">
          {t("These totals are from {time}.", {
            time: clock(lastUpdate(now)),
          })}{" "}
          {t("Filters and downloads are off until you're connected again.")}
        </Notice>
      )}
      <div className="console-head" data-one-key={keyId && true}>
        <div>
          {keyId && (
            <button
              className="back"
              onClick={() => setQuery({ key: null }, true)}
              type="button"
            >
              <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
              {t("Usage")}
            </button>
          )}
          <h1 ref={title} tabIndex={-1}>
            {name ?? t("Usage")}
          </h1>
          <p>
            {key &&
              `${t("{environment} key.", { environment: environmentName(state, project.id, key.environment, t) })} `}
            {updated} {!keyId && t("Refunded tasks are left out.")}
          </p>
        </div>
        {usage.credits > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                buttonVariants({ size: "page", variant: "secondary" }),
                "max-md:w-full",
              )}
              data-slot="button"
            >
              {t("Export")}
              <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                disabled={!online}
                onClick={() =>
                  download(
                    `usage_${writeDates(range)}.csv`,
                    usageCsv(view, range, filters, now, text),
                  )
                }
              >
                <Download aria-hidden size={16} strokeWidth={1.5} />
                {t("Download this view, CSV")}
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href={to(ROUTES.exports)} />}>
                <Table2 aria-hidden size={16} strokeWidth={1.5} />
                {t("Open Exports")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
      <div className="console-stack">
        <fieldset className="filters">
          <legend className="visually-hidden">{t("Filters")}</legend>
          <Filter
            disabled={!online}
            id="usage-dates"
            label={t("Dates")}
            onChange={(next) => {
              if (next === CUSTOM) setCustom(true);
              else setQuery({ dates: next === DEFAULT_DATES ? null : next });
            }}
            options={[
              ...PRESETS.map((preset) => ({
                value: preset as string,
                label: namesOf({ preset }, text).label,
              })),
              // Pressing it again opens the form again.
              ...(dates.preset === null
                ? [{ value: "picked", label: names.label }]
                : []),
              { value: CUSTOM, label: t("Custom dates") },
            ]}
            value={dates.preset ?? "picked"}
          />
          {!keyId && (
            <span className="md:hidden">
              <EnvironmentFilter disabled={!online} />
            </span>
          )}
          <KeyFilter
            disabled={!online}
            keys={keys}
            onChange={(next) =>
              setQuery({ key: next === ALL ? null : next }, true)
            }
            playground={playground}
            value={keyId ?? ALL}
          />
          <Filter
            disabled={!online}
            label={t("Model")}
            onChange={(next) => setQuery({ model: next === ALL ? null : next })}
            options={[
              { value: ALL as string, label: t("All models") },
              ...whole.models.map(({ id }) => ({
                value: id,
                label: CONSOLE_MODELS[id as ConsoleModel].name,
              })),
              ...(model && !whole.models.some(({ id }) => id === model)
                ? [{ value: model, label: CONSOLE_MODELS[model].name }]
                : []),
            ]}
            value={model ?? ALL}
          />
          {(whole.tags.length > 0 || tag) && (
            <Filter
              disabled={!online}
              label={t("Tag")}
              onChange={(next) => setQuery({ tag: next === ALL ? null : next })}
              options={[
                { value: ALL, label: t("All tags") },
                ...[...new Set([...whole.tags, ...(tag ? [tag] : [])])].map(
                  (value) => ({ value, label: value }),
                ),
              ]}
              value={tag ?? ALL}
            />
          )}
        </fieldset>
        {custom && (
          <CustomDates
            now={now}
            onClose={() => setCustom(false)}
            onShow={(next) => {
              setCustom(false);
              setQuery({ dates: writeDates(next) });
            }}
            range={range}
          />
        )}
        <p className="visually-hidden" role="status">
          {usage.credits > 0
            ? t("{credits}, {dates}", {
                credits: credits(usage.credits),
                dates: names.inline,
              })
            : t("No usage matches")}
        </p>
        {usage.credits === 0 ? (
          <Message
            actions={
              <Button onClick={clear} size="lg" variant="secondary">
                {t("Clear filters")}
              </Button>
            }
            title={
              name
                ? t("{name} has no usage in these dates", { name })
                : t("No usage matches")
            }
          >
            {key && key.lastUsedAt === null
              ? t("This key hasn't been used yet.")
              : t("Nothing was charged that fits these filters.")}{" "}
            {t("Choose other dates or another key.")}
          </Message>
        ) : (
          <>
            <div className="report-head">
              <Stat
                label={names.total}
                large
                note={[dollars(usage.credits / 100), compared]
                  .filter(Boolean)
                  .join(", ")}
                value={number(usage.credits)}
              />
              <Button
                onClick={() => setTable(!table)}
                size="page"
                variant="secondary"
              >
                {table ? (
                  <ChartColumn aria-hidden size={16} strokeWidth={1.5} />
                ) : (
                  <Table2 aria-hidden size={16} strokeWidth={1.5} />
                )}
                <span className="md:hidden">
                  {table ? t("Chart") : t("Table")}
                </span>
                <span className="max-md:hidden">
                  {table ? t("View chart") : t("View as table")}
                </span>
              </Button>
            </div>
            {table ? (
              <DayTable
                dates={names.label}
                series={keyId ? modelSeries(usage) : series}
                compareLabel={
                  keyId
                    ? t("Compare with all models")
                    : t("Compare with all keys")
                }
                total={keyId ? t("All models") : t("All keys")}
                usage={usage}
              />
            ) : (
              <>
                <UsageChart
                  dates={names.inline}
                  legend={!keyId}
                  series={series}
                  usage={usage}
                />
                <TotalsTable
                  place={(id) => environmentName(state, project.id, id, t)}
                  colors={colors}
                  dates={names.label}
                  keys={keys}
                  now={now}
                  one={Boolean(keyId)}
                  usage={usage}
                />
              </>
            )}
            {(key ? key.disabledAt : keys.some(isDisabledIn(usage))) && (
              <p className="text-secondary text-text-secondary">
                {t("A disabled key keeps its past usage.")}{" "}
                {t("Tasks that were already running still finish and count.")}
              </p>
            )}
          </>
        )}
      </div>
    </>
  );
}

const isDisabledIn =
  (usage: UsageData) =>
  ({ id, disabledAt }: { id: string; disabledAt: number | null }) =>
    disabledAt !== null && usage.keys.some((key) => key.id === id);

const rises = (total: Total, { t, percent }: Text) => {
  const rise = change(total.credits, total.previous);
  return rise === null ? t("New") : percent(rise, 0, true);
};

/** Each key's total, or each model's when the page shows one key. */
function TotalsTable({
  usage,
  keys,
  one,
  colors,
  dates,
  now,
  place,
}: {
  usage: UsageData;
  keys: Console["keys"];
  /** An environment's name. */
  place: (id: string) => string;
  one: boolean;
  colors: Map<string, string>;
  dates: string;
  now: number;
}) {
  const text = useText();
  const { t, dollars, number, percent, sinceDay } = text;
  const rows = (one ? usage.models : usage.keys).map((total) => {
    if (one) {
      const { name, kind } = CONSOLE_MODELS[total.id as ConsoleModel];
      return { total, name, detail: t(kind) };
    }
    const key = keys.find(({ id }) => id === total.id);
    const where = key ? place(key.environment) : "";
    return {
      total,
      name: keyName(total.id, keys, text),
      detail: key?.disabledAt
        ? t("{environment}, disabled {time}", {
            environment: where,
            time: sinceDay(Math.min(key.disabledAt, now)),
          })
        : where,
    };
  });
  return (
    <table className="figures" data-kind="totals">
      <caption className="visually-hidden">
        {t("Credits, {dates}", { dates })}
      </caption>
      <thead>
        <tr>
          <th scope="col">{one ? t("Model") : t("Key")}</th>
          <th className="max-lg:hidden" scope="col">
            {one ? t("Type") : t("Environment")}
          </th>
          <th data-number scope="col">
            {t("Credits")}
          </th>
          <th className="max-md:hidden" data-number scope="col">
            {t("Cost")}
          </th>
          <th className="max-md:hidden" data-number scope="col">
            {t("Share")}
          </th>
          <th className="max-md:hidden" data-number scope="col">
            {t("Change")}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ total, name, detail }) => {
          const cost = dollars(total.credits / 100);
          const share = percent(total.credits / usage.credits, one ? 1 : 0);
          return (
            <tr key={total.id}>
              <th scope="row">
                {!one && (
                  <span
                    className="swatch"
                    style={{
                      background:
                        colors.get(total.id) ?? "var(--color-chart-5)",
                    }}
                  />
                )}
                <span>
                  {one ? (
                    name
                  ) : (
                    <button
                      className="row-link"
                      onClick={() => setQuery({ key: total.id }, true)}
                      type="button"
                    >
                      {name}
                    </button>
                  )}
                  {detail && <small className="lg:hidden">{detail}</small>}
                </span>
              </th>
              <td className="max-lg:hidden">{detail}</td>
              <td data-number>
                {number(total.credits)}
                <small className="md:hidden">
                  {cost}, {share}
                </small>
              </td>
              <td className="max-md:hidden" data-number>
                {cost}
              </td>
              <td className="max-md:hidden" data-number>
                {share}
              </td>
              <td className="max-md:hidden" data-number>
                {rises(total, text)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** The chart in numbers, newest day first. Phones have room for one column
 * beside the total. */
function DayTable({
  usage,
  series,
  total,
  compareLabel,
  dates,
}: {
  usage: UsageData;
  series: readonly Series[];
  total: string;
  compareLabel: string;
  dates: string;
}) {
  const { t, number, shortDay } = useText();
  const [whole, setWhole] = useState(false);
  const [column, setColumn] = useState(series[0].id);
  const firstNew = useRef<HTMLTableCellElement>(null);
  const compared = series.some(({ id }) => id === column)
    ? column
    : series[0].id;
  const count = usage.days.length;
  const more = count > SHORT_LIST;
  const rows = usage.days
    .map((day, index) => ({ ...day, index }))
    .reverse()
    .slice(0, whole ? count : SHORT_LIST);
  const today = usage.range.to >= new Date().setHours(0, 0, 0, 0);
  const cells = (id: string) => (id === compared ? undefined : "max-md:hidden");

  useEffect(() => {
    if (whole) firstNew.current?.focus();
  }, [whole]);

  return (
    <div className="grid gap-3">
      {series.length > 1 && (
        <div className="compare flex items-center justify-between gap-3 md:hidden">
          <span className="text-secondary text-text-secondary">
            {compareLabel}
          </span>
          <Filter
            label={t("Column")}
            onChange={setColumn}
            options={series.map(({ id, name }) => ({ value: id, label: name }))}
            value={compared}
          />
        </div>
      )}
      <table className="figures" data-kind="days">
        <caption className="visually-hidden">
          {t("Credits by day, {dates}", { dates })}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t("Day")}</th>
            {series.map(({ id, name }) => (
              <th className={cells(id)} data-number key={id} scope="col">
                {name}
              </th>
            ))}
            <th data-number scope="col">
              {total}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ date, credits, index }, row) => (
            <tr key={date}>
              <th
                ref={row === SHORT_LIST ? firstNew : undefined}
                scope="row"
                tabIndex={row === SHORT_LIST ? -1 : undefined}
              >
                {shortDay(date, true)}
              </th>
              {series.map(({ id, days }) => (
                <td className={cells(id)} data-number key={id}>
                  {number(days[index])}
                </td>
              ))}
              <td className="font-medium" data-number>
                {number(credits)}
              </td>
            </tr>
          ))}
        </tbody>
        {(whole || !more) && (
          <tfoot>
            <tr>
              <th scope="row">{t("Total")}</th>
              {series.map(({ id, days }) => (
                <td className={cells(id)} data-number key={id}>
                  {number(days.reduce((sum, day) => sum + day, 0))}
                </td>
              ))}
              <td data-number>{number(usage.credits)}</td>
            </tr>
          </tfoot>
        )}
      </table>
      <div className="after-list">
        {more && !whole && (
          <Button
            className="max-md:w-full"
            onClick={() => setWhole(true)}
            size="page"
            variant="secondary"
          >
            {t("Show all {count} days", { count: number(count) })}
          </Button>
        )}
        <p>
          {more &&
            (whole
              ? t("Showing all {count} days.", { count: number(count) })
              : t("Showing {shown} of {count} days.", {
                  shown: number(SHORT_LIST),
                  count: number(count),
                }))}{" "}
          {today && t("Today isn't finished.")}
        </p>
      </div>
    </div>
  );
}
