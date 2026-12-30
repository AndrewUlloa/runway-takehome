"use client";

import { stopwatch } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import {
  type ApiRequest,
  CONSOLE_MODELS,
  type ConsoleModel,
  isOpen,
  PLAYGROUND,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import { matching } from "@repo/shared/sim/console/usage";
import { Badge } from "@repo/shared/ui/badge";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { ChevronRight, Pause, Play, Search, X } from "lucide-react";
import { type MouseEvent, useEffect, useMemo, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ALL, EnvironmentFilter, Filter, KeyFilter } from "../Filter";
import { Loading, Message } from "../Message";
import { Notice } from "../Notice";
import { SampleButton } from "../SampleButton";
import { type Console, keyName, useClock, useConsole } from "../use-console";
import { openInPlace, setQuery, useEnvironment, useQuery } from "../use-query";
import { RequestDetail } from "./RequestDetail";
import { chargeOf, STATUSES, sentAt, statusName, TONES } from "./status";

const PAGE = 20;
const TICK_MS = 1000;

export const Requests = localized(function Requests() {
  const { t } = useText();
  const view = useConsole();
  const id = useQuery().get("request");
  /** The request that was open, so the list can put focus back on it. */
  const from = useRef<string>(null);
  if (!view) return <Loading label={t("Loading requests")} />;
  if (id) {
    from.current = id;
    return <RequestDetail id={id} key={id} {...view} />;
  }
  return <RequestList from={from.current} key={view.project.id} {...view} />;
});

const linkTo = (id: string) => {
  const url = new URL(location.href);
  url.searchParams.set("request", id);
  return `${url.pathname}${url.search}`;
};

function RequestList({
  state,
  project,
  keys,
  from,
}: Console & { from: string | null }) {
  const text = useText();
  const { t, to, clock, count, timeZone } = text;
  const online = useOnline();
  const query = useQuery();
  const environment = useEnvironment();
  const clockNow = useClock(TICK_MS);
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  /** While someone works in the list, newer requests than this wait. */
  const [heldAt, setHeldAt] = useState<number | null>(null);
  const [length, setLength] = useState(PAGE);
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  // Back from a request, focus returns to its row.
  useEffect(() => {
    if (from)
      [
        ...(list.current?.querySelectorAll<HTMLElement>(
          `[data-id="${from}"]`,
        ) ?? []),
      ]
        .find((link) => link.offsetParent)
        ?.focus();
  }, [from]);

  const now = pausedAt ?? clockNow;
  const all = requestsOf(state, project.id, now);
  const arrivals = pausedAt
    ? requestsOf(state, project.id, clockNow, 1).filter(
        (request) => request.sentAt > pausedAt,
      ).length
    : 0;

  const status = STATUSES.find((name) => name === query.get("status"));
  const keyId = [...keys.map(({ id }) => id), PLAYGROUND].find(
    (id) => id === query.get("key"),
  );
  const model = (Object.keys(CONSOLE_MODELS) as ConsoleModel[]).find(
    (id) => id === query.get("model"),
  );
  // The list shows a short form of the ID, so that finds it too.
  const [start, end = ""] = search.trim().toLowerCase().split("…");
  const found = matching(all, { environment, keyId, model }, keys).filter(
    (request) =>
      (!status || request.status === status) &&
      request.id.startsWith(start) &&
      request.id.endsWith(end),
  );
  // Read out when a filter changes, not each time a request arrives.
  const filters = [environment, status, keyId, model, search].join(" ");
  const [counted, setCounted] = useState<{
    filters: string;
    found: number | null;
  }>({ filters, found: null });
  if (counted.filters !== filters) setCounted({ filters, found: found.length });
  const waiting = heldAt
    ? found.filter((request) => request.sentAt > heldAt)
    : [];
  const ready = heldAt
    ? found.filter((request) => request.sentAt <= heldAt)
    : found;
  const shown = ready.slice(0, length);

  const models = useMemo(
    () => new Set(all.map((request) => request.model)),
    [all],
  );
  const firstNew = useRef<number>(null);
  useEffect(() => {
    if (firstNew.current === null || length === PAGE) return;
    const rows = [
      ...(list.current?.querySelectorAll<HTMLElement>("[data-id]") ?? []),
    ].filter((link) => link.offsetParent);
    rows[firstNew.current]?.focus();
    firstNew.current = null;
  }, [length]);

  const clear = () => {
    setSearch("");
    setSearching(false);
    setQuery({ status: null, key: null, model: null, environment: null });
  };

  if (all.length === 0)
    return (
      <>
        <div className="console-head">
          <div>
            <h1>{t("Requests")}</h1>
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
          {t(
            "Requests show up here right away, with their status, cost and anything that went wrong.",
          )}
        </Message>
      </>
    );

  return (
    <>
      {!online && (
        <Notice title={t("You're offline")} tone="warning">
          {t("This list is from {time}.", { time: clock(now) })}{" "}
          {t("New requests appear when you're connected again.")}
        </Notice>
      )}
      <div className="console-head">
        <div>
          <h1>{t("Requests")}</h1>
          <p>
            {pausedAt
              ? `${t("Paused at {time}.", { time: clock(pausedAt) })} ${
                  arrivals > 0
                    ? count(
                        arrivals,
                        "{count} request has arrived since.",
                        "{count} requests have arrived since.",
                      )
                    : ""
                }`
              : `${t("The last 30 days.")} ${t("New requests appear as they arrive.")}`}
          </p>
        </div>
        <Button
          blocked={!online}
          className="max-md:w-full"
          onClick={() => {
            setPausedAt(pausedAt ? null : Date.now());
            setHeldAt(null);
          }}
          size="page"
          variant="secondary"
        >
          {pausedAt ? (
            <Play aria-hidden size={16} strokeWidth={1.5} />
          ) : (
            <Pause aria-hidden size={16} strokeWidth={1.5} />
          )}
          {pausedAt ? t("Resume updates") : t("Pause updates")}
        </Button>
      </div>
      <p className="visually-hidden" role="status">
        {pausedAt ? t("Updates paused") : ""}
      </p>
      <div className="console-stack">
        <fieldset className="filters">
          <legend className="visually-hidden">{t("Filters")}</legend>
          {searching ? (
            <div className="search-field">
              <Search aria-hidden size={16} strokeWidth={1.5} />
              <input
                aria-label={t("Search by request ID")}
                autoComplete="off"
                // biome-ignore lint/a11y/noAutofocus: the button that had focus becomes this field
                autoFocus
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Escape") return;
                  setSearch("");
                  setSearching(false);
                  requestAnimationFrame(() => opener.current?.focus());
                }}
                ref={field}
                spellCheck={false}
                value={search}
              />
              <button
                aria-label={search ? t("Clear search") : t("Close search")}
                className={cn(buttonVariants({ size: "icon" }), "absolute!")}
                data-slot="button"
                onClick={() => {
                  if (search) {
                    setSearch("");
                    field.current?.focus();
                    return;
                  }
                  setSearching(false);
                  requestAnimationFrame(() => opener.current?.focus());
                }}
                type="button"
              >
                <X aria-hidden size={16} strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <Button
              aria-label={t("Search by request ID")}
              blocked={!online}
              className="max-md:px-3!"
              onClick={() => setSearching(true)}
              ref={opener}
              size="page"
              variant="secondary"
            >
              <Search aria-hidden size={16} strokeWidth={1.5} />
              <span className="max-md:hidden">{t("Search by request ID")}</span>
            </Button>
          )}
          <span className="md:hidden">
            <EnvironmentFilter disabled={!online} />
          </span>
          <Filter
            disabled={!online}
            label={t("Status")}
            onChange={(next) =>
              setQuery({ status: next === ALL ? null : next })
            }
            options={[
              { value: ALL as string, label: t("Any status") },
              ...STATUSES.map((value) => ({
                value,
                label: statusName(value, text),
              })),
            ]}
            value={status ?? ALL}
          />
          <KeyFilter
            disabled={!online}
            keys={keys}
            onChange={(next) => setQuery({ key: next === ALL ? null : next })}
            playground={all.some((request) => request.keyId === PLAYGROUND)}
            value={keyId ?? ALL}
          />
          <Filter
            disabled={!online}
            label={t("Model")}
            onChange={(next) => setQuery({ model: next === ALL ? null : next })}
            options={[
              { value: ALL as string, label: t("All models") },
              ...(Object.keys(CONSOLE_MODELS) as ConsoleModel[])
                .filter((id) => models.has(id) || id === model)
                .map((value) => ({
                  value,
                  label: CONSOLE_MODELS[value].name,
                })),
            ]}
            value={model ?? ALL}
          />
        </fieldset>
        <p className="visually-hidden" role="status">
          {counted.found !== null &&
            (counted.found === 0
              ? t("No requests match")
              : count(
                  counted.found,
                  "{count} request matches",
                  "{count} requests match",
                ))}
        </p>
        {found.length === 0 ? (
          <Message
            actions={
              <Button onClick={clear} size="lg" variant="secondary">
                {t("Clear filters")}
              </Button>
            }
            title={t("No requests match")}
          >
            {search
              ? t(
                  "No request in the last 30 days fits these filters with an ID that starts with {id}.",
                  { id: search.trim() },
                )
              : t("No request in the last 30 days fits these filters.")}{" "}
            {t("It may belong to another project.")}
          </Message>
        ) : (
          <>
            {/* biome-ignore lint/a11y/noStaticElementInteractions: it only notices that focus is inside */}
            <div
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget))
                  setHeldAt(null);
              }}
              onFocus={() => setHeldAt((held) => held ?? Date.now())}
              className="grid gap-3"
              ref={list}
            >
              {waiting.length > 0 && (
                <Button
                  className="w-full"
                  onClick={() => {
                    setHeldAt(Date.now());
                    requestAnimationFrame(() =>
                      [
                        ...(list.current?.querySelectorAll<HTMLElement>(
                          "[data-id]",
                        ) ?? []),
                      ]
                        .find((link) => link.offsetParent)
                        ?.focus(),
                    );
                  }}
                  size="page"
                  variant="secondary"
                >
                  {count(
                    waiting.length,
                    "Show {count} new request",
                    "Show {count} new requests",
                  )}
                </Button>
              )}
              <RequestTable keys={keys} now={now} requests={shown} />
            </div>
            <div className="after-list">
              {ready.length > length && (
                <Button
                  blocked={!online}
                  className="max-md:w-full"
                  onClick={() => {
                    firstNew.current = length;
                    setLength(length + PAGE);
                  }}
                  size="page"
                  variant="secondary"
                >
                  {t("Show earlier requests")}
                </Button>
              )}
              <p>
                {timeZone()}.{" "}
                {t(
                  "Running and queued requests show what they'll cost if they finish.",
                )}
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
}

