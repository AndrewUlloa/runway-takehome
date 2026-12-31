import { Dialog } from "@base-ui/react/dialog";
import { ROUTES } from "@repo/shared/content/links";
import { type Text, useText, type Words } from "@repo/shared/content/text";
import { watchFade } from "@repo/shared/lib/scroll-fade";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import {
  AppWindow,
  Clock,
  CodeXml,
  FileText,
  Layers,
  type LucideIcon,
  Rss,
  Search as SearchIcon,
  SearchX,
  TriangleAlert,
  X,
} from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import {
  type Entry,
  find,
  type Group,
  mark,
  type Prepared,
  prepare,
} from "../../search/match";
import { onOpenSearch } from "./open";
import { readRecent, saveRecent } from "./recent";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
const ICONS: Record<Group, LucideIcon> = {
  "Failure code": TriangleAlert,
  Guides: FileText,
  Models: Layers,
  "API reference": CodeXml,
  Platform: AppWindow,
  Releases: Rss,
};

/** The rows that stand for results while the index loads. */
const WAITING = ["a", "b", "c", "d", "e", "f"];

const isMac = () => /mac|iphone|ipad/i.test(navigator.platform);
const matchesShortcut = (event: KeyboardEvent) =>
  !(event.altKey || event.shiftKey || event.repeat) &&
  (isMac() ? event.metaKey && !event.ctrlKey : event.ctrlKey) &&
  event.key.toLowerCase() === "k";

type Index = readonly Prepared[] | "loading" | "failed";
interface Section {
  title: string;
  /** Instead of the group's own icon. */
  Icon?: LucideIcon;
  entries: readonly Entry[];
}

/** The search button in the header, and the dialog it opens. Everything runs in
 * the browser, over a file that the build makes. */
