"use client";
import { cn } from "../../../lib/cn";
import { composerButton } from "./variants";

export function ComposerSettings({
  id,
  mode,
  quality,
  onModeChange,
  onQualityChange,
  onDone,
}: {
  id: string;
  mode: string;
  quality: string;
  onModeChange: (mode: string) => void;
  onQualityChange: (quality: string) => void;
  onDone: () => void;
}) {
  return (
    <section
      aria-label="Composer settings"
      className="mt-3 grid gap-3 rounded-control border border-line bg-canvas p-3 sm:grid-cols-2"
      id={id}
    >
      <label className="grid gap-1 text-xs text-muted">
        Mode
        <select
          className="min-h-9 rounded-control border border-line bg-panel px-2 text-sm text-ink"
          onChange={(event) => onModeChange(event.currentTarget.value)}
          value={mode}
        >
          <option>Ask</option>
          <option>Storyboard</option>
        </select>
      </label>
      <label className="grid gap-1 text-xs text-muted">
        Rendering preference
        <select
          className="min-h-9 rounded-control border border-line bg-panel px-2 text-sm text-ink"
          onChange={(event) => onQualityChange(event.currentTarget.value)}
          value={quality}
        >
          <option>Quality</option>
          <option>Speed</option>
        </select>
      </label>
      <p className="text-xs text-muted sm:col-span-2">
        Preview settings for this local demo.
      </p>
      <button
        className={cn(composerButton(), "justify-self-start")}
        onClick={onDone}
        type="button"
      >
        Done
      </button>
    </section>
  );
}
