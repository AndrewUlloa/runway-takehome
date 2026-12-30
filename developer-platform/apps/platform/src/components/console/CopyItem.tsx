import {
  COPY_MOTION,
  CopyState,
  type CopyStatus,
} from "@repo/shared/CopyButton";
import { useText } from "@repo/shared/content/text";
import { DropdownMenuItem } from "@repo/shared/ui/dropdown-menu";
import { useEffect, useRef, useState } from "react";

/** A menu item that copies an ID. The menu stays open, so the item can say
 * whether it worked, as the copy buttons do. */
export function CopyItem({
  text,
  children,
  onSay,
}: {
  text: string;
  children: string;
  /** For the page's hidden message, which reads out what the item shows. */
  onSay: (message: string) => void;
}) {
  const { t } = useText();
  const [state, setState] = useState<CopyStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const words = {
    idle: children,
    copied: t("Copied"),
    failed: t("Couldn't copy"),
  };
  const show = (next: "copied" | "failed", duration: number) => {
    clearTimeout(timer.current);
    setState(next);
    onSay(words[next]);
    timer.current = setTimeout(() => setState("idle"), duration);
  };
  const copy = async () => {
    onSay("");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      show("failed", COPY_MOTION.failedFor);
      return;
    }
    show("copied", COPY_MOTION.copiedFor);
  };

  return (
    <DropdownMenuItem closeOnClick={false} label={children} onClick={copy}>
      <span className="relative grid justify-items-start [&>.copy-state]:gap-2">
        <CopyState state={state}>{words[state]}</CopyState>
        {/* The longest words set the width, so the menu stays still. */}
        {Object.values(words).map((word) => (
          <span aria-hidden className="invisible h-0 ps-6" key={word}>
            {word}
          </span>
        ))}
      </span>
    </DropdownMenuItem>
  );
}
