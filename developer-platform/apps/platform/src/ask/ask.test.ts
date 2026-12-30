import type { AskEvent, AskRequest, Section } from "@repo/shared/lib/ask";
import { describe, expect, it } from "vitest";
import { answer, library, problemOf, trimmed } from "./answer";
import { mockModel } from "./mock";
import { isSameSite, readRequest } from "./request";
import { indexOf, retrieve } from "./retrieve";
import { personOf, visits } from "./visits";

const section = (path: string, heading: string, text: string): Section => ({
  path,
  title: path.slice(1),
  heading,
  anchor: heading.toLowerCase().replaceAll(" ", "-"),
  text,
});

const SECTIONS = [
  section(
    "/pricing",
    "One credit",
    "One credit costs one cent. Models differ.",
  ),
  section(
    "/keys",
    "Replace a key",
    "Make a new key, then turn the old one off.",
  ),
  section(
    "/webhooks",
    "Send your own",
    "The API has no webhooks yet, so your server can send webhooks itself.",
  ),
  section(
    "/keys",
    "Keep it safe",
    "Keep the key on your server, not in a page.",
  ),
];
const index = indexOf(SECTIONS);

const request = (change: Partial<AskRequest> = {}): AskRequest => ({
  question: "How do I rotate a key?",
  path: "/keys",
  lang: "en",
  language: "python",
  history: [],
  ...change,
});

const send = (change: object = {}) =>
  readRequest(JSON.stringify({ ...request(), ...change }));

async function eventsFor(question: string) {
  const events: AskEvent[] = [];
  for await (const event of answer(
    request({ question }),
    index,
    mockModel(),
    new AbortController().signal,
  ))
    events.push(event);
  return events;
}

describe("what the panel may send", () => {
  it("takes a whole question", () => {
    expect(send()).toEqual(request());
    expect(send({ path: "/keys/" })?.path).toBe("/keys");
  });

  it("refuses anything else", () => {
    for (const change of [
      { question: "" },
      { question: "a".repeat(501) },
      { path: "keys" },
      { lang: "de" },
      { language: "cobol" },
      { history: "none" },
      { history: Array(5).fill({ question: "a", answer: "b" }) },
      { history: [{ question: "a", answer: "b".repeat(1501) }] },
      { history: [null] },
    ])
      expect(send(change), JSON.stringify(change).slice(0, 60)).toBeNull();
    for (const body of ["", "[]", "null", "{"])
      expect(readRequest(body)).toBeNull();
  });

  it("refuses an API key, also in an earlier question", () => {
    const question = `Why does key_${"a1".repeat(64)} fail?`;
    expect(send({ question })).toBeNull();
    expect(send({ history: [{ question, answer: "b" }] })).toBeNull();
  });

  it("only answers its own site", () => {
    const from = (headers: Record<string, string>) =>
      isSameSite(new Headers(headers));
    expect(from({ "sec-fetch-site": "same-origin" })).toBe(true);
    expect(from({ "sec-fetch-site": "cross-site" })).toBe(false);
    expect(from({ origin: "https://a.com", host: "a.com" })).toBe(true);
    expect(from({ origin: "https://b.com", host: "a.com" })).toBe(false);
    expect(from({ origin: "null", host: "a.com" })).toBe(false);
    expect(from({ host: "a.com" })).toBe(false);
  });
});

describe("how often one person can ask", () => {
  it("allows a few in a minute, and more after it", () => {
    const wait = visits([{ time: 60_000, most: 2 }]);
    expect(wait("a", 0)).toBe(0);
    expect(wait("a", 10_000)).toBe(0);
    expect(wait("a", 20_000)).toBe(40);
    expect(wait("b", 20_000)).toBe(0);
    expect(wait("a", 60_000)).toBe(0);
  });

  it("forgets the person who asked longest ago when it is full", () => {
    const wait = visits([{ time: 60_000, most: 1 }], 2);
    for (const person of ["a", "b", "c"]) wait(person, 0);
    expect(wait("c", 1)).toBeGreaterThan(0);
    expect(wait("a", 1)).toBe(0);
  });

  it("trusts the address that Vercel sets", () => {
    const headers = { "x-real-ip": "1.1.1.1", "x-forwarded-for": "2.2.2.2" };
    expect(personOf(new Headers(headers))).toBe("1.1.1.1");
  });
});

