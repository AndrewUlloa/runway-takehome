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
import { readTheme, setDocumentTheme, type Theme, themeKey } from "../theme";

import { HomeActions } from "./home-actions";
import { NewChatContext } from "./new-chat";
import { PreviewBanner } from "./preview-banner";
import { TopScrollFade } from "./top-scroll-fade";
import { AppearanceOptions, AppearancePopover } from "./workspace-appearance";
import {
  sidebarControlVariants,
  WorkspaceNavigation,
} from "./workspace-navigation";
import { WorkspaceSidebarFooter } from "./workspace-sidebar-footer";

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
  const [theme, setTheme] = useState<Theme>("system");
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

  function changeAppearance(next: Theme) {
    setTheme(next);
    setDocumentTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      return;
    }
  }

  const appearance = (
    <AppearanceOptions onChange={changeAppearance} value={theme} />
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
          <div className="relative flex min-h-14 shrink-0 items-center justify-end px-(--workspace-nav-padding)">
            <Wordmark
              className="workspace-brand-link absolute start-(--workspace-nav-padding)"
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
                viewBox="0 0 24 24"
              >
                <rect height="18" rx="2" width="18" x="3" y="3" />
                <path d="M9 3v18" />
              </svg>
            </button>
          </div>
          <WorkspaceNavigation
            collapsed={!expanded}
            id="workspace-navigation"
            onNewChat={startChat}
            pathname={pathname}
          />
          <WorkspaceSidebarFooter
            appearance={appearance}
            collapsed={!expanded}
          />
        </aside>

        <div className="flex min-h-11 shrink-0 items-center gap-3 px-2 md:hidden">
          <button
            aria-controls="mobile-workspace-navigation"
            aria-haspopup="dialog"
            aria-label="Open navigation menu"
            className={menuControl}
            onClick={(event) => {
              event.currentTarget.focus();
              mobileMenuRef.current?.showModal();
            }}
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
          <div className="flex h-full flex-col p-2">
            <div className="flex min-h-14 shrink-0 items-center justify-between px-(--workspace-nav-padding)">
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
              container={mobileMenuRef}
              onNavigate={() => mobileMenuRef.current?.close()}
              onNewChat={startChat}
              pathname={pathname}
              presentation="drawer"
            />
            <WorkspaceSidebarFooter
              appearance={appearance}
              container={mobileMenuRef}
              onNavigate={() => mobileMenuRef.current?.close()}
            />
          </div>
        </dialog>

        <div
          className="@container/workspace isolate flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-shell border-[length:var(--workspace-shell-border)] border-shell-edge bg-shell-surface shadow-shell"
          data-slot="workspace-surface"
        >
          <header className="flex min-h-14 shrink-0 items-center justify-between gap-4 px-(--workspace-toolbar-padding)">
            <span
              className={`truncate text-xs font-medium text-muted ${pathname === "/" ? "hidden @min-[30rem]/workspace:block" : ""}`}
            >
              Cutroom · Independent prototype
            </span>
            {pathname === "/" ? (
              <HomeActions appearance={appearance} />
            ) : (
              <AppearancePopover>{appearance}</AppearancePopover>
            )}
          </header>
          <main
            className="min-h-0 flex-1 overflow-auto overscroll-contain scroll-pt-6"
            id="workspace-content"
            ref={contentRef}
          >
            <TopScrollFade surface="page" />
            <NewChatContext.Provider value={{ draft, focusPrompt }}>
              {children}
            </NewChatContext.Provider>
          </main>
        </div>
      </div>
    </div>
  );
}
