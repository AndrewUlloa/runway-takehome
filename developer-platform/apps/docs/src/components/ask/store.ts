// The Ask AI conversation. The header button, the side panel and the sheet all
// read it, so changing the window's size never loses it. It lasts until the
// browser tab closes. A question goes to the model with the few before it, and
// the server keeps none of them.

import { readLanguage } from "@repo/shared/content/language";
import { LANGS, LOCALES, localPath } from "@repo/shared/content/locales";
import {
  type AskProblem,
  CITATION,
  MAX_EARLIER_ANSWER,
  MAX_HISTORY,
  type Source,
} from "@repo/shared/lib/ask";
import { hasKey, hideKeys } from "@repo/shared/lib/secrets";
import { useSyncExternalStore } from "react";
import { type Answer, findAnswer } from "../../content/ask-match";
import { askLive } from "./live";
import { loadMarkdown } from "./markdown-view";

const STORAGE_KEY = "runway-dev-concept:ask";
/** Docs.astro reads this one before the page paints. */
const OPEN_KEY = "runway-dev-concept:ask-open";

/** The side panel needs 1200 px, so that the article keeps the width it has on
 * a tablet. Below that, the panel opens over the page. */
export const COLUMN = "(width >= 1200px)";

/** Between the parts of a prepared answer. */
const NEXT_BLOCK = 160;
/** The page draws a live answer at most this often. */
const DRAW = 32;

export interface Turn {
  id: number;
  question: string;
  /** The page it was asked on. */
  path?: string;
  state: "looking" | "showing" | "done" | "stopped" | "error";
  /** What the model wrote, in Markdown. */
  text?: string;
  /** Every section that the model was given. The answer cites some. */
  sources?: readonly Source[];
  /** What the model is searching for right now. */
  search?: string;
  problem?: AskProblem;
  /** A prepared answer, for when no model can answer. Null when none fits. */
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

const save = () =>
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(read().turns));

function set(change: Partial<State>) {
  const before = read();
  state = { ...before, ...change };
  document.documentElement.toggleAttribute("data-ask-open", state.column);
  document.documentElement.toggleAttribute("data-ask-wide", state.wide);
  try {
    if (state.column) sessionStorage.setItem(OPEN_KEY, "");
    else sessionStorage.removeItem(OPEN_KEY);
    if (state.turns !== before.turns && !isBusy(state)) save();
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
  // Starts early, so the first answer doesn't wait for it.
  loadMarkdown().catch(() => undefined);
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

/** The live answers so far, shortened, without the numbers of their sources. */
const history = (turns: readonly Turn[]) =>
  turns
    .flatMap(({ question, text, state }) => {
      const answer = text?.replace(CITATION, "").trim();
      return answer && state !== "error"
        ? { question, answer: answer.slice(0, MAX_EARLIER_ANSWER).trim() }
        : [];
    })
    .slice(-MAX_HISTORY);

let stopping: AbortController | undefined;

/** Starts a new run, which ends the one before. */
function begin() {
  run += 1;
  stopping?.abort();
  stopping = new AbortController();
  return { mine: run, signal: stopping.signal };
}

/** Shows the prepared answer that fits, in place of a live one. */
async function answerPrepared(question: string, mine: number) {
  const found = findAnswer(await load(), question, pageLang());
  if (mine !== run) return;
  const parts = found?.blocks.length ?? 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const change = { answer: found, problem: "off", text: undefined } as const;
  for (let shown = 1; shown < parts && !still; shown += 1) {
    updateLast({ ...change, state: "showing", shown });
    await wait(NEXT_BLOCK);
    if (mine !== run) return;
  }
  updateLast({ ...change, state: "done", shown: parts });
}

async function answerLast() {
  const { mine, signal } = begin();
  const { turns } = read();
  const last = turns.at(-1);
  if (!last) return;
  // A panel that was open when the page loaded hasn't asked for it yet.
  loadMarkdown().catch(() => undefined);
  let text = "";
  let sources: readonly Source[] = [];
  let drawn = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const draw = () => {
    clearTimeout(timer);
    timer = undefined;
    drawn = Date.now();
    if (mine === run) updateLast({ state: "showing", text, search: undefined });
  };
  try {
    const events = askLive(
      {
        question: last.question,
        path: last.path ?? location.pathname,
        lang: pageLang(),
        language: readLanguage(),
        history: history(turns.slice(0, -1)),
      },
      signal,
    );
    for await (const event of events) {
      if (mine !== run) return;
      if (event.type === "sources") {
        sources = [...sources, ...event.sources];
        updateLast({ sources });
      } else if (event.type === "search") {
        // The model can say a word before it searches.
        updateLast({
          search: event.query,
          state: text.trim() ? "showing" : "looking",
        });
      } else if (event.type === "text") {
        text += event.text;
        if (!text.trim()) continue;
        if (Date.now() - drawn > DRAW) draw();
        else timer ??= setTimeout(draw, DRAW);
      } else if (event.type === "done") {
        clearTimeout(timer);
        updateLast({ state: "done", text: text.trim(), search: undefined });
      } else {
        clearTimeout(timer);
        const { problem } = event;
        if (problem === "off" && !text)
          await answerPrepared(last.question, mine);
        else updateLast({ state: "error", problem, text, search: undefined });
      }
    }
  } catch {
    clearTimeout(timer);
    if (mine === run)
      updateLast({
        state: "error",
        problem: "failed",
        text,
        search: undefined,
      });
  }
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
    turns: [
      ...turns,
      {
        id,
        question,
        path: location.pathname,
        state: "looking",
        shown: 0,
      },
    ],
  });
  return answerLast();
}

export function retry() {
  const last = read().turns.at(-1);
  if (!last || isBusyTurn(last)) return;
  updateLast({
    state: "looking",
    answer: undefined,
    problem: undefined,
    search: undefined,
    sources: undefined,
    text: undefined,
    shown: 0,
  });
  return answerLast();
}

/** Puts the last question back in the field, to change it. */
export function editLast() {
  const { turns } = read();
  const last = turns.at(-1);
  if (!last || isBusyTurn(last)) return;
  set({ turns: turns.slice(0, -1), draft: last.question });
}

export function stop() {
  if (!isBusy(read())) return;
  begin();
  updateLast({ state: "stopped", search: undefined });
}

export function startOver() {
  begin();
  set({ turns: [], draft: "" });
}