function RequestTable({
  requests,
  keys,
  now,
}: {
  requests: readonly ApiRequest[];
  keys: Console["keys"];
  now: number;
}) {
  const text = useText();
  const { t, number, duration } = text;
  const rows = requests.map((request) => ({
    request,
    model: CONSOLE_MODELS[request.model].name,
    key: keyName(request.keyId, keys, text),
    status: statusName(request.status, text),
    sent: sentAt(request.sentAt, now, text),
    time: isOpen(request)
      ? t("{time} so far", { time: stopwatch(request.elapsedMs) })
      : request.tookMs === 0
        ? "–"
        : duration(request.elapsedMs),
  }));
  return (
    <>
      <table className="figures max-md:hidden" data-kind="requests">
        <caption className="visually-hidden">{t("Requests")}</caption>
        <thead>
          <tr>
            <th scope="col">{t("Sent")}</th>
            <th scope="col">{t("Model")}</th>
            <th className="max-lg:hidden" scope="col">
              {t("Key")}
            </th>
            <th scope="col">{t("Status")}</th>
            <th data-number scope="col">
              {t("Time")}
            </th>
            <th data-number scope="col">
              {t("Credits")}
            </th>
            <td aria-hidden />
          </tr>
        </thead>
        <tbody>
          {rows.map(({ request, model, key, status, sent, time }) => (
            <tr key={request.id}>
              <th scope="row">
                <a
                  aria-label={`${sent}, ${model}, ${status}`}
                  className="row-link"
                  data-id={request.id}
                  href={linkTo(request.id)}
                  onClick={(event) =>
                    openInPlace(event, { request: request.id })
                  }
                >
                  {sent}
                </a>
              </th>
              <td className="font-medium">{model}</td>
              <td className="max-lg:hidden">{key}</td>
              <td>
                <Badge plain tone={TONES[request.status]}>
                  {status}
                </Badge>
              </td>
              <td data-number>{time}</td>
              <td data-number>{number(request.credits)}</td>
              <td aria-hidden>
                <ChevronRight size={16} strokeWidth={1.5} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="request-cards md:hidden">
        {rows.map(({ request, model, key, status, sent, time }) => (
          <li key={request.id}>
            <a
              data-id={request.id}
              href={linkTo(request.id)}
              onClick={(event) => openInPlace(event, { request: request.id })}
            >
              <span className="request-card">
                <span className="font-medium">{model}</span>
                <Badge plain tone={TONES[request.status]}>
                  {status}
                </Badge>
                <small>
                  {key}, {sent}
                  <span className="visually-hidden">, {time}</span>
                </small>
                <small>{chargeOf(request, text)}</small>
              </span>
              <ChevronRight aria-hidden size={16} strokeWidth={1.5} />
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
