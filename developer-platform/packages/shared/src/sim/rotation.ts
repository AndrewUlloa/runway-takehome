// Rotating a key gives it a new secret. The key keeps its ID, name, environment
// and cap, so its usage continues, and the old secret works for a while.

import {
  type ApiKey,
  DAY_MS,
  type NewKey,
  newSecret,
  type Rotation,
} from "./keys";
import { organizationOf } from "./organization";
import type { DemoState } from "./store";

export const HOUR_MS = 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

/** How long the old key can keep working, in hours. */
export const OVERLAPS = [1, 24, 72, 168] as const;

/** The new and the old key both work until this ends. Null when only one
 * does. */
export const rotationOf = (
  { rotation, disabledAt, expiresAt }: ApiKey,
  now: number,
) =>
  rotation &&
  disabledAt === null &&
  (expiresAt === null || expiresAt > now) &&
  rotation.until > now
    ? rotation
    : null;

/** The old key still stops when it expires. */
const within = (time: number, latest: number | null) =>
  latest === null ? time : Math.min(time, latest);

/** When the old key would stop. If nobody copied the last new key, the key that
 * the app uses keeps the time it had. */
export const oldKeyUntil = (key: ApiKey, overlap: number, now: number) => {
  const current = rotationOf(key, now);
  return current && current.copiedAt === null
    ? current.until
    : within(now + overlap, key.expiresAt);
};

/** The secret comes back apart from the record, because it is never saved. */
export function rotateKey(
  key: ApiKey,
  { overlap, expiresAt }: { overlap: number } & Pick<NewKey, "expiresAt">,
  now = Date.now(),
): { key: ApiKey; secret: string } {
  const secret = newSecret();
  const current = rotationOf(key, now);
  const old =
    current && current.copiedAt === null
      ? current
      : { last4: key.last4, latest: key.expiresAt };
  return {
    secret,
    key: {
      ...key,
      last4: secret.slice(-4),
      createdAt: now,
      expiresAt,
      rotation: {
        last4: old.last4,
        latest: old.latest,
        at: now,
        until: oldKeyUntil(key, overlap, now),
        copiedAt: null,
      },
    },
  };
}

/** Changes one key. */
export const changeKey = (
  state: DemoState,
  id: string,
  change: (key: ApiKey) => ApiKey,
): DemoState => ({
  ...state,
  keys: state.keys.map((key) => (key.id === id ? change(key) : key)),
});

/** Sets a report aside as a false alarm, or brings it back. */
export const dismissReport = (
  state: DemoState,
  id: string,
  dismissed: boolean,
) =>
  changeKey(state, id, (key) => ({
    ...key,
    report: key.report && { ...key.report, dismissed },
  }));

/** The old key 24 hours later, or when it expires. */
export const longerUntil = ({ until, latest }: Rotation) =>
  within(until + DAY_MS, latest);

const changeRotation = (
  key: ApiKey,
  change: (rotation: Rotation) => Partial<Rotation>,
): ApiKey =>
  key.rotation
    ? { ...key, rotation: { ...key.rotation, ...change(key.rotation) } }
    : key;

export const keepLonger = (key: ApiKey) =>
  changeRotation(key, (rotation) => ({ until: longerUntil(rotation) }));

export const disableOld = (key: ApiKey, now = Date.now()) =>
  changeRotation(key, () => ({ until: now }));

export const markCopied = (key: ApiKey, now = Date.now()) =>
  changeRotation(key, ({ copiedAt }) => ({ copiedAt: copiedAt ?? now }));

const SWITCH_FROM = 2 * MINUTE_MS;
const SWITCH_TO = 30 * MINUTE_MS;

/** Whether a request came with the old key. The sample app moves to the new one
 * over half an hour, once somebody has copied it. */
export function usedOldKey(
  { rotation }: ApiKey,
  { id, sentAt }: { id: string; sentAt: number },
) {
  if (!rotation) return false;
  const { at, until, copiedAt } = rotation;
  if (sentAt < at) return true;
  if (sentAt >= until) return false;
  if (copiedAt === null) return true;
  const share = (sentAt - copiedAt - SWITCH_FROM) / (SWITCH_TO - SWITCH_FROM);
  return Number.parseInt(id.slice(-1), 16) / 16 >= share;
}

/** The last moment a key made now, or at `madeAt`, can work by the
 * organization's rule. Null for no limit. */
export function latestExpiry(state: DemoState, madeAt: number) {
  const { rules, started } = organizationOf(state);
  return rules.days === null
    ? null
    : // Keys from before the rule count from the day it started.
      Math.max(madeAt, started?.at ?? 0) + rules.days * DAY_MS;
}

/** Whole days on the calendar, so something at the end of tomorrow is 1. */
export const daysUntil = (time: number, now: number) =>
  Math.round(
    (new Date(time).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) /
      DAY_MS,
  );