describe("finding sections", () => {
  const first = (text: string, path = "/") =>
    retrieve(index, { text, path, limit: 3 }).at(0)?.heading;

  it("finds a section by other words for the same thing", () => {
    expect(first("How do I rotate a key?")).toBe("Replace a key");
    expect(first("What is the price of a credit?")).toBe("One credit");
  });

  it("starts with the page being read when a question says little", () => {
    const found = retrieve(index, {
      text: "Summarize this page",
      path: "/webhooks",
      limit: 3,
      fromPage: 3,
    });
    expect(found[0]?.path).toBe("/webhooks");
  });

  it("puts a guide before a console page that says the same", () => {
    const text = "One credit costs one cent.";
    const both = indexOf([
      ...SECTIONS,
      section("/console/usage", "One credit", text),
      section("/billing", "One credit", `${text} Buy more at any time.`),
    ]);
    const first = (path: string) =>
      retrieve(both, { text: "one credit", path, limit: 5 })
        .map((found) => found.path)
        .filter((found) => found !== "/pricing")[0];
    expect(first("/keys")).toBe("/billing");
    expect(first("/console/usage")).toBe("/console/usage");
  });

  it("always has the first lines of the page being read", () => {
    const page = indexOf([
      section("/pricing", "", "You pay a cent for each."),
      ...SECTIONS,
    ]);
    const found = retrieve(page, {
      text: "webhooks",
      path: "/pricing",
      limit: 3,
      fromPage: 1,
    });
    expect(found[0].text).toBe("You pay a cent for each.");
  });

  it("leaves out sections that the model already has", () => {
    const [had] = retrieve(index, { text: "webhooks", limit: 1 });
    const more = retrieve(index, {
      text: "webhooks",
      limit: 3,
      not: new Set([had]),
    });
    expect(more).not.toContain(had);
  });
});

describe("what the model gets", () => {
  const samples =
    "Do this.\n\n**Python**\n\n```python\nrun()\n```\n\n**Go**\n\n```go\nRun()\n```\n";

  it("keeps the samples in the reader's language", () => {
    const text = trimmed(samples, request());
    expect(text).toContain("run()");
    expect(text).not.toContain("Run()");
  });

  it("keeps the ones they ask for instead", () => {
    const text = trimmed(samples, request({ question: "Show me this in Go" }));
    expect(text).toContain("Run()");
    expect(text).not.toContain("run()");
  });

  it("goes on counting when it adds sections", () => {
    const { add } = library(request());
    expect(add(SECTIONS.slice(0, 2)).sources.map(({ id }) => id)).toEqual([
      1, 2,
    ]);
    const [third] = add(SECTIONS.slice(2, 3)).sources;
    expect(third).toMatchObject({ id: 3, href: "/webhooks#send-your-own" });
  });
});

describe("answers", () => {
  it("offers no console page as a source at first", async () => {
    const pages = indexOf([
      section("/console/keys", "Rotate a key", "Rotate a key here."),
      ...SECTIONS,
    ]);
    const events = answer(
      request(),
      pages,
      mockModel(),
      new AbortController().signal,
    );
    const { value } = await events.next();
    const { sources } = value as Extract<AskEvent, { type: "sources" }>;
    expect(sources.length).toBeGreaterThan(0);
    expect(sources.some(({ href }) => href.includes("/console"))).toBe(false);
  });

  it("sends the sections, then the words", async () => {
    const events = await eventsFor("How do I rotate a key?");
    expect(events[0].type).toBe("sources");
    expect(events.at(-1)).toEqual({ type: "done" });
    const text = events.map((one) => (one.type === "text" ? one.text : ""));
    expect(text.join("")).toContain("[1]");
  });

  it("shows a search and its new sections before the answer", async () => {
    const events = await eventsFor("test search");
    const types = events.map(({ type }) => type);
    expect(types).toContain("search");
    expect(types.indexOf("search")).toBeLessThan(types.indexOf("text"));
    expect(types.at(-1)).toBe("done");
  });

  it("tells a spent budget from a passing failure", async () => {
    expect((await eventsFor("test off")).at(-1)).toEqual({
      type: "error",
      problem: "off",
    });
    expect(problemOf(new Error("x", { cause: { statusCode: 402 } }))).toBe(
      "off",
    );
    expect(problemOf({ statusCode: 500 })).toBe("failed");
    expect(problemOf(null)).toBe("failed");
  });
});
