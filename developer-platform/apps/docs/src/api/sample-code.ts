// The sample on a reference page. Every language shows complete code, so where
// Runway has no tool in a language, it shows plain HTTP and says so.

import {
  type SampleCode,
  type SampleLanguage,
  tagOf,
} from "../content/samples";

const INSTEAD: Partial<
  Record<SampleLanguage, { language: SampleLanguage; tag: string }>
> = {
  cli: { language: "curl", tag: "cURL. The CLI doesn't cover this" },
  python: { language: "httpx", tag: "HTTP. The SDK doesn't cover this" },
  typescript: { language: "fetch", tag: "HTTP. The SDK doesn't cover this" },
  javascript: { language: "fetch", tag: "HTTP. The SDK doesn't cover this" },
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
