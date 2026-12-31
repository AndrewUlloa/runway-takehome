import type { ComponentProps } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface Props<Value extends string>
  extends Omit<ComponentProps<typeof SelectTrigger>, "onChange" | "value"> {
  options: readonly {
    value: Value;
    label: string;
    /** At the end of its row in the list. */
    detail?: string;
  }[];
  value: Value | "";
  onChange: (value: Value) => void;
  align?: "start" | "end";
  /** Shows while nothing is chosen. */
  placeholder?: string;
}

/** A Select for a short list of plain labels. */
export function OptionSelect<Value extends string>({
  options,
  value,
  onChange,
  align,
  placeholder,
  disabled,
  ...trigger
}: Props<Value>) {
  return (
    <Select
      disabled={disabled}
      items={options}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
      value={value || null}
    >
      <SelectTrigger {...trigger}>
        <SelectValue>
          {(chosen: Value | null) =>
            options.find((option) => option.value === chosen)?.label ?? (
              <span className="font-normal text-text-placeholder">
                {placeholder}
              </span>
            )
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent align={align}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.detail ? (
              <span className="flex justify-between gap-4">
                {option.label}
                <span className="text-secondary text-text-secondary">
                  {option.detail}
                </span>
              </span>
            ) : (
              option.label
            )}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
