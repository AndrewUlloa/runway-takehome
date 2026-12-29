import { useEffect, useState } from "react";
import { useOnline } from "../playground/hooks";
import { Alert } from "../ui/alert";

/** Says when the connection drops, and when it returns. */
export function Offline({ children }: { children: string }) {
  const online = useOnline();
  const [dropped, setDropped] = useState(false);
  useEffect(() => {
    if (!online) setDropped(true);
  }, [online]);

  return (
    <>
      {!online && (
        <Alert live title="You're offline" tone="warning">
          {children}
        </Alert>
      )}
      <p className="visually-hidden" role="status">
        {online && dropped ? "You're back online." : ""}
      </p>
    </>
  );
}
