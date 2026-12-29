import { Tabs } from "@base-ui/react/tabs";
import { useEffect, useState } from "react";
import { codeFor, LANGUAGES, type Language } from "../sim/code";
import type { GenerationRequest } from "../sim/request";
import { CopyButton } from "./CopyButton";

const STORAGE_KEY = "runway-dev-concept:language";
const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.some(({ id }) => id === value);

/** One request in every language. The chosen language is remembered. */
export function CodeSamples({ request }: { request: GenerationRequest }) {
  const [language, setLanguage] = useState<Language>("node");

  // Read after mounting, because the server can't know the saved choice.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (isLanguage(saved)) setLanguage(saved);
    } catch {
      // Storage is blocked, so the default stays.
    }
  }, []);

  const choose = (value: unknown) => {
    if (!isLanguage(value)) return;
    setLanguage(value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // The choice still applies to this page.
    }
  };

  const label = LANGUAGES.find(({ id }) => id === language)?.label;
  return (
    <Tabs.Root className="code" onValueChange={choose} value={language}>
      <div className="code-bar">
        <Tabs.List aria-label="Code language" className="code-tabs">
          {LANGUAGES.map(({ id, label }) => (
            <Tabs.Tab className="tab" key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        <CopyButton
          key={language}
          label={`Copy ${label} code`}
          text={codeFor(language, request)}
        />
      </div>
      {LANGUAGES.map(({ id }) => (
        <Tabs.Panel className="code-panel" key={id} value={id}>
          <pre dir="ltr" translate="no">
            <code>{codeFor(id, request)}</code>
          </pre>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
