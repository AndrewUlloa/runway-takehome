// Asks the model in apps/platform, and reads its answer as it arrives.

import type { AskEvent, AskProblem, AskRequest } from "@repo/shared/lib/ask";
import { ASK_PATH } from "@repo/shared/lib/ask";

const PROBLEMS: readonly unknown[] = ["off", "busy", "failed"];
const isProblem = (value: unknown): value is AskProblem =>
  PROBLEMS.includes(value);

export async function* askLive(
  request: AskRequest,
  signal: AbortSignal,
): AsyncGenerator<AskEvent> {
  const response = await fetch(ASK_PATH, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal,
  });
  if (!(response.ok && response.body)) {
    const { problem } = await response.json().catch(() => ({}));
    // A site without the server part answers with a page instead.
    const missing = response.status === 404 || response.status === 405;
    yield {
      type: "error",
      problem: isProblem(problem) ? problem : missing ? "off" : "failed",
    };
    return;
  }
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let rest = "";
  let ended = false;
  for (;;) {
    const { done, value } = await reader.read();
    const lines = (rest + (value ?? "")).split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines) {
      const event: AskEvent = JSON.parse(line);
      if (event.type === "done" || event.type === "error") ended = true;
      yield event;
    }
    if (done) break;
  }
  // The connection dropped halfway.
  if (!ended) yield { type: "error", problem: "failed" };
}
