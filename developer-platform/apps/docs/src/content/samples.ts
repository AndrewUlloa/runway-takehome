// Every code sample on the content pages, as data. The docs content thread
// writes and tests them, so a page only names the one it wants.

import type { CodeLanguage } from "@repo/shared/content/highlight";
import { LANGUAGES, type Language } from "@repo/shared/sim/code";
import samples from "../samples/samples.json";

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

export interface Sample {
  title: string;
  /** The page of Runway's docs whose snippet this covers. */
  source?: string;
  /** For a snippet that is a whole file. */
  file?: string;
  /** In every language, or in one form that isn't a language to choose, such as
   * "json" or "tsx". */
  code: SampleCode & Partial<Record<CodeLanguage, string>>;
}

/** The export also has fragments in forms the site never shows as a sample. */
const SAMPLES = samples as unknown as Record<string, Sample | undefined>;

export function getSample(id: string) {
  const sample = SAMPLES[id];
  if (!sample) throw new Error(`No sample named "${id}"`);
  return sample;
}
