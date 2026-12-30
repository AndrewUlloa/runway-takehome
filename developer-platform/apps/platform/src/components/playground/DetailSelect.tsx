import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";

interface Option<Value extends string> {
  value: Value;
  label: string;
  /** Shown beside the label on the closed control. */
  detail: string;
  /** Shown in the list instead of `detail`. */
  itemDetail?: string;
}

interface Props<Value extends string> {
  id: string;
  options: readonly Option<Value>[];
  value: Value;
  disabled: boolean;
  onChange: (value: Value) => void;
}

/** A Select whose options carry a second, quieter fact. */
export function DetailSelect<Value extends string>({
  id,
  options,
  value,
  disabled,
  onChange,
}: Props<Value>) {
  const chosen = options.find((option) => option.value === value);
  return (
    <Select
      disabled={disabled}
      items={options}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
      value={value}
    >
      <SelectTrigger id={id} variant="field">
        <span className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3">
          <SelectValue />
          <span className="text-secondary text-text-secondary">
            {chosen?.detail}
          </span>
        </span>
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className="flex items-baseline justify-between gap-4">
              {option.label}
              <span className="text-secondary text-text-secondary">
                {option.itemDetail ?? option.detail}
              </span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
