import { Tabs } from "@base-ui/react/tabs";
import { setLanguage, useLanguage } from "../docs/language";
import { BY_LANGUAGE } from "../docs/setup";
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
}: {
  request: GenerationRequest;
  flush?: boolean;
}) {
  return (
    <LanguagePanel
      code={(language) => codeFor(language, request)}
      flush={flush}
    />
  );
}

interface Props {
  code: (language: Language) => string;
  /** Fills a pane, without a box of its own. */
  flush?: boolean;
}

/** Small screens get a menu, because six tabs don't fit. On a docs page every
 * language is in the HTML, so search and assistants can read the hidden ones. */
export function LanguagePanel({ code, flush }: Props) {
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
        <Tabs.List aria-label="Code language" className="code-tabs">
          {LANGUAGES.map(({ id, label }) => (
            <Tabs.Tab className="tab" key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <div className="code-select">
          <OptionSelect
            aria-label="Code language"
            onChange={setLanguage}
            options={LANGUAGE_OPTIONS}
            value={language}
          />
        </div>
        <div className="code-actions">
          <span className="code-tag">{BY_LANGUAGE[language].tag}</span>
          <CopyButton
            key={language}
            label={`Copy ${selected?.label} code`}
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
