import { Alert } from "@repo/shared/ui/alert";
import { type RefObject, useEffect, useRef, useState } from "react";

const REQUEST_MS = 900;

/** Makes a change after a moment, or says that it didn't work. */
export function useSave() {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const failure = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (failed) failure.current?.focus();
  }, [failed]);

  const save = (change: () => void) => {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    setTimeout(() => {
      setBusy(false);
      if (navigator.onLine) change();
      else setFailed(true);
    }, REQUEST_MS);
  };
  return { busy, failed, failure, save, clear: () => setFailed(false) };
}

/** Takes focus, which reads it out. */
export const Failure = ({
  ref,
  title,
  children,
}: {
  ref: RefObject<HTMLDivElement | null>;
  title: string;
  children: string;
}) => (
  <div className="outline-none" ref={ref} tabIndex={-1}>
    <Alert title={title} tone="danger">
      {children}
    </Alert>
  </div>
);
