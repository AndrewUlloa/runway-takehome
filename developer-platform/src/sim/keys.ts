// Simulated API keys. Nothing here can authenticate with Runway.

export const ENVIRONMENTS = ["development", "staging", "production"] as const;
export type Environment = (typeof ENVIRONMENTS)[number];

export const MAX_KEY_NAME_LENGTH = 64;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface ApiKey {
  id: string;
  name: string;
  environment: Environment;
  last4: string;
  createdAt: number;
  expiresAt: number | null;
  lastUsedAt: number | null;
}

export interface NewKey {
  name: string;
  environment: Environment;
  /** Days until the key expires, or null for no expiry. */
  expiresInDays: number | null;
}

export function keyNameError(
  name: string,
  environment: Environment,
  existing: readonly ApiKey[],
): string | null {
  const trimmed = name.trim();
  if (trimmed === "") return "Enter a name for this key.";
  if (trimmed.length > MAX_KEY_NAME_LENGTH) {
    return `Use ${MAX_KEY_NAME_LENGTH} characters or fewer.`;
  }
  const taken = existing.some(
    (key) =>
      key.environment === environment &&
      key.name.toLowerCase() === trimmed.toLowerCase(),
  );
  return taken
    ? `A ${environment} key already uses this name. Choose another.`
    : null;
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

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"));
  const secret = `key_demo_${hex.join("")}`;

  return {
    secret,
    key: {
      id: crypto.randomUUID(),
      name: input.name.trim(),
      environment: input.environment,
      last4: secret.slice(-4),
      createdAt: now,
      expiresAt:
        input.expiresInDays === null
          ? null
          : now + input.expiresInDays * DAY_MS,
      lastUsedAt: null,
    },
  };
}
