import { CodeBlock } from "@repo/shared/CodeBlock";
import { useText } from "@repo/shared/content/text";
import { Alert } from "@repo/shared/ui/alert";
import { type ReactNode, useRef, useState } from "react";

/** A new key, which is shown once. */
export function Secret({
  secret,
  title,
  onCopied,
  children,
}: {
  secret: string;
  title: string;
  onCopied: () => void;
  /** Under the key, until the browser blocks a copy. */
  children: ReactNode;
}) {
  const { t } = useText();
  const [blocked, setBlocked] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const copied = () => {
    setBlocked(false);
    onCopied();
  };
  const failed = () => {
    setBlocked(true);
    const code = panel.current?.querySelector("code");
    if (code) getSelection()?.selectAllChildren(code);
  };
  return (
    <>
      {blocked && (
        <Alert live title={t("Your browser blocked the copy")} tone="warning">
          {matchMedia("(pointer: coarse)").matches
            ? t(
                "The full key is selected below. Touch and hold it, then choose Copy.",
              )
            : t("The full key is selected below. Copy it from there.")}
        </Alert>
      )}
      {/* Copying the selected text by hand counts too. */}
      <div onCopy={copied} ref={panel}>
        <CodeBlock
          autofocusCopy
          code={secret}
          copyLabel={t("Copy key")}
          copyText={t("Copy key")}
          onCopied={copied}
          onFailed={failed}
          title={title}
          wrap
        />
      </div>
      <CodeBlock
        code={`RUNWAYML_API_SECRET=${secret.slice(0, 13)}…${secret.slice(-4)}`}
        copyLabel={t("Copy line")}
        copyText={t("Copy line")}
        copyValue={`RUNWAYML_API_SECRET=${secret}`}
        onCopied={copied}
        onFailed={failed}
        title={t("For your .env file")}
        wrap
      />
      {!blocked && children}
    </>
  );
}
