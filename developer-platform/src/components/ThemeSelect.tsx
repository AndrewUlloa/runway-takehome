import { useEffect, useState } from "react";
import { OptionSelect } from "./OptionSelect";

const THEMES = [
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
  { value: "system", label: "System" },
] as const;
type Theme = (typeof THEMES)[number]["value"];

export function ThemeSelect() {
  const [theme, setTheme] = useState<Theme>("dark");

  // The saved theme is applied in the page head, before this runs.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme as Theme);
  }, []);

  return (
    <OptionSelect
      align="end"
      aria-label="Theme"
      onChange={(next) => {
        setTheme(next);
        document.documentElement.dataset.theme = next;
        try {
          localStorage.setItem("runway-dev-concept:theme", next);
        } catch {
          // The choice still applies to this page.
        }
      }}
      options={THEMES}
      value={theme}
    />
  );
}
