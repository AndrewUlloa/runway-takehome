"use client";

import { type RefObject, useEffect, useRef } from "react";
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
  firstOptionRef,
  open,
  onAttach,
  onOpenChange,
  onSample,
  onRestoreRail,
  shortcutFocus,
}: {
  atLimit: boolean;
  firstOptionRef: RefObject<HTMLButtonElement | null>;
  open: boolean;
  onAttach: () => void;
  onOpenChange: (open: boolean) => void;
  onSample: () => void;
  onRestoreRail?: () => void;
  shortcutFocus?: RefObject<HTMLTextAreaElement | null>;
}) {
  const itemClass = cn(composerButton(), "justify-start text-ink");
  const restoreShortcutFocus = useRef(true);
  useEffect(() => {
    if (open) restoreShortcutFocus.current = true;
  }, [open]);
  return (
    <Popover
      onOpenChange={(next, { reason }) => {
        if (!next) {
          restoreShortcutFocus.current =
            reason !== "outside-press" &&
            reason !== "focus-out" &&
            reason !== "trigger-press";
        }
        onOpenChange(next);
      }}
      open={open}
    >
      <PopoverTrigger
        aria-label="Add to prompt"
        className={composerButton({ icon: true, intent: "outline" })}
        title="Add to prompt"
      >
        <ComposerIcon name="plus" />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="grid gap-1"
        finalFocus={
          shortcutFocus &&
          (() => (restoreShortcutFocus.current ? shortcutFocus.current : false))
        }
        initialFocus={shortcutFocus ? false : undefined}
        side="top"
      >
        <PopoverTitle className="px-3 py-1 font-medium">
          Add to prompt
        </PopoverTitle>
        <PopoverClose
          className={itemClass}
          disabled={atLimit}
          onClick={onAttach}
          ref={firstOptionRef}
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
