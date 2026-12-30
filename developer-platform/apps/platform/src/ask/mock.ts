// Stands in for the model on a computer without AI Gateway. `ASK_AI=mock pnpm
// preview` uses it. It copies from the sections it is given, slowly enough to
// see the answer arrive.

import type { LanguageModel } from "ai";

type Model = Extract<LanguageModel, { specificationVersion: "v4" }>;
type Options = Parameters<Model["doStream"]>[0];
type Part =
  Awaited<ReturnType<Model["doStream"]>>["stream"] extends ReadableStream<
    infer Item
  >
    ? Item
    : never;

const usage = {
  inputTokens: { total: 0, noCache: 0, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 0, text: 0, reasoning: 0 },
};

const wait = (time: number) =>
  new Promise((resolve) => setTimeout(resolve, time));

function reply(asked: string) {
  const sections = [
    ...asked.matchAll(
      /<section number="(\d+)" page="([^"]*)" heading="([^"]*)"[^>]*>\n([\s\S]*?)\n<\/section>/g,
    ),
  ].slice(0, 3);
  if (!sections.length) return "The docs don't cover that.";
  const list = sections.map(([, number, page, heading, text]) => {
    const [line = ""] = text
      .replace(/```[\s\S]*?```/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .split("\n")
      .filter((one) => /^[^|*#<-]/.test(one));
    return `- **${heading || page}:** ${line} [${number}]`;
  });
  const [code = ""] =
    asked.match(/```(?:python|sh|ts|js|go)\n[\s\S]*?```/) ?? [];
  return `This is a **sample answer** from the test model. It only repeats the sections that the search found:\n\n${list.join("\n")}\n\n${code}\n\nUse \`model\` to pick another one [1, 2].`;
}

async function* parts(options: Options): AsyncGenerator<Part> {
  const last = JSON.stringify(options.prompt.at(-1)?.content ?? "");
  const question = /Question: (.*)/.exec(last)?.[1] ?? "";
  if (question.includes("test error")) throw new Error("A sample error");
  if (question.includes("test off"))
    throw Object.assign(new Error("Budget spent"), { statusCode: 402 });
  yield { type: "stream-start", warnings: [] };
  await wait(400);
  if (question.includes("test search")) {
    if (question.includes("test search late")) {
      yield { type: "text-start", id: "before" };
      yield { type: "text-delta", id: "before", delta: "Let me look further." };
      yield { type: "text-end", id: "before" };
      await wait(400);
    }
    yield {
      type: "tool-call",
      toolCallId: "search-1",
      toolName: "search_docs",
      input: JSON.stringify({ query: "webhooks" }),
    };
    yield {
      type: "finish",
      usage,
      finishReason: { unified: "tool-calls", raw: undefined },
    };
    return;
  }
  const content = options.prompt.findLast(
    ({ role }) => role === "user",
  )?.content;
  const asked =
    typeof content === "string"
      ? content
      : (content ?? [])
          .map((part) => ("text" in part ? part.text : ""))
          .join("");
  const text = question.includes("test long")
    ? Array.from({ length: 8 }, () => reply(asked)).join("\n\n")
    : reply(asked);
  yield { type: "text-start", id: "answer" };
  for (const delta of text.match(/[\s\S]{1,12}/g) ?? []) {
    if (options.abortSignal?.aborted) return;
    await wait(15);
    yield { type: "text-delta", id: "answer", delta };
  }
  yield { type: "text-end", id: "answer" };
  yield {
    type: "finish",
    usage,
    finishReason: { unified: "stop", raw: undefined },
  };
}

export const mockModel = (): Model => ({
  specificationVersion: "v4",
  provider: "sample",
  modelId: "sample",
  supportedUrls: {},
  doGenerate: () => Promise.reject(new Error("The panel only streams")),
  doStream: async (options) => {
    const all = parts(options);
    // An error before the first part fails the whole call, as it does online.
    const first = await all.next();
    return {
      stream: new ReadableStream<Part>({
        start: (controller) => {
          if (first.value) controller.enqueue(first.value);
        },
        pull: async (controller) => {
          const { done, value } = await all.next();
          if (done) controller.close();
          else controller.enqueue(value);
        },
      }),
    };
  },
});
