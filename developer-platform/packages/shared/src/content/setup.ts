import { LANGUAGES, type Language } from "../sim/code";
import type { Translate } from "./translate";

export const SAVE_KEY = 'export RUNWAYML_API_SECRET="your-api-key"';
/** It takes effect in the next terminal, not in this one. */
export const SAVE_KEY_WINDOWS = 'setx RUNWAYML_API_SECRET "your-api-key"';

const SDK = {
  tag: "Official SDK" as const,
  heading: "Install the SDK",
  reader:
    "The SDK reads your key from `RUNWAYML_API_SECRET`. Keep it on your server and out of your code.",
  clip: "The script prints a link to the finished video.",
  fail: "The task's status is `FAILED`. The script prints a failure code. Look it up in [Task failures]. Blocked requests can use credits.",
};

const HTTP = {
  tag: "HTTP example" as const,
  reader:
    "The sample reads your key from `RUNWAYML_API_SECRET`. Keep it on your server and out of your code.",
  clip: "The link is the first item in `output`.",
  fail: "The task's status is `FAILED`. Read `failureCode` in the response. Look it up in [Task failures]. Blocked requests can use credits.",
};

const NODE = {
  ...SDK,
  need: "Install Node 20 or later.",
  install: "npm install @runwayml/sdk",
  send: "Generation takes a while, so the API returns a task first. `waitForTaskOutput()` checks it for you and returns when the clip is ready.",
};

export interface LanguageText {
  tag: "Official SDK" | "HTTP example" | "Runway CLI";
  need: string;
  reader: string;
  heading: string;
  install: string;
  send: string;
  clip: string;
  fail: string;
}

/** One language choice drives the install step, the code and the text around
 * them. Backticks mark code, and square brackets mark a link. */
export const BY_LANGUAGE: Record<Language, LanguageText> = {
  cli: {
    tag: "Runway CLI",
    need: "Install Node 20 or later. If you use Homebrew, you can run `brew install runwayml/tap/runway` instead of the install command below.",
    reader:
      "The command line tool reads your key from `RUNWAYML_API_SECRET`. Keep it on your server and out of your code.",
    heading: "Install the command line tool",
    install: "npm install --global @runwayml/cli",
    send: "Generation takes a while. The command waits for the result, then saves the clip in the folder you are in.",
    clip: "Open `output.mp4` in that folder.",
    fail: "The task's status is `FAILED`. The command stops and prints the code after `Code:`. Look it up in [Task failures]. Blocked requests can use credits.",
  },
  python: {
    ...SDK,
    need: "Install Python 3.9 or later.",
    install: "pip install runwayml",
    send: "Generation takes a while, so the API returns a task first. `wait_for_task_output()` checks it for you and returns when the clip is ready.",
  },
  typescript: NODE,
  javascript: NODE,
  go: {
    ...HTTP,
    need: "Install Go.",
    heading: "Check that Go is installed",
    install: "go version",
    send: "Generation takes a while, so the API returns a task first. The program checks it every five seconds and stops when the clip is ready.",
    clip: "The program prints a link to the finished video.",
    fail: "The task's status is `FAILED`. The program prints a failure code. Look it up in [Task failures]. Blocked requests can use credits.",
  },
  curl: {
    ...HTTP,
    need: "Open a terminal. macOS, Windows and most Linux systems include curl.",
    heading: "Check that curl is installed",
    install: "curl --version",
    send: "Generation takes a while, so the API returns a task ID first. Put it in the second request and send that every five seconds until `status` is `SUCCEEDED`.",
  },
};

/** One part of the text in every code language, for the browser to pick from. */
export const byLanguage = (part: keyof LanguageText, t: Translate) =>
  Object.fromEntries(
    LANGUAGES.map(({ id }) => [id, t(BY_LANGUAGE[id][part])]),
  ) as Record<Language, string>;
