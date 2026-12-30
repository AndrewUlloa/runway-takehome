import { Code } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { useText, type Words } from "@repo/shared/content/text";
import { watchCode } from "@repo/shared/lib/scroll-fade";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { useEffect, useState } from "react";
import { sampleIn, TAGS } from "../../api/sample-code";
import { useVariant } from "../../api/variant";
import { useSampleLanguage } from "../../content/sample-language";
import {
  highlightAs,
  SAMPLE_LANGUAGES,
  type SampleCode,
  type SampleLanguage,
} from "../../content/samples";

interface Props {
  /** The sample for the first model. The rest are in the file at `more`. */
  code: SampleCode;
  first?: string;
  more?: string;
  words?: Words;
}

export const CODE_WORDS = [
  "Code language",
  "Copy {language} code",
  "Couldn't load the code for {model}. This is {first}.",
  "{language} code",
  ...TAGS,
];

const OPTIONS = SAMPLE_LANGUAGES.map(({ id, label }) => ({ value: id, label }));
/** Every language counts as there, because each one shows some code. */
const EVERY = Object.fromEntries(
  SAMPLE_LANGUAGES.map(({ id }) => [id, ""]),
) as SampleCode;

/** The request in the chosen language, for the chosen model. All languages are
 * in the HTML, so search and assistants can read the hidden ones. */
export function ReferenceCode({ code, first = "", more, words }: Props) {
  const { t } = useText(words);
  const { language, choose } = useSampleLanguage(EVERY);
  const variant = useVariant(first);
  const [loaded, setLoaded] = useState<Record<string, SampleCode>>();
  const [failed, setFailed] = useState(false);
  const waiting = variant !== first && !loaded;

  useEffect(() => {
    if (!(waiting && more)) return;
    const stop = new AbortController();
    setFailed(false);
    fetch(more, { signal: stop.signal })
      .then((response) => {
        if (!response.ok) throw new Error(response.statusText);
        return response.json();
      })
      .then(setLoaded)
      .catch(() => {
        if (!stop.signal.aborted) setFailed(true);
      });
    return () => stop.abort();
  }, [waiting, more]);

  const samples = loaded?.[variant] ?? code;
  const shown = sampleIn(samples, language);
  const label = SAMPLE_LANGUAGES.find(({ id }) => id === language)?.label ?? "";

  return (
    <div aria-busy={waiting && !failed} className="code reference-sample">
      <div className="code-bar">
        <OptionSelect
          aria-label={t("Code language")}
          onChange={(value: SampleLanguage) => choose(value)}
          options={OPTIONS}
          value={language}
        />
        <div className="code-actions">
          <span className="code-tag">{t(shown.tag)}</span>
          <CopyButton
            key={`${language} ${variant}`}
            label={t("Copy {language} code", { language: label })}
            text={shown.code}
            words={words}
          />
        </div>
      </div>
      {failed && (
        <p className="reference-notice" role="status">
          {t("Couldn't load the code for {model}. This is {first}.", {
            model: variant,
            first,
          })}
        </p>
      )}
      {SAMPLE_LANGUAGES.map(({ id, label }) => {
        const sample = sampleIn(samples, id);
        return (
          <section
            aria-label={t("{language} code", { language: label })}
            className="code-panel"
            data-language={id}
            hidden={id !== language}
            key={id}
            ref={watchCode}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus
            tabIndex={0}
          >
            <Code code={sample.code} language={highlightAs(sample.language)} />
          </section>
        );
      })}
    </div>
  );
}
