import { codeFor } from "../sim/code";
import { QUICKSTART } from "../sim/presets";
import {
  API_VERSION,
  creditCost,
  MODELS,
  USD_PER_CREDIT,
} from "../sim/request";
import { credits, dollars } from "./format";
import { ROUTES } from "./links";
import { fence, link, markdownPage } from "./markdown";
import { BY_LANGUAGE, SAVE_KEY } from "./setup";

const model = MODELS["gen4.5"];
const price = creditCost(QUICKSTART);

export const TITLE = "Make your first video";
export const SUMMARY =
  "Send one prompt and download a five-second clip. Allow about ten minutes.";
/** For search results and link previews, where the page around it is missing. */
export const DESCRIPTION = `Turn a text prompt into a five-second video with the Runway API and Gen-4.5. Samples for the command line, Python, Node.js, Go and cURL. Costs ${dollars(price * USD_PER_CREDIT)}.`;
export const UPDATED = { iso: "2026-12-29", label: "29 December 2026" };

export const HEADINGS = [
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
export const DETAILS: readonly { label: string; value: string }[] = [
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

const SAMPLES = [
  { id: "cli", label: "Command line", fence: "sh" },
  { id: "python", label: "Python", fence: "python" },
  { id: "typescript", label: "TypeScript and JavaScript", fence: "ts" },
  {
    id: "go",
    label: "Go, over HTTP. Runway has no official Go SDK",
    fence: "go",
  },
  { id: "curl", label: "cURL", fence: "sh" },
] as const;

const samples = SAMPLES.map(
  (sample) => `### ${sample.label}

${BY_LANGUAGE[sample.id].send}

${fence(sample.fence, codeFor(sample.id, QUICKSTART.request))}`,
).join("\n\n");

/** The .md address and the copy button both use this. It holds every language,
 * since a copied page can't follow the language tabs. */
export const MARKDOWN = markdownPage({
  title: TITLE,
  description: DESCRIPTION,
  path: ROUTES.quickstart,
  updated: UPDATED.iso,
  related: [ROUTES.signUp, ROUTES.credits, ROUTES.keys, ROUTES.playground],
  body: `
${SUMMARY}

## Before you start

1. ${link("Create an account", ROUTES.signUp)}.
2. ${link("Add credits", ROUTES.credits)} and accept the API terms. The smallest purchase is $10. This page uses ${credits(price)}, which cost ${dollars(price * USD_PER_CREDIT)}.
3. ${link("Create an API key", ROUTES.keys)}. You see it once, so save it in a password manager.
4. Pick a language. Python needs 3.9 or later, and Node needs 20 or later.

To try it first, open the ${link("playground", ROUTES.playground)}. It needs no key and no code. Its free credits do not work with the API.

## Save your key

Every sample reads your key from \`RUNWAYML_API_SECRET\`. Keep it on your server and out of your code.

${fence("sh", SAVE_KEY)}

## Install the SDK

${fence("sh", `# Command line\n${BY_LANGUAGE.cli.install}\n\n# Python\n${BY_LANGUAGE.python.install}\n\n# Node\n${BY_LANGUAGE.typescript.install}`)}

Go and cURL need no SDK.

## Send a prompt

${samples}

## Request details

| Detail | Value |
| --- | --- |
${DETAILS.map(({ label, value }) => `| ${label} | ${value} |`).join("\n")}

## Get the clip

The command line tool saves \`output.mp4\`. The SDK samples print a link to the finished video. Over HTTP, the link is the first item in \`output\`. Links stop working after 24 to 48 hours, so save the file to your own storage.

## If it fails

### 401 Unauthorized

The key is missing, mistyped or disabled, or the account is suspended. Check \`RUNWAYML_API_SECRET\`, then your account.

### Not enough credits

${link("Add credits", ROUTES.credits)}, then send the request again.

### Task throttled

You are at your limit, so the task's status is \`THROTTLED\`. It starts when a slot opens, so there is nothing to resend.

### Task failed

The task's status is \`FAILED\`. Read \`failureCode\` for the reason. The command line tool prints it after \`Code:\`. Blocked requests can use credits.

## Next steps

- ${link("Try other prompts in the playground", ROUTES.playground)}, with no code.
- ${link("Create a key for each environment", ROUTES.keys)} before you go live.
`,
});
