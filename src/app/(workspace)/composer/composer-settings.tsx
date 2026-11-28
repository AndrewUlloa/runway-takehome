"use client";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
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
      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted" id={`${id}-mode-label`}>
          Mode
        </p>
        <RadioGroup
          aria-labelledby={`${id}-mode-label`}
          className="grid grid-cols-2 gap-1 rounded-control border border-line bg-panel p-1 text-ink"
          onValueChange={onModeChange}
          value={mode}
        >
          <RadioGroupItem className="cursor-pointer" value="Ask">
            Ask
          </RadioGroupItem>
          <RadioGroupItem className="cursor-pointer" value="Storyboard">
            Storyboard
          </RadioGroupItem>
        </RadioGroup>
      </div>
      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted" id={`${id}-quality-label`}>
          Rendering preference
        </p>
        <RadioGroup
          aria-labelledby={`${id}-quality-label`}
          className="grid grid-cols-2 gap-1 rounded-control border border-line bg-panel p-1 text-ink"
          onValueChange={onQualityChange}
          value={quality}
        >
          <RadioGroupItem className="cursor-pointer" value="Quality">
            Quality
          </RadioGroupItem>
          <RadioGroupItem className="cursor-pointer" value="Speed">
            Speed
          </RadioGroupItem>
        </RadioGroup>
      </div>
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
