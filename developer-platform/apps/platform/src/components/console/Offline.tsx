import { useText } from "@repo/shared/content/text";
import { Alert } from "@repo/shared/ui/alert";
import { useEffect, useState } from "react";
import { useOnline } from "../playground/hooks";

/** Says when the connection drops, and when it returns. */
export function Offline({ children }: { children: string }) {
  const { t } = useText();
  const online = useOnline();
  const [dropped, setDropped] = useState(false);
  useEffect(() => {
    if (!online) setDropped(true);
  }, [online]);

  return (
    <>
      {!online && (
        <Alert live title={t("You're offline")} tone="warning">
          {children}
        </Alert>
      )}
      <p className="visually-hidden" role="status">
        {online && dropped ? t("You're back online.") : ""}
      </p>
    </>
  );
}
