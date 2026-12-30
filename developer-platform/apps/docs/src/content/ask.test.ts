import { quickstart } from "@repo/shared/content/quickstart";
import { describe, expect, it } from "vitest";
import { ANSWERS, SUGGESTIONS } from "./ask";
import { findAnswer } from "./ask-match";

const find = (question: string) => findAnswer(ANSWERS, question)?.id ?? null;

describe("Ask AI", () => {
  it("finds the answer to every question it offers", () => {
    for (const { id, question } of ANSWERS) expect(find(question)).toBe(id);
    expect(SUGGESTIONS).toHaveLength(4);
  });

  it.each([
    ["how much is a 5 second video", "price"],
    ["I'm getting 401 unauthorized", "unauthorized"],
    ["where do I save my API key?", "save-key"],
    ["create an api key", "key"],
    ["npm install", "install"],
    ["my task says THROTTLED", "throttled"],
    ["does a failed task cost credits", "failed"],
    ["I ran out of credits", "credits"],
    ["is there a free trial", "try"],
    ["how long does it take", "ready"],
    ["can I make vertical clips", "length"],
    ["when do links expire", "download"],
  ])("understands %j", (question, id) => {
    expect(find(question)).toBe(id);
  });

  it.each([
    "How much does an image cost?",
    "Can I get a refund?",
    "Do you support webhooks?",
    "What is the weather like?",
    "hello",
    "???",
  ])("says it has no answer for %j", (question) => {
    expect(find(question)).toBeNull();
  });

  it("links only to sections the Quickstart has", () => {
    const ids = [
      ...quickstart("en").headings.map(({ id }) => id as string),
      "error-401",
      "error-credits",
      "error-throttled",
      "error-failed",
    ];
    for (const { sources } of ANSWERS) {
      expect(sources.length).toBeGreaterThan(0);
      for (const { href } of sources) expect(ids).toContain(href.split("#")[1]);
    }
  });

  it("uses only words that the Quickstart has", () => {
    const { markdown } = quickstart("en");
    const plain = (text: string) => text.replace(/[`[\]]|\([^)]*\)/g, "");
    for (const { blocks } of ANSWERS) {
      for (const block of blocks) {
        if (block.kind === "code" || typeof block.text !== "string") continue;
        const text = plain(block.text)
          .replace(/^(Length|Size|Endpoint|Model|API version): /, "")
          .replace(" Open the playground.", "")
          .replace(/\.$/, "");
        expect(plain(markdown)).toContain(text);
      }
    }
  });
});
