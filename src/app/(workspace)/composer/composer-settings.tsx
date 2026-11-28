"use client";

import { ChevronDown } from "lucide-react";
import { useId } from "react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../../components/ui/popover";
import { RadioGroup, RadioGroupItem } from "../../../components/ui/radio-group";
import { cn } from "../../../lib/cn";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

function SettingOptions({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: readonly string[];
  selected: string;
  onChange: (value: string) => void;
}) {
  const labelId = useId();
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted" id={labelId}>
        {label}
      </p>
      <RadioGroup
        aria-labelledby={labelId}
        className="grid gap-0.5"
        onValueChange={onChange}
        value={selected}
      >
        {options.map((option) => (
          <RadioGroupItem
            className="cursor-pointer"
            key={option}
            value={option}
          >
            {option}
          </RadioGroupItem>
        ))}
      </RadioGroup>
    </div>
  );
}

export function ComposerSettings({
  mode,
  quality,
  onModeChange,
  onQualityChange,
}: {
  mode: string;
  quality: string;
  onModeChange: (mode: string) => void;
  onQualityChange: (quality: string) => void;
}) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Generation settings: ${mode}, ${quality}`}
        className={cn(
          composerButton(),
          "gap-1.5 px-2 data-popup-open:bg-active",
        )}
        title="Generation settings"
      >
        <ComposerIcon name="settings" />
        <span>
          {mode} <span className="text-muted">· {quality}</span>
        </span>
      </PopoverTrigger>
      <PopoverContent align="end" className="grid w-60 gap-3" side="top">
        <PopoverTitle className="font-medium">Generation settings</PopoverTitle>
        <SettingOptions
          label="Mode"
          onChange={onModeChange}
          options={["Ask", "Storyboard"]}
          selected={mode}
        />
        <SettingOptions
          label="Rendering preference"
          onChange={onQualityChange}
          options={["Quality", "Speed"]}
          selected={quality}
        />
        <PopoverClose className={composerButton({ intent: "quiet" })}>
          Done
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}

export function ComposerModel({
  model,
  onModelChange,
}: {
  model: string;
  onModelChange: (model: string) => void;
}) {
  return (
    <Popover>
      <PopoverTrigger
        aria-label={`Preview model: ${model}`}
        className={cn(
          composerButton(),
          "gap-1.5 px-2 data-popup-open:bg-active",
        )}
        title="Preview model"
      >
        {model}
        <ChevronDown aria-hidden="true" className="size-3" />
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3" side="top">
        <PopoverTitle className="font-medium">Preview model</PopoverTitle>
        <SettingOptions
          label="Simulated model"
          onChange={onModelChange}
          options={["Auto", "Image", "Video"]}
          selected={model}
        />
        <PopoverClose className={composerButton()}>Done</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
