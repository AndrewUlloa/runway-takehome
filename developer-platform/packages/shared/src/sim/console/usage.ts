// Totals over the ledger, for the charts, tables, banners and download.

import type { ApiKey, Environment } from "../keys";
import { projectsOf } from "../projects";
import type { DemoState } from "../store";
import {
  type ApiRequest,
  addDays,
  type ConsoleModel,
  isOpen,
  lastUpdate,
  requestsOf,
} from "./ledger";

/** Midnight at the start of the first and the last day. */
export interface Range {
  from: number;
  to: number;
}

export const midnightOf = (time: number) => new Date(time).setHours(0, 0, 0, 0);

export const daysIn = ({ from, to }: Range) =>
  Math.round((to - from) / 86_400_000) + 1;

export const lastDays = (count: number, now: number): Range => ({
  from: addDays(now, 1 - count),
  to: midnightOf(now),
});

export interface Filters {
  environment?: Environment;
  keyId?: string;
  model?: ConsoleModel;
  tag?: string;
}

/** Keeps the requests that match every filter. */
export function matching<Item extends ApiRequest>(
  requests: readonly Item[],
  { environment, keyId, model, tag }: Filters,
  keys: readonly ApiKey[],
): Item[] {
  const where = new Map(keys.map((key) => [key.id, key.environment]));
  return requests.filter(
    (request) =>
      (!environment || where.get(request.keyId) === environment) &&
      (!keyId || request.keyId === keyId) &&
      (!model || request.model === model) &&
      (!tag || request.tag === tag),
  );
}

export interface Total {
  id: string;
  credits: number;
  previous: number;
  /** Credits on each day of the range, oldest first. */
  days: number[];
}

export interface Usage {
  range: Range;
  /** Every day in the range, oldest first. */
  days: { date: number; credits: number }[];
  credits: number;
  /** The same number of days, just before. */
  previous: number;
  keys: Total[];
  models: Total[];
  tags: string[];
}

/** What a project was charged. Refunds, trial runs and anything newer than the
 * last full hour are left out. */
export function usageOf(
  state: DemoState,
  projectId: string,
  range: Range,
  filters: Filters,
  now: number,
): Usage {
  const count = daysIn(range);
  const start = addDays(range.from, -count);
  const upTo = lastUpdate(now);
  const all = requestsOf(
    state,
    projectId,
    now,
    daysIn({ from: start, to: midnightOf(now) }),
  ).filter(({ trial, sentAt }) => !trial && sentAt < upTo);
  const end = addDays(range.to, 1);

  const days = Array.from({ length: count }, (_, index) => ({
    date: addDays(range.from, index),
    credits: 0,
  }));
  const indexes = new Map(days.map(({ date }, index) => [date, index]));
  const totals = {
    keys: new Map<string, Total>(),
    models: new Map<string, Total>(),
  };
  const totalFor = (map: Map<string, Total>, id: string) => {
    const known = map.get(id);
    if (known) return known;
    const made = { id, credits: 0, previous: 0, days: Array(count).fill(0) };
    map.set(id, made);
    return made;
  };

  let credits = 0;
  let previous = 0;
  for (const request of matching(all, filters, state.keys)) {
    if (request.sentAt >= end || request.charged === 0) continue;
    const both = [
      totalFor(totals.keys, request.keyId),
      totalFor(totals.models, request.model),
    ];
    if (request.sentAt < range.from) {
      previous += request.charged;
      for (const total of both) total.previous += request.charged;
      continue;
    }
    const index = indexes.get(midnightOf(request.sentAt)) as number;
    credits += request.charged;
    days[index].credits += request.charged;
    for (const total of both) {
      total.credits += request.charged;
      total.days[index] += request.charged;
    }
  }
  const sorted = (map: Map<string, Total>) =>
    [...map.values()]
      .filter((total) => total.credits > 0)
      .sort((a, b) => b.credits - a.credits);
  return {
    range,
    days,
    credits,
    previous,
    keys: sorted(totals.keys),
    models: sorted(totals.models),
    tags: [
      ...new Set(all.flatMap(({ tag }) => (tag === null ? [] : [tag]))),
    ].sort(),
  };
}

/** The same dates in several projects, as one. */
export const addTogether = (
  usages: readonly Usage[],
): Pick<Usage, "days" | "credits" | "previous"> => ({
  days: (usages[0]?.days ?? []).map(({ date }, index) => ({
    date,
    credits: usages.reduce((sum, { days }) => sum + days[index].credits, 0),
  })),
  credits: usages.reduce((sum, { credits }) => sum + credits, 0),
  previous: usages.reduce((sum, { previous }) => sum + previous, 0),
});

/** Rises from one period to the next, such as 0.14. Null without an earlier
 * figure to compare with. */
export const change = (credits: number, previous: number) =>
  previous > 0 ? credits / previous - 1 : null;

export interface Pace {
  /** Credits a day over the last 7 days, across all projects. */
  perDay: number;
  /** Days left at that pace, or null when nothing is being used. */
  daysLeft: number | null;
}

const PACE_DAYS = 7;

/** How long a balance lasts. Projects share one balance, so this covers all of
 * them. */
export function paceOf(state: DemoState, balance: number, now: number): Pace {
  const range = lastDays(PACE_DAYS, now);
  const used = projectsOf(state).reduce(
    (sum, { id }) =>
      sum +
      requestsOf(state, id, now, PACE_DAYS)
        .filter(
          ({ trial, sentAt }) =>
            !trial && sentAt >= range.from && sentAt < lastUpdate(now),
        )
        .reduce((total, { charged }) => total + charged, 0),
    0,
  );
  const perDay = used / PACE_DAYS;
  return { perDay, daysLeft: perDay > 0 ? balance / perDay : null };
}

export interface Health {
  finished: number;
  failed: number;
  /** Of the failed ones, those that failed because credits ran out. */
  unpaid: number;
  running: number;
}

/** The last 24 hours. Cancelled and refused requests aren't failures of the
 * API, so they are left out. */
export function healthOf(requests: readonly ApiRequest[], now: number): Health {
  const recent = requests.filter(({ sentAt }) => sentAt > now - 86_400_000);
  const finished = recent.filter(
    ({ status }) => status === "succeeded" || status === "failed",
  );
  const failed = finished.filter(({ status }) => status === "failed");
  return {
    finished: finished.length,
    failed: failed.length,
    unpaid: failed.filter(({ code }) => code?.startsWith("402")).length,
    running: requests.filter(isOpen).length,
  };
}

/** The middle time from sent to result, for the video or image that is made
 * most. Times are never mixed across models or lengths. */
export function typicalTime(requests: readonly ApiRequest[]) {
  const groups = new Map<string, ApiRequest[]>();
  for (const request of requests) {
    if (request.status !== "succeeded") continue;
    const name = `${request.model} ${request.seconds}`;
    groups.set(name, [...(groups.get(name) ?? []), request]);
  }
  const video = [...groups.values()].filter(
    ([{ seconds }]) => seconds !== null,
  );
  const [largest] = (video.length ? video : [...groups.values()]).sort(
    (a, b) => b.length - a.length,
  );
  if (!largest) return null;
  const times = largest.map(({ tookMs }) => tookMs).sort((a, b) => a - b);
  const { model, seconds } = largest[0];
  return { model, seconds, ms: times[Math.floor(times.length / 2)] };
}
