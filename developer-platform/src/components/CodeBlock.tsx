import type { ReactNode } from "react";
import { highlight } from "../docs/highlight";
import type { Language } from "../sim/code";
import { CopyButton } from "./CopyButton";

export function Code({ code, language }: { code: string; language: Language }) {
  return (
    <pre dir="ltr" translate="no">
      <code>
        {highlight(code, language).map(({ kind, text, at }) =>
          kind === "plain" ? (
            text
          ) : (
            <span data-token={kind} key={at}>
              {text}
            </span>
          ),
        )}
      </code>
    </pre>
  );
}

interface Props {
  code: string;
  language?: Language;
  title: ReactNode;
  copyLabel: string;
}

/** One command or file, without language tabs. */
export function CodeBlock({ code, language = "cli", title, copyLabel }: Props) {
  return (
    <div className="code">
      <div className="code-bar">
        <span className="code-title">{title}</span>
        <CopyButton label={copyLabel} text={code} />
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus */}
      <section aria-label={`${title} code`} className="code-panel" tabIndex={0}>
        <Code code={code} language={language} />
      </section>
    </div>
  );
}
