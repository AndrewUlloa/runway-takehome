// The example organization: its people, how they log in, what keys are allowed
// to do, and who changed what. It is there once the sample is loaded.

import { DAY_MS } from "./keys";
import { projectsOf } from "./projects";
import type { DemoState } from "./store";

export const ORGANIZATION = "Northlight";
export const DOMAIN = "northlight.example";
const ME = "Maya Chen";

export const ROLE_NAMES = {
  owner: "Owner",
  admin: "Admin",
  developer: "Developer",
  billing: "Billing admin",
  viewer: "Viewer",
} as const;
export type Role = keyof typeof ROLE_NAMES;

export interface Person {
  name: string;
  email: string;
  role: Role;
}

const PEOPLE: readonly Person[] = [
  { name: ME, email: `maya@${DOMAIN}`, role: "owner" },
  { name: "Dana Wells", email: `dana@${DOMAIN}`, role: "admin" },
  { name: "Jonas Weber", email: `jonas@${DOMAIN}`, role: "developer" },
  { name: "Mei Tanaka", email: `mei@${DOMAIN}`, role: "billing" },
  { name: "Alex Kim", email: "alex@studiokim.example", role: "developer" },
  { name: "Sam Ortiz", email: "sam@ortiz.example", role: "viewer" },
];

export const PROVIDERS = {
  okta: "Okta",
  entra: "Microsoft Entra ID",
  google: "Google Workspace",
} as const;
export type Provider = keyof typeof PROVIDERS;

export interface KeyRules {
  /** The longest time a key can last, or null for no limit. */
  days: number | null;
  /** Who can create production keys. */
  creators: "admins" | "developers";
}

/** What someone changed. The page puts it into words. */
export type Change =
  | { what: "sso-connected" | "sso-required" | "sso-optional"; name: string }
  | { what: "removed"; name: string }
  | { what: "join-as"; role: Role }
  | { what: "codes-replaced" }
  | { what: "code-used" }
  | { what: "rule-scheduled" | "rule-moved"; startsAt: number }
  | { what: "rule-changed" }
  | { what: "rule-started"; keys: number }
  | { what: "invited"; name: string; role: Role }
  | { what: "role-changed"; name: string; from: Role; to: Role }
  | { what: "invoice"; name: string }
  | { what: "cap"; name: string; credits: number | null }
  | {
      what: "key-created" | "key-expired" | "key-disabled";
      name: string;
      last4: string;
    };

export type AuditEvent = Change & {
  at: number;
  /** Null when Runway did it. */
  who: string | null;
};

export interface Organization {
  /** Emails of people who were removed. */
  removed: string[];
  sso: {
    provider: Provider;
    /** The setup step that is next. It works after the test. */
    step: "domain" | "test" | "done";
    connectedAt: number;
    required: boolean;
  } | null;
  joinAs: {
    role: Role;
    /** Null for every project. */
    projects: string[] | null;
  };
  rules: KeyRules;
  /** Rules that start on a later day. */
  next: (KeyRules & { startsAt: number }) | null;
  /** The last rules that started, and the keys that stopped then. */
  started: { at: number; keys: string[] } | null;
  /** What the visitor changed, newest first. */
  events: AuditEvent[];
}

const DEFAULTS: Organization = {
  removed: [],
  sso: null,
  joinAs: { role: "viewer", projects: null },
  rules: { days: null, creators: "developers" },
  next: null,
  started: null,
  events: [],
};

export const organizationOf = ({ organization }: DemoState): Organization =>
  organization ?? DEFAULTS;

/** Saves a change, and adds it to the audit log. */
export function changeOrganization(
  state: DemoState,
  change: Partial<Organization>,
  changes: readonly Change[] = [],
  now = Date.now(),
): DemoState {
  const current = organizationOf(state);
  return {
    ...state,
    organization: {
      ...current,
      ...change,
      events: [
        ...changes.map((one) => ({ ...one, at: now, who: ME })).reverse(),
        ...current.events,
      ],
    },
  };
}

export function peopleOf(state: DemoState): Person[] {
  const { removed } = organizationOf(state);
  return PEOPLE.filter(({ email }) => !removed.includes(email));
}

/** Their address is outside the company, so its login provider can't know them. */
export const isOutside = ({ email }: Person) => !email.endsWith(`@${DOMAIN}`);

/** Working keys that would last longer than the rule allows on the day it
 * starts, in every project. */
export const breaking = (
  { keys }: DemoState,
  { days }: KeyRules,
  startsAt: number,
  now: number,
) =>
  days === null
    ? []
    : keys.filter(
        ({ disabledAt, expiresAt }) =>
          disabledAt === null &&
          (expiresAt === null ||
            (expiresAt > now && expiresAt > startsAt + days * DAY_MS)),
      );

