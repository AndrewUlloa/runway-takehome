"use client";

import { createContext } from "react";

export const NewChatContext = createContext<{
  draft: number;
  focusPrompt: (prompt: HTMLTextAreaElement) => void;
}>({
  draft: 0,
  focusPrompt: () => {},
});
