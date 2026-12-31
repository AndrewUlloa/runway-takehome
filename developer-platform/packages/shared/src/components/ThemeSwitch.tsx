"use client";

import { MonitorSmartphone, Moon, Sun } from "lucide-react";
import { useText, type Words } from "../content/text";
import { setTheme, useTheme } from "../content/theme";
import { cn } from "../lib/utils";

export const THEME_CHOICES = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: MonitorSmartphone },
] as const;

export const themeSwitch =
  "flex items-center rounded-full border border-border-strong p-0.5";
export const themeSwitchItem =
  "relative flex size-8 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors duration-(--duration-fast) after:absolute after:-inset-y-1.5 after:inset-x-0 hover:text-text-primary";

/** The theme control in the footer and the phone menu: three buttons in a pill. */
export function ThemeSwitch({ words }: { words?: Words }) {
  const { t } = useText(words);
  const theme = useTheme();
  return (
    <fieldset className={themeSwitch}>
      <legend className="visually-hidden">{t("Theme")}</legend>
      {THEME_CHOICES.map(({ value, label, Icon }) => (
        <button
          aria-label={t(label)}
          aria-pressed={theme === value}
          className={cn(
            themeSwitchItem,
            "aria-pressed:bg-bg-elevated aria-pressed:text-text-primary aria-pressed:ring-1 aria-pressed:ring-text-primary forced-colors:aria-pressed:outline-2",
          )}
          key={value}
          onClick={() => setTheme(value)}
          type="button"
        >
          <Icon aria-hidden size={16} strokeWidth={1.5} />
        </button>
      ))}
    </fieldset>
  );
}
