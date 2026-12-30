// What people in the example organization ask for, and the answers.

import { cardOf, pay } from "./billing";
import { DAY_MS } from "./keys";
import {
  type Ability,
  changeOrganization,
  organizationOf,
  type Person,
  peopleOf,
  type Role,
  viewerOf,
  whoMay,
} from "./organization";
import {
  type DemoState,
  MINIMUM_PURCHASE_CREDITS,
  TERMS_VERSION,
} from "./store";
import type { CardId } from "./tiers";

export type Wish =
  | { kind: "credits"; credits: number }
  | { kind: "role"; role: Role }
  | { kind: "terms" };

export type Ask = Wish & {
  id: string;
  /** Who asked. The name stays right after they leave. */
  name: string;
  email: string;
  note: string;
  sentAt: number;
  /** Emails of people who want the same credits. */
  also: string[];
  answer: { by: string; at: number; approved: boolean; note: string } | null;
  withdrawn?: boolean;
};

export type AskStatus = "open" | "approved" | "declined" | "ended" | "solved";

export const ASK_DAYS = 7;
/** How long an answer stays in the list. */
const KEPT_DAYS = 90;

/** What each request needs from the person who answers it. */
const NEEDS: Record<Ask["kind"], Ability> = {
  credits: "credits",
  role: "people",
  terms: "people",
};

/** Requests that are part of the example. */
const samples = (loadedAt: number): Ask[] => {
  const past = (days: number, hours: number, minutes: number) =>
    new Date(loadedAt - days * DAY_MS).setHours(hours, minutes, 0, 0);
  const common = { also: [], answer: null };
  return [
    {
      ...common,
      id: "sample-credits",
      kind: "credits",
      credits: 5000,
      name: "Jonas Weber",
      email: "jonas@northlight.example",
      note: "We render the spring campaign this week. Could you add 5,000?",
      sentAt: loadedAt - 8 * 60 * 1000,
    },
    {
      ...common,
      id: "sample-role",
      kind: "role",
      role: "developer",
      name: "Sam Ortiz",
      email: "sam@ortiz.example",
      note: "I need an API key for our app.",
      sentAt: past(1, 15, 20),
    },
    {
      ...common,
      id: "sample-approved",
      kind: "role",
      role: "developer",
      name: "Alex Kim",
      email: "alex@studiokim.example",
      note: "",
      sentAt: past(2, 10, 12),
      answer: {
        by: "Maya Chen",
        at: past(2, 16, 41),
        approved: true,
        note: "",
      },
    },
    {
      ...common,
      id: "sample-ended",
      kind: "credits",
      credits: 2000,
      name: "Jonas Weber",
      email: "jonas@northlight.example",
      note: "",
      sentAt: past(25, 9, 30),
    },
  ];
};

export const askEndsAt = ({ sentAt }: Ask) => sentAt + ASK_DAYS * DAY_MS;

export function statusOf(
  state: DemoState,
  ask: Ask,
  now = Date.now(),
): AskStatus {
  if (ask.answer) return ask.answer.approved ? "approved" : "declined";
  if (solvedAt(state, ask) !== null) return "solved";
  return askEndsAt(ask) <= now ? "ended" : "open";
}

/** When it got what it asked for in another way, such as a purchase. */
export function solvedAt(state: DemoState, ask: Ask): number | null {
  const inTime = (at: number) => at > ask.sentAt && at < askEndsAt(ask);
  switch (ask.kind) {
    case "credits":
      return (
        state.payments.find(
          ({ at, credits }) => inTime(at) && credits >= ask.credits,
        )?.at ?? null
      );
    case "terms": {
      const { termsAccepted } = state;
      return termsAccepted?.version === TERMS_VERSION &&
        inTime(termsAccepted.at)
        ? termsAccepted.at
        : null;
    }
    case "role": {
      const person = peopleOf(state).find(({ email }) => email === ask.email);
      if (person?.role !== ask.role) return null;
      const changed = organizationOf(state).events.find(
        (event) =>
          event.what === "role-changed" &&
          event.name === ask.name &&
          event.to === ask.role,
      );
      return changed?.at ?? ask.sentAt;
    }
  }
}

