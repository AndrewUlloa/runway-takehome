// Simulated API keys. Nothing here can authenticate with Runway.

import { fill } from "../content/locales";

export const ENVIRONMENTS = ["development", "staging", "production"] as const;
/** One of the three above, or the ID of one that a project added. */
export type Environment = string;
/** The names every project starts with. A project can change them, so pages use
 * `environmentName`. */
export const ENVIRONMENT_NAMES: Record<Environment, string> = {
  development: "Development",
  staging: "Staging",
  production: "Production",
};

export const MAX_KEY_NAME_LENGTH = 64;
export const DAY_MS = 24 * 60 * 60 * 1000;

export interface ApiKey {
  id: string;
  /** Filled in when it is saved. */
  projectId?: string;
  /** Who made it. Filled in when it is saved, and missing on sample keys. */
  by?: string;
  name: string;
  environment: Environment;
  last4: string;
  createdAt: number;
  expiresAt: number | null;
  lastUsedAt: number | null;
  /** Disabling is final. */
  disabledAt: number | null;
  /** Who disabled it, for the audit log. */
  disabledBy?: string;
  /** Every monthly cap the key has had, oldest first. */
  caps?: Cap[];
  /** The last time it was rotated. */
  rotation?: Rotation;
  /** Set when the full key was found in public, and Runway disabled it. */
  leak?: Leak;
  /** Set when a key suddenly sends far more than usual. */
  unusual?: Unusual;
  /** Set when someone said that it may be public. */
  report?: Report;
  /** When someone tried to disable it and no answer came. */
  unanswered?: number;
}

export interface Report {
  by: string;
  at: number;
  /** Someone said that it's a false alarm. */
  dismissed?: boolean;
}

export interface Leak {
  /** The file it was found in, and the repository. */
  file: string;
  repository: string;
  at: number;
  /** Someone made a new key instead, or doesn't need one. */
  settled: boolean;
}

export interface Unusual {
  /** Requests in the last hour. */
  sent: number;
  /** What it sends in most hours. */
  usual: number;
  /** Where most of it came from. */
  app: string;
  /** Someone said that it's theirs. */
  expected: boolean;
  /** Someone made a new key, but hasn't disabled this one yet. */
  replaced: boolean;
}

/** The reported key is the old one now, so a new key is there to switch to. */
export const isReplaced = ({ report, rotation }: ApiKey) =>
  report !== undefined && rotation !== undefined && rotation.at >= report.at;

/** It may be public, and it still works. After a rotation, that lasts until the
 * old key stops. */
export const isReported = (key: ApiKey, now: number) =>
  key.disabledAt === null &&
  key.report !== undefined &&
  !key.report.dismissed &&
  (!isReplaced(key) || (key.rotation?.until ?? 0) > now);

/** Nobody has said yet whose traffic it is. */
export const isUnusual = ({ disabledAt, unusual }: ApiKey) =>
  disabledAt === null && unusual !== undefined && !unusual.expected;

/** The old key after a rotation. The key itself holds the new one. */
export interface Rotation {
  /** When the new key was made. */
  at: number;
  last4: string;
  /** When the old key stops. */
  until: number;
  /** When the old key would have expired by itself. */
  latest: number | null;
  /** Null until someone copies the new key. */
  copiedAt: number | null;
}

/** The most credits that a key or a project can use in a calendar month. */
export interface Cap {
  /** When it was saved. Requests before then were under the cap before it. */
  at: number;
  /** Null for no cap. */
  credits: number | null;
  /** Who saved it, for the audit log. */
  by?: string;
}

export interface NewKey {
  name: string;
  environment: Environment;
  /** When the key stops working, or null for no expiry. */
  expiresAt: number | null;
}

export function keyNameError(
  name: string,
  environment: Environment,
  existing: readonly ApiKey[],
  t = fill,
  environmentName = t(ENVIRONMENT_NAMES[environment] ?? environment),
): string | null {
  const trimmed = name.trim();
  if (trimmed === "")
    return t("Enter a name so you can tell this key apart later.");
  if (trimmed.length > MAX_KEY_NAME_LENGTH) {
    return t("Use {count} characters or fewer.", {
      count: String(MAX_KEY_NAME_LENGTH),
    });
  }
  const taken = existing.some(
    (key) =>
      key.disabledAt === null &&
      // The replacement for an expired key can have its name.
      (key.expiresAt === null || key.expiresAt > Date.now()) &&
      key.environment === environment &&
      key.name.toLowerCase() === trimmed.toLowerCase(),
  );
  return taken
    ? t("A {environment} key already uses this name. Choose another.", {
        environment: environmentName.toLowerCase(),
      })
    : null;
}

export function newSecret() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
  return `key_demo_${hex.join("")}`;
}

/**
 * Returns the stored record and the secret separately, so the secret can be
 * shown once and never saved. Real keys are `key_` and 128 hex characters.
 * The `key_demo_` prefix marks these as fake and keeps secret scanners quiet.
 */
export function createKey(
  input: NewKey,
  existing: readonly ApiKey[],
  now = Date.now(),
): { key: ApiKey; secret: string } {
  const error = keyNameError(input.name, input.environment, existing);
  if (error) throw new Error(error);

  const secret = newSecret();
  return {
    secret,
    key: {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      environment: input.environment,
      last4: secret.slice(-4),
      createdAt: now,
      expiresAt: input.expiresAt,
      lastUsedAt: null,
      disabledAt: null,
    },
  };
}
