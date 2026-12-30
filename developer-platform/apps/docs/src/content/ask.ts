// The prepared answers behind Ask AI. They are built from the same texts as the
// Quickstart, so an answer can't say something that the page doesn't.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { BY_LANGUAGE, byLanguage, SAVE_KEY } from "@repo/shared/content/setup";
import { translator } from "@repo/shared/content/translate";
import { codeFor, LANGUAGES, type Language } from "@repo/shared/sim/code";
import { QUICKSTART } from "@repo/shared/sim/presets";
import type { Answer, Block } from "./ask-match";
import { MATCH } from "./ask-words";
import { findContent } from "./content";
import { ADD_CREDITS, quickstart, THROTTLED } from "./quickstart";

const code = (value: string, title: string): Block => ({
  kind: "code",
  code: value,
  title,
});

/** Marks what comes between a label and its value, and ends the sentence. */
const MARKS: Record<Lang, { colon: string; stop: string }> = {
  en: { colon: ": ", stop: "." },
  ja: { colon: "：", stop: "。" },
  ko: { colon: ": ", stop: "." },
  fr: { colon: "\u00a0: ", stop: "." },
  "pt-br": { colon: ": ", stop: "." },
};

export function answers(lang: Lang): readonly Answer[] {
  const t = translator(lang);
  const page = quickstart(lang);
  const words = MATCH[lang];
  const { colon, stop } = MARKS[lang];
  const at = (path: string) => localPath(path, lang);

  const section = (id: string) => {
    const label = page.headings.find((item) => item.id === id)?.label;
    if (!label) throw new Error(`The Quickstart has no section "${id}"`);
    return { label, href: `${at(ROUTES.quickstart)}#${id}` };
  };
  const detail = (label: string) => {
    const found = page.details.find((item) => item.label === t(label));
    if (!found) throw new Error(`The Quickstart has no detail "${label}"`);
    return found;
  };
  const text = (value: string, href?: string): Block => ({
    kind: "text",
    text: t(value),
    href: href && at(href),
  });
  const labeled = (name: string): Block => {
    const { label, value } = detail(name);
    return { kind: "text", text: `${label}${colon}${value}${stop}` };
  };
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
  /** A guide without a translation yet opens in English, under its own name. */
  const guide = (path: string, id: string) => {
    const translated = findContent(path, lang);
    const found = translated ?? findContent(path);
    const heading = findContent(path)?.headings.findIndex(
      (item) => item.id === id,
    );
    const target = heading === undefined ? null : found?.headings[heading];
    if (!(found && target)) throw new Error(`${path} has no section "${id}"`);
    return {
      label: found.title,
      href: `${translated ? at(path) : path}#${target.id}`,
    };
  };
  const failure = (id: string) => ({
    ...FAILS,
    href: `${at(ROUTES.quickstart)}#error-${id}`,
  });

  // The first four are offered when the conversation is empty.
  const all: Answer[] = [
    {
      id: "need",
      question: t("What do I need before I start?"),
      match: words.need,
      blocks: [NEED_ACCOUNT, NEED_CREDITS, NEED_KEY, each("need")],
      sources: [START],
    },
    {
      id: "price",
      question: t("How much does one clip cost?"),
      match: words.price,
      blocks: [
        { kind: "text", text: detail("Price").value },
        text(ADD_CREDITS, ROUTES.credits),
      ],
      sources: [DETAILS, START],
    },
    {
      id: "send",
      question: t("How do I send a prompt?"),
      match: words.send,
      blocks: [
        each("send"),
        {
          kind: "code",
          code: Object.fromEntries(
            LANGUAGES.map(({ id }) => [id, codeFor(id, QUICKSTART.request)]),
          ) as Record<Language, string>,
          title: t("Send a prompt"),
        },
      ],
      sources: [section("send-a-prompt")],
    },
    {
      id: "unauthorized",
      question: t("Why do I get a 401 error?"),
      match: words.unauthorized,
      blocks: [
        text(
          "The key is missing, mistyped or disabled, or the account is suspended. Check `RUNWAYML_API_SECRET`, then [your account].",
        ),
      ],
      sources: [failure("401")],
    },
    {
      id: "key",
      question: t("How do I get an API key?"),
      match: words.key,
      blocks: [NEED_KEY],
      sources: [START],
    },
    {
      id: "save-key",
      question: t("Where should I keep my key?"),
      match: words["save-key"],
      blocks: [each("reader"), code(SAVE_KEY, t("Terminal"))],
      sources: [section("save-your-key")],
    },
    {
      id: "install",
      question: t("How do I install the SDK?"),
      match: words.install,
      blocks: [
        each("need"),
        {
          kind: "code",
          code: Object.fromEntries(
            LANGUAGES.map(({ id }) => [id, BY_LANGUAGE[id].install]),
          ) as Record<Language, string>,
          title: t("Terminal"),
        },
      ],
      sources: [section("install")],
    },
    {
      id: "length",
      question: t("What lengths and sizes can I use?"),
      match: words.length,
      blocks: [labeled("Length"), labeled("Size")],
      sources: [DETAILS],
    },
    {
      id: "ready",
      question: t("How do I know when my clip is ready?"),
      match: words.ready,
      blocks: [each("send")],
      sources: [section("send-a-prompt")],
    },
    {
      id: "download",
      question: t("How do I download the clip?"),
      match: words.download,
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
      question: t("What if I don't have enough credits?"),
      match: words.credits,
      blocks: [
        text("[Add credits], then send the request again.", ROUTES.credits),
      ],
      sources: [failure("credits")],
    },
    // A 429 turns the request away. A throttled task is kept and starts later.
    {
      id: "too-many",
      question: t("What does a 429 error mean?"),
      match: words["too-many"],
      blocks: [
        text("You sent too many requests, or reached your daily limit."),
        text(
          "The SDKs retry a `429` a few times on their own. If it keeps coming back, hold the work and try again later.",
        ),
      ],
      sources: [
        guide("/guides/limits", "too-many-in-a-day"),
        guide("/errors/errors", "every-code"),
      ],
    },
    {
      id: "throttled",
      question: t("Why is my task throttled?"),
      match: words.throttled,
      blocks: [text(THROTTLED)],
      sources: [failure("throttled")],
    },
    {
      id: "failed",
      question: t("Why did my task fail?"),
      match: words.failed,
      blocks: [each("fail")],
      sources: [failure("failed")],
    },
    {
      id: "try",
      question: t("Can I try it without a key?"),
      match: words.try,
      blocks: [
        {
          kind: "text",
          text: `${t("The playground needs no key and no code. Its free credits do not work with the API.")}${lang === "ja" ? "" : " "}[${t("Open the playground")}]${stop}`,
          href: at(ROUTES.playground),
        },
      ],
      sources: [START],
    },
    {
      id: "version",
      question: t("Which endpoint and API version should I use?"),
      match: words.version,
      blocks: [labeled("Endpoint"), labeled("Model"), labeled("API version")],
      sources: [DETAILS],
    },
    {
      id: "runtime",
      question: t("Which Python or Node version do I need?"),
      match: words.runtime,
      blocks: [text("Install Python 3.9 or later, or Node 20 or later.")],
      sources: [START],
    },
  ];
  if (lang === "en") return all;
  return all.map((answer) => ({
    ...answer,
    matchEnglish: MATCH.en[answer.id],
  }));
}

export const suggestions = (lang: Lang) =>
  answers(lang)
    .slice(0, 4)
    .map(({ question }) => question);
