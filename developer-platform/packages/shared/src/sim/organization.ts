// The example organization: its people, how they log in, what keys are allowed
// to do, and who changed what. It is there once the sample is loaded.

import type { Ask } from "./approvals";
import { type ApiKey, DAY_MS } from "./keys";
import { FIRST_PROJECT, projectsOf } from "./projects";
import { leftLinks } from "./sample-links";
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
  /** Null for every project, also ones that are made later. */
  projects: string[] | null;
  /** Days since they last used the console. */
  seen: number;
}

const FOUNDER: Person = {
  name: ME,
  email: `maya@${DOMAIN}`,
  role: "owner",
  projects: null,
  seen: 0,
};

const PEOPLE: readonly Person[] = [
  FOUNDER,
  {
    name: "Dana Wells",
    email: `dana@${DOMAIN}`,
    role: "admin",
    projects: null,
    seen: 0,
  },
  {
    name: "Jonas Weber",
    email: `jonas@${DOMAIN}`,
    role: "developer",
    projects: null,
    seen: 0,
  },
  {
    name: "Mei Tanaka",
    email: `mei@${DOMAIN}`,
    role: "billing",
    projects: null,
    seen: 0,
  },
  {
    name: "Alex Kim",
    email: "alex@studiokim.example",
    role: "developer",
    projects: [FIRST_PROJECT],
    seen: 1,
  },
  {
    name: "Sam Ortiz",
    email: "sam@ortiz.example",
    role: "viewer",
    projects: [FIRST_PROJECT],
    seen: 11,
  },
];

export interface Invitation {
  id: string;
  email: string;
  /** Known once they sign up. */
  name: string;
  role: Role;
  projects: string[] | null;
  /** Who sent it. */
  by: string;
  sentAt: number;
  /** It was sent again, so an older link stopped working. */
  again?: boolean;
  /** Withdrawn and joined ones stay, so their links can say what happened. */
  state: "open" | "withdrawn" | "joined";
}

export const INVITATION_DAYS = 7;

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
  | {
      what: "removed" | "left" | "joined" | "projects-changed" | "withdrew";
      name: string;
    }
  | { what: "keys-given"; name: string; keys: number }
  | { what: "join-as"; role: Role }
  | { what: "codes-replaced" }
  | { what: "code-used" }
  | { what: "rule-scheduled" | "rule-moved"; startsAt: number }
  | { what: "rule-changed" }
  | { what: "rule-started"; keys: number }
  | { what: "invited"; name: string; role: Role }
  | { what: "role-changed"; name: string; from: Role; to: Role }
  | {
      what:
        | "transfer-asked"
        | "transfer-cancelled"
        | "transfer-declined"
        | "owner-changed"
        | "renamed";
      name: string;
    }
  | { what: "closed"; keys: number }
  | { what: "reopened" }
  | { what: "declined"; name: string }
  | { what: "credits-added"; name: string; credits: number }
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

/** The owner asked someone to take over. */
export interface Transfer {
  /** Their email. */
  to: string;
  sentAt: number;
  /** What the owner becomes. */
  becomes: "admin" | "developer" | "leave";
  /** Nothing changes until they accept. */
  declined?: boolean;
}

export interface Organization {
  name: string;
  /** Whose account the console is open in, by email. */
  viewer: string;
  /** People who joined through an invitation. */
  joined: Person[];
  /** Roles and projects that changed, by email. */
  access: Record<string, Pick<Person, "role" | "projects">>;
  invitations: Invitation[];
  /** Who a key belongs to now, by key. The rest belong to who made them. */
  keepers: Record<string, string>;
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
  transfer: Transfer | null;
  /** Set while it is closed. Its keys stopped becomes, and stay off. */
  closed: {
    at: number;
    by: string;
    /** Autobilling was on. It stays off afterwards. */
    autobilled: boolean;
  } | null;
  /** Keys that stopped because the organization closed. */
  closedKeys: string[];
  /** What people asked for. */
  asks: Ask[];
  /** What the visitor changed, newest first. */
  events: AuditEvent[];
}

