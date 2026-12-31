"use client";

import { LANGS, type Lang, LOCALES } from "@repo/shared/content/locales";
import { type ReactNode, useLayoutEffect, useSyncExternalStore } from "react";

const langOf = () => {
  const [, first] = location.pathname.split("/");
  return LANGS.find((lang) => lang === first) ?? "en";
};
const never = () => () => undefined;

/** Shows the version in the language of the address, on a page that is one file
 * for every address. The file itself is in English. */
export function AddressLanguage({ views }: { views: Record<Lang, ReactNode> }) {
  const lang = useSyncExternalStore(never, langOf, () => "en" as const);
  useLayoutEffect(() => {
    if (lang !== langOf()) return;
    const root = document.documentElement;
    root.lang = LOCALES[lang].html;
    delete root.dataset.waiting;
  }, [lang]);
  return (
    <div className="contents" key={lang}>
      {views[lang]}
    </div>
  );
}
