import { Drawer } from "@base-ui/react/drawer";
import { localized, useText } from "@repo/shared/content/text";
import { useMedia } from "@repo/shared/lib/use-media";
import { Button } from "@repo/shared/ui/button";
import { Sheet } from "@repo/shared/ui/sheet";
import { Tooltip } from "@repo/shared/ui/tooltip";
import { Maximize2, Minimize2, SquarePen, X } from "lucide-react";
import {
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { openSearch } from "../search/open";
import { Composer } from "./Composer";
import { Conversation } from "./Conversation";
import { arrive, follow, sectionAt } from "./landing";
import { useShortcutLabel } from "./shortcut";
import {
  adapt,
  COLUMN,
  close,
  startOver,
  stop,
  toggleWide,
  useAsk,
} from "./store";

const PHONE = "(width < 768px)";

/** On a touch screen, focus in the field would open the keyboard at once. */
const isTouch = () => matchMedia("(pointer: coarse)").matches;
const trigger = () => document.getElementById("ask-button");

function HeaderButton({
  label,
  shortcut,
  className,
  children,
  ...props
}: {
  label: string;
  shortcut?: string;
  className?: string;
  onClick: (event: MouseEvent<HTMLElement>) => void;
  children: ReactNode;
}) {
  return (
    <Tooltip shortcut={shortcut} text={label}>
      <Button aria-label={label} className={className} size="icon" {...props}>
        {children}
      </Button>
    </Tooltip>
  );
}

function View({
  title,
  input,
  page,
  suggestions,
  prepared,
  inColumn = false,
  onClose,
  onFollow,
  onSearch,
}: {
  title: ReactNode;
  input: RefObject<HTMLTextAreaElement | null>;
  page?: string;
  suggestions: readonly string[];
  prepared: readonly string[];
  inColumn?: boolean;
  onClose: () => void;
  onFollow: (event: MouseEvent, href: string) => void;
  onSearch: (question: string) => void;
}) {
  const { t } = useText();
  const { turns, wide } = useAsk();
  const shortcut = useShortcutLabel();
  /** The person asked to write, so a touch screen may open its keyboard. */
  const toInput = useCallback(() => {
    const field = input.current;
    field?.focus();
    field?.setSelectionRange(field.value.length, field.value.length);
  }, [input]);
  const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;
  return (
    <div className="ask-view" data-ask-view>
      <div className="ask-head">
        {title}
        {turns.length > 0 && (
          <HeaderButton
            label={t("New conversation")}
            onClick={(event) => {
              const panel = event.currentTarget.closest("[data-ask-view]");
              startOver();
              // This button goes away, so focus needs a new place.
              if (isTouch())
                panel?.querySelector<HTMLElement>("[role=log]")?.focus();
              else input.current?.focus();
            }}
          >
            <SquarePen {...icon} />
          </HeaderButton>
        )}
        {inColumn && (
          <HeaderButton
            className="ask-widen"
            label={wide ? t("Make narrower") : t("Make wider")}
            onClick={toggleWide}
          >
            {wide ? <Minimize2 {...icon} /> : <Maximize2 {...icon} />}
          </HeaderButton>
        )}
        <HeaderButton
          label={t("Close")}
          onClick={onClose}
          shortcut={inColumn ? shortcut : undefined}
        >
          <X {...icon} />
        </HeaderButton>
      </div>
      <Conversation
        onEdit={toInput}
        onFollow={onFollow}
        onSearch={onSearch}
        page={page}
        prepared={prepared}
        suggestions={suggestions}
      />
      <Composer input={input} />
    </div>
  );
}

/** Beside the page from 1200 px, a card over it on tablets, and the whole
 * screen on phones. All three show the same conversation. */
export const AskPanel = localized(function AskPanel({
  page,
  suggestions,
  prepared,
}: {
  page?: string;
  suggestions: readonly string[];
  prepared: readonly string[];
}) {
  const { t } = useText();
  const { column, sheet, opened } = useAsk();
  const phone = useMedia(PHONE);
  const columnInput = useRef<HTMLTextAreaElement>(null);
  const sheetInput = useRef<HTMLTextAreaElement>(null);
  const sheetTitle = useRef<HTMLHeadingElement>(null);
  /** A section to go to once the sheet no longer locks the page. */
  const next = useRef("");
  /** A question to search for then. */
  const search = useRef("");
  const wasOpened = useRef(0);

  useEffect(() => {
    const media = matchMedia(COLUMN);
    const onChange = () => adapt(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // An answer that is still arriving ends here. What there is of it stays in
  // the conversation on the next page.
  useEffect(() => {
    addEventListener("pagehide", stop);
    return () => removeEventListener("pagehide", stop);
  }, []);

  // A link from an answer leads to a section on this page or another one.
  useEffect(arrive, []);

  // Focus moves in when a person opens the panel, and not when a new page
  // finds it already open.
  useEffect(() => {
    if (opened === wasOpened.current) return;
    wasOpened.current = opened;
    if (column) columnInput.current?.focus({ preventScroll: true });
  }, [column, opened]);

  const closeColumn = () => {
    close();
    trigger()?.focus({ preventScroll: true });
  };

  const followFromSheet = (event: MouseEvent, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    follow(event, href);
    const url = new URL(href);
    if (url.pathname !== location.pathname || !url.hash) return;
    event.preventDefault();
    next.current = url.hash;
    close();
  };

  return (
    <>
      <aside
        aria-labelledby="ask-title"
        className="ask-panel"
        id="ask-panel"
        inert={!column}
        onKeyDown={(event) => {
          if (event.key !== "Escape" || event.defaultPrevented) return;
          event.preventDefault();
          closeColumn();
        }}
      >
        <View
          inColumn
          input={columnInput}
          onClose={closeColumn}
          onFollow={(event, href) => follow(event, href)}
          onSearch={openSearch}
          page={page}
          prepared={prepared}
          suggestions={suggestions}
          title={<h2 id="ask-title">{t("Ask AI")}</h2>}
        />
      </aside>
      <Sheet
        finalFocus={() => (next.current ? false : trigger())}
        initialFocus={() =>
          isTouch() ? sheetTitle.current : sheetInput.current
        }
        onClose={close}
        onClosed={() => {
          if (search.current) openSearch(search.current);
          search.current = "";
          if (!next.current) return;
          location.hash = next.current;
          // The address may already have that section.
          sectionAt(next.current)?.scrollIntoView();
          arrive();
          next.current = "";
        }}
        open={sheet}
        side={phone ? "full" : "end"}
      >
        <View
          input={sheetInput}
          onClose={close}
          onFollow={followFromSheet}
          onSearch={(question) => {
            search.current = question;
            close();
          }}
          page={page}
          prepared={prepared}
          suggestions={suggestions}
          title={
            <Drawer.Title ref={sheetTitle} tabIndex={-1}>
              {t("Ask AI")}
            </Drawer.Title>
          }
        />
      </Sheet>
    </>
  );
});
