// The languages a code sample can be in. The samples are in sample-data.ts, which
// stays out of the browser.

import { LANGUAGES, type Language } from "@repo/shared/sim/code";

/** The languages with tabs, then the ones under "More". */
export const MORE_LANGUAGES = [
  { id: "java", label: "Java" },
  { id: "php", label: "PHP" },
  { id: "ruby", label: "Ruby" },
  { id: "fetch", label: "JavaScript (fetch)" },
  { id: "httpx", label: "Python (httpx)" },
] as const;
export type SampleLanguage = Language | (typeof MORE_LANGUAGES)[number]["id"];
export const SAMPLE_LANGUAGES: readonly {
  id: SampleLanguage;
  label: string;
}[] = [...LANGUAGES, ...MORE_LANGUAGES];

export type SampleCode = Partial<Record<SampleLanguage, string>>;

/** Used in the Markdown copy of a page. The rest are on the page itself. */
export const MARKDOWN_LANGUAGES = [
  "cli",
  "python",
  "typescript",
  "go",
  "curl",
] as const;

export const FENCES: Record<SampleLanguage, string> = {
  cli: "sh",
  python: "python",
  typescript: "ts",
  javascript: "js",
  curl: "sh",
  go: "go",
  java: "java",
  php: "php",
  ruby: "ruby",
  fetch: "js",
  httpx: "python",
};

/** The two that are another library in a language we already color. */
export const highlightAs = (language: SampleLanguage) =>
  language === "fetch"
    ? "javascript"
    : language === "httpx"
      ? "python"
      : language;

export const isSampleLanguage = (name: string): name is SampleLanguage =>
  SAMPLE_LANGUAGES.some(({ id }) => id === name);

const SDK = ["python", "typescript", "javascript"];
/** Only Python and Node have an official SDK, so the rest say what they are. */
export const tagOf = (language: SampleLanguage) =>
  language === "cli"
    ? "Runway CLI"
    : SDK.includes(language)
      ? "Official SDK"
      : "HTTP example";
