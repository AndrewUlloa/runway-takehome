// Simulated generation tasks. State is worked out from the clock, so a run
// survives a reload and tests don't need to wait.
// Statuses and failure codes follow https://docs.dev.runwayml.com/errors/task-failures.md

import { creditCost, type Draft } from "./request";

export type TaskStatus =
  | "PENDING"
  | "THROTTLED"
  | "RUNNING"
  | "SUCCEEDED"
  | "FAILED"
  | "CANCELLED";

export type Scenario =
  | "success"
  | "throttled"
  | "moderated"
  | "withheld"
  | "internal";

interface Failure {
  failureCode: string;
  failure: string;
  /** Runway charges for input moderation and refunds other failures. */
  charged: boolean;
}

const FAILURES: Partial<Record<Scenario, Failure>> = {
  moderated: {
    failureCode: "SAFETY.INPUT.TEXT",
    failure: "The prompt was rejected by content moderation.",
    charged: true,
  },
  withheld: {
    failureCode: "SAFETY.OUTPUT.VIDEO",
    failure: "The result was held back by content moderation.",
    charged: false,
  },
  internal: {
    failureCode: "INTERNAL",
    failure: "Something went wrong while generating.",
    charged: false,
  },
};

const PENDING_MS = 1200;
const THROTTLED_MS = 4000;
const RUNNING_MS: Record<Scenario, number> = {
  success: 7000,
  throttled: 7000,
  moderated: 1500,
  withheld: 7000,
  internal: 4000,
};

/** Trial credits work only in the playground. API calls need paid credits. */
export type CreditSource = "trial" | "paid";

export interface Run {
  id: string;
  /** Filled in when it is saved. */
  projectId?: string;
  draft: Draft;
  scenario: Scenario;
  source: CreditSource;
  createdAt: number;
  cancelledAt: number | null;
}

export interface Task {
  id: string;
  status: TaskStatus;
  /** 0 to 1. Only meaningful while running. */
  progress: number;
  elapsedMs: number;
  /** The part of `elapsedMs` before it started running. */
  queuedMs: number;
  /** Credits held while the task is open, or charged once it ends. */
  credits: number;
  failure?: string;
  failureCode?: string;
}

export interface NewRun {
  draft: Draft;
  source: CreditSource;
  scenario?: Scenario;
}

export function startRun(
  { draft, source, scenario = "success" }: NewRun,
  now = Date.now(),
): Run {
  return {
    id: crypto.randomUUID(),
    draft,
    source,
    scenario,
    createdAt: now,
    cancelledAt: null,
  };
}

export function readTask(run: Run, now = Date.now()): Task {
  const runningAt =
    PENDING_MS + (run.scenario === "throttled" ? THROTTLED_MS : 0);
  const endsAt = runningAt + RUNNING_MS[run.scenario];
  const at = Math.max(0, (run.cancelledAt ?? now) - run.createdAt);
  const cost = creditCost(run.draft);
  const base = {
    id: run.id,
    progress: Math.min(
      1,
      Math.max(0, (at - runningAt) / RUNNING_MS[run.scenario]),
    ),
    elapsedMs: Math.min(at, endsAt),
    queuedMs: Math.min(at, runningAt),
    credits: cost,
  };

  if (run.cancelledAt !== null) {
    return { ...base, status: "CANCELLED", credits: 0 };
  }
  if (at < PENDING_MS) return { ...base, status: "PENDING" };
  if (at < runningAt) return { ...base, status: "THROTTLED" };
  if (at < endsAt) return { ...base, status: "RUNNING" };

  const failed = FAILURES[run.scenario];
  if (!failed) return { ...base, status: "SUCCEEDED" };
  return {
    ...base,
    status: "FAILED",
    credits: failed.charged ? cost : 0,
    failure: failed.failure,
    failureCode:
      run.scenario === "withheld" && run.draft.request.model === "gen4_image"
        ? "SAFETY.OUTPUT.IMAGE"
        : failed.failureCode,
  };
}

export function isFinished({ status }: Task): boolean {
  return (
    status === "SUCCEEDED" || status === "FAILED" || status === "CANCELLED"
  );
}

/** A finished task can't be cancelled, so it is returned unchanged. */
export function cancelRun(run: Run, now = Date.now()): Run {
  return isFinished(readTask(run, now)) ? run : { ...run, cancelledAt: now };
}
