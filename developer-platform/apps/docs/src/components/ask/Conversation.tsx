import { CodeBlock } from "@repo/shared/CodeBlock";
import { CopyButton } from "@repo/shared/CopyButton";
import { useLanguage } from "@repo/shared/content/language";
import { HELP_CENTER } from "@repo/shared/content/links";
import { richParts } from "@repo/shared/content/rich";
import { useText } from "@repo/shared/content/text";
import { CITATION } from "@repo/shared/lib/ask";
import { watchFade } from "@repo/shared/lib/scroll-fade";
import { LANGUAGES, type Language } from "@repo/shared/sim/code";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import { Tooltip } from "@repo/shared/ui/tooltip";
import {
  ArrowDown,
  ArrowRight,
  CircleAlert,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import {
  lazy,
  type MouseEvent,
  memo,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { type Block, inLanguage } from "../../content/ask-match";
import { citedIn, nameOfSource } from "./cited";
import { ask, editLast, isBusy, retry, type Turn, useAsk } from "./store";

/** Loads when the panel opens, so a page without questions stays light. */
const Markdown = lazy(() => import("./Markdown"));

/** Closer to the end than this counts as reading along. */
const NEAR_END = 48;

function BlockView({ block, language }: { block: Block; language: Language }) {
  const { t } = useText();
  if (block.kind === "code") {
    const name = LANGUAGES.find(({ id }) => id === language)?.label;
    const varies = typeof block.code !== "string";
    return (
      <div>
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

/** A button that asks goes away when it's pressed, so focus moves to the
 * conversation first. */
const keepFocus = ({ currentTarget }: MouseEvent<HTMLElement>) =>
  currentTarget
    .closest<HTMLElement>("[role=log]")
    ?.focus({ preventScroll: true });

const askAgain = (event: MouseEvent<HTMLElement>) => {
  keepFocus(event);
  return retry();
};

const preparedText = (turn: Turn, language: Language) =>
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
            onClick={(event) => {
              keepFocus(event);
              ask(question);
            }}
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

/** What an error means, and what to do about it. */
function Problem({
  turn,
  last,
  onEdit,
}: {
  turn: Turn;
  last: boolean;
  onEdit: () => void;
}) {
  const { t } = useText();
  return (
    <div className="ask-error" role="alert">
      <CircleAlert aria-hidden size={16} strokeWidth={1.5} />
      <div>
        <p>
          {turn.problem === "busy"
            ? t(
                "You've asked a lot in a short time. Wait a minute, then try again.",
              )
            : turn.text
              ? t("The answer stopped before it was done. Try again.")
              : t(
                  "The answer didn't load. Check your connection, then try again.",
                )}
        </p>
        {last && (
          <div className="ask-more">
            <Button onClick={askAgain} size="lg" variant="secondary">
              {t("Try again")}
            </Button>
            <Button
              onClick={() => {
                editLast();
                onEdit();
              }}
              size="lg"
            >
              {t("Edit question")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Where to go when the docs have no answer. */
function Elsewhere({ onSearch }: { onSearch: () => void }) {
  const { t } = useText();
  return (
    <>
      <p>{t("You can also search every page, or ask our support team.")}</p>
      <div className="ask-more">
        <Button onClick={onSearch} size="lg" variant="secondary">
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
          <span className="visually-hidden"> {t("(opens in a new tab)")}</span>
        </ButtonLink>
      </div>
    </>
  );
}

function Foot({
  sources,
  text,
  last,
}: {
  sources: readonly { href: string; label: string }[];
  text: string;
  last: boolean;
}) {
  const { t } = useText();
  return (
    <div className="ask-foot">
      {sources.length > 0 && (
        <ol aria-label={t("From the docs")}>
          {sources.map(({ href, label }, at) => (
            <li key={href}>
              <a className="ask-source" href={href}>
                <span className="ask-number">{at + 1}</span>
                <span>{label}</span>
                <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
              </a>
            </li>
          ))}
        </ol>
      )}
      <div className="ask-actions">
        <CopyButton iconOnly label={t("Copy answer")} text={text} />
        {last && (
          <Tooltip text={t("Answer again")}>
            <Button
              aria-label={t("Answer again")}
              onClick={askAgain}
              size="icon"
            >
              <RotateCcw aria-hidden size={16} strokeWidth={1.5} />
            </Button>
          </Tooltip>
        )}
      </div>
    </div>
  );
}

function Looking({ search }: { search?: string }) {
  const { t } = useText();
  return search
    ? t("Searching for “{query}”", { query: search })
    : t("Reading the docs");
}

/** A finished answer never changes, so a new one doesn't draw it again. */
const Reply = memo(function Reply({
  turn,
  last,
  prepared,
  onSearch,
  onEdit,
}: {
  turn: Turn;
  last: boolean;
  prepared: readonly string[];
  onSearch: (question: string) => void;
  onEdit: () => void;
}) {
  const { t } = useText();
  const language = useLanguage();
  const { state, text = "", sources = [], search, answer } = turn;
  if (state === "looking")
    return (
      <p className="ask-looking" key={search}>
        <Looking search={search} />
      </p>
    );

  if (state === "done" && answer === null)
    return (
      <>
        <p>
          {t(
            "Live answers are off right now, and there's no prepared answer for that question. These have one.",
          )}
        </p>
        <Suggestions
          label={t("Questions with an answer")}
          questions={prepared.filter((question) => question !== turn.question)}
        />
        <Elsewhere onSearch={() => onSearch(turn.question)} />
      </>
    );

  const cited = citedIn(text, sources);
  return (
    <>
      {text && (
        <Suspense fallback={<p className="ask-plain">{text}</p>}>
          <Markdown
            arriving={state === "showing"}
            sources={sources}
            text={text}
          />
        </Suspense>
      )}
      {state === "showing" && search && (
        <p className="ask-looking">
          {t("Searching for “{query}”", { query: search })}
        </p>
      )}
      {/* The first conversations had no reason for their prepared answers. */}
      {answer && turn.problem === "off" && (
        <p className="ask-note">
          {t(
            "Live answers are off right now. This one was prepared in advance, from the Quickstart.",
          )}
        </p>
      )}
      {answer?.blocks.slice(0, turn.shown).map((block, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: the parts of an answer never move
        <div className="ask-block" key={index}>
          <BlockView block={block} language={language} />
        </div>
      ))}
      {state === "error" && <Problem last={last} onEdit={onEdit} turn={turn} />}
      {state === "stopped" && (
        <div className="ask-stopped">
          <p>{t("You stopped this answer.")}</p>
          {last && (
            <Button onClick={askAgain} size="lg" variant="secondary">
              {t("Try again")}
            </Button>
          )}
        </div>
      )}
      {state === "done" && answer && (
        <Foot
          last={last}
          sources={answer.sources}
          text={preparedText(turn, language)}
        />
      )}
      {state === "done" && text && (
        <>
          {/* An answer without a source means that the docs don't cover it. */}
          {cited.length === 0 && (
            <Elsewhere onSearch={() => onSearch(turn.question)} />
          )}
          <Foot
            last={last}
            sources={cited.map((source) => ({
              href: source.href,
              label: nameOfSource(source),
            }))}
            text={text.replace(CITATION, "")}
          />
        </>
      )}
    </>
  );
});

/** The scrolling list. It follows new answers until the person scrolls up. */
export function Conversation({
  page,
  suggestions,
  prepared,
  onEdit,
  onFollow,
  onSearch,
}: {
  /** The title of the page being read, if it's in the docs. */
  page?: string;
  suggestions: readonly string[];
  /** Questions that have an answer without the model. */
  prepared: readonly string[];
  onEdit: () => void;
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
  const latest = turns.at(-1);
  const isElsewhere =
    latest !== undefined &&
    !isBusy({ turns }) &&
    latest.path !== location.pathname;

  const toEnd = useCallback(() => {
    following.current = true;
    setAtEnd(true);
    if (list.current) list.current.scrollTop = list.current.scrollHeight;
  }, []);

  /** Glides back down. An answer that is still arriving takes over from there. */
  const jump = () => {
    following.current = true;
    setAtEnd(true);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current?.scrollTo({
      top: list.current.scrollHeight,
      behavior: still ? "instant" : "smooth",
    });
    // The button goes away, so the keyboard needs a new place.
    list.current?.focus({ preventScroll: true });
  };

  useEffect(() => watchFade(list.current), []);

  // A new question always shows, wherever the person had scrolled to.
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs for each new question
  useLayoutEffect(toEnd, [count, toEnd]);

  useEffect(() => {
    const box = list.current;
    if (!(box && content.current)) return;
    let top = box.scrollTop;
    const observer = new ResizeObserver(() => {
      if (!following.current) return;
      box.scrollTop = box.scrollHeight;
      // A person's own scrolling is measured from here.
      top = box.scrollTop;
    });
    observer.observe(content.current);
    observer.observe(box);
    const onScroll = () => {
      const left = box.scrollHeight - box.clientHeight - box.scrollTop;
      // Any step up lets go at once, also while an answer is arriving. A list
      // that gets shorter moves up too, but then it is at its end.
      if (left <= 1) following.current = true;
      else if (box.scrollTop < top) following.current = false;
      else if (box.scrollTop > top && left < NEAR_END) following.current = true;
      top = box.scrollTop;
      setAtEnd(following.current || left < NEAR_END);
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
                <h3>
                  {page
                    ? t("Ask about “{page}”", { page })
                    : t("Ask about this page")}
                </h3>
                <p>
                  {t(
                    "Answers come from all of these docs, starting with this page, and link to the sections they use.",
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
                  onEdit={onEdit}
                  onSearch={onSearch}
                  prepared={prepared}
                  turn={turn}
                />
              </div>
            </div>
          ))}
          {/* The conversation goes along to the next page, and so do its
              suggestions. */}
          {page && isElsewhere && (
            <div className="ask-here">
              <p>{t("About the page you're on: {page}", { page })}</p>
              <Suggestions
                label={t("Questions to start with")}
                questions={suggestions.slice(0, 3)}
              />
            </div>
          )}
        </div>
      </div>
      {/* The conversation is busy while an answer arrives, so a screen reader
          may keep its status to itself. */}
      <p className="visually-hidden" role="status">
        {latest?.state === "looking" && <Looking search={latest.search} />}
      </p>
      <div className="ask-jump" data-shown={atEnd ? undefined : ""}>
        <Button onClick={jump} size="pill" variant="secondary">
          <ArrowDown aria-hidden size={16} strokeWidth={1.5} />
          {t("Jump to latest")}
        </Button>
      </div>
    </div>
  );
}
