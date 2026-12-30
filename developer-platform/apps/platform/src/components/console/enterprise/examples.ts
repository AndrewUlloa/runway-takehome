// Northlight on its way to a contract, from the first message to the end of
// setup. A pilot is another way there. Each example has its own day, and a
// reload starts it again.

const on = (month: number, date: number) =>
  new Date(2026, month - 1, date).getTime();

export const EXAMPLES = {
  ask: null,
  pilot: on(5, 1),
  ending: on(6, 11),
  used: on(6, 9),
  ended: on(6, 17),
  sign: on(5, 12),
  signed: on(5, 13),
  active: on(5, 17),
  progress: on(5, 18),
  done: on(5, 19),
  developer: on(5, 18),
  error: on(5, 17),
} as const satisfies Record<string, number | null>;
export type Example = keyof typeof EXAMPLES;

export const isExample = (id: string | null): id is Example =>
  id !== null && Object.hasOwn(EXAMPLES, id);

export const OWNER = "Dana Wells";
export const OWNER_EMAIL = "dana@northlight.example";
export const MANAGER = "Priya Nair";
export const ADMIN = "Maya Chen";
export const PROJECT = "Storyboard app";
export const FIRST_KEY = "Storyboard web";
export const CONTACT = "accounts@northlight.example";
export const ORDER = "PO-7731";
/** Credits that were bought before the contract. */
export const PURCHASED = 12_480;

export const AGREED = on(5, 8);
export const SENT = on(5, 11);
export const SIGNED = on(5, 12);
export const COUNTERSIGNED = on(5, 13);

export const PILOT_CREDITS = 100_000;
export const PILOT_TASKS = 20;
export const PILOT_STARTS = on(4, 17);
export const PILOT_ENDS = on(6, 16);

export type PilotExample = "pilot" | "ending" | "used" | "ended";
/** Pilot credits used by that day. */
export const PILOT_USED: Record<PilotExample, number> = {
  pilot: 21_300,
  ending: 84_600,
  used: PILOT_CREDITS,
  ended: 91_200,
};

export const STEPS = ["sign-on", "contact", "team", "project", "key"] as const;
export type Step = (typeof STEPS)[number];

/** The steps that are done when an example starts. */
export const DONE = {
  active: [],
  progress: ["sign-on", "contact", "team"],
  done: STEPS,
} as const satisfies Record<string, readonly Step[]>;
