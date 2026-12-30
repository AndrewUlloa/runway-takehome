import { LANGUAGES, type Language } from "../sim/code";
import type { Translate } from "./translate";

export const SAVE_KEY = 'export RUNWAYML_API_SECRET="your-api-key"';

/** From Runway's Quickstart. */
const SAVED =
  "In your own terminal, from your project folder, save the key to a `.env` file and keep that file out of git.";
const LINK =
  "The `output` member will contain one or more URLs that link to the result of your generation.";

const NODE = {
  tag: "Official SDK" as const,
  install: "npm install --save @runwayml/sdk",
  tool: "Call Runway from a JavaScript or TypeScript app or script with the Node SDK.",
  save: SAVED,
  send: "The `waitForTaskOutput` method is present on the unawaited response from the `create` methods on `textToImage`, `imageToVideo`, and other endpoints to start generations.",
  clip: LINK,
};
const HTTP = {
  tag: "HTTP example" as const,
  tool: "Send HTTP requests yourself, from any language, with nothing to install.",
  save: SAVED,
  send: "Start the task. Then check the task with the `id` from the response.",
  clip: LINK,
};

export interface LanguageText {
  tag: "Official SDK" | "HTTP example" | "Runway CLI";
  install: string;
  tool: string;
  save: string;
  send: string;
  clip: string;
}

/** What one language choice changes in the prepared answers. The sentences are
 * Runway's own, from the Quickstart and the SDK page. Backticks mark code. */
export const BY_LANGUAGE: Record<Language, LanguageText> = {
  cli: {
    tag: "Runway CLI",
    install: "npm install --global @runwayml/cli",
    tool: "The Runway CLI is the simplest and fastest way to get started. Each generation is one command.",
    save: "The CLI checks the key, saves it to a profile on your computer so every later command can use it, and prints your credit balance.",
    send: "Use the `generate` command, specifying the model. The CLI waits for the video generation to complete and saves it.",
    clip: "The CLI waits for the video generation to complete and saves it.",
  },
  python: {
    ...NODE,
    install: "pip install runwayml python-dotenv",
    tool: "Call Runway from a Python app or script with the Python SDK.",
    send: "The `wait_for_task_output` method is present on the unawaited response from the `create` methods on `text_to_image`, `image_to_video`, and other methods to start generations.",
  },
  typescript: NODE,
  javascript: NODE,
  go: { ...HTTP, install: "go version" },
  curl: { ...HTTP, install: "curl --version" },
};

/** One part of the text in every code language, for the browser to pick from. */
export const byLanguage = (part: keyof LanguageText, t: Translate) =>
  Object.fromEntries(
    LANGUAGES.map(({ id }) => [id, t(BY_LANGUAGE[id][part])]),
  ) as Record<Language, string>;