export function Search({
  words,
  start,
}: {
  words?: Words;
  /** What the list has before anyone types. It comes with the page, so it's
   * there the moment the dialog opens. */
  start: readonly Entry[];
}) {
  const text = useText(words);
  const { t, to } = text;
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<Index>("loading");
  const [query, setQuery] = useState("");
  /** Set when someone turns down a spelling correction. */
  const [exact, setExact] = useState(false);
  /** A whole question that Ask AI had no answer to. */
  const [question, setQuestion] = useState("");
  /** The row that Enter opens. -1 for none. */
  const [active, setActive] = useState(-1);
  const [recent, setRecent] = useState<readonly Entry[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    setIndex("loading");
    try {
      const response = await fetch(to("/search.json"));
      if (!response.ok) throw new Error(`search.json: ${response.status}`);
      setIndex(prepare(await response.json()));
    } catch {
      setIndex("failed");
    }
  }, [to]);

  const ready = typeof index === "object";
  const show = useCallback(() => {
    setRecent(readRecent());
    // Drawn at once, so the field gets focus during the press. An iPhone opens
    // its keyboard only then.
    flushSync(() => setOpen(true));
    input.current?.focus();
    if (!ready) load();
  }, [load, ready]);

  useEffect(
    () =>
      onOpenSearch((asked) => {
        setQuestion(asked);
        setQuery(asked);
        setActive(asked ? 0 : -1);
        show();
      }),
    [show],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!matchesShortcut(event) || event.defaultPrevented) return;
      event.preventDefault();
      if (open) setOpen(false);
      else show();
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, [open, show]);

  const asked = query.trim();
  const results = useMemo(
    () =>
      typeof index === "object"
        ? find(index, query, { exact, loose: query === question })
        : null,
    [exact, index, query, question],
  );

  const sections = useMemo((): Section[] => {
    if (asked)
      return (results?.groups ?? []).map(({ group, entries }) => ({
        title: t(group),
        entries,
      }));
    return [
      ...(recent.length
        ? [{ title: t("Recent"), Icon: Clock, entries: recent }]
        : []),
      { title: t("Start here"), entries: start },
    ];
  }, [asked, recent, results, start, t]);
  const rows = sections.flatMap(({ entries }) => entries);

  const change = (next: string) => {
    setQuery(next);
    setExact(false);
    // The first result is ready to open. A list of suggestions waits.
    setActive(next.trim() ? 0 : -1);
    if (list.current) list.current.scrollTop = 0;
  };

  const move = (step: number) => {
    if (!rows.length) return;
    const next =
      active < 0 && step < 0
        ? rows.length - 1
        : (active + step + rows.length) % rows.length;
    setActive(next);
    const row = document.getElementById(`search-row-${next}`);
    // The first row brings its group's title along.
    if (next === 0) list.current?.scrollTo({ top: 0 });
    else row?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: ReactKeyboardEvent) => {
    // Enter and the arrows belong to the keyboard while it suggests words.
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      move(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const row = document.getElementById(`search-row-${active}`);
      if (!row) return;
      if (event.metaKey || event.ctrlKey)
        row.dispatchEvent(
          new MouseEvent("click", {
            bubbles: true,
            cancelable: true,
            ctrlKey: event.ctrlKey,
            metaKey: event.metaKey,
          }),
        );
      else row.click();
    }
  };

  const count =
    asked && results
      ? text.count(results.count, "{count} result", "{count} results")
      : "";

  return (
    <Dialog.Root
      onOpenChange={(next) => (next ? show() : setOpen(false))}
      onOpenChangeComplete={(next) => {
        if (next) return;
        change("");
        setQuestion("");
      }}
      open={open}
    >
      <Dialog.Trigger
        aria-label={t("Search")}
        className="search-button"
        data-slot="button"
      >
        <SearchIcon {...icon} />
        <span>{t("Search")}</span>
        {/* The page can't know the keyboard, so it has both. A script in the head
            picks one before the first paint. */}
        <kbd aria-hidden data-for="mac">
          ⌘K
        </kbd>
        <kbd aria-hidden data-for="other">
          Ctrl K
        </kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="search-backdrop" />
        <Dialog.Popup
          className="search-dialog"
          data-slot="search"
          initialFocus={input}
        >
          <Dialog.Title className="visually-hidden">
            {t("Search the docs")}
          </Dialog.Title>
          <div className="search-field">
            <SearchIcon {...icon} />
            <input
              aria-activedescendant={
                rows[active] ? `search-row-${active}` : undefined
              }
              aria-autocomplete="list"
              aria-controls="search-list"
              aria-expanded={rows.length > 0}
              aria-label={t("Search the docs")}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              enterKeyHint="go"
              onChange={(event) => change(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t("Search the docs")}
              ref={input}
              role="combobox"
              spellCheck={false}
              type="text"
              value={query}
            />
            {/* It keeps its place while it's hidden, so the field stays as wide
                as it is. */}
            <Button
              aria-label={t("Clear search")}
              className={query ? undefined : "invisible"}
              onClick={() => {
                change("");
                input.current?.focus();
              }}
            >
              {t("Clear")}
            </Button>
            <Dialog.Close
              aria-label={t("Close search")}
              render={<Button size="icon" />}
            >
              <X {...icon} />
            </Dialog.Close>
          </div>

          <List refTo={list}>
            {index === "loading" && <Waiting shown={Boolean(asked)} t={t} />}
            {asked && results?.count === 0 && (
              <Note
                Icon={SearchX}
                text={t(
                  "Check the spelling, or try fewer words. You can also paste an error code.",
                )}
                title={t("No results for “{query}”", { query: asked })}
              >
                <ButtonLink
                  href={to(ROUTES.quickstart)}
                  size="lg"
                  variant="secondary"
                >
                  {t("Browse the docs")}
                </ButtonLink>
              </Note>
            )}
            {results?.corrected && (
              <div className="search-corrected">
                <p>
                  <Corrected t={t} word={results.corrected} />
                </p>
                <button
                  onClick={() => {
                    setExact(true);
                    input.current?.focus();
                  }}
                  type="button"
                >
                  {t("Search for “{query}” instead", { query: asked })}
                </button>
              </div>
            )}
            <Rows
              active={active}
              enter={t("Enter")}
              marked={asked ? (results?.marked ?? []) : []}
              onOpen={(entry) => {
                saveRecent(entry);
                setOpen(false);
              }}
              onPoint={setActive}
              sections={sections}
              title={t("Search the docs")}
            />
            {index === "failed" && (
              <Note
                Icon={TriangleAlert}
                text={t(
                  "Check your connection, then try again. The page list still works.",
                )}
                title={t("Search did not load")}
              >
                <Button
                  onClick={() => {
                    load();
                    input.current?.focus();
                  }}
                  size="lg"
                  variant="secondary"
                >
                  {t("Try again")}
                </Button>
              </Note>
            )}
          </List>

          <div className="search-foot">
            <p className="search-keys">
              <kbd>↑↓</kbd> {t("Move")} <kbd>{t("Enter")}</kbd> {t("Open")}{" "}
              <kbd>Esc</kbd> {t("Close")}
            </p>
            <p className="search-scope">
              {t("Docs, models, API reference and releases")}
            </p>
            <p role="status">{count}</p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** "Showing results for seedance", with the word in bold in any language. */
function Corrected({ t, word }: { t: Text["t"]; word: string }) {
  const [before, after] = t("Showing results for {query}").split("{query}");
  return (
    <>
      {before}
      <strong>{word}</strong>
      {after}
    </>
  );
}

function List({
  refTo,
  children,
}: {
  refTo: React.RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  const attach = useCallback(
    (node: HTMLDivElement | null) => {
      refTo.current = node;
      return watchFade(node);
    },
    [refTo],
  );
  return (
    <div className="search-body scroll-fade" ref={attach}>
      {children}
    </div>
  );
}

/** Stands in for the results, a row for a row. */
function Waiting({ shown, t }: { shown: boolean; t: Text["t"] }) {
  return (
    <div role="status">
      <p className="visually-hidden">
        {t("Loading search")}. {t("You can start typing now.")}
      </p>
      {shown && (
        <div aria-hidden className="search-waiting">
          <p className="search-group">
            <span />
          </p>
          {WAITING.map((row) => (
            <div className="search-row" key={row}>
              <span />
              <span>
                <span className="search-title">
                  <span />
                </span>
                <span className="search-text">
                  <span />
                </span>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Note({
  Icon,
  title,
  text,
  children,
}: {
  Icon: LucideIcon;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <div className="search-note" role="status">
      <Icon {...icon} />
      <div>
        <p>{title}</p>
        <p>{text}</p>
        {children}
      </div>
    </div>
  );
}

const Marked = ({ line, words }: { line: string; words: readonly string[] }) =>
  mark(line, words).map(({ text, at, match }) =>
    match ? <mark key={at}>{text}</mark> : text,
  );

function Rows({
  sections,
  active,
  marked,
  title,
  enter,
  onOpen,
  onPoint,
}: {
  sections: readonly Section[];
  active: number;
  marked: readonly string[];
  title: string;
  enter: string;
  onOpen: (entry: Entry) => void;
  onPoint: (index: number) => void;
}) {
  let row = -1;
  return (
    <div aria-label={title} id="search-list" role="listbox">
      {sections.map(({ title, Icon, entries }) => (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset can't be in a listbox
        <div aria-label={title} key={title} role="group">
          <p aria-hidden className="search-group">
            {title}
          </p>
          {entries.map((entry) => {
            row += 1;
            const mine = row;
            const Mark = Icon ?? ICONS[entry.group];
            return (
              <a
                aria-selected={mine === active}
                className="search-row"
                data-code={entry.group === "Failure code" || undefined}
                href={entry.path}
                id={`search-row-${mine}`}
                key={entry.path + entry.title}
                onClick={(event) => {
                  // A new tab leaves the search as it is.
                  if (!(event.metaKey || event.ctrlKey || event.shiftKey))
                    onOpen(entry);
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === "mouse" && mine !== active)
                    onPoint(mine);
                }}
                role="option"
                tabIndex={-1}
              >
                <Mark {...icon} />
                <span>
                  <span className="search-title">
                    <Marked line={entry.title} words={marked} />
                  </span>
                  <span className="search-text">
                    <Marked line={entry.text} words={marked} />
                  </span>
                </span>
                <span aria-hidden className="search-enter">
                  {enter}
                </span>
              </a>
            );
          })}
        </div>
      ))}
    </div>
  );
}
