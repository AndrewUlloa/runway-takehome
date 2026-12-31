"use client";

import { useState } from "react";
import { cn } from "../../../lib/cn";
import styles from "./composer.module.css";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

const suggestionSets = [
  ["Carry the motion through", "Explore a new setting", "Build a short scene"],
  [
    "Match the light between shots",
    "Find a quieter ending",
    "Storyboard an opening",
  ],
  ["Follow the subject", "Make the cut feel seamless", "Try a wider view"],
] as const;
const prompts: Record<string, string> = {
  "Carry the motion through":
    "Carry the truck’s motion through the cut, keeping its direction and speed consistent.",
  "Explore a new setting":
    "Explore a forest setting for this scene, keeping the subject and camera movement.",
  "Build a short scene":
    "Build a short scene around a truck moving through an unexpected landscape.",
  "Match the light between shots":
    "Match the warm afternoon light across these shots.",
  "Find a quieter ending":
    "Find a quieter ending that holds on the landscape after the truck leaves.",
  "Storyboard an opening":
    "Storyboard an opening that introduces the landscape before revealing the truck.",
  "Follow the subject":
    "Follow the truck with a slow tracking shot, preserving its movement.",
  "Make the cut feel seamless":
    "Make this cut feel seamless by carrying the subject’s motion into the next shot.",
  "Try a wider view":
    "Try a wider view that shows more of the landscape around the truck.",
};

export function PromptSuggestions({
  hidden,
  onRefresh,
  onSelect,
}: {
  hidden: boolean;
  onRefresh: () => void;
  onSelect: (suggestion: string, prompt: string) => void;
}) {
  const [current, setCurrent] = useState(0);
  return (
    <fieldset
      aria-label="Prompt suggestions"
      className={styles.suggestions}
      hidden={hidden}
    >
      {suggestionSets[current].map((suggestion) => (
        <button
          className={cn(
            composerButton({ intent: "outline" }),
            "min-h-8 rounded-full px-3 font-normal",
          )}
          key={suggestion}
          onClick={() => onSelect(suggestion, prompts[suggestion])}
          type="button"
        >
          {suggestion}
        </button>
      ))}
      <button
        aria-label="Refresh prompt suggestions"
        className={composerButton({ icon: true })}
        onClick={() => {
          setCurrent((previous) => (previous + 1) % suggestionSets.length);
          onRefresh();
        }}
        title="Show other ideas"
        type="button"
      >
        <ComposerIcon name="refresh" />
      </button>
    </fieldset>
  );
}
