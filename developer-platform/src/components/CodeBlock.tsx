import type { ReactNode } from "react";
import { highlight } from "../docs/highlight";
import { useText, type Words } from "../docs/text";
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
  /** The visible label on the copy button. */
  copyText?: string;
  /** Copied in place of the code, when the code on screen is shortened. */
  copyValue?: string;
  /** Breaks long values onto new lines, so all of a key is visible. */
  wrap?: boolean;
  /** Puts focus on the copy button when its dialog opens. */
  autofocusCopy?: boolean;
  words?: Words;
  onCopied?: () => void;
  onFailed?: () => void;
}

/** One command or file, without language tabs. */
export function CodeBlock({
  code,
  language = "cli",
  title,
  copyLabel,
  copyText,
  copyValue = code,
  wrap,
  autofocusCopy,
  words,
  onCopied,
  onFailed,
}: Props) {
  const { lang } = useText(words);
  return (
    <div className="code">
      <div className="code-bar">
        <span className="code-title">{title}</span>
        <CopyButton
          autofocus={autofocusCopy}
          label={copyLabel}
          onCopied={onCopied}
          onFailed={onFailed}
          text={copyValue}
          words={words}
        >
          {copyText}
        </CopyButton>
      </div>
      <section
        aria-label={lang === "en" ? `${title} code` : String(title)}
        className="code-panel"
        data-wrap={wrap}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus
        tabIndex={0}
      >
        <Code code={code} language={language} />
      </section>
    </div>
  );
}
