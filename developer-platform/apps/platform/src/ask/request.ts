// Checks what a browser sent before anything is spent on it.

import { LANGS, type Lang } from "@repo/shared/content/locales";
import {
  type AskRequest,
  MAX_EARLIER_ANSWER,
  MAX_HISTORY,
  MAX_QUESTION,
} from "@repo/shared/lib/ask";
import { hasKey } from "@repo/shared/lib/secrets";
import { LANGUAGES } from "@repo/shared/sim/code";

/** Room for the longest question and history in any alphabet. */
export const MAX_BODY = 32 * 1024;

/** Other websites can't spend our budget from their visitors' browsers. */
export function isSameSite(headers: Headers) {
  const site = headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const origin = headers.get("origin");
  return (
    Boolean(origin) && URL.parse(origin ?? "")?.host === headers.get("host")
  );
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const textOf = (value: unknown, most: number) => {
  const text = typeof value === "string" ? value.trim() : "";
  return text && text.length <= most ? text : null;
};

/** The request, or null when something in it is wrong. */
export function readRequest(body: string): AskRequest | null {
  let sent: unknown;
  try {
    sent = JSON.parse(body);
  } catch {
    return null;
  }
  if (!isRecord(sent)) return null;
  const question = textOf(sent.question, MAX_QUESTION);
  const path = textOf(sent.path, 300);
  const lang = LANGS.find((id): id is Lang => id === sent.lang);
  const language = LANGUAGES.find(({ id }) => id === sent.language)?.id;
  if (!(question && path?.startsWith("/") && lang && language)) return null;
  if (!Array.isArray(sent.history) || sent.history.length > MAX_HISTORY)
    return null;
  const history = [];
  for (const turn of sent.history) {
    if (!isRecord(turn)) return null;
    const asked = textOf(turn.question, MAX_QUESTION);
    const answer = textOf(turn.answer, MAX_EARLIER_ANSWER);
    if (!(asked && answer)) return null;
    history.push({ question: asked, answer });
  }
  // The panel stops a key before this. Anything else that sends one is refused.
  if ([question, ...history.map((turn) => turn.question)].some(hasKey))
    return null;
  return {
    question,
    path: path.replace(/(.)\/$/, "$1"),
    lang,
    language,
    history,
  };
}
