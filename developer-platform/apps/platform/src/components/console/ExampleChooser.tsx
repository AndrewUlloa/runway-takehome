import { useText } from "@repo/shared/content/text";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { setQuery } from "./use-query";

/** Shows a page in another situation, at `?example=`. The first one has no
 * name in the address. */
export function ExampleChooser<Id extends string>({
  options,
  value,
  hint,
}: {
  options: readonly { value: Id; label: string }[];
  value: Id;
  hint: string;
}) {
  const { t } = useText();
  return (
    <section aria-label={t("Examples")} className="example-chooser">
      <Field hint={hint} id="example" label={t("Choose an example")}>
        <Select
          items={options}
          onValueChange={(next) => {
            if (next)
              setQuery({ example: next === options[0].value ? null : next });
          }}
          value={value}
        >
          <SelectTrigger
            aria-describedby="example-hint"
            id="example"
            variant="field"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </section>
  );
}
