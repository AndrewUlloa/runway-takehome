// Webhooks live in the open page only. Runway's API doesn't send them yet.

import type { Environment } from "@repo/shared/sim/keys";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

export const EVENTS = [
  "task.succeeded",
  "task.failed",
  "task.cancelled",
] as const;
export type TaskEvent = (typeof EVENTS)[number];

/** What an endpoint answered. Null when it took more than 10 seconds. */
export type Answer = 200 | 500 | 503 | null;

export interface Delivery {
  id: string;
  event: TaskEvent | "test";
  at: number;
  tries: { at: number; answer: Answer }[];
  /** `retrying` is tried again, and `missed` stopped when the webhook paused. */
  result: "accepted" | "failed" | "retrying" | "missed";
}

export interface Hook {
  id: string;
  host: string;
  path: string;
  environment: Environment;
  events: TaskEvent[];
  status: "on" | "off" | "failing" | "paused";
  /** The last four characters of its secret. The rest is shown once. */
  secret: string;
  /** When the secret before this one stops working. */
  oldUntil: number | null;
  /** When it began to fail, or was paused. */
  since: number | null;
  /** A paused webhook needs an accepted test before it can be turned on. */
  tested: boolean;
  /** Newest first. */
  deliveries: Delivery[];
}

export const urlOf = ({ host, path }: Hook) => `https://${host}${path}`;

export const EXAMPLES = [
  "working",
  "empty",
  "failing",
  "paused",
  "still-failing",
  "rejected",
  "silent",
] as const;
export type Example = (typeof EXAMPLES)[number];

/** What the endpoint answers from now on. */
export const answerIn = (example: Example): Answer =>
  example === "silent"
    ? null
    : ["failing", "still-failing", "rejected"].includes(example)
      ? 503
      : 200;

/** Up to 8 tries over 24 hours, waiting longer each time. */
const WAITS = [0, 1, 6, 36, 156, 456, 936, 1440].map(
  (minutes) => minutes * MINUTE,
);
const MISSED = 212;
const WAITING = 74;
const ACCEPTED = 40;

const idOf = (at: number, index: number) =>
  `evt_${((at / 1000 + index * 7_919_317) >>> 0).toString(16).padStart(8, "0")}`;

const eventAt = (index: number): TaskEvent =>
  index % 7 === 2 ? "task.failed" : "task.succeeded";

/** Deliveries that all failed until a moment, with the tries they had. */
function unanswered(
  ages: number[],
  now: number,
  until: number,
  result: "retrying" | "missed",
): Delivery[] {
  return ages.map((minutes, index) => {
    const at = until - minutes * MINUTE;
    return {
      id: idOf(at, index),
      event: eventAt(index),
      at,
      tries: WAITS.filter((wait) => at + wait <= Math.min(now, until)).map(
        (wait) => ({ at: at + wait, answer: 503 }),
      ),
      result,
    };
  });
}

const spread = (first: number[], total: number, last: number) => {
  const from = first[first.length - 1];
  const step = (last - from) / (total - first.length);
  return [
    ...first,
    ...Array.from({ length: total - first.length }, (_, index) =>
      Math.round(from + step * (index + 1)),
    ),
  ];
};

function accepted(now: number, newest: number, step: number): Delivery[] {
  return Array.from({ length: ACCEPTED }, (_, index): Delivery => {
    const at = now - (newest + index * step + (index % 3) * 2) * MINUTE;
    // One needed a second try, and one failed every time.
    if (index === 6) {
      const sent = at - DAY;
      return {
        id: idOf(sent, index),
        event: "task.succeeded",
        at: sent,
        tries: WAITS.map((wait) => ({ at: sent + wait, answer: 500 })),
        result: "failed",
      };
    }
    return {
      id: idOf(at, index),
      event: eventAt(index),
      at,
      tries: [
        ...(index === 3 ? [{ at, answer: 503 as const }] : []),
        { at: index === 3 ? at + MINUTE : at, answer: 200 },
      ],
      result: "accepted",
    };
  }).sort((a, b) => b.at - a.at);
}

export function sampleHooks(example: Example, now: number): Hook[] {
  if (example === "empty") return [];
  const failing = example === "failing";
  const paused = example === "paused" || example === "still-failing";
  const since = failing ? now - 8 * HOUR : paused ? now - 7 * HOUR : null;
  const base = {
    path: "/rw",
    events: ["task.succeeded", "task.failed"] as TaskEvent[],
    oldUntil: null,
    tested: false,
  };
  return [
    {
      ...base,
      id: "production",
      host: "api.northlight.example",
      environment: "production",
      status: failing ? "failing" : paused ? "paused" : "on",
      secret: "e51b",
      since,
      deliveries: failing
        ? unanswered(
            spread([2, 18, 33, 60, 85], WAITING, 478),
            now,
            now,
            "retrying",
          )
        : since !== null
          ? unanswered(
              spread([8, 19, 30, 54, 72], MISSED, 1435),
              now,
              since,
              "missed",
            )
          : accepted(now, 2, 9),
    },
    {
      ...base,
      id: "staging",
      host: "staging.northlight.example",
      environment: "staging",
      status: "on",
      secret: "7c04",
      since: null,
      deliveries: accepted(now, 180, 55),
    },
  ];
}

/** The next try, while there is one. */
export const nextTry = ({ at, tries, result }: Delivery) =>
  result === "retrying" && tries.length < WAITS.length
    ? at + WAITS[tries.length]
    : null;

/** Sends a delivery once more. */
export const tryAgain = (
  delivery: Delivery,
  answer: Answer,
  now: number,
): Delivery => ({
  ...delivery,
  tries: [...delivery.tries, { at: now, answer }],
  result: answer === 200 ? "accepted" : delivery.result,
});

export const testDelivery = (answer: Answer, now: number): Delivery => ({
  id: idOf(now, 1),
  event: "test",
  at: now,
  tries: [{ at: now, answer }],
  result: answer === 200 ? "accepted" : "failed",
});

const STATUSES: Record<TaskEvent, string> = {
  "task.succeeded": "SUCCEEDED",
  "task.failed": "FAILED",
  "task.cancelled": "CANCELLED",
};

export const bodyOf = ({ id, event, at }: Delivery) =>
  JSON.stringify(
    {
      id,
      type: event,
      createdAt: `${new Date(at).toISOString().slice(0, 19)}Z`,
      ...(event !== "test" && {
        task: {
          id: `${id.slice(4)}-6c24-4c16-946b-35dbbce2af2f`,
          status: STATUSES[event],
        },
      }),
    },
    null,
    2,
  );

/** The names and format of the Standard Webhooks specification. */
export const headersOf = ({ id, tries }: Delivery) =>
  [
    `webhook-id: ${id}`,
    `webhook-timestamp: ${Math.floor((tries.at(-1)?.at ?? 0) / 1000)}`,
    "webhook-signature: v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4=",
  ].join("\n");

/** A sample that signs nothing. */
export const newSecret = () =>
  `whsec_${btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(24))))}`;
