import { useLanguage } from "../../docs/language";
import { richParts } from "../../docs/rich";
import { BY_LANGUAGE } from "../../docs/setup";
import type { Words } from "../../docs/words";
import type { Language } from "../../sim/code";
import { LanguagePanel } from "../CodeSamples";

/** Text that follows the chosen code language. Pages that a link would lead to
 * aren't in this demo, so a [link] shows as plain text. */
export function ByLanguage({ texts }: { texts: Record<Language, string> }) {
  return richParts(texts[useLanguage()]).map(({ key, kind, text }) =>
    kind === "code" ? <code key={key}>{text}</code> : text,
  );
}

export function Install({ words }: { words?: Words }) {
  return (
    <LanguagePanel
      code={(language) => BY_LANGUAGE[language].install}
      words={words}
    />
  );
}