const DEFAULTS: Organization = {
  name: ORGANIZATION,
  viewer: FOUNDER.email,
  joined: [],
  access: {},
  invitations: [],
  keepers: {},
  removed: [],
  sso: null,
  joinAs: { role: "viewer", projects: null },
  rules: { days: null, creators: "developers" },
  next: null,
  started: null,
  transfer: null,
  closed: null,
  closedKeys: [],
  asks: [],
  events: [],
};

export const organizationOf = ({ organization }: DemoState): Organization =>
  organization ? { ...DEFAULTS, ...organization } : DEFAULTS;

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
        ...changes
          .map((one) => ({ ...one, at: now, who: viewerOf(state).name }))
          .reverse(),
        ...current.events,
      ],
    },
  };
}

export function peopleOf(state: DemoState): Person[] {
  const { removed, joined, access } = organizationOf(state);
  const back = new Set(joined.map(({ email }) => email));
  return [
    ...(state.sample ? PEOPLE : [FOUNDER]).filter(
      ({ email }) => !back.has(email),
    ),
    ...joined,
  ]
    .filter(({ email }) => !removed.includes(email))
    .map((person) => ({ ...person, ...access[person.email] }));
}

/** One person on their own never sees the word organization. */
export const isTeam = (state: DemoState) => peopleOf(state).length > 1;

/** The person who uses the console now. The account menu can switch, so a
 * visitor sees what each role sees. */
export function viewerOf(state: DemoState): Person {
  const { viewer } = organizationOf(state);
  const people = peopleOf(state);
  return people.find(({ email }) => email === viewer) ?? people[0] ?? FOUNDER;
}

const ALLOWED = {
  people: ["owner", "admin"],
  credits: ["owner", "admin", "billing"],
  keys: ["owner", "admin", "developer"],
  /** Use the playground's models. */
  run: ["owner", "admin", "billing", "developer"],
  /** Make a result public. */
  share: ["owner", "admin", "developer"],
  /** Transfer or close the organization. */
  organization: ["owner"],
  /** Single sign-on, key rules and the audit log. */
  security: ["owner", "admin"],
  /** Create, rename and archive projects, and change their environments. */
  projects: ["owner", "admin"],
  /** Webhooks and Model Routers. */
  connections: ["owner", "admin", "developer"],
} as const satisfies Record<string, readonly Role[]>;
export type Ability = keyof typeof ALLOWED;

export const may = ({ role }: Pick<Person, "role">, ability: Ability) =>
  (ALLOWED[ability] as readonly Role[]).includes(role);

/** Everyone who can do something, the owner first. */
export const whoMay = (state: DemoState, ability: Ability) =>
  peopleOf(state)
    .filter((person) => may(person, ability))
    .sort((a, b) => Number(b.role === "owner") - Number(a.role === "owner"));

export const firstName = (name: string) => name.split(" ")[0];

/** An invitation that is part of the example, sent the day it was loaded. */
const NOOR: Omit<Invitation, "sentAt"> = {
  id: "noor",
  email: `noor@${DOMAIN}`,
  name: "Noor Haddad",
  role: "viewer",
  projects: [FIRST_PROJECT],
  by: ME,
  state: "open",
};

export function invitationsOf(state: DemoState): Invitation[] {
  const { invitations } = organizationOf(state);
  return state.sample && !invitations.some(({ id }) => id === NOOR.id)
    ? [{ ...NOOR, sentAt: state.sample.at }, ...invitations]
    : invitations;
}

export const endOf = ({ sentAt }: Invitation) =>
  sentAt + INVITATION_DAYS * DAY_MS;

/** Adds one, or saves a change to one. */
export const saveInvitation = (
  state: DemoState,
  next: Invitation,
): Pick<Organization, "invitations"> => {
  const all = invitationsOf(state);
  return {
    invitations: all.some(({ id }) => id === next.id)
      ? all.map((one) => (one.id === next.id ? next : one))
      : [...all, next],
  };
};

/** Nobody can type an address in this demo, so each invitation takes the next
 * of these. */
