import { useText } from "@repo/shared/content/text";
import { PLAYGROUND } from "@repo/shared/sim/console/ledger";
import type { ApiKey } from "@repo/shared/sim/keys";
import { currentProject } from "@repo/shared/sim/projects";
import { environmentsOf } from "@repo/shared/sim/settings";
import { useDemo } from "@repo/shared/sim/use-demo";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import { Combobox } from "@repo/shared/ui/combobox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { ChevronDown } from "lucide-react";
import { keyName } from "./use-console";
import { setQuery, useEnvironment } from "./use-query";

/** The value of a filter that lets everything through. */
export const ALL = "all";

interface Props<Value extends string> {
  /** Said before the value, such as "Model". */
  label: string;
  options: readonly { value: Value; label: string }[];
  value: Value;
  onChange: (value: Value) => void;
  disabled?: boolean;
  id?: string;
  /** Where it sits. */
  variant?: "filter" | "header";
}

export function Filter<Value extends string>({
  label,
  options,
  value,
  onChange,
  disabled,
  id,
  variant = "filter",
}: Props<Value>) {
  const shown = options.find((option) => option.value === value)?.label ?? "";
  return (
    <Select
      disabled={disabled}
      items={options}
      onValueChange={(next) => {
        if (next !== null) onChange(next);
      }}
      value={value}
    >
      <SelectTrigger
        aria-label={`${label}, ${shown}`}
        id={id}
        variant={variant}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent wide>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/** Keys can be many, so this one has a search field. */
export function KeyFilter({
  keys,
  playground,
  value,
  onChange,
  disabled,
}: {
  keys: readonly ApiKey[];
  /** Whether the playground has sent requests here. */
  playground: boolean;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const text = useText();
  const { t } = text;
  const options = [
    { value: ALL, label: t("All keys") },
    ...keys.map(({ id, name }) => ({ value: id, label: name })),
    ...(playground ? [{ value: PLAYGROUND, label: t("Playground") }] : []),
  ];
  const shown = value === ALL ? t("All keys") : keyName(value, keys, text);
  return (
    <Combobox
      disabled={disabled}
      empty={(query) => t("No keys match “{query}”.", { query })}
      heading={t("Key")}
      onChange={onChange}
      options={options}
      placeholder={t("Search keys")}
      trigger={{
        "aria-disabled": disabled || undefined,
        "aria-label": `${t("Key")}, ${shown}`,
        className: `${buttonVariants({ size: "page", variant: "secondary" })} max-w-60`,
        children: (
          <>
            <span className="truncate">{shown}</span>
            <ChevronDown
              aria-hidden
              className="flex-none"
              size={16}
              strokeWidth={1.5}
            />
          </>
        ),
      }}
      value={value}
    />
  );
}

/** In the header from tablets up, and with the page's own filters on phones. */
export function EnvironmentFilter({
  disabled,
  variant,
}: Pick<Props<string>, "disabled" | "variant">) {
  const { t } = useText();
  const environment = useEnvironment();
  const state = useDemo();
  return (
    <Filter
      disabled={disabled}
      label={t("Environment")}
      onChange={(next) => setQuery({ environment: next === ALL ? null : next })}
      options={[
        { value: ALL, label: t("All environments") },
        ...(state
          ? environmentsOf(state, currentProject(state).id, t)
              .reverse()
              .map(({ id, name }) => ({ value: id, label: name }))
          : []),
      ]}
      value={(state && environment) ?? ALL}
      variant={variant}
    />
  );
}
