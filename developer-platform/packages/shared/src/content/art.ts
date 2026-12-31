import translated from "./art-alt.json";
import type { Page } from "./page";

const ALT: Record<string, Partial<Page["art"]["alt"]> | undefined> = translated;

/** A page's link image. The words on the translated images are in art-alt.json,
 * and a language that isn't there uses the English image. */
export const artOf = (file: string, en: string): Page["art"] => ({
  file,
  alt: { ...ALT[file], en },
});
