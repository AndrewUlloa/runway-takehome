// Answers a question from the Ask AI panel in the docs. Nothing about a
// question is stored or logged.

import type { AskEvent, AskProblem } from "@repo/shared/lib/ask";
import { answer } from "../../src/ask/answer";
import { docsIn } from "../../src/ask/docs";
import { modelFor } from "../../src/ask/model";
import { isSameSite, MAX_BODY, readRequest } from "../../src/ask/request";
import { personOf, visits } from "../../src/ask/visits";

export const maxDuration = 60;

const waitFor = visits();

const refuse = (status: number, problem: AskProblem, headers?: HeadersInit) =>
  Response.json({ problem }, { status, headers });

export async function POST(request: Request) {
  const { headers } = request;
  if (!isSameSite(headers)) return refuse(403, "failed");
  if (!headers.get("content-type")?.startsWith("application/json"))
    return refuse(415, "failed");
  if (Number(headers.get("content-length") ?? 0) > MAX_BODY)
    return refuse(413, "failed");
  const body = await request.text();
  if (body.length > MAX_BODY) return refuse(413, "failed");
  const asked = readRequest(body);
  if (!asked) return refuse(400, "failed");

  const model = modelFor(headers);
  if (!model) return refuse(503, "off");
  const wait = waitFor(personOf(headers));
  if (wait) return refuse(429, "busy", { "Retry-After": `${wait}` });

  const stop = new AbortController();
  request.signal.addEventListener("abort", () => stop.abort());
  const encoder = new TextEncoder();
  const line = (event: AskEvent) =>
    encoder.encode(`${JSON.stringify(event)}\n`);
  let events: AsyncGenerator<AskEvent>;
  try {
    events = answer(asked, await docsIn(asked.lang), model, stop.signal);
  } catch {
    return refuse(502, "failed");
  }
  return new Response(
    new ReadableStream({
      pull: async (controller) => {
        const { done, value } = await events.next();
        if (done) controller.close();
        else controller.enqueue(line(value));
      },
      // The person pressed Stop or left, so the model stops too.
      cancel: () => stop.abort(),
    }),
    {
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Cache-Control": "no-store, no-transform",
      },
    },
  );
}
