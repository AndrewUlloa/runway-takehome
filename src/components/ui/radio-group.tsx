"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { cn } from "../../lib/cn";

export const RadioGroup = RadioGroupPrimitive;

export function RadioGroupItem({
  children,
  className,
  ...props
}: Omit<Radio.Root.Props, "className"> & { className?: string }) {
  return (
    <Radio.Root
      className={cn(
        "flex min-h-9 w-full items-center gap-2 rounded-control px-2 text-left text-sm hover:bg-hover data-checked:bg-active data-checked:text-accent",
        className,
      )}
      data-slot="radio-group-item"
      {...props}
    >
      <span
        aria-hidden="true"
        className="grid size-3.5 shrink-0 place-items-center rounded-full border border-current"
      >
        <Radio.Indicator className="size-1.5 rounded-full bg-current" />
      </span>
      {children}
    </Radio.Root>
  );
}
