"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";

interface Props<Value extends string> {
  /** Names the group. Give the id of a visible heading. */
  labelledBy: string;
  /** Points to an error. */
  describedBy?: string;
  options: readonly { value: Value; label: string; hint?: string }[];
  /** Nothing is chosen while this is null. */
  value: Value | null;
  onChange: (value: Value) => void;
}

/** One choice, where each option needs a line of explanation. */
export function RadioCards<Value extends string>({
  labelledBy,
  describedBy,
  options,
  value,
  onChange,
}: Props<Value>) {
  return (
    <RadioGroup
      aria-describedby={describedBy}
      aria-invalid={describedBy ? true : undefined}
      aria-labelledby={labelledBy}
      className="grid gap-2"
      onValueChange={(next) => onChange(next as Value)}
      value={value}
    >
      {options.map(({ value, label, hint }) => (
        <Radio.Root
          className="flex cursor-pointer items-start gap-3 rounded-xl border border-control-border-accessible bg-control-bg p-3 text-start hover:bg-control-bg-hover data-checked:border-focus-solid forced-colors:data-checked:outline-2"
          key={value}
          value={value}
        >
          <span
            aria-hidden
            className="mt-0.5 flex size-[18px] flex-none items-center justify-center rounded-full border border-control-border-accessible in-data-checked:border-action-primary in-data-checked:bg-action-primary"
          >
            <Radio.Indicator className="size-1.5 rounded-full bg-text-on-accent" />
          </span>
          <span className="grid min-w-0">
            <span className="wrap-anywhere">{label}</span>
            {hint && (
              <span className="text-secondary text-text-secondary">{hint}</span>
            )}
          </span>
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
