"use client";

import { watchKeyboard } from "@repo/shared/lib/keyboard";
import { useEffect } from "react";

/** Next.js writes its viewport tag again on each new page. The browser follows
 * the last tag, so the one for Android goes back to the end. */
function keepAndroidViewportLast() {
  const tags = document.head.getElementsByTagName("meta");
  const ours = [...tags].find((tag) =>
    tag.content.includes("interactive-widget"),
  );
  if (!ours) return () => {};
  const observer = new MutationObserver(() => {
    const last = [...tags].filter((tag) => tag.name === "viewport").at(-1);
    if (last !== ours) document.head.append(ours);
  });
  observer.observe(document.head, { childList: true });
  return () => observer.disconnect();
}

/** Keeps fields and dialogs above a phone's on-screen keyboard. */
export function KeyboardBehavior() {
  useEffect(watchKeyboard, []);
  useEffect(keepAndroidViewportLast, []);
  return null;
}
