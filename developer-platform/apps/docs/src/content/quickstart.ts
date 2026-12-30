import { credits, dollars } from "@repo/shared/content/format";
import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { UPDATED } from "@repo/shared/content/page";
import {
  BY_LANGUAGE,
  SAVE_KEY,
  SAVE_KEY_WINDOWS,
} from "@repo/shared/content/setup";
import { longDate, translator } from "@repo/shared/content/translate";
import { codeFor } from "@repo/shared/sim/code";
import { QUICKSTART } from "@repo/shared/sim/presets";
import {
  API_VERSION,
  creditCost,
  MODELS,
  USD_PER_CREDIT,
} from "@repo/shared/sim/request";

const model = MODELS["gen4.5"];
const price = creditCost(QUICKSTART);

const TITLE = "Make your first video";
const SUMMARY =
  "Send one prompt and download a five-second clip. Allow about ten minutes.";
/** For search results and link previews, where the page around it is missing. */
const DESCRIPTION = `Turn a text prompt into a five-second video with the Runway API and Gen-4.5. Samples for the command line, Python, Node.js, Go and cURL. Costs ${dollars(price * USD_PER_CREDIT)}.`;

const HEADINGS = [
  { id: "before-you-start", label: "Before you start" },
  { id: "save-your-key", label: "Save your key" },
  { id: "install", label: "Install the SDK" },
  { id: "send-a-prompt", label: "Send a prompt" },
  { id: "request-details", label: "Request details" },
  { id: "get-the-clip", label: "Get the clip" },
  { id: "if-it-fails", label: "If it fails" },
  { id: "next-steps", label: "Next steps" },
] as const;

/** The facts people ask an assistant for. Backticks mark code. */
const DETAILS: readonly { label: string; value: string }[] = [
  { label: "Endpoint", value: `\`POST /v1/${model.endpoint}\`` },
  { label: "Model", value: `${model.name}, sent as \`gen4.5\`` },
  {
    label: "Length",
    value: `${model.minSeconds} to ${model.maxSeconds} seconds, in whole seconds`,
  },
  {
    label: "Size",
    value: model.ratios.map((ratio) => `\`${ratio}\``).join(" or "),
  },
  {
    label: "Price",
    value: `${credits(model.creditsPerSecond)} a second, or ${dollars(model.creditsPerSecond * USD_PER_CREDIT)}. This clip costs ${dollars(price * USD_PER_CREDIT)}.`,
  },
  {
    label: "Response",
    value: "A task ID. Read `GET /v1/tasks/{id}` until the task ends.",
  },
  { label: "API version", value: `\`X-Runway-Version: ${API_VERSION}\`` },
];

export const ADD_CREDITS = `[Add credits] and accept the API terms. The smallest purchase is $10. This page uses ${credits(price)}, which cost ${dollars(price * USD_PER_CREDIT)}.`;
export const THROTTLED =
  "You are at your limit, so the task's status is `THROTTLED`. It starts when a slot opens, so there is nothing to resend.";

const SAMPLES = [
  { id: "cli", label: "CLI", fence: "sh" },
  { id: "python", label: "Python", fence: "python" },
  { id: "typescript", label: "TypeScript, JavaScript", fence: "ts" },
  { id: "go", label: "Go", fence: "go" },
  { id: "curl", label: "cURL", fence: "sh" },
] as const;

/** Values that are only code are the same in every language. */
const details = (lang: Lang) => {
  const t = translator(lang);
  return DETAILS.map(({ label, value }) => ({
    label: t(label),
    value: /^`[^`]+`$/.test(value) ? value : t(value),
  }));
};

/** The .md address and the copy button both use this. It holds every code
 * language, since a copied page can't follow the tabs. */
function markdown(lang: Lang) {
  const t = translator(lang);
  const to = (path: string) => localPath(path, lang);
  const path = to(ROUTES.quickstart);
  // The first [link] in a sentence gets the address. Others become plain text.
  /** For a page that isn't translated yet. */
  const linkTo = (text: string, href?: string) =>
    t(text).replace(/\[([^\]]+)\]/, (_, label) =>
      href ? link(label, href) : label,
    );
  const linked = (text: string, href?: string) =>
    linkTo(text, href && to(href));
  const each = (part: "clip" | "fail") =>
    [
      ["CLI", "cli"] as const,
      ["Python, TypeScript, JavaScript", "python"] as const,
      ["Go, cURL", "curl"] as const,
    ]
      .map(([label, id]) => `- ${label}: ${linked(BY_LANGUAGE[id][part])}`)
      .join("\n");

  return markdownPage({
    title: t(TITLE),
    description: lang === "en" ? DESCRIPTION : t(SUMMARY),
    path,
    updated: UPDATED,
    related: [
      ROUTES.signUp,
      ROUTES.credits,
      ROUTES.keys,
      ROUTES.playground,
    ].map(to),
    body: `
${t(SUMMARY)}

## ${t("Before you start")}

1. ${linked("[Create an account].", ROUTES.signUp)}
2. ${linked(ADD_CREDITS, ROUTES.credits)}
3. ${linked("[Create an API key]. You see it once, so save it in a password manager.", ROUTES.keys)}
4. ${t("Install Python 3.9 or later, or Node 20 or later.")}

**${t("Want to try it first?")}** ${t("The playground needs no key and no code. Its free credits do not work with the API.")} ${link(t("Open the playground"), to(ROUTES.playground))}

## ${t("Save your key")}

${t(BY_LANGUAGE.python.reader)}

${t("On macOS and Linux:")}

${fence("sh", SAVE_KEY)}

${t("On Windows, run this and then open a new terminal:")}

${fence("powershell", SAVE_KEY_WINDOWS)}

## ${t("Install the SDK")}

${fence("sh", `# CLI\n${BY_LANGUAGE.cli.install}\n\n# Python\n${BY_LANGUAGE.python.install}\n\n# Node\n${BY_LANGUAGE.typescript.install}`)}

## ${t("Send a prompt")}

${SAMPLES.map(
  ({ id, label, fence: code }) => `### ${label} (${t(BY_LANGUAGE[id].tag)})

${t(BY_LANGUAGE[id].send)}

${fence(code, codeFor(id, QUICKSTART.request))}`,
).join("\n\n")}

## ${t("Request details")}

| | |
| --- | --- |
${details(lang)
  .map(({ label, value }) => `| ${label} | ${value} |`)
  .join("\n")}

## ${t("Get the clip")}

${each("clip")}

${t("Links stop working after 24 to 48 hours. Save the file to your own storage.")}

## ${t("If it fails")}

### ${t("401 Unauthorized")}

${linked("The key is missing, mistyped or disabled, or the account is suspended. Check `RUNWAYML_API_SECRET`, then [your account].")}

### 402 ${t("Not enough credits")}

${linked("[Add credits], then send the request again.", ROUTES.credits)} ${linkTo("This status is [proposed].", "/errors/errors#when-credits-run-out")}

### ${t("Task throttled")}

${t(THROTTLED)}

### ${t("Task failed")}

${each("fail")}
`,
  });
}

/** Everything the page, its head and its Markdown need in one language. */
export function quickstart(lang: Lang) {
  const t = translator(lang);
  return {
    title: t(TITLE),
    summary: t(SUMMARY),
    description: lang === "en" ? DESCRIPTION : t(SUMMARY),
    updated: longDate(UPDATED, lang),
    headings: HEADINGS.map(({ id, label }) => ({ id, label: t(label) })),
    details: details(lang),
    markdown: markdown(lang),
  };
}
