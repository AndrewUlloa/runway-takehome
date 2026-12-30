import { useText } from "@repo/shared/content/text";
import { OptionSelect } from "@repo/shared/OptionSelect";
import { Field } from "@repo/shared/ui/field";

/** Shows a page on another day, or when something goes wrong. */
export function ExampleChooser<Id extends string>({
  options,
  value,
  onChange,
  hint,
}: {
  options: readonly { value: Id; label: string }[];
  value: Id;
  onChange: (id: Id) => void;
  hint: string;
}) {
  const { t } = useText();
  return (
    <section aria-label={t("Examples")} className="example-chooser">
      <Field hint={hint} id="example" label={t("Choose an example")}>
        <OptionSelect
          aria-describedby="example-hint"
          id="example"
          onChange={onChange}
          options={options}
          value={value}
          variant="field"
        />
      </Field>
    </section>
  );
}
