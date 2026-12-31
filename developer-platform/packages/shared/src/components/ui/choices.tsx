import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { cva } from "class-variance-authority";
import { Check } from "lucide-react";
import { type ReactNode, useId } from "react";
import { Hint } from "./field";

const choiceVariants = cva(
  "relative inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-control-border-accessible bg-control-bg px-3 data-checked:font-medium data-disabled:cursor-not-allowed data-disabled:border-border-strong data-disabled:text-text-tertiary pointer-coarse:after:absolute pointer-coarse:after:-inset-y-0.5 pointer-coarse:after:inset-x-0 forced-colors:data-checked:outline-2",
  {
    variants: {
      plain: {
        true: "data-checked:border-text-primary data-checked:bg-bg-selected",
        false: "data-checked:border-focus-solid data-checked:bg-bg-info-subtle",
      },
    },
  },
);

interface Props<Value extends string> {
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
  hint?: ReactNode;
  /** Under the label. */
  note?: string;
  disabled?: boolean;
  /** Marks the choice in gray, like the buttons on a docs page. */
  plain?: boolean;
}

/** Radio buttons drawn as pills. The tick is a second cue beside the color. */
export function Choices<Value extends string>({
  label,
  options,
  value,
  onChange,
  hint,
  note,
  disabled,
  plain = false,
}: Props<Value>) {
  const id = useId();
  return (
    <div className="grid gap-1.5" data-slot="choices">
      <p className="font-medium" id={id}>
        {label}
      </p>
      {note && (
        <p className="-mt-1.5 text-secondary text-text-secondary">{note}</p>
      )}
      <RadioGroup
        aria-describedby={hint ? `${id}-hint` : undefined}
        aria-labelledby={id}
        className="flex flex-wrap gap-2"
        disabled={disabled}
        onValueChange={(next) => onChange(next as Value)}
        value={value}
      >
        {options.map((option) => (
          <Radio.Root
            className={choiceVariants({ plain })}
            key={option.value}
            value={option.value}
          >
            <Radio.Indicator className="flex">
              <Check aria-hidden size={16} strokeWidth={1.5} />
            </Radio.Indicator>
            {option.label}
          </Radio.Root>
        ))}
      </RadioGroup>
      {hint && <Hint id={`${id}-hint`}>{hint}</Hint>}
    </div>
  );
}
