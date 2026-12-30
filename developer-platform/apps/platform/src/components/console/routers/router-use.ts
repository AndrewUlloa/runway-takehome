import type { ApiRequest } from "@repo/shared/sim/console/ledger";
import { DAY_MS } from "@repo/shared/sim/keys";

const WEEK_MS = 7 * DAY_MS;

export interface RouterUse {
  week: number;
  lastUsedAt: number | null;
  /** When each key last sent a request with it, newest first. */
  keys: { id: string; usedAt: number }[];
}

/** What used a router in the last 30 days. `requests` are newest first. */
export function routerUse(
  requests: readonly ApiRequest[],
  id: string,
  now: number,
): RouterUse {
  const own = requests.filter(({ configId }) => configId === id);
  const keys = new Map<string, number>();
  for (const { keyId, sentAt } of own)
    if (!keys.has(keyId)) keys.set(keyId, sentAt);
  return {
    week: own.filter(({ sentAt }) => sentAt > now - WEEK_MS).length,
    lastUsedAt: own[0]?.sentAt ?? null,
    keys: Array.from(keys, ([key, usedAt]) => ({ id: key, usedAt })),
  };
}
