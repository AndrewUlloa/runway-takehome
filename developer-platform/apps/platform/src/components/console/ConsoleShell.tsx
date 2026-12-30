import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { cn } from "@repo/shared/lib/utils";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import Link from "next/link";
import type { ReactNode } from "react";
import { PlatformShell } from "../PlatformShell";
import { AccountMenu } from "./AccountMenu";
import { Credits, ProjectName } from "./HeaderState";
import { Sidebar } from "./Sidebar";

export function ConsoleShell({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const t = translator(lang);
  const words = wordsFor(lang, "shared");
  const button = {
    className: cn(buttonVariants(), "max-lg:hidden text-text-secondary!"),
    "data-slot": "button",
  };
  return (
    <PlatformShell
      console
      header={
        <>
          <ProjectName />
          <div className="console-actions">
            <a {...button} href={localPath(ROUTES.quickstart, lang)}>
              {t("Docs")}
            </a>
            <Link {...button} href={localPath(ROUTES.playground, lang)}>
              {t("Playground")}
            </Link>
            <Credits words={words} />
          </div>
        </>
      }
      lang={lang}
      menu={<Sidebar lang={lang} />}
      menuAction={<AccountMenu phone words={words} />}
      navLabel={t("Console")}
      rail
      sidebar={
        <Sidebar lang={lang}>
          <AccountMenu words={words} />
        </Sidebar>
      }
    >
      <div className="console-page">
        <noscript>
          {t("This demo needs JavaScript, because it runs in your browser.")}
        </noscript>
        {children}
      </div>
    </PlatformShell>
  );
}
