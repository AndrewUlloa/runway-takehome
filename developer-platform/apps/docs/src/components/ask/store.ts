// The Ask AI conversation. The header button, the side panel and the sheet all
// read it, so changing the window's size never loses it. It lasts until the
// browser tab closes, and nothing in it is sent anywhere.

import { LANGS, LOCALES, localPath } from "@repo/shared/content/locales";
import { hasKey, hideKeys } from "@repo/shared/lib/secrets";
import { useSyncExternalStore } from "react";
import { type Answer, findAnswer } from "../../content/ask-match";

const STORAGE_KEY = "runway-dev-concept:ask";
/** Docs.astro reads this one before the page paints. */
const OPEN_KEY = "runway-dev-concept:ask-open";

/** The side panel needs 1200 px, so that the article keeps the width it has on
 * a tablet. Below that, the panel opens over the page. */
export const COLUMN = "(width >= 1200px)";

/** Long enough to read as a step, and never held longer than the answer takes. */
const LOOK_FOR = 600;
const NEXT_BLOCK = 160;

export interface Turn {
  id: number;
  question: string;
  state: "looking" | "showing" | "done" | "stopped" | "error";
  /** Null when no prepared answer fits. */
  answer?: Answer | null;
  /** How many parts of the answer are on the page. */
  shown: number;
}

interface State {
  column: boolean;
  sheet: boolean;
  wide: boolean;
  turns: readonly Turn[];
  draft: string;
  /** Goes up each time a person opens the panel, to move focus into it. */
  opened: number;
}

const START: State = {
  column: false,
  sheet: false,
  wide: false,
  turns: [],
  draft: "",
  opened: 0,
};

const listeners = new Set<() => void>();
let state: State | undefined;
let run = 0;

const isBusyTurn = (turn: Turn | undefined) =>
  turn?.state === "looking" || turn?.state === "showing";
export const isBusy = ({ turns }: Pick<State, "turns">) =>
  isBusyTurn(turns.at(-1));

function restore(): State {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null");
    return {
      ...START,
      column:
        sessionStorage.getItem(OPEN_KEY) !== null && matchMedia(COLUMN).matches,
      turns: Array.isArray(saved) ? saved : [],
    };
  } catch {
    // Storage is blocked or holds something else, so the panel starts empty.
    return START;
  }
}

const read = () => {
  state ??= restore();
  return state;
};

function set(change: Partial<State>) {
  const before = read();
  state = { ...before, ...change };
  document.documentElement.toggleAttribute("data-ask-open", state.column);
  document.documentElement.toggleAttribute("data-ask-wide", state.wide);
  try {
    if (state.column) sessionStorage.setItem(OPEN_KEY, "");
    else sessionStorage.removeItem(OPEN_KEY);
    if (state.turns !== before.turns && !isBusy(state))
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state.turns));
  } catch {
    // The conversation still works until the page closes.
  }
  for (const listener of listeners) listener();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useAsk = () => useSyncExternalStore(subscribe, read, () => START);

/* Opening and closing */

export const isOpen = ({ column, sheet }: State, asColumn: boolean) =>
  asColumn ? column : sheet;

export function open() {
  document.documentElement.toggleAttribute("data-ask-ready", true);
  const asColumn = matchMedia(COLUMN).matches;
  set({ column: asColumn, sheet: !asColumn, opened: read().opened + 1 });
  // Starts early, so the first answer rarely waits for it.
  load().catch(() => undefined);
}

export function close() {
  document.documentElement.toggleAttribute("data-ask-ready", true);
  set({ column: false, sheet: false });
}

export function toggle() {
  if (isOpen(read(), matchMedia(COLUMN).matches)) close();
  else open();
}

/** An open sheet becomes the side panel when the window grows. A side panel
 * that no longer fits is put away, because a sheet covers the page. */
export function adapt(asColumn: boolean) {
  if (asColumn && read().sheet) set({ column: true, sheet: false });
  if (!asColumn && read().column) set({ column: false });
}

export const toggleWide = () => {
  document.documentElement.toggleAttribute("data-ask-ready", true);
  set({ wide: !read().wide });
};

/* Asking */

export const setDraft = (draft: string) => set({ draft });

/** The page says which language it is in. */
const pageLang = () =>
  LANGS.find((lang) => LOCALES[lang].html === document.documentElement.lang) ??
  "en";

let answers: Promise<readonly Answer[]> | undefined;

function load() {
  answers ??= fetch(localPath("/ask.json", pageLang())).then((response) => {
    if (!response.ok) throw new Error(`ask.json: ${response.status}`);
    return response.json();
  });
  // A failed download can be tried again.
  answers.catch(() => {
    answers = undefined;
  });
  return answers;
}

const wait = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time));

const updateLast = (change: Partial<Turn>) => {
  const { turns } = read();
  const last = turns.at(-1);
  if (last) set({ turns: [...turns.slice(0, -1), { ...last, ...change }] });
};

async function answerLast(question: string) {
  run += 1;
  const mine = run;
  let found: Answer | null;
  try {
    const [all] = await Promise.all([load(), wait(LOOK_FOR)]);
    found = findAnswer(all, question, pageLang());
  } catch {
    if (mine === run) updateLast({ state: "error" });
    return;
  }
  if (mine !== run) return;

  const parts = found?.blocks.length ?? 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  for (let shown = 1; shown < parts && !still; shown += 1) {
    updateLast({ state: "showing", answer: found, shown });
    await wait(NEXT_BLOCK);
    if (mine !== run) return;
  }
  updateLast({ state: "done", answer: found, shown: parts });
}

export function ask(text: string) {
  const question = text.trim();
  const { turns } = read();
  if (!question || isBusy({ turns })) return;
  // A key never joins the conversation, which the browser saves.
  if (hasKey(question)) {
    setDraft(hideKeys(text));
    return;
  }
  const id = (turns.at(-1)?.id ?? 0) + 1;
  set({
    draft: "",
    turns: [...turns, { id, question, state: "looking", shown: 0 }],
  });
  return answerLast(question);
}

export function retry() {
  const last = read().turns.at(-1);
  if (!last || isBusyTurn(last)) return;
  updateLast({ state: "looking", answer: undefined, shown: 0 });
  return answerLast(last.question);
}

export function stop() {
  if (!isBusy(read())) return;
  run += 1;
  updateLast({ state: "stopped" });
}

export function startOver() {
  run += 1;
  set({ turns: [], draft: "" });
}
