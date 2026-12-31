import { useText } from "@repo/shared/content/text";
import { DAY_MS } from "@repo/shared/sim/keys";
import {
  type AuditEvent,
  addressOf,
  KINDS,
  kindOf,
} from "@repo/shared/sim/organization";
import { Button } from "@repo/shared/ui/button";
import { Field } from "@repo/shared/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/shared/ui/select";
import { ChevronLeft, Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "../../playground/hooks";
import { ALL } from "../Filter";
import { Message } from "../Message";
import { Offline } from "../Offline";
import { download } from "../usage/csv";
import { setQuery, useQuery } from "../use-query";
import { AuditTable } from "./AuditTable";
import { changeText, kindName } from "./words";

const RUNWAY = "runway";
const DAYS = ["7", "30", "90"] as const;
const DEFAULT_DAYS = "30";

const cell = (value: string) => `"${value.replaceAll('"', '""')}"`;

/** `?log`, with its filters in the address too. */
export function AuditLog({
  events,
  now,
  organization,
}: {
  events: readonly AuditEvent[];
  now: number;
  organization: string;
}) {
  const text = useText();
  const { t, count, timeZone } = text;
  const query = useQuery();
  const online = useOnline();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), []);

  const names = [...new Set(events.flatMap(({ who }) => who ?? []))].sort();
  const people = [
    { value: ALL, label: t("Everyone") },
    ...names.map((name) => ({ value: name, label: name })),
    { value: RUNWAY, label: "Runway" },
  ];
  const kinds = [
    { value: ALL as string, label: t("All changes") },
    ...KINDS.map((kind) => ({ value: kind, label: kindName(kind, text) })),
  ];
  const dates = DAYS.map((days) => ({
    value: days as string,
    label: t("Last {count} days", { count: days }),
  }));
  const valid = (
    options: readonly { value: string }[],
    value: string | null,
    fallback: string,
  ) => options.find((one) => one.value === value)?.value ?? fallback;
  const person = valid(people, query.get("person"), ALL);
  const kind = valid(kinds, query.get("kind"), ALL);
  const days = valid(dates, query.get("days"), DEFAULT_DAYS);

  const shown = events.filter(
    (event) =>
      event.at >= now - Number(days) * DAY_MS &&
      (person === ALL || (event.who ?? RUNWAY) === person) &&
      (kind === ALL || kindOf(event) === kind),
  );
  // Read out after a change of filter, not when the page opens.
  const [changed, setChanged] = useState(false);
  const change = (name: string, value: string | null) => {
    setChanged(true);
    setQuery({ [name]: value });
  };
  const filter = (
    name: string,
    label: string,
    options: readonly { value: string; label: string }[],
    value: string,
    fallback: string,
  ) => (
    <Field id={`audit-${name}`} label={label}>
      <Select
        disabled={!online}
        items={options}
        onValueChange={(next) => {
          if (next !== null) change(name, next === fallback ? null : next);
        }}
        value={value}
      >
        <SelectTrigger id={`audit-${name}`} variant="field">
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
  );

  return (
    <>
      <Offline>
        {t("You can filter the log when you're connected again.")}
      </Offline>
      <div className="grid gap-1">
        <button
          className="back"
          onClick={() =>
            setQuery({ log: null, person: null, kind: null, days: null }, true)
          }
          type="button"
        >
          <ChevronLeft aria-hidden size={16} strokeWidth={1.5} />
          {t("Security")}
        </button>
        <div className="console-head">
          <div>
            <h1 className="outline-none" ref={title} tabIndex={-1}>
              {t("Audit log")}
            </h1>
            <p>
              {t("Who changed what in {organization}.", {
                organization,
              })}{" "}
              {t("Times are in {zone}.", { zone: timeZone() })}
            </p>
          </div>
          <Button
            blocked={!online || shown.length === 0}
            className="max-md:w-full"
            onClick={() =>
              download(
                "runway-audit-log.csv",
                [
                  ["time", "who", "change", "from"],
                  ...shown.map((event) => [
                    new Date(event.at).toISOString(),
                    event.who ?? "Runway",
                    changeText(event, text),
                    addressOf(event) ?? "",
                  ]),
                ]
                  .map((row) => row.map(cell).join(","))
                  .join("\n"),
              )
            }
            size="page"
            variant="secondary"
          >
            <Download aria-hidden size={16} strokeWidth={1.5} />
            {t("Download CSV")}
          </Button>
        </div>
      </div>
      <div className="console-stack">
        <fieldset className="audit-filters">
          <legend className="visually-hidden">{t("Filters")}</legend>
          {filter("person", t("Person"), people, person, ALL)}
          {filter("kind", t("Kind"), kinds, kind, ALL)}
          {filter("days", t("Dates"), dates, days, DEFAULT_DAYS)}
        </fieldset>
        <p className="visually-hidden" role="status">
          {changed &&
            (shown.length === 0
              ? t("No changes match")
              : count(
                  shown.length,
                  "{count} change matches",
                  "{count} changes match",
                ))}
        </p>
        {shown.length === 0 ? (
          <Message
            actions={
              <Button
                blocked={!online}
                onClick={() => {
                  setQuery({ person: null, kind: null, days: null });
                  document.getElementById("audit-person")?.focus();
                }}
                size="lg"
                variant="secondary"
              >
                {t("Clear filters")}
              </Button>
            }
            title={t("No changes match")}
          >
            {t("Choose more dates or another kind of change.")}
          </Message>
        ) : (
          <AuditTable events={shown} />
        )}
      </div>
    </>
  );
}
