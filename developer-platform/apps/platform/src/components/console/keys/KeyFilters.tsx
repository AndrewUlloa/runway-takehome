import { useText } from "@repo/shared/content/text";
import { type ApiKey, isUnusual } from "@repo/shared/sim/keys";
import { isTeam, keeperOf } from "@repo/shared/sim/organization";
import type { DemoState } from "@repo/shared/sim/store";
import { ALL, EnvironmentFilter, Filter } from "../Filter";
import { SearchFilter } from "../SearchFilter";
import { setQuery } from "../use-query";
import { KEY_STATUSES, type KeyStatus, statusName } from "./words";

/** Matches a name, or the part of a key that the list shows. */
export const matches = ({ name, last4 }: ApiKey, search: string) => {
  const wanted = search.trim().toLowerCase();
  return (
    name.toLowerCase().includes(wanted) || `key_…${last4}`.includes(wanted)
  );
};

export function KeyFilters({
  state,
  search,
  onSearch,
  status,
  person,
  found,
}: {
  state: DemoState;
  search: string;
  onSearch: (search: string) => void;
  status?: KeyStatus;
  person: string | null;
  /** How many keys are listed, in words. */
  found: string;
}) {
  const text = useText();
  const { t } = text;
  const people = new Set(state.keys.map((key) => keeperOf(state, key)));
  // A link can name someone without keys.
  if (person) people.add(person);
  // Unusual use is rare, so the filter has it only when there is some.
  const statuses = KEY_STATUSES.filter(
    (value) =>
      value !== "unusual" || status === value || state.keys.some(isUnusual),
  );
  return (
    <div className="key-filters">
      <fieldset className="filters">
        <legend className="visually-hidden">{t("Filters")}</legend>
        <SearchFilter
          id="search-keys"
          label={t("Search keys")}
          onChange={onSearch}
          value={search}
        />
        <span className="md:hidden">
          <EnvironmentFilter />
        </span>
        <Filter
          label={t("Status")}
          onChange={(next) => setQuery({ status: next === ALL ? null : next })}
          options={[
            { value: ALL as string, label: t("Any status") },
            ...statuses.map((value) => ({
              value,
              label: statusName(value, text),
            })),
          ]}
          value={status ?? ALL}
        />
        {isTeam(state) && (
          <Filter
            label={t("Belongs to")}
            onChange={(next) =>
              setQuery({ person: next === ALL ? null : next })
            }
            options={[
              { value: ALL, label: t("Belongs to anyone") },
              ...[...people].map((name) => ({ value: name, label: name })),
            ]}
            value={person ?? ALL}
          />
        )}
      </fieldset>
      <p className="max-md:hidden" role="status">
        {found}
      </p>
    </div>
  );
}
