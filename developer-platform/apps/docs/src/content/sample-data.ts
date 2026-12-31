// Every code sample on the content pages, as data. The docs content thread
// writes and tests them, so a page only names the one it wants. This is too large
// for the browser: only import it where pages are built.

import type { CodeLanguage } from "@repo/shared/content/highlight";
import samples from "../samples/samples.json";
import type { SampleCode } from "./samples";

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

// The file is too varied for TypeScript to compare, and the tests check it.
const SAMPLES = samples as unknown as Record<string, Sample | undefined>;

export function getSample(id: string) {
  const sample = SAMPLES[id];
  if (!sample) throw new Error(`No sample named "${id}"`);
  return sample;
}

/** What a sample's code block is called: its file, the ID of the model it shows,
 * or a title in the reader's language. */
export function sampleName(id: string, t: (text: string) => string) {
  const { file, title } = getSample(id);
  return file ?? (id.endsWith(`--${title}`) ? title : t(title));
}
