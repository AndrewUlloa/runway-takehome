import { ChevronsUpDown, RotateCcw } from "lucide-react";
import { useState } from "react";
import { ROUTES } from "../../docs/links";
import { LOCALES } from "../../docs/locales";
import { localized, useText } from "../../docs/text";
import { setTheme, THEMES, useTheme } from "../../docs/theme";
import { cn } from "../../lib/utils";
import { startOver } from "../../sim/start-over";
import { SAMPLE_PERSON } from "../../sim/store";
import { buttonVariants } from "../ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface Props {
  /** This page in each language. */
  versions: readonly { lang: keyof typeof LOCALES; path: string }[];
  /** In the phone menu, which has its own theme control. */
  phone?: boolean;
}

/** The person at the foot of the side navigation. */
export const AccountMenu = localized(function AccountMenu({
  versions,
  phone,
}: Props) {
  const { lang, t, to } = useText();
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
        {versions.length > 1 && (
          <>
            <DropdownMenuRadioGroup
              label={t("Language")}
              onChange={(next) => {
                const path = versions.find(
                  (version) => version.lang === next,
                )?.path;
                if (path) location.assign(path);
              }}
              options={versions.map((version) => ({
                value: version.lang,
                label: LOCALES[version.lang].name,
                lang: LOCALES[version.lang].html,
              }))}
              value={lang}
            />
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuItem onClick={() => startOver(to(ROUTES.quickstart))}>
          <RotateCcw aria-hidden size={16} strokeWidth={1.5} />
          {t("Start the demo over")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
