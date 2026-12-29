import { Check, CircleAlert, Copy } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  text: string;
  /** Names what is copied, such as "Copy Python code". */
  label: string;
  onCopied?: () => void;
}

const ICONS = { idle: Copy, copied: Check, failed: CircleAlert };

export function CopyButton({ text, label, onCopied }: Props) {
  const [state, setState] = useState<keyof typeof ICONS>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 3000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
      onCopied?.();
    } catch {
      setState("failed");
    }
  };

  const Icon = ICONS[state];
  return (
    <>
      <button
        aria-label={label}
        className="button"
        data-icon-only
        onClick={copy}
        type="button"
      >
        <Icon aria-hidden size={16} strokeWidth={1.5} />
      </button>
      <span className="visually-hidden" role="status">
        {state === "copied" && "Copied"}
        {state === "failed" && "Couldn't copy. Select the text instead."}
      </span>
    </>
  );
}
