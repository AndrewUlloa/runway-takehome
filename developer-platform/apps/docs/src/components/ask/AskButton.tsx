import { localized, useText } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { Tooltip } from "@repo/shared/ui/tooltip";
import { Sparkles } from "lucide-react";
import { useEffect } from "react";
import { matchesShortcut, useShortcutLabel } from "./shortcut";
import { toggle, useAsk } from "./store";

/** Opens and closes the panel. On phones it shows its icon only. */
export const AskButton = localized(function AskButton() {
  const { t } = useText();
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
        className="border-control-border-accessible"
        id="ask-button"
        onClick={toggle}
        size="header"
        variant="secondary"
      >
        <Sparkles aria-hidden size={16} strokeWidth={1.5} />
        <span className="max-md:hidden">{t("Ask AI")}</span>
      </Button>
    </Tooltip>
  );
});
