import { useText, type Words } from "../docs/text";
import { setTheme, useTheme } from "../docs/theme";
import { OptionSelect } from "./OptionSelect";

const THEMES = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
] as const;

export function ThemeSelect({ words }: { words?: Words }) {
  const { t } = useText(words);
  return (
    <OptionSelect
      align="end"
      aria-label={t("Theme")}
      onChange={setTheme}
      options={THEMES.map(({ value, label }) => ({
        value,
        label: t(label),
      }))}
      value={useTheme()}
    />
  );
}
