"use client";

import { ROUTES } from "@repo/shared/content/links";
import { LANGS, type Lang, localPath } from "@repo/shared/content/locales";
import type { Words } from "@repo/shared/content/text";
import { LanguageMenu } from "@repo/shared/LanguageMenu";
import { useSelectedLayoutSegment } from "next/navigation";

interface Props {
  lang: Lang;
  /** The page's address in English. The console's pages share one frame, so
   * there it comes from the page that is open. */
  route?: string;
  words?: Words;
}

/** The header's globe, for this page. */
export function PageLanguageMenu({ lang, route, words }: Props) {
  const page = useSelectedLayoutSegment();
  const path = route ?? (page ? `/console/${page}` : ROUTES.console);
  return (
    <LanguageMenu
      lang={lang}
      versions={LANGS.map((lang) => ({ lang, path: localPath(path, lang) }))}
      words={words}
    />
  );
}
