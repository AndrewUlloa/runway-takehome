import { LanguagePanel } from "@repo/shared/CodeSamples";
import { useLanguage } from "@repo/shared/content/language";
import { richParts } from "@repo/shared/content/rich";
import { BY_LANGUAGE } from "@repo/shared/content/setup";
import type { Words } from "@repo/shared/content/text";
import type { Language } from "@repo/shared/sim/code";

/** Text that follows the chosen code language. Pages that a link would lead to
 * aren't in this demo, so a [link] shows as plain text. */
export function ByLanguage({ texts }: { texts: Record<Language, string> }) {
  return richParts(texts[useLanguage()]).map(({ key, kind, text }) =>
    kind === "code" ? <code key={key}>{text}</code> : text,
  );
}

export function Install({ name, words }: { name: string; words?: Words }) {
  return (
    <LanguagePanel
      code={(language) => BY_LANGUAGE[language].install}
      name={name}
      words={words}
    />
  );
}
