import { Tabs } from "@base-ui/react/tabs";
import { Code } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { useText, type Words } from "@repo/shared/content/text";
import { watchCode } from "@repo/shared/lib/scroll-fade";
import { OptionSelect } from "@repo/shared/OptionSelect";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { Check, ChevronDown } from "lucide-react";
import { useSampleLanguage } from "../../content/sample-language";
import {
  highlightAs,
  MORE_LANGUAGES,
  SAMPLE_LANGUAGES,
  type SampleCode,
  type SampleLanguage,
  tagOf,
} from "../../content/samples";

const isMore = (id: SampleLanguage) =>
  MORE_LANGUAGES.some((language) => language.id === id);

/** One sample in every language it has. All of them are in the HTML, so search
 * and assistants can read the hidden ones. */
export function SamplePanel({
  code,
  name,
  words,
}: {
  code: SampleCode;
  /** What the sample is for, to tell its languages from another sample's. */
  name?: string;
  words?: Words;
}) {
  const { t } = useText(words);
  const { language, choose } = useSampleLanguage(code);
  const languages = SAMPLE_LANGUAGES.filter(({ id }) => code[id] !== undefined);
  const more = languages.filter(({ id }) => isMore(id));
  // A language from the menu joins the tabs while it's the one on screen.
  const tabs = languages.filter(({ id }) => !isMore(id) || id === language);
  const label = languages.find(({ id }) => id === language)?.label ?? "";

  const choice = [name, t("Code language")].filter(Boolean).join(", ");

  return (
    <Tabs.Root className="code" onValueChange={choose} value={language}>
      <div className="code-bar">
        <Tabs.List aria-label={choice} className="code-tabs">
          {tabs.map(({ id, label }) => (
            <Tabs.Tab className="tab" key={id} value={id}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {more.length > 0 && (
          <div className="code-more">
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={t("More code languages")}
                className="tab"
              >
                {t("More")}
                <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {more.map(({ id, label }) => (
                  <DropdownMenuItem key={id} onClick={() => choose(id)}>
                    {label}
                    {id === language && (
                      <Check aria-hidden size={16} strokeWidth={1.5} />
                    )}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        )}
        <div className="code-select">
          <OptionSelect
            aria-label={choice}
            onChange={choose}
            options={languages.map(({ id, label }) => ({ value: id, label }))}
            value={language}
          />
        </div>
        <div className="code-actions">
          <span className="code-tag">{t(tagOf(language))}</span>
          <CopyButton
            key={language}
            label={t("Copy {language} code", { language: label })}
            text={code[language] ?? ""}
            words={words}
          />
        </div>
      </div>
      {languages.map(({ id }) => (
        <Tabs.Panel
          className="code-panel"
          keepMounted
          key={id}
          ref={watchCode}
          value={id}
        >
          <Code code={code[id] ?? ""} language={highlightAs(id)} />
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
