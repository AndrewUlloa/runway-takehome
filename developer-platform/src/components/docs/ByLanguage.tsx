import { useLanguage } from "../../docs/language";
import { BY_LANGUAGE, type LanguageText } from "../../docs/setup";
import { LanguagePanel } from "../CodeSamples";

/** Text that follows the chosen code language. */
export function ByLanguage({ part }: { part: keyof LanguageText }) {
  const parts = BY_LANGUAGE[useLanguage()][part].split("`");
  return parts.map((text, index) =>
    // Every second part was between backticks.
    index % 2 ? <code key={text}>{text}</code> : text,
  );
}

export function Install() {
  return <LanguagePanel code={(language) => BY_LANGUAGE[language].install} />;
}
