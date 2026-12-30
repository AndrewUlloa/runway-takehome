import { useEffect, useRef, useState } from "react";

const REQUEST_MS = 900;
/** Stands in for the 30 seconds that a real page waits. */
const SILENCE_MS = 3000;

export type Problem = "failed" | "unknown";

/** Makes a change after a moment. In an example, the first try can fail or get
 * no answer. */
export function useAnswer(first?: Problem) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const failure = useRef<HTMLDivElement>(null);
  const left = useRef(first);
  useEffect(() => {
    if (problem) failure.current?.focus();
  }, [problem]);

  /** `lost` runs when the change was made but no answer came back. */
  const send = (change: () => void, lost?: () => void) => {
    if (busy) return;
    const next = left.current;
    left.current = undefined;
    setBusy(true);
    setProblem(null);
    setTimeout(
      () => {
        setBusy(false);
        const wrong = navigator.onLine ? next : "failed";
        if (!wrong) return change();
        if (wrong === "unknown") lost?.();
        setProblem(wrong);
      },
      next === "unknown" ? SILENCE_MS : REQUEST_MS,
    );
  };
  return { busy, problem, failure, send, clear: () => setProblem(null) };
}
