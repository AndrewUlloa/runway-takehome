// How long one model's requests take, and why. The times come from the same
// list as every other page.

import { limitsExample } from "../limits";
import { FIRST_PROJECT } from "../projects";
import type { DemoState } from "../store";
import { type ApiRequest, addDays, isOpen } from "./ledger";
import { idFrom, randomFrom } from "./random";
import { typicalTime } from "./usage";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

export const SPANS = ["hour", "day", "week", "month"] as const;
export type Span = (typeof SPANS)[number];

/** How many days of requests a span needs, with the ones to compare it to. */
export const DAYS_FOR: Record<Span, number> = {
  hour: 9,
  day: 9,
  week: 15,
  month: 61,
};

/** A chart needs this many requests. With fewer, the page lists each one. */
export const FEWEST_FOR_CHART = 20;
/** A typical time needs this many. */
export const FEWEST_FOR_TYPICAL = 5;

export const startOf = (span: Span, now: number) =>
  span === "hour"
    ? now - HOUR
    : now - { day: 1, week: 7, month: 30 }[span] * 24 * HOUR;

/** Requests that never started, such as those a cap stopped, took no time. */
export const started = ({ code }: ApiRequest) =>
  !code?.startsWith("402") && !code?.startsWith("404");

/** The API gives back a result or a failure. Refused and canceled requests are
 * neither. */
export const hasResult = ({ status }: ApiRequest) =>
  status === "succeeded" || status === "failed";

/** How long a request waited. The example's requests don't say, so theirs is
 * about a seventh of the time, and always the same for one request. */
export const waitOf = ({ id, tookMs, waitedMs }: ApiRequest) =>
  waitedMs || tookMs * (0.09 + randomFrom(`wait ${id}`)() * 0.12);

export const makingOf = (request: ApiRequest) =>
  request.tookMs - waitOf(request);

