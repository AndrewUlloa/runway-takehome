// What an account can use at once and in a day, for each model, and the
// examples of the days when it can't.

import {
  type CapUse,
  type ConsoleModel,
  capUse,
  requestsOf,
} from "./console/ledger";
import { loadSample } from "./console/load-sample";
import { SAMPLE_BALANCE, SAMPLE_CAP } from "./console/sample";
import { type ApiKey, type Cap, DAY_MS } from "./keys";
import { viewerOf } from "./organization";
import { FIRST_PROJECT, projectsOf } from "./projects";
import { changeSettings, settingsOf } from "./settings";
import { type DemoState, emptyState } from "./store";
import { purchaseLimit, TIERS } from "./tiers";

const HOUR_MS = 60 * 60 * 1000;

export type LimitKind = "daily" | "at-once" | "buying";

/** Asks Runway for more than the next tier gives. */
export interface LimitRequest {
  kind: LimitKind;
  model: ConsoleModel;
  amount: number;
  at: number;
  /** Who asked, and gets the answer. */
  email?: string;
}

/** One model over the last 24 hours, in all projects. */
export interface ModelUse {
  used: number;
  running: number;
  waiting: number;
  /** When the oldest requests stop counting, and how many do then. */
  frees: { at: number; count: number } | null;
  /** When the daily limit is reached at the pace of the last few hours. */
  reachedAt: number | null;
}

/** Runway's limits depend on the model. Every model here has the lower one. */
export const dailyLimit = (tier: number) => TIERS[tier - 1].daily[0];
export const atOnceLimit = (tier: number) => TIERS[tier - 1].atOnce[0];

/** Requests that start within this time are counted as one group. */
const GROUP_MS = 10 * 60 * 1000;
const PACE_HOURS = 3;

/** Requests that never started, such as those a cap stopped, don't count. */
export function modelUses(
  state: DemoState,
  now: number,
): Map<ConsoleModel, ModelUse> {
  const from = now - DAY_MS;
  const uses = new Map<ConsoleModel, ModelUse>();
  const { tier } = purchaseLimit(state, now);
  const limit = dailyLimit(tier);
  const counted = projectsOf(state)
    .flatMap(({ id }) => requestsOf(state, id, now, 2))
    .filter(
      ({ sentAt, code }) =>
        sentAt > from && !code?.startsWith("402") && !code?.startsWith("404"),
    );
  for (const model of new Set(counted.map((one) => one.model))) {
    const own = counted.filter((one) => one.model === model);
    const oldest = Math.min(...own.map(({ sentAt }) => sentAt));
    const recent = own.filter(
      ({ sentAt }) => sentAt > now - PACE_HOURS * HOUR_MS,
    ).length;
    const left = limit - own.length;
    uses.set(model, {
      used: own.length,
      running: own.filter(({ status }) => status === "running").length,
      waiting: own.filter(({ status }) => status === "queued").length,
      frees: {
        at: oldest + DAY_MS,
        count: own.filter(({ sentAt }) => sentAt < oldest + GROUP_MS).length,
      },
      reachedAt:
        recent && left > 0
          ? now + (left / recent) * PACE_HOURS * HOUR_MS
          : null,
    });
  }
  return uses;
}

/** A cap on a project or a key, and what it used this month. */
export interface Capped {
  /** The key's ID, or the project's. */
  id: string;
  projectId: string;
  keyId?: string;
  name: string;
  /** For a key, the project it is in. */
  project: string;
  use: CapUse;
}

const capOf = (caps: readonly Cap[] | undefined) => caps?.at(-1)?.credits;

/** Every project and key that has or had a cap, or else every project. Keys
 * that no longer work are left out. */
export function cappedOf(
  state: DemoState,
  now: number,
  used?: LimitsExample["used"],
): Capped[] {
  const projects = projectsOf(state);
  const useOf = (projectId: string, keyId?: string): CapUse => {
    const use = capUse(state, projectId, now, keyId);
    const made = used?.[keyId ?? projectId];
    if (made === undefined) return use;
    const reached = use.cap !== null && made >= use.cap;
    return { ...use, used: made, stoppedAt: reached ? now : null };
  };
  const every = projects.map(({ id, name }) => ({
    id,
    projectId: id,
    name,
    project: name,
    use: useOf(id),
  }));
  const works = ({ disabledAt, expiresAt }: ApiKey) =>
    disabledAt === null && (expiresAt === null || expiresAt > now);
  const keys = state.keys
    .filter((key) => capOf(key.caps) !== undefined && works(key))
    .map((key) => {
      const projectId = key.projectId ?? FIRST_PROJECT;
      return {
        id: key.id,
        projectId,
        keyId: key.id,
        name: key.name,
        project: projects.find(({ id }) => id === projectId)?.name ?? "",
        use: useOf(projectId, key.id),
      };
    });
  const capped = every.filter(
    ({ id }) => capOf(settingsOf(state, id).caps) !== undefined,
  );
  return [...(capped.length ? capped : every), ...keys];
}

