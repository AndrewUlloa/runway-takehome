import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

const TICK_MS = 200;

/** The current time, updated while something on screen depends on it. */
export function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(timer);
  }, [active]);
  return now;
}

const subscribe = (listener: () => void) => {
  window.addEventListener("online", listener);
  window.addEventListener("offline", listener);
  return () => {
    window.removeEventListener("online", listener);
    window.removeEventListener("offline", listener);
  };
};

export const useOnline = () =>
  useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );

/** How long the demo takes to answer. */
const ANSWER_MS = 1000;

/** A request in the demo. It fails without a connection. `keepGoing` finishes
 * it when the person leaves early. Otherwise leaving cancels it. */
export function useRequest(keepGoing = false) {
  const [phase, setPhase] = useState<"idle" | "working" | "failed">("idle");
  const pending = useRef<{
    timer: ReturnType<typeof setTimeout>;
    finish: () => void;
  }>(undefined);

  const leave = useCallback(() => {
    const request = pending.current;
    pending.current = undefined;
    setPhase("idle");
    if (!request) return;
    clearTimeout(request.timer);
    if (keepGoing && navigator.onLine) request.finish();
  }, [keepGoing]);

  useEffect(() => {
    window.addEventListener("pagehide", leave);
    return () => {
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [leave]);

  const send = (finish: () => void) => {
    if (pending.current) return;
    setPhase("working");
    const timer = setTimeout(() => {
      pending.current = undefined;
      if (!navigator.onLine) {
        setPhase("failed");
        return;
      }
      setPhase("idle");
      finish();
    }, ANSWER_MS);
    pending.current = { timer, finish };
  };

  return {
    send,
    leave,
    working: phase === "working",
    failed: phase === "failed",
  };
}
