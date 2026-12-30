import { DAY_MS } from "../keys";
import { FIRST_PROJECT } from "../projects";
import { withSampleRouters } from "../routers";
import { changeSettings, settingsOf } from "../settings";
import { type DemoState, TERMS_VERSION } from "../store";
import { requestsOf } from "./ledger";
import {
  CATALOG_PROJECT,
  SAMPLE_BALANCE,
  SAMPLE_CAP,
  SAMPLE_KEYS,
  type SampleKey,
  TOOLS_PROJECT,
} from "./sample";

/** After this, a new page works out the sample again from the present. */
const STALE_MS = 60 * 60 * 1000;

/** The dates that count from when the sample was loaded. */
const datesOf = (
  key: SampleKey,
  lastUsed: Map<string, number>,
  now: number,
) => ({
  expiresAt: key.expires === undefined ? null : now + key.expires * DAY_MS,
  lastUsedAt:
    lastUsed.get(key.id) ?? (key.used ? now - key.used * DAY_MS : null),
});

function lastUsedIn(state: DemoState, now: number) {
  const found = new Map<string, number>();
  for (const { id } of [{ id: FIRST_PROJECT }, ...state.projects])
    for (const { keyId, sentAt } of requestsOf(state, id, now))
      if (!found.has(keyId)) found.set(keyId, sentAt);
  return found;
}

/** Fills the visitor's project with the example account's activity. Their own
 * keys, runs and credits stay. */
export function loadSample(state: DemoState, now = Date.now()): DemoState {
  if (state.sample) return state;
  // A cap that the visitor already set stays.
  const { caps } = settingsOf(state, FIRST_PROJECT);
  const loaded: DemoState = {
    ...changeSettings(withSampleRouters(state), FIRST_PROJECT, {
      caps: caps.length ? caps : [{ at: 0, credits: SAMPLE_CAP }],
    }),
    sample: { at: now, balance: SAMPLE_BALANCE },
    projectId: FIRST_PROJECT,
    projects: [
      ...state.projects,
      { id: CATALOG_PROJECT, name: "Catalog tests" },
      { id: TOOLS_PROJECT, name: "Internal tools" },
    ],
    termsAccepted: state.termsAccepted ?? { version: TERMS_VERSION, at: now },
  };
  const lastUsed = lastUsedIn(loaded, now);
  return {
    ...loaded,
    keys: [
      ...state.keys,
      ...SAMPLE_KEYS.map((key) => ({
        id: key.id,
        projectId: key.projectId,
        name: key.name,
        environment: key.environment,
        last4: key.last4,
        createdAt: now - key.created * DAY_MS,
        disabledAt: null,
        ...(key.cap && { caps: [{ at: 0, credits: key.cap }] }),
        ...datesOf(key, lastUsed, now),
      })),
    ],
  };
}

/** Keeps a sample that was loaded earlier up to date, so "just now" stays true
 * on a later visit. */
export function refreshSample(state: DemoState, now = Date.now()): DemoState {
  const { sample } = state;
  if (!sample) return state;
  const sameDay =
    new Date(sample.at).toDateString() === new Date(now).toDateString();
  if (sameDay && now - sample.at < STALE_MS) return state;
  const next = { ...state, sample: { ...sample, at: now } };
  const lastUsed = lastUsedIn(next, now);
  const samples = new Map(SAMPLE_KEYS.map((key) => [key.id, key]));
  return {
    ...next,
    keys: state.keys.map((key) => {
      const from = samples.get(key.id);
      if (!from || key.disabledAt !== null) return key;
      const dates = datesOf(from, lastUsed, now);
      // An expiry that the visitor changed stays.
      const changed =
        key.expiresAt !== datesOf(from, lastUsed, sample.at).expiresAt;
      return {
        ...key,
        ...dates,
        expiresAt: changed ? key.expiresAt : dates.expiresAt,
      };
    }),
  };
}
