// Demo state that follows a person from the docs to the console to the
// playground. It stays in this browser. Secrets are never written here.

import { autobill, type BillingState, emptyBilling } from "./billing";
import { arrivedCredits } from "./console/ledger";
import { giftedAway, type SentGift } from "./gifts";
import type { ApiKey } from "./keys";
import type { LimitRequest } from "./limits";
import { type Organization, viewerOf } from "./organization";
import { FIRST_PROJECT, type Project } from "./projects";
import type { CompareModel, GenerationRequest } from "./request";
import { type Router, withSampleRouters } from "./routers";
import type { ProjectSettings } from "./settings";
import { type CreditSource, type Run, readTask } from "./task";
import type { Payment } from "./tiers";

export const STORAGE_KEY = "runway-dev-concept";
/** The accepted version is stored so a wording change can ask again. */
export const TERMS_VERSION = "draft-1";
/** The person and project every sample screen uses. */
export const SAMPLE_PERSON = "Maya Chen";
export const SAMPLE_EMAIL = "maya@northlight.example";
export const SAMPLE_PROJECT = "Storyboard app";

/** A one-time trial. The amount is a proposal from the product plan. */
export const TRIAL_CREDITS = 100;

/** Runway's documented $10 minimum purchase, at $0.01 a credit. */
export const MINIMUM_PURCHASE_CREDITS = 1000;

/** One prompt, run on several models. */
export interface Comparison {
  prompt: string;
  models: CompareModel[];
  /** The video that Aleph 2.0 edits. The others use only the prompt. */
  videoUri?: string;
  /** The latest run of each model. */
  runs: Partial<Record<CompareModel, string>>;
  kept: CompareModel | null;
}

/** One model's result on a shared comparison. */
export interface SharedResult {
  request: GenerationRequest;
  clipSeconds: number | null;
  /** How long the run took. */
  elapsedMs: number;
  /** The person can leave a result out and bring it back later. */
  shown: boolean;
}

/** A result with a public page. The page opens only in this browser. */
export interface Share {
  id: string;
  /** What it shows. Later changes to the draft don't reach it. */
  request: GenerationRequest;
  clipSeconds: number | null;
  title: string;
  /** Who shared it, if it isn't the visitor. */
  by?: string;
  /** For screen readers. */
  alt: string;
  showPrompt: boolean;
  /** Missing on links made before the choice existed. */
  showInput?: boolean;
  /** For a comparison: its finished results. `request` is then the first one. */
  results?: SharedResult[];
  /** The model that the person kept, and whether the page says so. */
  pick?: string | null;
  showPick?: boolean;
  createdAt: number;
  on: boolean;
}

export interface DemoState {
  /** The sample account, once the sign-up steps are done. */
  account: { project: string } | null;
  /** Everything in the account that someone logged out of, for when they log in
   * again. */
  loggedOut: Omit<DemoState, "loggedOut"> | null;
  /** The projects after the first one, which sign-up names. */
  projects: Project[];
  /** The project in the header. */
  projectId: string;
  /** What each project changed, by project. */
  settings: Record<string, ProjectSettings>;
  /** Model Routers, by project. Deleted ones stay in the list. */
  routers: Record<string, Router[]>;
  /** What the visitor changed in the example organization. */
  organization: Organization | null;
  /** The Northlight example, once a visitor asks to see sample activity. Its
   * requests are worked out from when it was loaded, so none are saved. */
  sample: {
    at: number;
    balance: number;
    /** Only for an example of its own. */
    payments?: Payment[];
  } | null;
  keys: ApiKey[];
  runs: Run[];
  /** Unfinished playground requests, by preset. */
  drafts: Partial<Record<string, GenerationRequest>>;
  purchasedCredits: number;
  lastPurchaseAt: number | null;
  payments: Payment[];
  billing: BillingState;
  /** What the visitor asked for on Limits, while it is in review. */
  limitRequest: LimitRequest | null;
  termsAccepted: { version: string; at: number } | null;
  comparison: Comparison | null;
  shares: Share[];
  /** Shared pages that someone reported. They stay hidden during the review. */
  reported: string[];
  /** Pages that were taken down, once the visitor appealed or sent a
   * counter-notice. */
  answered: string[];
  /** Links from people who left that an owner or admin turned off. */
  turnedOff: string[];
  /** Gifts that were claimed, by code, and what they added to the balance. */
  gifts: Partial<Record<string, number>>;
  /** Gifts that the account sent, newest first. */
  sentGifts: SentGift[];
  /** Files copied from the Runway app, by id, with their project. It is null
   * until the accounts are connected. */
  imports: Partial<Record<string, string>> | null;
}

