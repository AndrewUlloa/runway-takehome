"use client";

import { type ReactNode, useContext } from "react";
import { NewChatContext } from "./new-chat";

export function DraftComposer({ children }: { children: ReactNode }) {
  const { draft, focusPrompt } = useContext(NewChatContext);

  return (
    <div
      key={draft}
      ref={(container) => {
        const prompt = container?.querySelector<HTMLTextAreaElement>(
          "#cutroom-composer-prompt",
        );
        if (prompt) {
          focusPrompt(prompt);
        }
      }}
    >
      {children}
    </div>
  );
}