const middle = (values: readonly number[]) =>
  values.length === 0
    ? null
    : [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const ran = ({ status }: ApiRequest) => status === "succeeded";

export interface Figures {
  /** Null under five requests, which is too few for a typical time. */
  typical: number | null;
  waiting: number | null;
  slowest: ApiRequest | null;
  succeeded: number;
  /** Requests that got a result or a failure. */
  finished: number;
}

/** Expects the requests of one model. */
export function figuresOf(requests: readonly ApiRequest[]): Figures {
  const good = requests.filter(ran);
  const enough = good.length >= FEWEST_FOR_TYPICAL;
  return {
    typical: enough ? (typicalTime(good)?.ms ?? null) : null,
    waiting: enough ? middle(good.map(waitOf)) : null,
    slowest: good.reduce<ApiRequest | null>(
      (slowest, one) =>
        slowest && slowest.tookMs >= one.tookMs ? slowest : one,
      null,
    ),
    succeeded: good.length,
    finished: requests.filter(hasResult).length,
  };
}

export interface Slice {
  from: number;
  to: number;
  /** The middle of each, or null for a time with no requests. */
  making: number | null;
  waiting: number | null;
  /** The most that ran in the same moment. */
  atOnce: number;
}

/** Where one slice ends and the next starts, on round times of day. */
function edges(span: Span, from: number, now: number) {
  const list = [from];
  const date = new Date(from);
  if (span === "hour") date.setMinutes(0, 0, 0);
  else date.setHours(0, 0, 0, 0);
  const start = date.getTime();
  for (let step = 1; ; step++) {
    const next = new Date(start);
    if (span === "hour") next.setMinutes(step * 5);
    else if (span === "day") next.setHours(step * 2);
    else if (span === "week") next.setHours(step * 12);
    else next.setTime(addDays(start, step));
    const time = next.getTime();
    if (time >= now) break;
    // The hour that a clock goes back over comes twice.
    if (time > (list.at(-1) as number)) list.push(time);
  }
  return [...list, now];
}

/** The most that ran at once between two moments. */
function mostAtOnce(
  runs: readonly (readonly [start: number, end: number])[],
  from: number,
  to: number,
) {
  const inside = runs.filter(([start, end]) => start < to && end > from);
  return Math.max(
    0,
    ...inside.map(([start]) => {
      const moment = Math.max(start, from);
      return inside.filter(([a, b]) => a <= moment && b > moment).length;
    }),
  );
}

/** One model's requests, cut into the points of a chart. */
export function slicesOf(
  requests: readonly ApiRequest[],
  span: Span,
  now: number,
): Slice[] {
  const times = edges(span, startOf(span, now), now);
  const good = requests.filter(ran);
  const runs = requests.filter(started).map((one) => {
    const end = one.sentAt + (isOpen(one) ? Infinity : one.tookMs);
    return [one.sentAt + waitOf(one), end] as const;
  });
  return times.slice(0, -1).map((from, index) => {
    const to = times[index + 1];
    const own = good.filter(({ sentAt }) => sentAt >= from && sentAt < to);
    return {
      from,
      to,
      making: middle(own.map(makingOf)),
      waiting: middle(own.map(waitOf)),
      atOnce: mostAtOnce(runs, from, to),
    };
  });
}

/** How far back the live queue goes. */
export const QUEUE_MS = 10 * MINUTE;
/** A line of single requests needs this many. */
export const FEWEST_FOR_QUEUE = 5;

export interface QueueExit {
  /** When the request left the queue and started. */
  at: number;
  waited: number;
}

/** One model's requests that left the queue lately, oldest first, and how many
 * are still in it. */
export function queueOf(requests: readonly ApiRequest[], now: number) {
  const all = requests
    .filter((one) => started(one) && one.sentAt <= now)
    .map((one) => {
      const waited = waitOf(one);
      return { at: one.sentAt + waited, waited };
    });
  const left: QueueExit[] = all
    .filter(({ at }) => at > now - QUEUE_MS && at <= now)
    .sort((a, b) => a.at - b.at);
  return { left, waiting: all.filter(({ at }) => at > now).length };
}

export interface QueueMinute {
  from: number;
  to: number;
  requests: number;
  typical: number | null;
  longest: number | null;
}

/** The live queue in minutes, newest first, for a table. */
export const queueMinutes = (
  left: readonly QueueExit[],
  now: number,
): QueueMinute[] =>
  Array.from({ length: QUEUE_MS / MINUTE }, (_, index) => {
    const to = now - index * MINUTE;
    const from = to - MINUTE;
    const waits = left
      .filter(({ at }) => at > from && at <= to)
      .map(({ waited }) => waited);
    return {
      from,
      to,
      requests: waits.length,
      typical: middle(waits),
      longest: waits.length > 0 ? Math.max(...waits) : null,
    };
  });

/** Slices without requests that follow each other become one. */
export const joinEmpty = (slices: readonly Slice[]) =>
  slices.reduce<Slice[]>((list, slice) => {
    const last = list.at(-1);
    if (last && [last, slice].every((one) => one.making === null)) {
      const atOnce = Math.max(last.atOnce, slice.atOnce);
      list[list.length - 1] = { ...last, to: slice.to, atOnce };
    } else list.push(slice);
    return list;
  }, []);

/** The time that is usual, from before this span. */
export function usualOf(
  requests: readonly ApiRequest[],
  span: Span,
  now: number,
) {
  const to = startOf(span, now);
  const from = to - (span === "month" ? 30 : 7) * 24 * HOUR;
  return figuresOf(
    requests.filter(({ sentAt }) => sentAt >= from && sentAt < to),
  ).typical;
}

/** Past this, a time is much slower than usual. */
const MUCH_SLOWER = 1.4;
export const isSlow = (typical: number | null, usual: number | null) =>
  typical !== null && usual !== null && typical > usual * MUCH_SLOWER;

/** A wait this long, with every place taken, comes from the limit. */
const LONG_WAIT = 20 * SECOND;
const RECENT = 10 * MINUTE;

/** The key that sends the most, when requests wait because of the limit. */
export function crowdedBy(
  requests: readonly ApiRequest[],
  limit: number,
  now: number,
): string | null {
  const late = requests.filter(({ sentAt }) => sentAt > now - RECENT);
  const wait = middle(late.filter(ran).map(waitOf));
  if (wait === null || wait < LONG_WAIT) return null;
  const last = slicesOf(late, "hour", now).slice(-2);
  if (!last.some(({ atOnce }) => atOnce >= limit)) return null;
  const counts = new Map<string, number>();
  for (const { keyId } of late) counts.set(keyId, (counts.get(keyId) ?? 0) + 1);
  return [...counts].sort(([, a], [, b]) => b - a)[0][0];
}

export const EXAMPLES = ["queue", "incident"] as const;
export type ExampleId = (typeof EXAMPLES)[number];
export const isPerformanceExample = (id: string | null): id is ExampleId =>
  EXAMPLES.includes(id as ExampleId);

/** Seconds over an hour, one figure for every four minutes. */
const HOURS: Record<
  ExampleId,
  Record<"making" | "waiting" | "atOnce", readonly number[]>
> = {
  queue: {
    making: [34, 35, 33, 35, 35, 34, 35, 35, 34, 35, 35, 34, 35, 35, 35],
    waiting: [3, 4, 6, 5, 8, 14, 22, 31, 38, 44, 47, 52, 49, 51, 48],
    atOnce: [3, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
  },
  incident: {
    making: [34, 35, 34, 38, 56, 70, 72, 71, 74, 72, 73, 71, 74, 72, 73],
    waiting: [4, 5, 3, 6, 5, 7, 4, 6, 8, 5, 6, 4, 7, 6, 6],
    atOnce: [2, 3, 2, 3, 3, 4, 4, 3, 4, 4, 4, 3, 4, 4, 4],
  },
};
const PART = 4 * MINUTE;
/** The example goes on for this long after it opens. */
const AHEAD = 60 * MINUTE;
/** When Runway got slower, before the example opens. */
export const SLOW_FOR = 46 * MINUTE;

const SENDERS = [
  { keyId: "sample-production-web", share: 0.68, wait: 1.1 },
  { keyId: "sample-render-worker", share: 0.2, wait: 0.55 },
  { keyId: "sample-mobile-app", share: 0.12, wait: 0.5 },
];

/** An hour of Gen-4.5 requests, one after another in as many places as run at
 * once. */
function busyHour(id: ExampleId, from: ApiRequest, now: number) {
  const { making, waiting, atOnce } = HOURS[id];
  const random = randomFrom(id);
  const list: ApiRequest[] = [];
  const ends: number[] = [];
  let start = now - HOUR;
  while (start < now + AHEAD) {
    const part = Math.min(14, Math.floor((start - now + HOUR) / PART));
    const roll = random();
    const [web, render, mobile] = SENDERS;
    const sender =
      roll < web.share
        ? web
        : roll < web.share + render.share
          ? render
          : mobile;
    const made = making[part] * SECOND * (0.94 + random() * 0.06);
    const share = id === "queue" ? sender.wait : 1;
    const waitedMs = Math.round(
      waiting[part] * share * SECOND * (0.9 + random() * 0.2),
    );
    const failed = id === "incident" && part > 3 && random() < 0.13;
    list.push({
      ...from,
      id: idFrom(random),
      keyId: sender.keyId,
      tag: null,
      sentAt: Math.round(start - waitedMs),
      tookMs: Math.round(waitedMs + made),
      waitedMs,
      status: failed ? "failed" : "succeeded",
      outcome: failed ? "failed" : "succeeded",
      code: failed ? "INTERNAL.BAD_OUTPUT.01" : null,
    });
    ends.push(start + made);
    // The next one starts when a place is free.
    const free = ends.sort((a, b) => b - a)[atOnce[part] - 1] ?? 0;
    start = Math.max(start + (making[part] * SECOND) / atOnce[part], free);
  }
  return list;
}

/** The example account while its requests are slow. */
export function performanceExample(
  account: Pick<DemoState, "account">,
  id: ExampleId,
  now: number,
) {
  const { state } = limitsExample(account, "near", now);
  return {
    state,
    /** Puts the slow hour in place of the account's own Gen-4.5 requests. */
    change(requests: readonly ApiRequest[], at: number): ApiRequest[] {
      const own = (one: ApiRequest) =>
        one.model === "gen4.5" && one.sentAt > now - HOUR - 2 * MINUTE;
      const like = requests.find(
        (one) => one.model === "gen4.5" && one.seconds === 5 && ran(one),
      );
      if (!like) return [...requests];
      const slow = busyHour(id, like, now)
        .filter(({ sentAt }) => sentAt <= at)
        .map((one): ApiRequest => {
          const elapsedMs = Math.min(one.tookMs, at - one.sentAt);
          if (elapsedMs >= one.tookMs) return { ...one, elapsedMs };
          const status = elapsedMs < one.waitedMs ? "queued" : "running";
          return { ...one, elapsedMs, status };
        });
      return [...slow, ...requests.filter((one) => !own(one))].sort(
        (a, b) => b.sentAt - a.sentAt,
      );
    },
    projectId: FIRST_PROJECT,
  };
}
