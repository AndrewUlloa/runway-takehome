import { Tabs } from "@base-ui/react/tabs";
import { setLanguage, useLanguage } from "../content/language";
import { BY_LANGUAGE } from "../content/setup";
import { useText, type Words } from "../content/text";
import { codeFor, LANGUAGES, type Language } from "../sim/code";
import type { GenerationRequest } from "../sim/request";
import { Code } from "./CodeBlock";
import { CopyButton } from "./CopyButton";
import { OptionSelect } from "./OptionSelect";

const LANGUAGE_OPTIONS = LANGUAGES.map(({ id, label }) => ({
  value: id,
  label,
}));

/** One request in every language. */
export function CodeSamples({
  request,
  flush,
  words,
}: {
  request: GenerationRequest;
  flush?: boolean;
  words?: Words;
}) {
  return (
    <LanguagePanel
      code={(language) => codeFor(language, request)}
      flush={flush}
      words={words}
    />
  );
}

interface Props {
  code: (language: Language) => string;
  /** Fills a pane, without a box of its own. */
  flush?: boolean;
  words?: Words;
}

/** Small screens get a menu, because six tabs don't fit. On a docs page every
 * language is in the HTML, so search and assistants can read the hidden ones. */
export function LanguagePanel({ code, flush, words }: Props) {
  const { t } = useText(words);
  const language = useLanguage();
  const selected = LANGUAGES.find(({ id }) => id === language);

  return (
    <Tabs.Root
      className="code"
      data-flush={flush || undefined}
      onValueChange={setLanguage}
      value={language}
    >
      <div className="code-bar">
        <Tabs.List aria-label={t("Code language")} className="code-tabs">
          {LANGUAGES.map(({ id, label }) => (
            <Tabs.Tab className="tab" key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <div className="code-select">
          <OptionSelect
            aria-label={t("Code language")}
            onChange={setLanguage}
            options={LANGUAGE_OPTIONS}
            value={language}
          />
        </div>
        <div className="code-actions">
          <span className="code-tag">{t(BY_LANGUAGE[language].tag)}</span>
          <CopyButton
            key={language}
            label={t("Copy {language} code", {
              language: selected?.label ?? "",
            })}
            words={words}
            text={code(language)}
          />
        </div>
      </div>
      {LANGUAGES.map(({ id }) => (
        <Tabs.Panel
          className="code-panel"
          keepMounted={!flush}
          key={id}
          value={id}
        >
          <Code code={code(id)} language={id} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
