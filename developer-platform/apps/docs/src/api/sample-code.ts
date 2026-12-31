// The sample on a reference page. Every language shows complete code, so where
// Runway has no tool in a language, it shows plain HTTP and says so.

import {
  type SampleCode,
  type SampleLanguage,
  tagOf,
} from "../content/samples";

const NO_SDK = "HTTP. The SDK doesn't cover this";
const NO_CLI = "cURL. The CLI doesn't cover this";
/** Every note that can stand beside a sample. */
export const TAGS = [
  "Runway CLI",
  "Official SDK",
  "HTTP example",
  NO_SDK,
  NO_CLI,
];

const INSTEAD: Partial<
  Record<SampleLanguage, { language: SampleLanguage; tag: string }>
> = {
  cli: { language: "curl", tag: NO_CLI },
  python: { language: "httpx", tag: NO_SDK },
  typescript: { language: "fetch", tag: NO_SDK },
  javascript: { language: "fetch", tag: NO_SDK },
};

export function sampleIn(samples: SampleCode, language: SampleLanguage) {
  const code =
    samples[language] ??
    // One sample serves both when there are no types to add.
    (language === "javascript" ? samples.typescript : undefined);
  if (code !== undefined) return { code, language, tag: tagOf(language) };
  const instead = INSTEAD[language];
  const other = instead && samples[instead.language];
  if (!other) throw new Error(`No sample in ${language}`);
  return { code: other, ...instead };
}
