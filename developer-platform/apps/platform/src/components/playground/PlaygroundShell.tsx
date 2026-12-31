import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosedGate } from "../console/ClosedGate";
import { PlaygroundCredits, PlaygroundKey } from "../console/HeaderState";
import { FirstPaint } from "../FirstPaint";
import { PlatformShell } from "../PlatformShell";
import { PlaygroundNav, type Section } from "./PlaygroundNav";

interface Props {
  lang: Lang;
  /** The page's address in English. */
  route: string;
  /** Which item the side navigation marks. */
  section?: Section;
  children: ReactNode;
}

/** The frame around every playground page. */
export function PlaygroundShell({ lang, route, section, children }: Props) {
  const t = translator(lang);
  const nav = <PlaygroundNav section={section} words={wordsFor(lang, "nav")} />;
  return (
    <PlatformShell
      header={
        <>
          <nav aria-label={t("Site")} className="site-nav">
            <a href={localPath(ROUTES.home, lang)}>{t("Docs")}</a>
            <a href={localPath(ROUTES.models, lang)}>{t("Models")}</a>
            <a href={localPath("/api", lang)}>{t("API reference")}</a>
            <a href={localPath(ROUTES.releases, lang)}>{t("Releases")}</a>
          </nav>
          <div className="site-nav ms-auto">
            <a
              aria-current={route === ROUTES.playground ? "page" : "true"}
              href={localPath(ROUTES.playground, lang)}
            >
              {t("Playground")}
            </a>
            <Link className="max-lg:hidden" href={localPath(ROUTES.keys, lang)}>
              {t("Console")}
            </Link>
          </div>
          <div className="flex min-w-0 max-md:ms-auto md:empty:hidden">
            <PlaygroundCredits words={wordsFor(lang)} />
          </div>
        </>
      }
      headerEnd={<PlaygroundKey words={wordsFor(lang)} />}
      lang={lang}
      menu={nav}
      menuAction={
        <a
          className={buttonVariants({ size: "lg" })}
          data-slot="button"
          href={localPath(ROUTES.quickstart, lang)}
        >
          {t("Read the quickstart")}
        </a>
      }
      navLabel={t("Playground")}
      rail
      route={route}
      sidebar={nav}
      workspace
    >
      <FirstPaint words={wordsFor(lang)} />
      <noscript>
        <p className="p-(--space-panel-padding)">
          {t("This demo needs JavaScript, because it runs in your browser.")}
        </p>
      </noscript>
      {route.startsWith(ROUTES.playground) ? (
        <ClosedGate playground words={wordsFor(lang, "console", "shared")}>
          {children}
        </ClosedGate>
      ) : (
        children
      )}
    </PlatformShell>
  );
}