const NOTICE_DAYS = 14;

/** The first days of the next months, with time to change the keys before. */
export function startDates(now: number, amount = 4): number[] {
  const today = new Date(now);
  return Array.from({ length: amount + 1 }, (_, month) =>
    new Date(today.getFullYear(), today.getMonth() + month + 1, 1).getTime(),
  )
    .filter((time) => time >= now + NOTICE_DAYS * DAY_MS)
    .slice(0, amount);
}

/** Once the day comes, the rules start and the keys that break them stop. */
export function startKeyRules(state: DemoState, now = Date.now()): DemoState {
  const current = organizationOf(state);
  const { next } = current;
  if (!next || next.startsAt > now) return state;
  const { startsAt, ...rules } = next;
  const stopped = new Set(
    breaking(state, rules, startsAt, startsAt).map(({ id }) => id),
  );
  return {
    ...state,
    keys: state.keys.map((key) =>
      stopped.has(key.id) ? { ...key, disabledAt: startsAt } : key,
    ),
    organization: {
      ...current,
      rules,
      next: null,
      started: { at: startsAt, keys: [...stopped] },
      events: [
        { what: "rule-started", keys: stopped.size, at: startsAt, who: null },
        ...current.events,
      ],
    },
  };
}

/** Keys in the sample that Maya didn't create. */
const JONAS_KEYS = [
  "sample-load-test",
  "sample-prototype",
  "sample-render-worker",
];
export const creatorOf = (keyId: string) =>
  JONAS_KEYS.includes(keyId) ? "Jonas Weber" : ME;

/** Everything that changed, newest first. Keys and caps come from the account,
 * so the log agrees with the other pages. */
export function auditLog(state: DemoState, now = Date.now()): AuditEvent[] {
  const { events, started } = organizationOf(state);
  const past = (days: number, hours: number, minutes: number) =>
    new Date(now - days * DAY_MS).setHours(hours, minutes, 0, 0);
  const all: AuditEvent[] = [
    ...events,
    {
      what: "invoice",
      name: "INV-1876",
      at: past(1, 11, 20),
      who: "Mei Tanaka",
    },
    {
      what: "role-changed",
      name: "Alex Kim",
      from: "viewer",
      to: "developer",
      at: past(2, 16, 41),
      who: ME,
    },
    {
      what: "invited",
      name: "Sam Ortiz",
      role: "viewer",
      at: past(8, 9, 15),
      who: ME,
    },
  ];
  for (const {
    id,
    name,
    last4,
    createdAt,
    expiresAt,
    disabledAt,
  } of state.keys) {
    const key = { name, last4 };
    all.push({
      what: "key-created",
      ...key,
      at: createdAt,
      who: creatorOf(id),
    });
    if (disabledAt !== null) {
      // The rule has a line of its own.
      if (!started?.keys.includes(id))
        all.push({ what: "key-disabled", ...key, at: disabledAt, who: ME });
    } else if (expiresAt !== null && expiresAt <= now)
      all.push({ what: "key-expired", ...key, at: expiresAt, who: null });
  }
  for (const { id, name } of projectsOf(state))
    for (const { at, credits } of state.settings[id]?.caps ?? [])
      all.push({
        what: "cap",
        name,
        credits,
        at: at || past(12, 10, 4),
        who: at ? ME : "Mei Tanaka",
      });
  return all.sort((a, b) => b.at - a.at);
}

const ADDRESSES: Record<string, string> = {
  "Jonas Weber": "198.51.100.7",
  "Mei Tanaka": "203.0.113.90",
};
/** The address a change came from, or null when Runway did it. */
export const addressOf = ({ who }: AuditEvent) =>
  who && (ADDRESSES[who] ?? "203.0.113.24");

export const KINDS = [
  "people",
  "keys",
  "money",
  "projects",
  "webhooks",
] as const;
export type Kind = (typeof KINDS)[number];

export function kindOf({ what }: Change): Kind {
  if (what.startsWith("key-") || what.startsWith("rule-")) return "keys";
  return what === "invoice" || what === "cap" ? "money" : "people";
}

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Sample codes. They are shown once and never saved. */
export const recoveryCodes = () =>
  Array.from({ length: 6 }, () => {
    const code = Array.from(
      crypto.getRandomValues(new Uint8Array(8)),
      (byte) => LETTERS[byte % LETTERS.length],
    ).join("");
    return `${code.slice(0, 4)}-${code.slice(4)}`;
  });
