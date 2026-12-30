"use client";

import { Check, Globe } from "lucide-react";
import { useState } from "react";
import { type Lang, LOCALES } from "../content/locales";
import { useText, type Words } from "../content/text";
import { buttonVariants } from "./ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownSubmenu,
} from "./ui/dropdown-menu";

interface Props {
  lang: Lang;
  /** This page in each language. */
  versions: readonly { lang: Lang; path: string }[];
  words?: Words;
}

/** Only drawn while the menu is open, so it can read the address. What follows
 * the "?", such as a filter, goes along to the other language. */
function Versions({ lang, versions }: Pick<Props, "lang" | "versions">) {
  const { search } = window.location;
  return versions.map((version) => (
    <DropdownMenuItem
      key={version.lang}
      render={
        <a
          aria-current={version.lang === lang ? "true" : undefined}
          href={`${version.path}${search}`}
          hrefLang={LOCALES[version.lang].html}
          lang={LOCALES[version.lang].html}
        />
      }
    >
      {LOCALES[version.lang].name}
      {version.lang === lang && (
        <Check aria-hidden size={16} strokeWidth={1.5} />
      )}
    </DropdownMenuItem>
  ));
}

/** The globe beside the theme control. It links to the same page in the other
 * languages. */
export function LanguageMenu({ lang, versions, words }: Props) {
  const { t } = useText(words);
  const { name } = LOCALES[lang];
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  return (
    <DropdownMenu
      onOpenChange={(_, { trigger }) =>
        setPanel(trigger?.closest<HTMLElement>(".menu-panel") ?? null)
      }
    >
      <DropdownMenuTrigger
        aria-label={`${t("Language")}: ${name}`}
        className={buttonVariants({ size: "icon" })}
        data-slot="button"
      >
        <Globe aria-hidden size={16} strokeWidth={1.5} />
      </DropdownMenuTrigger>
      {/* The phone menu covers everything outside it, so this opens inside. */}
      <DropdownMenuContent container={panel ?? undefined} side="top">
        <Versions lang={lang} versions={versions} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The globe inside another menu, where the arrow keys reach it. */
export function LanguageSubmenu({ lang, versions }: Omit<Props, "words">) {
  const { t } = useText();
  return (
    <DropdownSubmenu
      label={`${t("Language")}: ${LOCALES[lang].name}`}
      trigger={<Globe aria-hidden size={16} strokeWidth={1.5} />}
    >
      <Versions lang={lang} versions={versions} />
    </DropdownSubmenu>
  );
}
