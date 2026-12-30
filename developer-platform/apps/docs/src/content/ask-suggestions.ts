// The questions that Ask AI offers on each page. Most pages have their own in
// ask-questions.json. Models, endpoints, recipes and release posts share one
// set for each kind, so a new one needs no more work.

import { ROUTES } from "@repo/shared/content/links";
import type { Lang } from "@repo/shared/content/locales";
import type { Page } from "@repo/shared/content/page";
import { translator } from "@repo/shared/content/translate";
import { suggestions as quickstart } from "./ask";
import questions from "./ask-questions.json";
import { findContent } from "./content";

const QUESTIONS: Record<string, Record<Lang, readonly string[]> | undefined> =
  questions;

/** The set for pages of the same kind, for one without its own. */
function kindOf({ type, versions: [{ path }] }: Page) {
  if (type === "model") return findContent(path)?.retired ? "retired" : "model";
  if (path.startsWith("/api/")) return "endpoint";
  if (type === "recipe" || type === "release") return type;
  return "page";
}

/** Four questions for a page. A page that isn't in the list, such as the 404
 * page, offers the ones about the Quickstart. */
export function suggestionsFor(page: Page | undefined, lang: Lang) {
  const english = page?.versions[0].path;
  if (!(page && english) || english === ROUTES.quickstart)
    return quickstart(lang);
  const found = QUESTIONS[english] ?? QUESTIONS[kindOf(page)];
  if (!found) throw new Error(`No questions for ${english}`);
  return [
    ...found[lang].map((text) => text.replace("{name}", page.title)),
    translator(lang)("Summarize this page"),
  ];
}
