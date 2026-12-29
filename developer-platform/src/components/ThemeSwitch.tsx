import { MonitorSmartphone, Moon, Sun } from "lucide-react";
import { setTheme, useTheme } from "../docs/theme";
import { say, type Words } from "../docs/words";

const CHOICES = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "Follow the device", Icon: MonitorSmartphone },
] as const;

/** The phone menu's theme control: three buttons in a pill. */
export function ThemeSwitch({ words }: { words?: Words }) {
  const theme = useTheme();
  return (
    <fieldset className="flex items-center rounded-full border border-border-strong p-0.5">
      <legend className="visually-hidden">{say(words, "Theme")}</legend>
      {CHOICES.map(({ value, label, Icon }) => (
        <button
          aria-label={say(words, label)}
          aria-pressed={theme === value}
          className="relative flex size-8 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors duration-(--duration-fast) after:absolute after:-inset-y-1.5 after:inset-x-0 hover:text-text-primary aria-pressed:bg-bg-elevated aria-pressed:text-text-primary aria-pressed:ring-1 aria-pressed:ring-text-primary forced-colors:aria-pressed:outline-2"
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
