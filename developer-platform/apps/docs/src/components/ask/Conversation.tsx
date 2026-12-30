import { CodeBlock } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { useLanguage } from "@repo/shared/content/language";
import { HELP_CENTER } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
import { useText } from "@repo/shared/content/text";
import { watchFade } from "@repo/shared/lib/scroll-fade";
import { LANGUAGES, type Language } from "@repo/shared/sim/code";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  ArrowDown,
  ArrowRight,
  CircleAlert,
  Search,
  Sparkles,
} from "lucide-react";
import {
  type MouseEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type Block, inLanguage } from "../../content/ask-match";
import { ask, isBusy, retry, type Turn, useAsk } from "./store";

/** Closer to the end than this counts as reading along. */
const NEAR_END = 48;

function BlockView({ block, language }: { block: Block; language: Language }) {
  const { t } = useText();
  if (block.kind === "code") {
    const name = LANGUAGES.find(({ id }) => id === language)?.label;
    const varies = typeof block.code !== "string";
    return (
      <div ref={(box) => watchFade(box?.querySelector("section") ?? null, "x")}>
        <CodeBlock
          code={inLanguage(block.code, language)}
          copyLabel={
            varies
              ? t("Copy {language} code", { language: name ?? "" })
              : t("Copy terminal code")
          }
          language={varies ? language : "cli"}
          title={varies ? name : block.title}
        />
      </div>
    );
  }
  return (
    <p>
      {richParts(inLanguage(block.text, language)).map(
        ({ key, kind, text }) => {
          if (kind === "code") return <code key={key}>{text}</code>;
          if (kind === "link" && block.href)
            return (
              <a href={block.href} key={key}>
                {text}
              </a>
            );
          return text;
        },
      )}
    </p>
  );
}

const asText = (turn: Turn, language: Language) =>
  (turn.answer?.blocks ?? [])
    .map((block) =>
      block.kind === "code"
        ? inLanguage(block.code, language)
        : inLanguage(block.text, language).replace(/[[\]]/g, ""),
    )
    .join("\n\n");

function Suggestions({
  label,
  questions,
}: {
  label: string;
  questions: readonly string[];
}) {
  const busy = isBusy(useAsk());
  return (
    <ul aria-label={label} className="ask-suggestions">
      {questions.map((question) => (
        <li key={question}>
          <Button
            blocked={busy}
            onClick={() => ask(question)}
            size="wrap"
            variant="attached"
          >
            {question}
          </Button>
        </li>
      ))}
    </ul>
  );
}

function Reply({
  turn,
  last,
  suggestions,
  onSearch,
}: {
  turn: Turn;
  last: boolean;
  suggestions: readonly string[];
  onSearch: (question: string) => void;
}) {
  const { t } = useText();
  const language = useLanguage();
  if (turn.state === "looking")
    return <p className="ask-looking">{t("Looking in the Quickstart")}</p>;

  if (turn.state === "error")
    return (
      <div className="ask-error" role="alert">
        <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
        <div>
          <p>
            {t(
              "The answer didn't load. Check your connection, then try again.",
            )}
          </p>
          {last && (
            <Button onClick={retry} size="lg" variant="secondary">
              {t("Try again")}
            </Button>
          )}
        </div>
      </div>
    );

  if (turn.state === "done" && !turn.answer)
    return (
      <>
        <p>
          {t(
            "I don't have an answer for that. I can only answer from the Quickstart, so try different words or one of these.",
          )}
        </p>
        <Suggestions
          label={t("Questions with an answer")}
          questions={suggestions.filter((text) => text !== turn.question)}
        />
        <p>{t("You can also search every page, or ask our support team.")}</p>
        <div className="ask-more">
          <Button
            onClick={() => onSearch(turn.question)}
            size="lg"
            variant="secondary"
          >
            <Search aria-hidden size={16} strokeWidth={1.5} />
            {t("Search the docs")}
          </Button>
          <ButtonLink
            href={HELP_CENTER}
            rel="noopener noreferrer"
            size="lg"
            target="_blank"
            variant="secondary"
          >
            {t("Get help")}
            <span className="visually-hidden">
              {" "}
              {t("(opens in a new tab)")}
            </span>
          </ButtonLink>
        </div>
      </>
    );

  return (
    <>
      {turn.answer?.blocks.slice(0, turn.shown).map((block, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of an answer never move
        <div className="ask-block" key={index}>
          <BlockView block={block} language={language} />
        </div>
      ))}
      {turn.state === "stopped" && (
        <div className="ask-stopped">
          <p>{t("You stopped this answer.")}</p>
          {last && (
            <Button onClick={retry} size="lg" variant="secondary">
              {t("Try again")}
            </Button>
          )}
        </div>
      )}
      {turn.state === "done" && turn.answer && (
        <div className="ask-foot">
          <ul aria-label={t("From the docs")}>
            {turn.answer.sources.map(({ href, label }) => (
              <li key={href}>
                <a className="ask-source" href={href}>
                  {label}
                  <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
                </a>
              </li>
            ))}
          </ul>
          <CopyButton
            iconOnly
            label={t("Copy answer")}
            text={asText(turn, language)}
          />
        </div>
      )}
    </>
  );
}

