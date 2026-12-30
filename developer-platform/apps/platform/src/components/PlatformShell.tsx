import { ROUTES } from "@repo/shared/content/links";
import { LANGS, localPath } from "@repo/shared/content/locales";
import { wordsFor } from "@repo/shared/content/translate";
import { LanguageMenu } from "@repo/shared/LanguageMenu";
import { Shell } from "@repo/shared/Shell";
import { ThemeSelect } from "@repo/shared/ThemeSelect";
import { ThemeSwitch } from "@repo/shared/ThemeSwitch";
import type { ComponentProps } from "react";
import { ShellBehavior } from "./ShellBehavior";

type Props = Omit<
  ComponentProps<typeof Shell>,
  "languageMenu" | "themeSelect" | "themeSwitch"
> & {
  /** The page's address in English, for the footer's language menu. */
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
          route && (
            <LanguageMenu
              lang={lang}
              versions={LANGS.map((lang) => ({
                lang,
                path: localPath(route, lang),
              }))}
              words={words}
            />
          )
        }
        themeSelect={<ThemeSelect words={words} />}
        themeSwitch={<ThemeSwitch words={words} />}
      />
      <ShellBehavior />
    </>
  );
}
