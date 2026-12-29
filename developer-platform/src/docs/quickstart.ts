import { codeFor } from "../sim/code";
import { QUICKSTART } from "../sim/presets";
import { ROUTES } from "./links";
import { BY_LANGUAGE, SAVE_KEY } from "./setup";

export const TITLE = "Make your first video";
export const SUMMARY =
  "Send one prompt and download a five-second clip. Allow about ten minutes.";
export const UPDATED = { iso: "2026-12-29", label: "29 December 2026" };

export const HEADINGS = [
  { id: "before-you-start", label: "Before you start" },
  { id: "save-your-key", label: "Save your key" },
  { id: "install", label: "Install the SDK" },
  { id: "send-a-prompt", label: "Send a prompt" },
  { id: "get-the-clip", label: "Get the clip" },
  { id: "if-it-fails", label: "If it fails" },
  { id: "next-steps", label: "Next steps" },
] as const;

const fence = (language: string, code: string) =>
  `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``;

/** The page for a model to read. It holds both SDKs, since a copied page can't
 * follow the language tabs. */
export const MARKDOWN = `# ${TITLE}

> Independent concept by Andrew Ulloa. Not affiliated with Runway. Keys, credits and generations are simulated.

${SUMMARY}

Updated ${UPDATED.iso}.

## Before you start

1. [Create an account](${ROUTES.signUp}) and accept the API terms.
2. [Add credits](${ROUTES.credits}). The smallest purchase is $10. This page uses 60 credits, which cost $0.60.
3. [Create an API key](${ROUTES.keys}). You see it once, so save it in a password manager.
4. Install Python 3.9 or later, or Node 20 or later.

To try it first, open the [playground](${ROUTES.playground}). It needs no key and no code. Its free credits do not work with the API.

## Save your key

The SDK reads your key from \`RUNWAYML_API_SECRET\`. Keep it on your server and out of your code.

${fence("sh", SAVE_KEY)}

## Install the SDK

${fence("sh", BY_LANGUAGE.python.install)}

${fence("sh", BY_LANGUAGE.typescript.install)}

## Send a prompt

Generation takes a while, so the API returns a task first. The SDK checks it for you and returns when the clip is ready.

${fence("python", codeFor("python", QUICKSTART.request))}

${fence("ts", codeFor("typescript", QUICKSTART.request))}

## Get the clip

The script prints a link to the finished video. Links stop working after 24 to 48 hours, so save the file to your own storage.

## If it fails

- **401 Unauthorized:** The key is missing, mistyped or disabled, or the account is suspended. Check \`RUNWAYML_API_SECRET\`, then your account.
- **Not enough credits:** [Add credits](${ROUTES.credits}), then send the request again.
- **Task throttled:** You are at your limit. The task starts when a slot opens, so there is nothing to resend.
- **Task failed:** The script prints a failure code. Look it up in Task failures. Blocked requests can use credits.
`;
