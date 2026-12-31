// What the Ask AI panel and its server send each other.

import type { Lang } from "../content/locales";
import type { Language } from "../sim/code";

export const ASK_PATH = "/ask-ai";

export const MAX_QUESTION = 500;
/** Earlier questions that go along, so "and in Python?" makes sense. */
export const MAX_HISTORY = 4;
/** Of each earlier answer. */
export const MAX_EARLIER_ANSWER = 1500;

/** One part of a page, from a heading to the next. The docs publish them all
 * as /ask-index.json. */
export interface Section {
  /** The page's address in its own language. */
  path: string;
  title: string;
  /** Empty for what comes before the first heading. */
  heading: string;
  /** The part of the address after "#". Empty when the page has none there. */
  anchor: string;
  text: string;
}

export interface Source {
  /** The number that the answer cites, as [1]. */
  id: number;
  title: string;
  heading: string;
  href: string;
}

export interface AskRequest {
  question: string;
  /** The page being read. */
  path: string;
  lang: Lang;
  /** The code language picked on the page. */
  language: Language;
  history: readonly { question: string; answer: string }[];
}

/** `off`: no model can answer now. `busy`: this person asked too often. */
export type AskProblem = "off" | "busy" | "failed";

/** One line of the reply each. */
export type AskEvent =
  | { type: "sources"; sources: readonly Source[] }
  | { type: "search"; query: string }
  | { type: "text"; text: string }
  | { type: "done" }
  | { type: "error"; problem: AskProblem };

/** The numbers in "[1]" or "[1, 2]". */
export const CITATION = /\s?\[(\d{1,2}(?:\s*,\s*\d{1,2})*)\]/g;
