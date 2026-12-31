import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator, wordsFor } from "@repo/shared/content/translate";
import { cn } from "@repo/shared/lib/utils";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import Link from "next/link";
import type { ReactNode } from "react";
import { FirstPaint } from "../FirstPaint";
import { PlatformShell } from "../PlatformShell";
import { AccountMenu } from "./AccountMenu";
import { ClosedGate } from "./ClosedGate";
import { CreditsNotice } from "./CreditsNotice";
import { Credits } from "./HeaderState";
import { HeaderEnvironment } from "./projects/HeaderEnvironment";
import { ProjectSwitcher } from "./projects/ProjectSwitcher";
import { Sidebar } from "./Sidebar";

export function ConsoleShell({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const t = translator(lang);
  const words = wordsFor(lang, "console", "shared");
  const button = {
    className: cn(buttonVariants(), "max-lg:hidden text-text-secondary!"),
    "data-slot": "button",
  };
  return (
    <PlatformShell
      console
      header={
        <>
          <ProjectSwitcher words={words} />
          <HeaderEnvironment words={words} />
          <div className="console-actions">
            <a {...button} href={localPath(ROUTES.home, lang)}>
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
        <FirstPaint words={words} />
        <CreditsNotice words={wordsFor(lang, "shared", "console")} />
        <ClosedGate words={words}>{children}</ClosedGate>
      </div>
    </PlatformShell>
  );
}
