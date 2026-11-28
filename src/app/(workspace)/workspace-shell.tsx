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
import { WorkspaceIcon } from "../../components/icons/workspace-icon";
import { cn } from "../../lib/cn";
import { readTheme, setDocumentTheme, type Theme, themeKey } from "../theme";

import { HomeActions } from "./home-actions";
import { NewChatContext } from "./new-chat";
import { PreviewBanner } from "./preview-banner";
import { TopScrollFade } from "./top-scroll-fade";
import { useWorkspaceScroll } from "./use-workspace-scroll";
import { AppearanceOptions, AppearancePopover } from "./workspace-appearance";
import {
  sidebarControlVariants,
  WorkspaceNavigation,
} from "./workspace-navigation";
import { WorkspaceSidebarFooter } from "./workspace-sidebar-footer";

const menuControl = cn(
  sidebarControlVariants({ variant: "subtle" }),
  "workspace-sidebar-control hover:bg-(--sidebar-control-hover) active:bg-(--sidebar-control-pressed)",
);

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
  const isHome = pathname === "/";
  const router = useRouter();
  const [draft, setDraft] = useState(0);
  const pendingPromptFocus = useRef(false);
  const [theme, setTheme] = useState<Theme>("system");
  const [expanded, setExpanded] = useState(true);
  const mobileMenuRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLElement>(null);
  const pageScroll = useWorkspaceScroll(contentRef);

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
    if (pageScroll.current) {
      pageScroll.current.scrollTo(0, { immediate: true });
    } else {
      contentRef.current?.scrollTo(0, 0);
    }
  }, [pageScroll, pathname]);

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
      <div className="flex min-h-0 flex-1 flex-col gap-(--workspace-shell-gutter) overflow-hidden bg-shell-backdrop p-(--workspace-shell-gutter) md:flex-row md:gap-0 md:ps-0">
        <aside
          aria-label="Workspace"
          className="workspace-sidebar hidden min-h-0 min-w-0 shrink-0 flex-col md:flex"
          data-expanded={expanded}
        >
          <div className="workspace-sidebar-header relative flex min-h-14 shrink-0 items-center pt-2">
            <Wordmark
              className="workspace-brand-link absolute start-(--workspace-sidebar-header-start)"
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
              <WorkspaceIcon name="panelLeft" />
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
              const scroll = pageScroll.current;
              scroll?.scrollTo(scroll.actualScroll, { immediate: true });
              event.currentTarget.focus();
              mobileMenuRef.current?.showModal();
            }}
            type="button"
          >
            <WorkspaceIcon name="menu" />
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
                <WorkspaceIcon name="close" />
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
          <header
            className={cn(
              "flex min-h-14 shrink-0 items-center justify-between",
              isHome
                ? "gap-3 ps-(--home-toolbar-padding-start) pe-(--home-toolbar-padding-end)"
                : "gap-4 px-(--workspace-toolbar-padding)",
            )}
          >
            <span
              className={cn(
                "truncate text-xs font-medium text-muted",
                isHome && "hidden @min-[30rem]/workspace:block",
              )}
            >
              Cutroom · Independent prototype
            </span>
            {isHome ? (
              <HomeActions />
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
