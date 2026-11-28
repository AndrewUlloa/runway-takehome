"use client";

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../../components/ui/popover";
import { cn } from "../../../lib/cn";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

export function AddToPrompt({
  atLimit,
  onAttach,
  onSample,
  onRestoreRail,
}: {
  atLimit: boolean;
  onAttach: () => void;
  onSample: () => void;
  onRestoreRail?: () => void;
}) {
  const itemClass = cn(composerButton(), "justify-start text-ink");
  return (
    <Popover>
      <PopoverTrigger
        aria-label="Add to prompt"
        className={composerButton({ icon: true, intent: "outline" })}
        title="Add to prompt"
      >
        <ComposerIcon name="plus" />
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-1" side="top">
        <PopoverTitle className="px-3 py-1 font-medium">
          Add to prompt
        </PopoverTitle>
        <PopoverClose
          className={itemClass}
          disabled={atLimit}
          onClick={onAttach}
        >
          <ComposerIcon name="upload" /> Add image or video
        </PopoverClose>
        <PopoverClose
          className={itemClass}
          disabled={atLimit}
          onClick={onSample}
        >
          <ComposerIcon name="image" /> Use sample reference
        </PopoverClose>
        {onRestoreRail && (
          <PopoverClose className={itemClass} onClick={onRestoreRail}>
            <ComposerIcon name="plus" /> Show account invitation
          </PopoverClose>
        )}
        {atLimit && (
          <p className="px-3 text-xs text-muted">
            Remove a reference to add another.
          </p>
        )}
      </PopoverContent>
    </Popover>
  );
}
