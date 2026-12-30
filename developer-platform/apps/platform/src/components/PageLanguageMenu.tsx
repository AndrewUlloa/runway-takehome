"use client";

import { ROUTES } from "@repo/shared/content/links";
import { LANGS, type Lang, localPath } from "@repo/shared/content/locales";
import { useText, type Words } from "@repo/shared/content/text";
import { LanguageMenu, LanguageSubmenu } from "@repo/shared/LanguageMenu";
import { useSelectedLayoutSegment } from "next/navigation";

interface Props {
  lang: Lang;
  /** The page's address in English. The console's pages share one frame, so
   * there it comes from the page that is open. */
  route?: string;
  words?: Words;
}

/** The open page in each language. */
function useVersions(route?: string) {
  const page = useSelectedLayoutSegment();
  const path = route ?? (page ? `/console/${page}` : ROUTES.console);
  return LANGS.map((lang) => ({ lang, path: localPath(path, lang) }));
}

/** The globe, for this page. */
export function PageLanguageMenu({ lang, route, words }: Props) {
  return (
    <LanguageMenu lang={lang} versions={useVersions(route)} words={words} />
  );
}

/** The globe in the account menu, for this page of the console. */
export function PageLanguageSubmenu() {
  return <LanguageSubmenu lang={useText().lang} versions={useVersions()} />;
}
