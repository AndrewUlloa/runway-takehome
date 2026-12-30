import type { ReactNode } from "react";
import { type CodeLanguage, highlight } from "../content/highlight";
import { useText, type Words } from "../content/text";
import { watchCode } from "../lib/scroll-fade";
import { CopyButton } from "./CopyButton";

/** Lets a long address wrap before its path, not in the middle of a word. */
const BreakAfterHost = ({ text }: { text: string }) => {
  const [host, ...path] = text.split(/(?<=\.com)(?=\/)/);
  return path.length ? (
    <>
      {host}
      <wbr />
      {path}
    </>
  ) : (
    text
  );
};

const Whole = ({ text }: { text: string }) => text;

export function Code({
  code,
  language,
  wrap,
}: {
  code: string;
  language: CodeLanguage;
  /** Elsewhere a long address scrolls, like any other line. */
  wrap?: boolean;
}) {
  const Text = wrap ? BreakAfterHost : Whole;
  return (
    <pre dir="ltr" translate="no">
      <code>
        {highlight(code, language).map(({ kind, text, at }) =>
          kind === "plain" ? (
            <Text key={at} text={text} />
          ) : (
            <span data-token={kind} key={at}>
              <Text text={text} />
            </span>
          ),
        )}
      </code>
    </pre>
  );
}

interface Props {
  code: string;
  language?: CodeLanguage;
  title: ReactNode;
  /** What assistive technology calls the code, when the title repeats. */
  name?: string;
  /** Leave out for code nobody needs to copy. */
  copyLabel?: string;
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
  name,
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
        {copyLabel && (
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
        )}
      </div>
      <section
        aria-label={name ?? (lang === "en" ? `${title} code` : String(title))}
        className="code-panel"
        data-wrap={wrap}
        ref={watchCode}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus
        tabIndex={0}
      >
        <Code code={code} language={language} wrap={wrap} />
      </section>
    </div>
  );
}
