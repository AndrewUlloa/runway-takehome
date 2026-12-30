import { CopyButton } from "@repo/shared/CopyButton";
import { useText, type Words } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Info } from "lucide-react";
import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

const MCP = "https://dev.runwayml.com/mcp";

/** Opens Cursor and adds the MCP server. The format is Cursor's:
 * cursor.com/docs/mcp/install-links */
export const MCP_LINK = `cursor://anysphere.cursor-deeplink/mcp/install?name=${encodeURIComponent("Runway Dev")}&config=${encodeURIComponent(btoa(JSON.stringify({ url: MCP })))}`;

/** A browser doesn't say whether an app opened. When one does, or when the
 * browser asks first, the page loses focus. */
const WAIT_MS = 2000;

export function useOpened() {
  const [failed, setFailed] = useState(false);
  const stop = useRef<() => void>(undefined);
  useEffect(() => () => stop.current?.(), []);
  const watch = useCallback(() => {
    stop.current?.();
    setFailed(false);
    const timer = setTimeout(() => {
      stop.current?.();
      setFailed(true);
    }, WAIT_MS);
    const opened = () => stop.current?.();
    stop.current = () => {
      clearTimeout(timer);
      removeEventListener("blur", opened);
      document.removeEventListener("visibilitychange", opened);
    };
    addEventListener("blur", opened);
    document.addEventListener("visibilitychange", opened);
  }, []);
  const reset = useCallback(() => setFailed(false), []);
  return { failed, watch, reset };
}

/** Says that Cursor did not open, and what to do instead. Closing it leaves the
 * focus on `opener`, because the button that had it is gone. */
export function NotOpened({
  words,
  opener,
  onClose,
}: {
  words?: Words;
  opener: RefObject<HTMLElement | null>;
  onClose: () => void;
}) {
  const { t, lang } = useText(words);
  const notice = useRef<HTMLDivElement>(null);
  const close = useCallback(() => {
    opener.current?.focus();
    onClose();
  }, [opener, onClose]);
  useEffect(() => {
    const onKeyDown = ({ key, target }: KeyboardEvent) => {
      if (key !== "Escape" || !(target instanceof Element)) return;
      // An open menu or search closes first.
      if (target.closest('[role="dialog"], [role="menu"]')) return;
      // Someone reading elsewhere on the page keeps their place.
      if (target === document.body || notice.current?.contains(target)) close();
      else onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close, onClose]);
  return createPortal(
    <div className="notice" lang={lang} ref={notice} role="alert">
      <Info aria-hidden size={16} strokeWidth={1.5} />
      <div>
        <p>
          <strong>{t("Cursor did not open")}</strong>
        </p>
        <p>
          {t(
            "Install Cursor, then try again. Or copy the address and add it yourself.",
          )}
        </p>
      </div>
      <div className="notice-actions">
        <Button onClick={close} size="page">
          {t("Close")}
        </Button>
        <CopyButton
          label={t("Copy address")}
          size="page"
          text={MCP}
          variant="secondary"
          words={words}
        >
          {t("Copy address")}
        </CopyButton>
      </div>
    </div>,
    document.body,
  );
}
