import type { Language } from "../sim/code";

export const SAVE_KEY = 'export RUNWAYML_API_SECRET="your-api-key"';

const SDK = {
  tag: "Official SDK",
  heading: "Install the SDK",
  reader: "The SDK",
  clip: "The script prints a link to the finished video.",
  fail: "The script prints a failure code.",
};

const HTTP = {
  tag: "HTTP example",
  reader: "The sample",
  clip: "The link is the first item in `output`.",
  fail: "Read `failureCode` in the response.",
};

const NODE = {
  ...SDK,
  need: "Install Node 20 or later.",
  install: "npm install @runwayml/sdk",
  send: "Generation takes a while, so the API returns a task first. `waitForTaskOutput()` checks it for you and returns when the clip is ready.",
};

export interface LanguageText {
  tag: string;
  need: string;
  reader: string;
  heading: string;
  install: string;
  send: string;
  clip: string;
  fail: string;
}

/** One language choice drives the install step, the code and the text around
 * them. Backticks mark code. */
export const BY_LANGUAGE: Record<Language, LanguageText> = {
  cli: {
    tag: "Runway CLI",
    need: "Install Homebrew.",
    reader: "The command line tool",
    heading: "Install the command line tool",
    install: "brew install runwayml/tap/runway",
    send: "Generation takes a while. The command waits for the result, then saves the clip in the folder you are in.",
    clip: "Open `output.mp4` in that folder.",
    fail: "The task's status is `FAILED`. The command prints a failure code after `Code:`.",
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
    send: "Generation takes a while, so the program prints a task ID first. Request `/v1/tasks/{id}` every five seconds until `status` is `SUCCEEDED`.",
  },
  curl: {
    ...HTTP,
    need: "Open a terminal. macOS, Windows and most Linux systems include curl.",
    heading: "Check that curl is installed",
    install: "curl --version",
    send: "Generation takes a while, so the API returns a task ID first. Put it in the second request and send that every five seconds until `status` is `SUCCEEDED`.",
  },
};
