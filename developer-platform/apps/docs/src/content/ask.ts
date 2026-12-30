// The prepared answers behind Ask AI. They are built from the same texts as the
// Quickstart, so an answer can't say something that the page doesn't.

import { ROUTES } from "@repo/shared/content/links";
import {
  ADD_CREDITS,
  quickstart,
  THROTTLED,
} from "@repo/shared/content/quickstart";
import { BY_LANGUAGE, byLanguage, SAVE_KEY } from "@repo/shared/content/setup";
import { translator } from "@repo/shared/content/translate";
import { codeFor, LANGUAGES, type Language } from "@repo/shared/sim/code";
import { QUICKSTART } from "@repo/shared/sim/presets";
import type { Answer, Block } from "./ask-match";

const page = quickstart("en");
const t = translator("en");

const section = (id: string, label?: string) => {
  const heading = page.headings.find((item) => item.id === id)?.label ?? label;
  if (!heading) throw new Error(`The Quickstart has no section "${id}"`);
  return { label: heading, href: `${ROUTES.quickstart}#${id}` };
};

const detail = (label: string) => {
  const found = page.details.find((item) => item.label === label);
  if (!found) throw new Error(`The Quickstart has no detail "${label}"`);
  return found.value;
};

const text = (value: string, href?: string): Block => ({
  kind: "text",
  text: value,
  href,
});
const code = (value: string, title: string): Block => ({
  kind: "code",
  code: value,
  title,
});
const each = (part: "clip" | "fail" | "need" | "reader" | "send"): Block => ({
  kind: "text",
  text: byLanguage(part, t),
});

const NEED_ACCOUNT = text("[Create an account].", ROUTES.signUp);
const NEED_CREDITS = text(ADD_CREDITS, ROUTES.credits);
const NEED_KEY = text(
  "[Create an API key]. You see it once, so save it in a password manager.",
  ROUTES.keys,
);
const START = section("before-you-start");
const DETAILS = section("request-details");
const FAILS = section("if-it-fails");

