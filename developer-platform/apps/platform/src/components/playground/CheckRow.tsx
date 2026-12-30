"use client";

import { Checkbox } from "@repo/shared/ui/checkbox";
import { useId } from "react";

interface Props {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** A tick box in a row that can be pressed anywhere. */
export function CheckRow({ label, checked, onChange }: Props) {
  const id = useId();
  return (
    <div className="flex gap-2 rounded-xl bg-bg-inset p-3">
      <Checkbox
        aria-labelledby={`${id}-label`}
        checked={checked}
        id={id}
        onCheckedChange={onChange}
      />
      <label className="flex-1 cursor-pointer" htmlFor={id} id={`${id}-label`}>
        {label}
      </label>
    </div>
  );
}
