import { ROUTES } from "@repo/shared/content/links";
import { localPath } from "@repo/shared/content/locales";
import { wordsFor } from "@repo/shared/content/translate";
import { Shell } from "@repo/shared/Shell";
import { ThemeSwitch } from "@repo/shared/ThemeSwitch";
import type { ComponentProps } from "react";
import { PageLanguageMenu } from "./PageLanguageMenu";
import { ShellBehavior } from "./ShellBehavior";

type Props = Omit<
  ComponentProps<typeof Shell>,
  "languageMenu" | "themeSwitch"
> & {
  /** The page's address in English, for the language menu. The console finds its own. */
  route?: string;
};

/** The shared shell with its controls. */
export function PlatformShell({ route, ...props }: Props) {
  const { lang } = props;
  const words = wordsFor(lang);
  return (
    <>
      <Shell
        home={localPath(ROUTES.home, lang)}
        {...props}
        languageMenu={
          <div className="language-trigger">
            <PageLanguageMenu lang={lang} route={route} words={words} />
          </div>
        }
        themeSwitch={<ThemeSwitch words={words} />}
      />
      <ShellBehavior />
    </>
  );
}