/** The first four are offered when the conversation is empty. */
export const ANSWERS: readonly Answer[] = [
  {
    id: "need",
    question: "What do I need before I start?",
    match: [
      "need start",
      "need begin",
      "before start",
      "requirement",
      "prerequisite",
      "get started",
      "set up",
      "setup",
    ],
    blocks: [NEED_ACCOUNT, NEED_CREDITS, NEED_KEY, each("need")],
    sources: [START],
  },
  {
    id: "price",
    question: "How much does one clip cost?",
    match: [
      "how much",
      "cost",
      "price",
      "pricing",
      "expensive",
      "cheap",
      "pay",
      "minimum purchase",
      "smallest purchase",
      "buy credit",
    ],
    blocks: [text(detail("Price")), text(ADD_CREDITS, ROUTES.credits)],
    sources: [DETAILS, START],
  },
  {
    id: "send",
    question: "How do I send a prompt?",
    match: [
      "send prompt",
      "send request",
      "first video",
      "make video",
      "create video",
      "generate",
      "code sample",
      "example",
      "text to video",
    ],
    blocks: [
      each("send"),
      {
        kind: "code",
        code: Object.fromEntries(
          LANGUAGES.map(({ id }) => [id, codeFor(id, QUICKSTART.request)]),
        ) as Record<Language, string>,
        title: "Send a prompt",
      },
    ],
    sources: [section("send-a-prompt")],
  },
  {
    id: "unauthorized",
    question: "Why do I get a 401 error?",
    match: [
      "401",
      "unauthorized",
      "unauthorised",
      "invalid key",
      "key not work",
      "key doesn",
      "key rejected",
      "authentication",
      "auth error",
    ],
    blocks: [
      text(
        "The key is missing, mistyped or disabled, or the account is suspended. Check `RUNWAYML_API_SECRET`, then your account.",
      ),
    ],
    sources: [{ ...FAILS, href: `${ROUTES.quickstart}#error-401` }],
  },
  {
    id: "key",
    question: "How do I get an API key?",
    match: ["get key", "create key", "new key", "key", "make key", "lost key"],
    blocks: [NEED_KEY],
    sources: [START],
  },
  {
    id: "save-key",
    question: "Where should I keep my key?",
    match: [
      "keep key",
      "save key",
      "store key",
      "key safe",
      "key secure",
      "secret",
      "environment variable",
      "env",
    ],
    blocks: [each("reader"), code(SAVE_KEY, "Terminal")],
    sources: [section("save-your-key")],
  },
  {
    id: "install",
    question: "How do I install the SDK?",
    match: [
      "install",
      "sdk",
      "npm",
      "pip",
      "homebrew",
      "brew",
      "package",
      "library",
    ],
    blocks: [
      each("need"),
      {
        kind: "code",
        code: Object.fromEntries(
          LANGUAGES.map(({ id }) => [id, BY_LANGUAGE[id].install]),
        ) as Record<Language, string>,
        title: "Terminal",
      },
    ],
    sources: [section("install")],
  },
  {
    id: "length",
    question: "What lengths and sizes can I use?",
    match: [
      "length",
      "how long video",
      "how long clip",
      "duration",
      "seconds",
      "size",
      "ratio",
      "resolution",
      "aspect",
      "portrait",
      "vertical",
      "landscape",
    ],
    blocks: [
      text(`Length: ${detail("Length")}.`),
      text(`Size: ${detail("Size")}.`),
    ],
    sources: [DETAILS],
  },
  {
    id: "ready",
    question: "How do I know when my clip is ready?",
    match: [
      "ready",
      "how long take",
      "how long wait",
      "wait",
      "poll",
      "status",
      "finished",
      "task id",
      "progress",
    ],
    blocks: [each("send")],
    sources: [section("send-a-prompt")],
  },
  {
    id: "download",
    question: "How do I download the clip?",
    match: [
      "download",
      "get clip",
      "get video",
      "output",
      "link expire",
      "link stop",
      "save clip",
      "save video",
      "store video",
      "expire",
    ],
    blocks: [
      each("clip"),
      text(
        "Links stop working after 24 to 48 hours. Save the file to your own storage.",
      ),
    ],
    sources: [section("get-the-clip")],
  },
  {
    id: "credits",
    question: "What if I don't have enough credits?",
    match: [
      "not enough credit",
      "enough credit",
      "out of credit",
      "run out",
      "no credit",
      "more credit",
      "add credit",
      "insufficient",
    ],
    blocks: [
      text("[Add credits], then send the request again.", ROUTES.credits),
    ],
    sources: [{ ...FAILS, href: `${ROUTES.quickstart}#error-credits` }],
  },
  {
    id: "throttled",
    question: "Why is my task throttled?",
    match: [
      "throttl",
      "rate limit",
      "at limit",
      "my limit",
      "queue",
      "stuck",
      "429",
      "too many request",
    ],
    blocks: [text(THROTTLED)],
    sources: [{ ...FAILS, href: `${ROUTES.quickstart}#error-throttled` }],
  },
  {
    id: "failed",
    question: "Why did my task fail?",
    match: [
      "fail",
      "fail credit",
      "fail cost",
      "task fail",
      "error code",
      "failure",
      "blocked",
      "blocked credit",
      "went wrong",
    ],
    blocks: [each("fail")],
    sources: [{ ...FAILS, href: `${ROUTES.quickstart}#error-failed` }],
  },
  {
    id: "try",
    question: "Can I try it without a key?",
    match: [
      "without key",
      "without code",
      "no key",
      "no code",
      "try",
      "playground",
      "free",
      "free credit",
      "trial",
    ],
    blocks: [
      text(
        "The playground needs no key and no code. Its free credits do not work with the API. [Open the playground].",
        ROUTES.playground,
      ),
    ],
    sources: [START],
  },
  {
    id: "version",
    question: "Which endpoint and API version should I use?",
    match: [
      "endpoint",
      "api version",
      "header",
      "url",
      "which model",
      "what model",
    ],
    blocks: [
      text(`Endpoint: ${detail("Endpoint")}.`),
      text(`Model: ${detail("Model")}.`),
      text(`API version: ${detail("API version")}.`),
    ],
    sources: [DETAILS],
  },
];

export const SUGGESTIONS = ANSWERS.slice(0, 4).map(({ question }) => question);
