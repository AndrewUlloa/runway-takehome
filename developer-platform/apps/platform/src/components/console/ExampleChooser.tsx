import { useText } from "@repo/shared/content/text";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { useEffect } from "react";
import { setQuery } from "./use-query";

/** Some pages take the chooser away with the example. What had the focus, the
 * chooser or a "Try again" button, goes with it, so the page's title gets it. */
function focusTitle(path: string) {
  const { pathname, search } = location;
  if (pathname !== path || new URLSearchParams(search).has("example")) return;
  if (document.activeElement && document.activeElement !== document.body)
    return;
  const title = document.querySelector("h1");
  if (!title) return;
  title.tabIndex = -1;
  title.focus();
}

/** Shows a page in another situation, at `?example=`. The first one has no
 * name in the address. */
export function ExampleChooser<Id extends string>({
  options,
  value,
  hint,
  also,
}: {
  options: readonly { value: Id; label: string }[];
  value: Id;
  hint: string;
  /** What else changes in the address. */
  also?: (next: Id) => Record<string, string> | undefined;
}) {
  const { t } = useText();
  useEffect(() => {
    const path = location.pathname;
    return () => {
      // The menu gives the focus back first.
      requestAnimationFrame(() => focusTitle(path));
    };
  }, []);
  return (
    <section aria-label={t("Examples")} className="example-chooser">
      <Field hint={hint} id="example" label={t("Choose an example")}>
        <Select
          items={options}
          onValueChange={(next) => {
            if (next)
              setQuery({
                example: next === options[0].value ? null : next,
                ...also?.(next),
              });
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
