// The rounded frame that every page sits in, in both apps. Leave `sidebar` out
// for pages without navigation. This part renders on the server only. Astro
// can't start a control that sits inside a React part, so each app passes the
// interactive ones in. shell-behavior.ts brings the rest to life.

import type { ReactNode } from "react";
import { ROUTES } from "../content/links";
import { type Lang, localPath } from "../content/locales";
import { RETURNED_SCRIPT } from "../content/scroll-script";
import { translator } from "../content/translate";
import { cn } from "../lib/utils";
import { Lockup } from "./Lockup";
import { MenuLinks } from "./MenuLinks";
import { SourceLink } from "./SourceLink";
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
  /** The last thing in the header. Only the menu button of smaller screens
   * follows it. */
  headerEnd?: ReactNode;
  sidebar?: ReactNode;
  /** Leaves the sidebar out. Astro fills a slot even when nothing is in it. */
  plain?: boolean;
  /** The sidebar's items, in the phone menu. */
  menu?: ReactNode;
  /** One link or menu in the foot of the phone menu. */
  menuAction?: ReactNode;
  /** The theme control, in the footer and in the phone menu. */
  themeSwitch?: ReactNode;
  /** The globe, to the right of the theme control in the footer. */
  languageMenu?: ReactNode;
  /** The same globe for the phone menu. It is apart, because Astro would give
   * two copies of one part the same ids. */
  phoneLanguageMenu?: ReactNode;
  /** A column beside the page. */
  panel?: ReactNode;
  children?: ReactNode;
}

export function Shell({
  lang,
  home = ROUTES.home,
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
  phoneLanguageMenu,
  panel,
  children,
}: Props) {
  const t = translator(lang);
  const sidebar = plain ? undefined : navigation;
  const hasMenu = Boolean(sidebar || menu);
  /** In the footer, and in the menu, which takes the footer's place below
   * 1024 px. */
  const startOver = (className: string, slot?: string) => (
    <button
      className={className}
      data-slot={slot}
      data-start-over={home}
      type="button"
    >
      {t("Start the demo over")}
    </button>
  );
  /** Below the sidebar's links, or below the page where there is no sidebar. */
  const footer = !console && (
    <footer className="site-footer">
      {startOver(cn(buttonVariants(), "font-normal"), "button")}
      <div className="preferences">
        {themeSwitch}
        {languageMenu}
        <SourceLink t={t} />
      </div>
    </footer>
  );
  return (
    <div
      className="shell"
      data-console={console || undefined}
      data-footer={Boolean(footer) || undefined}
      data-menu={hasMenu || undefined}
      data-panel={Boolean(panel) || undefined}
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
      {sidebar && footer}

      <div className="surface">
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed text of our own
          dangerouslySetInnerHTML={{ __html: RETURNED_SCRIPT }}
        />
      </div>

      {!sidebar && footer}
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
            {!console && startOver("nav-item")}
          </nav>
          <div className="menu-foot">
            <div className="preferences">
              {themeSwitch}
              {phoneLanguageMenu}
              <SourceLink t={t} />
            </div>
            {menuAction}
          </div>
        </div>
      )}
    </div>
  );
}
