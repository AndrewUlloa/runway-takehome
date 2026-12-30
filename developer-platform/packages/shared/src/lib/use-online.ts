import { createContext, useSyncExternalStore } from "react";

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

/** The page's message about the lost connection. Buttons that are off until it
 * returns are described by it. */
export const OFFLINE_ID = "offline-message";
/** The same message in an open dialog. */
export const DIALOG_OFFLINE_ID = "dialog-offline-message";
/** Whether the dialog around a button shows that message. */
export const OfflineDialog = createContext(false);
