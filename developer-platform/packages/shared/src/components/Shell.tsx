// The rounded frame that every page sits in, in both apps. Leave `sidebar` out
// for pages without navigation. This part renders on the server only. Astro
// can't start a control that sits inside a React part, so each app passes the
// interactive ones in. shell-behavior.ts brings the rest to life.

import type { ReactNode } from "react";
import { ROUTES } from "../content/links";
import { type Lang, localPath } from "../content/locales";
import { translator } from "../content/translate";
import { cn } from "../lib/utils";
import { Lockup } from "./Lockup";
import { MenuLinks } from "./MenuLinks";
import { buttonVariants } from "./ui/button-variants";

interface Props {
  lang: Lang;
  /** Where the logo leads. */
  home?: string;
  /** What the sidebar and the phone menu are called. */
  navLabel?: string;
  /** Shows the sidebar as icons below 1024 px. */
  rail?: boolean;
  /** A page behind sign-in. Its account menu takes the footer's place. */
  console?: boolean;
  /** Fills the window with panes, and has no page padding. */
  workspace?: boolean;
  header?: ReactNode;
  /** The last thing in the header. */
  headerEnd?: ReactNode;
  sidebar?: ReactNode;
  /** Leaves the sidebar out. Astro fills a slot even when nothing is in it. */
  plain?: boolean;
  /** The sidebar's items, in the phone menu. */
  menu?: ReactNode;
  /** One link or menu in the foot of the phone menu. */
  menuAction?: ReactNode;
  /** The phone menu's theme control. */
  themeSwitch?: ReactNode;
  /** The footer's language and theme menus. */
  languageMenu?: ReactNode;
  themeSelect?: ReactNode;
  /** A column beside the page. */
  panel?: ReactNode;
  children?: ReactNode;
}

export function Shell({
  lang,
  home = localPath(ROUTES.quickstart, lang),
  navLabel,
  rail,
  console,
  workspace,
  header,
  headerEnd,
  sidebar: navigation,
  plain,
  menu,
  menuAction,
  themeSwitch,
  languageMenu,
  themeSelect,
  panel,
  children,
}: Props) {
  const t = translator(lang);
  const sidebar = plain ? undefined : navigation;
  const hasMenu = Boolean(sidebar || menu);
  return (
    <div
      className="shell"
      data-console={console || undefined}
      data-plain={!sidebar || undefined}
      data-rail={rail || undefined}
      data-workspace={workspace || undefined}
    >
      <header className="site-header">
        <a aria-label={t("Runway Dev docs")} className="brand" href={home}>
          <Lockup />
        </a>
        {header}
        {headerEnd}
        {hasMenu && (
          <button
            aria-controls="menu"
            aria-expanded="false"
            aria-label={t("Open the menu")}
            className={cn(
              buttonVariants({ size: "icon" }),
              "menu-button lg:hidden",
            )}
            data-close={t("Close the menu")}
            data-open={t("Open the menu")}
            data-slot="button"
            popoverTarget="menu"
            type="button"
          >
            <span aria-hidden="true" className="menu-glyph">
              <span />
              <span />
            </span>
          </button>
        )}
      </header>

      {sidebar && (
        <nav aria-label={navLabel} className="sidebar">
          {sidebar}
        </nav>
      )}

      <div className="surface">
        <div aria-hidden="true" className="surface-edge" data-edge="top" />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <div aria-hidden="true" className="surface-edge" data-edge="bottom" />
      </div>

      {!console && (
        <footer className="site-footer">
          <button
            className={buttonVariants()}
            data-home={home}
            data-slot="button"
            id="start-over"
            type="button"
          >
            {t("Start the demo over")}
          </button>
          <a
            className={cn(buttonVariants(), "max-md:hidden")}
            data-slot="button"
            href="/llms.txt"
          >
            llms.txt
          </a>
          {languageMenu}
          <span className="footer-theme">{themeSelect}</span>
        </footer>
      )}
      {panel}
      {hasMenu && (
        <div
          aria-label={t("Menu")}
          className="menu-panel"
          id="menu"
          popover="auto"
          role="dialog"
          tabIndex={-1}
        >
          <nav aria-label={navLabel} className="menu-list">
            <MenuLinks lang={lang} />
            {menu}
          </nav>
          <div className="menu-foot">
            {themeSwitch}
            {menuAction}
          </div>
        </div>
      )}
    </div>
  );
}
