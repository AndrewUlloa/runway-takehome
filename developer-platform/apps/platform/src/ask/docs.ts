// Loads the sections that the docs app publishes, and keeps them in memory.

import { type Lang, localPath } from "@repo/shared/content/locales";
import { SITE } from "@repo/shared/content/site";
import type { Section } from "@repo/shared/lib/ask";
import { type Index, indexOf } from "./retrieve";

/** New docs reach a server that keeps running within this time. */
const KEEP = 10 * 60 * 1000;
const WAIT = 8000;

/** Always the public site on Vercel, and never the address in the request,
 * which the sender could change. */
const ORIGIN = process.env.VERCEL ? SITE : "http://127.0.0.1:4321";

const kept = new Map<Lang, { index: Promise<Index>; until: number }>();

async function load(lang: Lang) {
  const response = await fetch(
    new URL(localPath("/ask-index.json", lang), ORIGIN),
    { cache: "no-store", signal: AbortSignal.timeout(WAIT) },
  );
  if (!response.ok) throw new Error(`ask-index.json: ${response.status}`);
  const sections: Section[] = await response.json();
  return indexOf(sections);
}

export function docsIn(lang: Lang): Promise<Index> {
  const old = kept.get(lang);
  if (old && old.until > Date.now()) return old.index;
  const index = load(lang).catch((error) => {
    // Older docs are better than none.
    if (old) return old.index;
    kept.delete(lang);
    throw error;
  });
  kept.set(lang, { index, until: Date.now() + KEEP });
  return index;
}
