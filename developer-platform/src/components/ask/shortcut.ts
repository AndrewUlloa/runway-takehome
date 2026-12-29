import { useSyncExternalStore } from "react";

// Ctrl+J opens the downloads list in most browsers, so only a Mac uses J.

const isMac = () => /mac|iphone|ipad/i.test(navigator.platform);

export const matchesShortcut = (event: KeyboardEvent) =>
  !(event.altKey || event.shiftKey || event.repeat) &&
  (isMac()
    ? event.metaKey && !event.ctrlKey && event.key.toLowerCase() === "j"
    : event.ctrlKey && !event.metaKey && event.key === ".");

const never = () => () => undefined;

export const useShortcutLabel = () =>
  useSyncExternalStore(
    never,
    () => (isMac() ? "⌘J" : "Ctrl+."),
    () => "",
  );