/** Every request of the last 90 days, newest first. */
export function asksOf(state: DemoState, now = Date.now()): Ask[] {
  const { asks } = organizationOf(state);
  const saved = new Set(asks.map(({ id }) => id));
  return [
    ...asks,
    ...(state.sample ? samples(state.sample.at) : []).filter(
      ({ id }) => !saved.has(id),
    ),
  ]
    .filter(
      ({ withdrawn, sentAt }) =>
        !withdrawn && sentAt > now - KEPT_DAYS * DAY_MS,
    )
    .sort((a, b) => b.sentAt - a.sentAt);
}

/** Open requests that this person can answer. Someone who left needs nothing. */
export function waitingFor(
  state: DemoState,
  person: Person,
  now = Date.now(),
): Ask[] {
  const here = new Set(peopleOf(state).map(({ email }) => email));
  return asksOf(state, now).filter(
    (ask) =>
      here.has(ask.email) &&
      ask.email !== person.email &&
      canAnswer(person, ask) &&
      statusOf(state, ask, now) === "open",
  );
}

export const canAnswer = (person: Person, { kind }: Pick<Ask, "kind">) =>
  kind === "credits"
    ? ["owner", "admin", "billing"].includes(person.role)
    : ["owner", "admin"].includes(person.role);

/** Who gets the request. */
export const answerers = (state: DemoState, kind: Ask["kind"]) =>
  whoMay(state, NEEDS[kind]).filter(
    ({ email }) => email !== viewerOf(state).email,
  );

/** An open request for credits from someone else. */
export const sameWish = (state: DemoState, now = Date.now()) =>
  asksOf(state, now).find(
    (ask) =>
      ask.kind === "credits" &&
      ask.email !== viewerOf(state).email &&
      statusOf(state, ask, now) === "open",
  );

/** Requests this person sent, or joined. */
export const asksFrom = (
  state: DemoState,
  { email }: Person,
  now = Date.now(),
) =>
  asksOf(state, now).filter(
    (ask) => ask.email === email || ask.also.includes(email),
  );

const saved = (state: DemoState, next: Ask) => [
  next,
  ...organizationOf(state).asks.filter(({ id }) => id !== next.id),
];

export function ask(
  state: DemoState,
  id: string,
  wish: Wish,
  note: string,
  now = Date.now(),
): DemoState {
  const { name, email } = viewerOf(state);
  return changeOrganization(state, {
    asks: saved(state, {
      ...wish,
      id,
      name,
      email,
      note,
      sentAt: now,
      also: [],
      answer: null,
    }),
  });
}

/** Saves a change to a request that is there. */
export const changeAsk = (
  state: DemoState,
  id: string,
  change: Partial<Pick<Ask, "also" | "answer" | "withdrawn">>,
): DemoState => {
  const found = asksOf(state).find((one) => one.id === id);
  return found
    ? changeOrganization(state, { asks: saved(state, { ...found, ...change }) })
    : state;
};

/** Gives the person what they asked for, or tells them no. Accepting the terms
 * happens in the terms themselves. */
export function answer(
  state: DemoState,
  id: string,
  approved: boolean,
  note = "",
  now = Date.now(),
  card: CardId = cardOf(state) ?? "4242",
): DemoState {
  const found = asksOf(state, now).find((one) => one.id === id);
  if (!found || statusOf(state, found, now) !== "open") return state;
  const by = viewerOf(state).name;
  const after = changeAsk(state, id, {
    answer: { by, at: now, approved, note: note.trim() },
  });
  const { name, email } = found;
  if (!approved)
    return changeOrganization(after, {}, [{ what: "declined", name }], now);
  if (found.kind === "credits")
    return changeOrganization(
      pay(after, found.credits / 100, { card, now }),
      {},
      [{ what: "credits-added", name, credits: found.credits }],
      now,
    );
  const person = peopleOf(state).find((one) => one.email === email);
  if (found.kind !== "role" || !person) return after;
  const { role } = found;
  return changeOrganization(
    after,
    {
      access: {
        ...organizationOf(after).access,
        [email]: { role, projects: role === "admin" ? null : person.projects },
      },
    },
    [{ what: "role-changed", name, from: person.role, to: role }],
    now,
  );
}

export const MAX_ASK_CREDITS = 1_000_000;
/** Credits are sold in whole dollars. */
export const askError = (amount: number) =>
  !Number.isFinite(amount) || amount < MINIMUM_PURCHASE_CREDITS
    ? "low"
    : amount > MAX_ASK_CREDITS
      ? "high"
      : amount % 100 !== 0
        ? "step"
        : null;