const GUESTS = [
  "Jonas Weber",
  "Noor Haddad",
  "Leo Marin",
  "Ines Duarte",
  "Theo Brandt",
  "Ada Lund",
];
export function nextGuest(state: DemoState): Pick<Person, "name" | "email"> {
  const known = new Set([
    ...peopleOf(state).map(({ email }) => email),
    ...organizationOf(state).removed,
    ...invitationsOf(state).map(({ email }) => email),
  ]);
  const address = (name: string) =>
    `${firstName(name).toLowerCase()}@${DOMAIN}`;
  const name = GUESTS.find((one) => !known.has(address(one)));
  if (name) return { name, email: address(name) };
  let number = 1;
  while (known.has(`guest${number}@${DOMAIN}`)) number += 1;
  return { name: `Guest ${number}`, email: `guest${number}@${DOMAIN}` };
}

/** They join, and the console opens in their account. */
export function join(state: DemoState, invitation: Invitation): DemoState {
  const { joined, removed } = organizationOf(state);
  const { name, email, role, projects } = invitation;
  const change = {
    ...saveInvitation(state, { ...invitation, state: "joined" }),
    joined: [
      ...joined.filter((one) => one.email !== email),
      { name, email, role, projects, seen: 0 },
    ],
    removed: removed.filter((one) => one !== email),
    viewer: email,
  };
  // Their own name goes in the log, so they have to be here first.
  return changeOrganization(changeOrganization(state, change), {}, [
    { what: "joined", name },
  ]);
}

/** Takes someone out. Their keys keep working. */
export function remove(state: DemoState, person: Person): DemoState {
  const { removed, joined, access } = organizationOf(state);
  const mine = viewerOf(state).email === person.email;
  return changeOrganization(
    state,
    {
      removed: [...removed, person.email],
      joined: joined.filter(({ email }) => email !== person.email),
      access: Object.fromEntries(
        Object.entries(access).filter(([email]) => email !== person.email),
      ),
    },
    [{ what: mine ? "left" : "removed", name: person.name }],
  );
}

/** Takes someone out who chose to go. Someone else manages their keys. */
export function leave(
  state: DemoState,
  person: Person,
  keeper: string,
): DemoState {
  const keys = workingKeysOf(state, person.name);
  const after = remove(state, person);
  const { keepers } = organizationOf(after);
  return changeOrganization(after, {
    keepers: {
      ...keepers,
      ...Object.fromEntries(keys.map(({ id }) => [id, keeper])),
    },
  });
}

export const ownerOf = (state: DemoState) =>
  peopleOf(state).find(({ role }) => role === "owner") ?? FOUNDER;

export const TRANSFER_DAYS = 7;

/** The request to take over, and what became of it. It is gone once they accept,
 * or once either person leaves. */
export function transferOf(state: DemoState, now = Date.now()) {
  const { transfer } = organizationOf(state);
  const person =
    transfer && peopleOf(state).find(({ email }) => email === transfer.to);
  if (!person) return null;
  const endsAt = transfer.sentAt + TRANSFER_DAYS * DAY_MS;
  return {
    ...transfer,
    person,
    endsAt,
    status: transfer.declined
      ? ("declined" as const)
      : endsAt <= now
        ? ("ended" as const)
        : ("open" as const),
  };
}

/** The person who was asked becomes the owner. */
export function takeOver(state: DemoState, now = Date.now()): DemoState {
  const transfer = transferOf(state, now);
  if (transfer?.status !== "open") return state;
  const { person, becomes } = transfer;
  const before = ownerOf(state);
  const { access } = organizationOf(state);
  const after = changeOrganization(
    state,
    {
      transfer: null,
      access: {
        ...access,
        [person.email]: { role: "owner", projects: null },
        [before.email]: {
          role: becomes === "leave" ? "admin" : becomes,
          projects: null,
        },
      },
    },
    [{ what: "owner-changed", name: person.name }],
    now,
  );
  return becomes === "leave" ? leave(after, before, person.name) : after;
}

export const REOPEN_DAYS = 30;
export const reopenUntil = ({ at }: { at: number }) =>
  at + REOPEN_DAYS * DAY_MS;

/** Shared pages that anyone can open. All of them are off while the organization
 * is closed, and the same ones are back once it reopens. */
