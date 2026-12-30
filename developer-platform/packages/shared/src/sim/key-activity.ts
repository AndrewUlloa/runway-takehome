// What a key's own page shows about its requests, and the examples of the days
// when a key needs attention.

import {
  type ApiRequest,
  isOpen,
  lastUpdate,
  requestsOf,
} from "./console/ledger";
import { loadSample } from "./console/load-sample";
import { type ApiKey, DAY_MS } from "./keys";
import { changeOrganization, organizationOf } from "./organization";
import { FIRST_PROJECT } from "./projects";
import { changeKey, HOUR_MS, usedOldKey } from "./rotation";
import { type DemoState, emptyState } from "./store";

const HOURS = 6;

interface Used {
  /** 0 when nothing has. */
  lastUsedAt: number;
  /** Requests in the last hour. */
  hour: number;
}

export interface KeyActivity {
  /** The last full hours, newest first. */
  hours: { start: number; made: number }[];
  lastUsedAt: number;
  /** Requests in the last 24 hours. */
  day: number;
  /** Credits in the 24 hours before the last hourly update. */
  spent: number;
  /** Tasks that haven't finished. */
  running: number;
  /** The old key's own requests, and the new key's, after a rotation. */
  old: Used;
  fresh: Used;
}

const hoursBefore = (now: number, countIn: (start: number) => number) =>
  Array.from({ length: HOURS }, (_, index) => {
    const start = lastUpdate(now) - (index + 1) * HOUR_MS;
    return { start, made: countIn(start) };
  });

const spentIn = (requests: readonly ApiRequest[], now: number) => {
  const updated = lastUpdate(now);
  return requests
    .filter(
      ({ trial, sentAt }) =>
        !trial && sentAt >= updated - DAY_MS && sentAt < updated,
    )
    .reduce((sum, { charged }) => sum + charged, 0);
};

/** Credits that each key of a project used in the last 24 hours. */
export function spentByKey(state: DemoState, projectId: string, now: number) {
  const requests = requestsOf(state, projectId, now, 2);
  return new Map(
    state.keys.map(({ id }) => [
      id,
      spentIn(
        requests.filter(({ keyId }) => keyId === id),
        now,
      ),
    ]),
  );
}

export function activityOf(
  state: DemoState,
  key: ApiKey,
  now: number,
): KeyActivity {
  const requests = requestsOf(
    state,
    key.projectId ?? FIRST_PROJECT,
    now,
    2,
  ).filter(({ keyId }) => keyId === key.id);
  const used = (list: typeof requests): Used => ({
    lastUsedAt: list[0]?.sentAt ?? 0,
    hour: list.filter(({ sentAt }) => sentAt > now - HOUR_MS).length,
  });
  const today = requests.filter(({ sentAt }) => sentAt >= now - DAY_MS);
  return {
    hours: hoursBefore(
      now,
      (start) =>
        requests.filter(
          ({ sentAt }) => sentAt >= start && sentAt < start + HOUR_MS,
        ).length,
    ),
    lastUsedAt: Math.max(key.lastUsedAt ?? 0, requests[0]?.sentAt ?? 0),
    day: today.length,
    spent: spentIn(requests, now),
    running: requests.filter(isOpen).length,
    old: used(requests.filter((one) => usedOldKey(key, one))),
    fresh: used(requests.filter((one) => !usedOldKey(key, one))),
  };
}

/** These show on the list of keys too. */
export const LIST_EXAMPLES = [
  "leaked",
  "maybe-leaked",
  "unusual",
  "failed",
  "no-answer",
] as const;
export type ListExampleId = (typeof LIST_EXAMPLES)[number];

export const isListExample = (id: string | null): id is ListExampleId =>
  LIST_EXAMPLES.includes(id as ListExampleId);

const WEB = "sample-production-web";
const WORKER = "sample-render-worker";

/** The key that each of them is about. */
export const LISTED_KEYS: Record<ListExampleId, string> = {
  leaked: WORKER,
  "maybe-leaked": WORKER,
  unusual: WEB,
  failed: WEB,
  "no-answer": WEB,
};

export const KEY_EXAMPLES = [
  "leaked",
  "maybe-leaked",
  "unusual",
  "tomorrow",
  "failing",
  "unused",
  "switching",
  "quiet",
  "cap-near",
  "cap-reached",
  "rule",
  "failed",
  "no-answer",
] as const;
export type KeyExampleId = (typeof KEY_EXAMPLES)[number];

export const isKeyExample = (id: string | null): id is KeyExampleId =>
  KEY_EXAMPLES.includes(id as KeyExampleId);

export interface KeyExample {
  state: DemoState;
  keyId: string;
  activity: KeyActivity;
  /** Credits this month, by key. */
  used: Record<string, number>;
  /** What happens to the first change. */
  first?: "failed" | "unknown";
  /** Where the old key's requests came from. */
  from?: { app: string; version: string };
}

const endOfDay = (time: number) => new Date(time).setHours(23, 59, 59, 0);

/** One key of the example account. A visitor sees it without changing their
 * own account. */
