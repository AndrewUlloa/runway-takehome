import { setTheme, useTheme } from "../docs/theme";
import { say, type Words } from "../docs/words";
import { OptionSelect } from "./OptionSelect";

const THEMES = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
] as const;

export function ThemeSelect({ words }: { words?: Words }) {
  return (
    <OptionSelect
      align="end"
      aria-label={say(words, "Theme")}
      onChange={setTheme}
      options={THEMES.map(({ value, label }) => ({
        value,
        label: say(words, label),
      }))}
      value={useTheme()}
    />
  );
}