export const liveLinks = (state: DemoState) =>
  organizationOf(state).closed
    ? []
    : [...state.shares, ...leftLinks(state)].filter(
        ({ id, on }) => on && !state.reported.includes(id),
      );

/** Turns off every key and autobilling. People, projects and credits stay on record. */
export function close(state: DemoState, now = Date.now()): DemoState {
  const { closedKeys } = organizationOf(state);
  // The ones that expired stay expired.
  const active = new Set(
    state.keys
      .filter(
        ({ disabledAt, expiresAt }) =>
          disabledAt === null && (expiresAt === null || expiresAt > now),
      )
      .map(({ id }) => id),
  );
  return changeOrganization(
    {
      ...state,
      billing: { ...state.billing, autobilling: null },
      keys: state.keys.map((key) =>
        active.has(key.id) ? { ...key, disabledAt: now } : key,
      ),
    },
    {
      closed: {
        at: now,
        by: viewerOf(state).name,
        autobilled: state.billing.autobilling !== null,
      },
      closedKeys: [...closedKeys, ...active],
      transfer: null,
    },
    [{ what: "closed", keys: active.size }],
    now,
  );
}

/** Everything comes back except the keys, so a leaked one can't work again. */
export const reopen = (state: DemoState, now = Date.now()) =>
  changeOrganization(state, { closed: null }, [{ what: "reopened" }], now);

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
export const creatorOf = ({ id, by }: Pick<ApiKey, "id" | "by">) =>
  by ?? (JONAS_KEYS.includes(id) ? "Jonas Weber" : ME);

/** Who manages a key. It changes when someone leaves. */
export const keeperOf = (state: DemoState, key: Pick<ApiKey, "id" | "by">) =>
  organizationOf(state).keepers[key.id] ?? creatorOf(key);

/** Keys that still work, in every project. */
export const workingKeysOf = (
  state: DemoState,
  name: string,
  now = Date.now(),
) =>
  state.keys.filter(
    (key) =>
      key.disabledAt === null &&
      (key.expiresAt === null || key.expiresAt > now) &&
      keeperOf(state, key) === name,
  );

/** People who are gone while keys of theirs still work. */
export function leavers(state: DemoState): string[] {
  const here = new Set(peopleOf(state).map(({ name }) => name));
  const all = new Set(state.keys.map((key) => keeperOf(state, key)));
  return [...all].filter(
    (name) => !here.has(name) && workingKeysOf(state, name).length > 0,
  );
}

/** Everything that changed, newest first. Keys and caps come from the account,
 * so the log agrees with the other pages. */
export function auditLog(state: DemoState, now = Date.now()): AuditEvent[] {
  const { events, started, closedKeys } = organizationOf(state);
  const past = (days: number, hours: number, minutes: number) =>
    new Date(now - days * DAY_MS).setHours(hours, minutes, 0, 0);
  const sample: AuditEvent[] = [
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
  const all = [...events, ...(state.sample ? sample : [])];
  for (const key of state.keys) {
    const { id, name, last4, createdAt, expiresAt, disabledAt } = key;
    const named = { name, last4 };
    all.push({
      what: "key-created",
      ...named,
      at: createdAt,
      who: creatorOf(key),
    });
    if (disabledAt !== null) {
      // The rule and the closing have a line of their own.
      if (!started?.keys.includes(id) && !closedKeys.includes(id))
        all.push({
          what: "key-disabled",
          ...named,
          at: disabledAt,
          who: key.disabledBy ?? ME,
        });
    } else if (expiresAt !== null && expiresAt <= now)
      all.push({ what: "key-expired", ...named, at: expiresAt, who: null });
  }
  for (const { id, name } of projectsOf(state))
    for (const { at, credits, by } of state.settings[id]?.caps ?? [])
      all.push({
        what: "cap",
        name,
        credits,
        at: at || past(12, 10, 4),
        who: at ? (by ?? ME) : "Mei Tanaka",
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
  if (/^(keys?|rule)-/.test(what)) return "keys";
  return ["invoice", "cap", "credits-added"].includes(what)
    ? "money"
    : "people";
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