export function keyExample(
  { account, organization }: Pick<DemoState, "account" | "organization">,
  id: KeyExampleId,
  now: number,
): KeyExample {
  const loaded = loadSample({ ...emptyState(), account }, now);
  // The same person looks at it, so their role decides what they can do.
  const { viewer, joined, access, removed } = organizationOf({
    ...loaded,
    organization,
  });
  const sample = changeOrganization(loaded, {
    viewer,
    joined,
    access,
    removed,
  });
  const from = (
    keyId: string,
    made: number[],
    change: Partial<ApiKey>,
    activity: Partial<KeyActivity>,
  ): KeyExample => {
    let index = 0;
    return {
      state: changeKey(sample, keyId, (key) => ({ ...key, ...change })),
      keyId,
      used: {},
      activity: {
        hours: hoursBefore(now, () => made[index++] ?? 0),
        lastUsedAt: now,
        day: 0,
        spent: 0,
        running: 0,
        // Until a rotation in the example, every request came with this key.
        old: { lastUsedAt: activity.lastUsedAt ?? now, hour: made[0] ?? 0 },
        fresh: { lastUsedAt: 0, hour: 0 },
        ...activity,
      },
    };
  };
  const web = WEB;
  const worker = WORKER;
  const load = "sample-load-test";
  const busy = [51, 52, 47, 55, 49, 44];
  const steady = [26, 27, 24, 29, 25, 23];
  const minutes = (count: number) => now - count * 60 * 1000;

  if (id === "tomorrow")
    return from(
      worker,
      steady,
      { expiresAt: endOfDay(now + DAY_MS) },
      { day: 612, spent: 642, running: 2 },
    );
  if (id === "leaked") {
    const at = minutes(18);
    return from(
      worker,
      [21, 27, 24, 29, 25, 23],
      {
        lastUsedAt: at,
        disabledAt: at,
        disabledBy: "Runway",
        leak: {
          file: "config.js",
          repository: "northlight/web",
          at,
          settled: false,
        },
      },
      { lastUsedAt: at, day: 612, spent: 642 },
    );
  }
  if (id === "maybe-leaked")
    return from(
      worker,
      steady,
      { lastUsedAt: now, report: { by: "Jonas Weber", at: minutes(18) } },
      { day: 612, spent: 642, running: 2 },
    );
  if (id === "unusual") {
    const lastUsedAt = minutes(2);
    return from(
      web,
      [6200, ...busy.slice(1)],
      {
        lastUsedAt,
        unusual: {
          sent: 6200,
          usual: 50,
          app: "curl",
          expected: false,
          replaced: false,
        },
      },
      { lastUsedAt, day: 7360, spent: 3480, running: 3 },
    );
  }
  if (id === "failing")
    return from(
      "sample-hackathon",
      [3, 2, 1, 2, 1, 2],
      {},
      { lastUsedAt: minutes(2), day: 38 },
    );
  if (id === "unused")
    return from(
      "sample-prototype",
      [],
      {
        name: "Old test",
        createdAt: now - 166 * DAY_MS,
        expiresAt: endOfDay(now + 14 * DAY_MS),
      },
      { lastUsedAt: now - 92 * DAY_MS },
    );
  if (id === "switching" || id === "quiet") {
    const quiet = id === "quiet";
    return {
      ...from(
        web,
        busy,
        {
          last4: "9c71",
          createdAt: now - 2 * DAY_MS,
          expiresAt: now + 88 * DAY_MS,
          rotation: {
            at: now - 2 * DAY_MS,
            last4: "4f2a",
            until: now + DAY_MS,
            latest: null,
            copiedAt: now - 2 * DAY_MS,
          },
        },
        {
          day: 1210,
          spent: 1210,
          running: 3,
          old: {
            lastUsedAt: minutes(quiet ? 6 * 60 : 1),
            hour: quiet ? 0 : 46,
          },
          fresh: { lastUsedAt: now, hour: quiet ? 51 : 5 },
        },
      ),
      from: quiet ? undefined : { app: "Node.js SDK", version: "3.2" },
    };
  }
  if (id === "cap-near" || id === "cap-reached") {
    const near = id === "cap-near";
    return {
      ...from(
        load,
        near ? [31] : [14, 22, 31],
        {
          caps: [{ at: 0, credits: 500 }],
          createdAt: now - 45 * DAY_MS,
          expiresAt: now + 45 * DAY_MS,
        },
        {
          lastUsedAt: near ? now : minutes(2),
          day: near ? 31 : 67,
          spent: near ? 60 : 160,
        },
      ),
      used: { [load]: near ? 400 : 500 },
    };
  }
  if (id === "rule") {
    const example = from(
      worker,
      steady,
      {},
      { day: 612, spent: 642, running: 2 },
    );
    return {
      ...example,
      state: changeOrganization(example.state, {
        rules: { days: 90, creators: "developers" },
      }),
    };
  }
  return {
    ...from(
      web,
      busy,
      { lastUsedAt: minutes(2) },
      {
        lastUsedAt: minutes(2),
        day: 1210,
        spent: 1210,
        running: 3,
      },
    ),
    first: id === "failed" ? "failed" : "unknown",
  };
}
