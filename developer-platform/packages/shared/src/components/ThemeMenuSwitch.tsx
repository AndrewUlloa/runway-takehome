import { Menu } from "@base-ui/react/menu";
import { useText } from "../content/text";
import { setTheme, useTheme } from "../content/theme";
import { cn } from "../lib/utils";
import { THEME_CHOICES, themeSwitch, themeSwitchItem } from "./ThemeSwitch";

/** The theme switch as part of a menu, where the arrow keys reach it. */
export function ThemeMenuSwitch() {
  const { t } = useText();
  return (
    <Menu.Group className="flex flex-1 items-center justify-between gap-4 px-2 py-1">
      <Menu.GroupLabel className="text-secondary text-text-secondary">
        {t("Theme")}
      </Menu.GroupLabel>
      <Menu.RadioGroup
        className={themeSwitch}
        onValueChange={setTheme}
        value={useTheme()}
      >
        {THEME_CHOICES.map(({ value, label, Icon }) => (
          <Menu.RadioItem
            aria-label={t(label)}
            className={cn(
              themeSwitchItem,
              "data-checked:bg-bg-elevated data-checked:text-text-primary data-checked:ring-1 data-checked:ring-text-primary data-highlighted:text-text-primary forced-colors:data-checked:outline-2",
            )}
            closeOnClick={false}
            key={value}
            value={value}
          >
            <Icon aria-hidden size={16} strokeWidth={1.5} />
          </Menu.RadioItem>
        ))}
      </Menu.RadioGroup>
    </Menu.Group>
  );
}
