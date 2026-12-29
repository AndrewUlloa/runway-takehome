import { setTheme, useTheme } from "../docs/theme";
import { OptionSelect } from "./OptionSelect";

const THEMES = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
] as const;

export function ThemeSelect() {
  return (
    <OptionSelect
      align="end"
      aria-label="Theme"
      onChange={setTheme}
      options={THEMES}
      value={useTheme()}
    />
  );
}
