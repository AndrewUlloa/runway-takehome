"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { cn } from "../../lib/cn";
import { readTheme, setDocumentTheme, themeKey, themeOptions } from "../theme";

import { HomeActions } from "./home-actions";
import { NewChatContext } from "./new-chat";
import { PreviewBanner } from "./preview-banner";
import {
  sidebarControlVariants,
  WorkspaceNavigation,
} from "./workspace-navigation";

const menuControl = cn(sidebarControlVariants(), "workspace-sidebar-control");

function Wordmark({
  className = "",
  inert = false,
  onClick,
}: {
  className?: string;
  inert?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      aria-label="Cutroom home"
      className={cn(
        "inline-flex min-h-10 items-center rounded-control",
        className,
      )}
      href="/"
      inert={inert}
      onClick={onClick}
    >
      <span aria-hidden="true" className="workspace-wordmark" />
    </Link>
  );
}

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [draft, setDraft] = useState(0);
  const pendingPromptFocus = useRef(false);
  const [theme, setTheme] = useState<(typeof themeOptions)[number]>("system");
  const [expanded, setExpanded] = useState(true);
  const mobileMenuRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLElement>(null);

  function startChat() {
    mobileMenuRef.current?.close();
    pendingPromptFocus.current = true;
    setDraft((current) => current + 1);
    if (pathname !== "/") {
      router.push("/");
    }
  }

  const focusPrompt = useCallback((prompt: HTMLTextAreaElement) => {
    if (pendingPromptFocus.current) {
      pendingPromptFocus.current = false;
      prompt.focus();
    }
  }, []);

  useEffect(() => {
    const breakpoint = getComputedStyle(document.documentElement)
      .getPropertyValue("--breakpoint-md")
      .trim();
    if (!breakpoint) {
      return;
    }
    const desktop = matchMedia(`(min-width: ${breakpoint})`);
    const closeMobileMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        mobileMenuRef.current?.close();
      }
    };
    desktop.addEventListener("change", closeMobileMenuOnDesktop);
    return () =>
      desktop.removeEventListener("change", closeMobileMenuOnDesktop);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Route changes reset the shared content scroller.
  useEffect(() => {
    contentRef.current?.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    try {
      setTheme(readTheme(localStorage.getItem(themeKey)));
    } catch {
      return;
    }
  }, []);

  const appearance = (
    <label className="flex shrink-0 items-center gap-2 text-xs text-muted">
      Appearance
      <select
        className="rounded-control border border-line bg-panel px-2 py-1.5 text-ink"
        onChange={(event) => {
          const next = readTheme(event.currentTarget.value);
          setTheme(next);
          setDocumentTheme(next);
          try {
            localStorage.setItem(themeKey, next);
          } catch {
            return;
          }
        }}
        value={theme}
      >
        {themeOptions.map((option) => (
          <option key={option} value={option}>
            {option[0].toUpperCase() + option.slice(1)}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <PreviewBanner />
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-hidden bg-shell-backdrop p-2 md:flex-row lg:gap-4 lg:p-4">
        <aside
          aria-label="Workspace"
          className="workspace-sidebar hidden min-h-0 min-w-0 shrink-0 flex-col md:flex"
          data-expanded={expanded}
        >
          <div className="relative flex min-h-14 shrink-0 items-center justify-end px-2">
            <Wordmark
              className="workspace-brand-link absolute start-3"
              inert={!expanded}
            />
            <button
              aria-controls="workspace-navigation"
              aria-expanded={expanded}
              aria-label={expanded ? "Hide menu" : "Show menu"}
              className={menuControl}
              onClick={() => setExpanded(!expanded)}
              title={expanded ? "Hide menu" : "Show menu"}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="workspace-icon"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 20 20"
              >
                <rect x="3" y="4" width="14" height="12" rx="2" />
                <path d="M8 4v12" />
                <path
                  className="workspace-sidebar-chevron"
                  d="m13.5 8-2 2 2 2"
                />
              </svg>
            </button>
          </div>
          <WorkspaceNavigation
            id="workspace-navigation"
            onNewChat={startChat}
            pathname={pathname}
          />
        </aside>

        <div className="flex min-h-11 shrink-0 items-center gap-3 px-2 md:hidden">
          <button
            aria-controls="mobile-workspace-navigation"
            aria-haspopup="dialog"
            aria-label="Open navigation menu"
            className={menuControl}
            onClick={() => mobileMenuRef.current?.showModal()}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="workspace-icon"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              viewBox="0 0 20 20"
            >
              <path d="M4 5h12M4 10h12M4 15h12" />
            </svg>
          </button>
          <Wordmark />
        </div>

        <dialog
          aria-label="Workspace navigation"
          className="workspace-drawer fixed inset-y-0 start-0 end-auto m-0 h-dvh max-h-dvh w-(--sidebar-drawer-width) max-w-full border-shell-edge border-r bg-shell-backdrop text-ink shadow-shell backdrop:bg-black/55 md:hidden"
          id="mobile-workspace-navigation"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) {
              mobileMenuRef.current?.close();
            }
          }}
          ref={mobileMenuRef}
        >
          <div className="flex h-full flex-col gap-2 p-2">
            <div className="flex min-h-12 shrink-0 items-center justify-between px-2">
              <Wordmark onClick={() => mobileMenuRef.current?.close()} />
              <button
                aria-label="Close navigation menu"
                className={menuControl}
                onClick={() => mobileMenuRef.current?.close()}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="workspace-icon"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  viewBox="0 0 20 20"
                >
                  <path d="m5 5 10 10M15 5 5 15" />
                </svg>
              </button>
            </div>
            <WorkspaceNavigation
              onNavigate={() => mobileMenuRef.current?.close()}
              onNewChat={startChat}
              pathname={pathname}
              presentation="drawer"
            />
          </div>
        </dialog>

        <div
          className="@container/workspace isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-shell border-[length:var(--workspace-shell-border)] border-shell-edge bg-shell-surface shadow-shell"
          data-slot="workspace-surface"
        >
          <header className="flex min-h-14 shrink-0 items-center justify-between gap-4 border-b border-line px-(--workspace-toolbar-padding)">
            <span
              className={`truncate text-xs font-medium text-muted ${pathname === "/" ? "hidden @min-[30rem]/workspace:block" : ""}`}
            >
              Cutroom · Independent prototype
            </span>
            {pathname === "/" ? (
              <HomeActions appearance={appearance} />
            ) : (
              appearance
            )}
          </header>
          <main
            className="min-h-0 flex-1 overflow-auto overscroll-contain"
            id="workspace-content"
            ref={contentRef}
          >
            <NewChatContext.Provider value={{ draft, focusPrompt }}>
              {children}
            </NewChatContext.Provider>
          </main>
        </div>
      </div>
    </div>
  );
}
