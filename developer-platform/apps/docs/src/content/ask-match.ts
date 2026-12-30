// Picks the prepared answer for a question. This runs in the browser, so the
// question never leaves it.

import type { Language } from "@repo/shared/sim/code";

/** Text can differ by code language. It follows the page's language tabs. */
export type ByLanguageText = string | Record<Language, string>;

export type Block =
  | {
      kind: "text";
      /** Backticks mark code, and square brackets mark the link. */
      text: ByLanguageText;
      href?: string;
    }
  | { kind: "code"; code: ByLanguageText; title: string };

export interface Answer {
  id: string;
  question: string;
  /** Any one of these finds the answer. Every word in it must be there, and a
   * word also matches its longer forms, so "fail" finds "failed". */
  match: readonly string[];
  blocks: readonly Block[];
  sources: readonly { label: string; href: string }[];
}

export const inLanguage = (text: ByLanguageText, language: Language) =>
  typeof text === "string" ? text : text[language];

/** Subjects that the Quickstart doesn't cover. Without this list, "How much
 * does an image cost?" would get the price of a video. */
const NOT_COVERED =
  /\b(3d|act.?two|aleph|audio|avatar|cancel|character|commercial|copyright|delete|enterprise|image|invoice|lip.?sync|mcp|music|photo|plugin|recipe|refund|router|sound|speech|style|team|upscal|voice|webhook|workflow)/;

const simplify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

export function findAnswer(
  answers: readonly Answer[],
  question: string,
): Answer | null {
  const asked = simplify(question);
  const exact = answers.find((answer) => simplify(answer.question) === asked);
  if (exact) return exact;
  if (NOT_COVERED.test(asked)) return null;

  const words = asked.split(" ");
  const has = (stem: string) => words.some((word) => word.startsWith(stem));
  let best: Answer | null = null;
  let most = 0;
  for (const answer of answers) {
    for (const phrase of answer.match) {
      const stems = phrase.split(" ");
      // The phrase with more words says more about the question.
      if (stems.length > most && stems.every(has)) {
        best = answer;
        most = stems.length;
      }
    }
  }
  return best;
}