/** The scrolling list. It follows new answers until the person scrolls up. */
export function Conversation({
  suggestions,
  onFollow,
  onSearch,
}: {
  suggestions: readonly string[];
  onFollow: (event: MouseEvent, href: string) => void;
  onSearch: (question: string) => void;
}) {
  const { t } = useText();
  const { turns } = useAsk();
  const list = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const [atEnd, setAtEnd] = useState(true);
  const count = turns.length;

  const toEnd = useCallback(() => {
    following.current = true;
    setAtEnd(true);
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, []);

  useEffect(() => watchFade(list.current), []);

  // A new question always shows, wherever the person had scrolled to.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs for each new question
  useLayoutEffect(toEnd, [count, toEnd]);

  useEffect(() => {
    const box = list.current;
    if (!(box && content.current)) return;
    let top = box.scrollTop;
    let height = box.scrollHeight;
    const observer = new ResizeObserver(() => {
      if (following.current) box.scrollTop = box.scrollHeight;
    });
    observer.observe(content.current);
    observer.observe(box);
    const onScroll = () => {
      const left = box.scrollHeight - box.clientHeight - box.scrollTop;
      // Only a person scrolling up lets go. The list also moves by itself when
      // an answer changes its height.
      if (left < NEAR_END) following.current = true;
      else if (box.scrollTop < top && box.scrollHeight === height)
        following.current = false;
      top = box.scrollTop;
      height = box.scrollHeight;
      setAtEnd(following.current);
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      box.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="ask-body">
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Enter on a link is a click */}
      <div
        aria-busy={isBusy({ turns })}
        aria-label={t("Conversation")}
        className="ask-list scroll-fade"
        onClick={(event) => {
          const link = (event.target as Element).closest("a");
          if (link) onFollow(event, link.href);
        }}
        ref={list}
        role="log"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable region needs keyboard focus
        tabIndex={0}
      >
        <div className="ask-content" ref={content}>
          {count === 0 && (
            <div className="ask-empty">
              <span className="ask-mark">
                <Sparkles aria-hidden size={16} strokeWidth={1.5} />
              </span>
              <div>
                <h3>{t("Ask about the Quickstart")}</h3>
                <p>
                  {t(
                    "It has prepared answers about setup, keys, cost, sending a prompt and errors, each with a link to its section.",
                  )}
                </p>
              </div>
              <Suggestions
                label={t("Questions to start with")}
                questions={suggestions}
              />
            </div>
          )}
          {turns.map((turn, index) => (
            <div className="ask-turn" key={turn.id}>
              <div className="ask-question">
                <span className="visually-hidden">{t("You asked:")} </span>
                {turn.question}
              </div>
              <div className="ask-reply">
                <Reply
                  last={index === count - 1}
                  onSearch={onSearch}
                  suggestions={suggestions}
                  turn={turn}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      {!atEnd && (
        <div className="ask-jump">
          <Button onClick={toEnd} size="pill" variant="secondary">
            <ArrowDown aria-hidden size={16} strokeWidth={1.5} />
            {t("Jump to latest")}
          </Button>
        </div>
      )}
    </div>
  );
}