export const emptyState = (): DemoState => ({
  account: null,
  loggedOut: null,
  projects: [],
  projectId: FIRST_PROJECT,
  settings: {},
  routers: {},
  organization: null,
  sample: null,
  keys: [],
  runs: [],
  drafts: {},
  purchasedCredits: 0,
  lastPurchaseAt: null,
  payments: [],
  billing: emptyBilling(),
  limitRequest: null,
  termsAccepted: null,
  comparison: null,
  shares: [],
  reported: [],
  answered: [],
  turnedOff: [],
  gifts: {},
  sentGifts: [],
  imports: null,
});

type Store = Pick<Storage, "getItem" | "setItem">;

/** Falls back to an empty state when storage is blocked or unreadable. */
export function loadState(storage: Store): DemoState {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY) ?? "null");
    const readable =
      saved &&
      Array.isArray(saved.keys) &&
      Array.isArray(saved.runs) &&
      typeof saved.purchasedCredits === "number" &&
      "termsAccepted" in saved;
    if (!readable) return emptyState();
    const state = { ...emptyState(), ...saved };
    // The sample was loaded before it had routers.
    return state.sample && !saved.routers ? withSampleRouters(state) : state;
  } catch {
    return emptyState();
  }
}

/** Returns false when the browser refuses to save, so the page can say so. */
export function saveState(storage: Store, state: DemoState): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/** Only what a visitor without an account can see stays: shared pages, and
 * which ones were reported or turned off. */
export function logOutOf(state: DemoState): DemoState {
  const { loggedOut: _, ...account } = state;
  const { shares, reported, turnedOff } = state;
  return {
    ...emptyState(),
    shares,
    reported,
    turnedOff,
    loggedOut: account,
  };
}

/** Opens the account in this browser again, or the sample one. What the visitor
 * wrote while logged out stays. */
export function logInTo(state: DemoState): DemoState {
  if (state.account) return state;
  const { loggedOut, reported, drafts } = state;
  if (!loggedOut?.account)
    return { ...state, account: { project: SAMPLE_PROJECT } };
  return {
    ...emptyState(),
    ...loggedOut,
    reported,
    drafts: { ...loggedOut.drafts, ...drafts },
  };
}

export const needsTerms = (state: DemoState) =>
  state.termsAccepted?.version !== TERMS_VERSION;

/** What is left to spend. Credits held by open runs are already taken off. */
export function balance(state: DemoState, now = Date.now()) {
  const used = (source: CreditSource) =>
    state.runs
      .filter((run) => run.source === source)
      .reduce((sum, run) => sum + readTask(run, now).credits, 0);
  const gifted = Object.values(state.gifts).reduce<number>(
    (sum, amount = 0) => sum + amount,
    0,
  );
  const returned = state.billing.returned.reduce(
    (sum, { credits }) => sum + credits,
    0,
  );
  return {
    trial: TRIAL_CREDITS - used("trial"),
    paid: Math.max(
      0,
      (state.sample?.balance ?? 0) -
        arrivedCredits(state, now) +
        state.purchasedCredits +
        gifted +
        returned -
        giftedAway(state.sentGifts, now) -
        used("paid"),
    ),
  };
}

/** Records what a change means for the console: the project that a new key or
 * run belongs to, when credits were bought, and whether autobilling adds more. */
export function settle(
  before: DemoState,
  after: DemoState,
  now = Date.now(),
): DemoState {
  const { projectId, purchasedCredits } = after;
  const own = <Item extends { projectId?: string }>(items: Item[]) =>
    items.some((item) => !item.projectId)
      ? items.map((item) => (item.projectId ? item : { ...item, projectId }))
      : items;
  // Logging in brings back credits that were bought before.
  const back = before.loggedOut !== null && after.loggedOut === null;
  const bought = back ? 0 : purchasedCredits - before.purchasedCredits;
  const known = after.payments !== before.payments;
  return autobill(
    {
      ...after,
      // A key without a project is new.
      keys: after.keys.some((key) => !key.projectId)
        ? after.keys.map((key) =>
            key.projectId
              ? key
              : { ...key, projectId, by: viewerOf(after).name },
          )
        : after.keys,
      runs: own(after.runs),
      payments:
        bought > 0 && !known
          ? [...after.payments, { at: now, credits: bought }]
          : after.payments,
    },
    now,
  );
}
