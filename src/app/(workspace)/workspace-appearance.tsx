"use client";

import type { ReactNode } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../components/ui/popover";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { type Theme, themeOptions } from "../theme";

export function AppearanceOptions({
  onChange,
  value,
}: {
  onChange: (value: Theme) => void;
  value: Theme;
}) {
  return (
    <RadioGroup
      aria-label="Appearance"
      className="grid gap-1"
      onValueChange={onChange}
      value={value}
    >
      {themeOptions.map((option) => (
        <RadioGroupItem key={option} value={option}>
          {option[0].toUpperCase() + option.slice(1)}
        </RadioGroupItem>
      ))}
    </RadioGroup>
  );
}

export function AppearancePopover({ children }: { children: ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger className="inline-flex h-9 shrink-0 items-center rounded-control border border-line px-2.5 text-xs font-medium hover:bg-hover">
        Appearance
      </PopoverTrigger>
      <PopoverContent align="end">
        <PopoverTitle className="mb-2 px-2 font-medium">
          Appearance
        </PopoverTitle>
        {children}
      </PopoverContent>
    </Popover>
  );
}
