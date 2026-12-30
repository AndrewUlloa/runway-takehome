import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { Button } from "@repo/shared/ui/button";
import { Tooltip } from "@repo/shared/ui/tooltip";
import { Sparkles } from "lucide-react";
import { useEffect } from "react";
import { matchesShortcut, useShortcutLabel } from "./shortcut";
import { toggle, useAsk } from "./store";

/** Opens and closes the panel. It looks like the header's other
 * buttons, with a label only where they have one. */
export const AskButton = localized(function AskButton() {
  const { t, lang } = useText();
  // Translated headers are longer, so small laptops show the icon only too.
  const isLong = lang !== "en";
  const { column, sheet } = useAsk();
  const shortcut = useShortcutLabel();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!matchesShortcut(event) || event.defaultPrevented) return;
      event.preventDefault();
      toggle();
    };
    addEventListener("keydown", onKeyDown);
    return () => removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Tooltip shortcut={shortcut} text={t("Ask about this page")}>
      <Button
        aria-label={t("Ask AI")}
        aria-pressed={column || sheet}
        className={cn(
          isLong &&
            "max-[1199px]:size-8 max-[1199px]:min-h-8 max-[1199px]:px-0",
        )}
        id="ask-button"
        onClick={toggle}
        size="header"
      >
        <Sparkles aria-hidden size={16} strokeWidth={1.5} />
        <span className={cn("max-lg:hidden", isLong && "max-[1199px]:hidden")}>
          {t("Ask AI")}
        </span>
      </Button>
    </Tooltip>
  );
});
