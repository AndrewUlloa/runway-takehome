// The prepared answers behind Ask AI. They are sentences from Runway's own docs,
// and a test checks that the pages they link to still say them.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { BY_LANGUAGE, byLanguage } from "@repo/shared/content/setup";
import { translator } from "@repo/shared/content/translate";
import { codeFor, LANGUAGES, type Language } from "@repo/shared/sim/code";
import { QUICKSTART } from "@repo/shared/sim/presets";
import { API_VERSION, MODELS } from "@repo/shared/sim/request";
import type { Answer, Block } from "./ask-match";
import { MATCH } from "./ask-words";
import { findContent } from "./content";
import { getSample } from "./sample-data";

const code = (value: string, title: string): Block => ({
  kind: "code",
  code: value,
  title,
});

const model = MODELS["gen4.5"];
const SAVE_ENV = getSample("save-your-api-key--macos-and-linux").code.sh ?? "";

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
  const words = MATCH[lang];
  const { colon, stop } = MARKS[lang];
  const at = (path: string) => localPath(path, lang);

  const text = (value: string, href?: string): Block => ({
    kind: "text",
    text: t(value),
    href: href && at(href),
  });
  const labeled = (label: string, value: string): Block => ({
    kind: "text",
    text: `${t(label)}${colon}${value}${stop}`,
  });
  const each = (part: "clip" | "save" | "send" | "tool"): Block => ({
    kind: "text",
    text: byLanguage(part, t),
  });
  /** A page without a translation yet opens in English, under its own name. */
  const page = (path: string, id?: string) => {
    const translated = findContent(path, lang);
    const found = translated ?? findContent(path);
    if (!found || (id && !found.anchors.includes(id)))
      throw new Error(`${path} has no section "${id}"`);
    return {
      label: found.title,
      href: `${translated ? at(path) : path}${id ? `#${id}` : ""}`,
    };
  };

  const KEY = text(
    "Create a key in the [Developer Portal]. The key is shown once, so make sure to copy it and save it in a vault or password manager.",
    ROUTES.keys,
  );
  const CREDITS = text(
    "Add credits in the [Billing] tab of the Developer Portal.",
    ROUTES.credits,
  );
  const MINIMUM = text(
    "A minimum payment of $10 (at $0.01 per credit) is required to get started.",
  );
  const SAVE = page(ROUTES.quickstart, "1-save-your-api-key");
  const ADD = page(ROUTES.quickstart, "2-add-credits");
  const TOOL = page(ROUTES.quickstart, "choose-your-tool");
  const PAYMENT = page(ROUTES.setup, "add-credits");
  const WAIT = page("/api-details/sdks", "generating-content");
  const SIZES = page("/models/gen4.5", "output-sizes");

  // The first four are offered when the conversation is empty.
  const all: Answer[] = [
    {
      id: "need",
      question: t("What do I need before I start?"),
      match: words.need,
      blocks: [each("tool"), KEY, CREDITS, MINIMUM],
      sources: [TOOL, PAYMENT],
    },
    {
      id: "price",
      question: t("How much does one clip cost?"),
      match: words.price,
      blocks: [text("A five-second MP4 uses 60 credits, or $0.60."), MINIMUM],
      sources: [page("/models/gen4.5", "price"), PAYMENT],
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
      sources: [WAIT, page(ROUTES.quickstart, "3-generate-an-image")],
    },
    {
      id: "unauthorized",
      question: t("Why do I get a 401 error?"),
      match: words.unauthorized,
      blocks: [
        text(
          "If you're using our SDKs, you may not have set your API key. Check that you're providing your key with the `RUNWAYML_API_SECRET` environment variable, or as an argument to the RunwayML SDK client constructor.",
        ),
        text(
          "Next, be sure your API key is well-formed. Keys start with `key_` and are followed by 128 hexidecimal characters.",
        ),
      ],
      sources: [
        page(
          "/errors/troubleshooting",
          "youre-receiving-a-401-unauthorized-response",
        ),
      ],
    },
    {
      id: "key",
      question: t("How do I get an API key?"),
      match: words.key,
      blocks: [KEY],
      sources: [SAVE],
    },
    {
      id: "save-key",
      question: t("Where should I keep my key?"),
      match: words["save-key"],
      blocks: [each("save"), code(SAVE_ENV, t("Terminal"))],
      sources: [SAVE],
    },
    {
      id: "install",
      question: t("How do I install the SDK?"),
      match: words.install,
      blocks: [
        each("tool"),
        {
          kind: "code",
          code: Object.fromEntries(
            LANGUAGES.map(({ id }) => [id, BY_LANGUAGE[id].install]),
          ) as Record<Language, string>,
          title: t("Terminal"),
        },
      ],
      sources: [TOOL],
    },
    {
      id: "length",
      question: t("What lengths and sizes can I use?"),
      match: words.length,
      blocks: [
        labeled("Length", t("2 to 10 seconds")),
        labeled("Size", model.ratios.map((ratio) => `\`${ratio}\``).join(", ")),
      ],
      sources: [SIZES],
    },
    {
      id: "ready",
      question: t("How do I know when my clip is ready?"),
      match: words.ready,
      blocks: [each("send")],
      sources: [WAIT],
    },
    {
      id: "download",
      question: t("How do I download the clip?"),
      match: words.download,
      blocks: [
        each("clip"),
        text(
          "It's important to note that these URLs are ephemeral: they will expire within 24-48 hours of accessing the API. We expect you to download the data at this endpoint and save it to your own storage.",
        ),
      ],
      sources: [page("/assets/outputs")],
    },
    {
      id: "credits",
      question: t("What if I don't have enough credits?"),
      match: words.credits,
      blocks: [CREDITS],
      sources: [ADD],
    },
    // A 429 turns the request away. A throttled task is kept and starts later.
    {
      id: "too-many",
      question: t("What does a 429 error mean?"),
      match: words["too-many"],
      blocks: [
        text(
          "This is the maximum number of generations you can create in a 24-hour rolling window. The limit resets continuously based on when each request was made, not at a fixed daily reset time.",
        ),
        text(
          "If you exceed this limit, you'll receive a `429 Too Many Requests` response to the task creation request, indicating you've exceeded your quota.",
        ),
      ],
      sources: [page("/usage/tiers", "maximum-daily-generations")],
    },
    {
      id: "throttled",
      question: t("Why is my task throttled?"),
      match: words.throttled,
      blocks: [
        text(
          'If you submit more tasks than this limit, your tasks will have a `status` of `"THROTTLED"`, indicating that the task is stored on our servers but has not been enqueued for processing. Throttled tasks will be enqueued in approximately the order that they were submitted in.',
        ),
      ],
      sources: [page("/usage/tiers", "concurrency-limit")],
    },
    {
      id: "failed",
      question: t("Why did my task fail?"),
      match: words.failed,
      blocks: [
        text(
          "Failure codes that start with `SAFETY.` indicate that the task was rejected because of content moderation. Content moderation is performed on both task inputs as well as outputs.",
        ),
      ],
      sources: [page("/errors/task-failures", "safety-failures")],
    },
    {
      id: "try",
      question: t("Can I try it without a key?"),
      match: words.try,
      blocks: [
        text(
          "You can use the [Playground] to test your code, or follow the examples below to get started.",
          ROUTES.playground,
        ),
      ],
      sources: [page("/guides/using-the-api", "talking-to-the-api")],
    },
    {
      id: "version",
      question: t("Which endpoint and API version should I use?"),
      match: words.version,
      blocks: [
        labeled("Endpoint", `\`POST /v1/${model.endpoint}\``),
        labeled("Model", "`gen4.5`"),
        labeled("API version", `\`${API_VERSION}\``),
      ],
      sources: [
        page("/models/gen4.5", "try-it-in-code"),
        page("/api-details/versioning"),
      ],
    },
    {
      id: "runtime",
      question: t("Which Python or Node version do I need?"),
      match: words.runtime,
      blocks: [
        text(
          "The Python SDK includes type annotations compatible with MyPy. It is compatible with Python 3.9 and up.",
        ),
        text(
          "The Node.js SDK includes TypeScript bindings. It is compatible with Node 18 and up, and can be installed with `npm`, `yarn`, or `pnpm`.",
        ),
      ],
      sources: [page("/api-details/sdks", "available-sdks")],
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