/** When any cap was last saved. */
export const lastCapAt = ({ settings, keys }: DemoState) =>
  Math.max(
    0,
    ...[...Object.values(settings), ...keys].flatMap(({ caps = [] }) =>
      caps.map(({ at }) => at),
    ),
  );

/** Saves a cap for a project or a key. Null takes it off. */
export function setCap(
  state: DemoState,
  { projectId, keyId }: Pick<Capped, "projectId" | "keyId">,
  credits: number | null,
  now = Date.now(),
): DemoState {
  const cap: Cap = { at: now, credits, by: viewerOf(state).name };
  if (keyId === undefined)
    return changeSettings(state, projectId, {
      caps: [...settingsOf(state, projectId).caps, cap],
    });
  return {
    ...state,
    keys: state.keys.map((key) =>
      key.id === keyId ? { ...key, caps: [...(key.caps ?? []), cap] } : key,
    ),
  };
}

export const EXAMPLES = [
  "near",
  "reached",
  "project-near",
  "project-reached",
  "key-reached",
  "tier-5",
  "waiting",
  "busy",
  "approved",
  "declined",
] as const;
export type ExampleId = (typeof EXAMPLES)[number];

export const isLimitsExample = (id: string | null): id is ExampleId =>
  EXAMPLES.includes(id as ExampleId);

export interface LimitsExample {
  state: DemoState;
  model: ConsoleModel;
  use: ModelUse;
  /** Credits this month, by project or key. */
  used: Record<string, number>;
  /** The limit after Runway said yes. */
  raised?: number;
}

const LOAD_TEST = "sample-load-test";

/** The example account on a day when a limit matters. A visitor sees it
 * without changing their own account. */
export function limitsExample(
  { account }: Pick<DemoState, "account">,
  id: ExampleId,
  now: number,
): LimitsExample {
  const video = id === "waiting" || id === "busy";
  const quiet: ModelUse = {
    used: video ? 64 : 248,
    running: 0,
    waiting: 0,
    frees: { at: now + 24 * 60 * 1000, count: 40 },
    reachedAt: null,
  };
  const uses: Partial<Record<ExampleId, Partial<ModelUse>>> = {
    near: { used: 812, reachedAt: now + 4.5 * HOUR_MS },
    reached: { used: 1000 },
    "tier-5": { used: 9310, running: 11 },
    waiting: { running: 5, waiting: 14 },
    busy: { running: 3, waiting: 4 },
  };
  const state = loadSample({ ...emptyState(), account }, now);
  const payment = (days: number, credits: number) => ({
    at: now - days * DAY_MS,
    credits,
  });
  return {
    state: {
      ...state,
      keys: state.keys.map((key) =>
        key.id === LOAD_TEST && id === "key-reached"
          ? { ...key, caps: [{ at: 0, credits: 500 }] }
          : key,
      ),
      sample:
        id === "tier-5"
          ? {
              at: now,
              balance: 3_960_000,
              payments: Array.from({ length: 20 }, (_, index) =>
                payment(1 + index * 1.4, 500_000),
              ),
            }
          : {
              at: now,
              balance: SAMPLE_BALANCE,
              payments: [
                payment(11, 20_000),
                payment(21, 20_000),
                payment(31, 34_000),
                payment(50, 20_000),
              ],
            },
    },
    model: video ? "gen4.5" : "muse_image",
    use: { ...quiet, ...uses[id] },
    used: {
      [FIRST_PROJECT]:
        id === "project-near"
          ? 48_060
          : id === "project-reached"
            ? SAMPLE_CAP
            : 46_724,
      [LOAD_TEST]: 500,
    },
    raised: id === "approved" ? 15_000 : undefined,
  };
}
