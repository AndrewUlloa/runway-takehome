"use client";

import { ROUTES } from "@repo/shared/content/links";
import { LANGS, LOCALES, localPath } from "@repo/shared/content/locales";
import { localized, useText } from "@repo/shared/content/text";
import { setTheme, THEMES, useTheme } from "@repo/shared/content/theme";
import { cn } from "@repo/shared/lib/utils";
import { startOver } from "@repo/shared/sim/start-over";
import { SAMPLE_PERSON } from "@repo/shared/sim/store";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { ChevronsUpDown, RotateCcw } from "lucide-react";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";

interface Props {
  /** In the phone menu, which has its own theme control. */
  phone?: boolean;
}

/** The person at the foot of the side navigation. */
export const AccountMenu = localized(function AccountMenu({ phone }: Props) {
  const { lang, t, to } = useText();
  const page = useSelectedLayoutSegment();
  const theme = useTheme();
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  return (
    <DropdownMenu
      onOpenChange={() => setPanel(document.getElementById("menu"))}
    >
      <DropdownMenuTrigger
        className={
          phone
            ? cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "min-w-0 flex-1 md:max-w-76",
              )
            : "nav-item"
        }
        data-slot="button"
      >
        <span aria-hidden className="avatar">
          {SAMPLE_PERSON.split(" ").map(([initial]) => initial)}
        </span>
        <span className={phone ? "flex-1 truncate text-start" : "nav-label"}>
          {SAMPLE_PERSON}
        </span>
        {phone && <ChevronsUpDown aria-hidden size={16} strokeWidth={1.5} />}
      </DropdownMenuTrigger>
      {/* The phone menu covers everything outside it, so this opens inside. */}
      <DropdownMenuContent
        align="start"
        container={phone ? panel : undefined}
        side="top"
      >
        {!phone && (
          <>
            <DropdownMenuRadioGroup
              label={t("Theme")}
              onChange={setTheme}
              options={THEMES.map(({ value, label }) => ({
                value,
                label: t(label),
              }))}
              value={theme}
            />
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuRadioGroup
          label={t("Language")}
          onChange={(next) =>
            location.assign(localPath(`/console/${page}`, next))
          }
          options={LANGS.map((value) => ({
            value,
            label: LOCALES[value].name,
            lang: LOCALES[value].html,
          }))}
          value={lang}
        />
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => startOver(to(ROUTES.quickstart))}>
          <RotateCcw aria-hidden size={16} strokeWidth={1.5} />
          {t("Start the demo over")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
