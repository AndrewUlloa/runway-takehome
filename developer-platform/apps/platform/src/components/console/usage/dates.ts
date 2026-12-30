import type { Text } from "@repo/shared/content/text";
import { addDays } from "@repo/shared/sim/console/ledger";
import {
  lastDays,
  midnightOf,
  type Range,
} from "@repo/shared/sim/console/usage";

export const PRESETS = ["today", "7", "30", "month", "last-month"] as const;
export type Preset = (typeof PRESETS)[number];
export const DEFAULT_DATES: Preset = "30";

/** A preset, or two days such as 2026-12-01_2026-12-15. */
export type Dates = { preset: Preset } | { preset: null; range: Range };

const iso = (time: number) => {
  const date = new Date(time);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

export const writeDates = ({ from, to }: Range) => `${iso(from)}_${iso(to)}`;

/** Reads the address. Anything that isn't a real range falls back to the last
 * 30 days. */
export function readDates(value: string | null, now: number): Dates {
  const preset = PRESETS.find((name) => name === value);
  if (preset) return { preset };
  const [from, to] = (value ?? "")
    .split("_")
    .map((day) =>
      /^\d{4}-\d\d-\d\d$/.test(day) ? +new Date(`${day}T00:00`) : 0,
    );
  return from && to && from <= to && to <= now
    ? { preset: null, range: { from, to } }
    : { preset: DEFAULT_DATES };
}

export function rangeOf(dates: Dates, now: number): Range {
  const date = new Date(now);
  const month = (offset: number) =>
    new Date(date.getFullYear(), date.getMonth() + offset, 1).getTime();
  switch (dates.preset) {
    case null:
      return dates.range;
    case "today":
      return lastDays(1, now);
    case "month":
      return { from: month(0), to: midnightOf(now) };
    case "last-month":
      return { from: month(-1), to: addDays(month(0), -1) };
    default:
      return lastDays(Number(dates.preset), now);
  }
}

/** The filter's label, the total's label, and the words inside a sentence. */
export function namesOf(dates: Dates, { t, day }: Text) {
  switch (dates.preset) {
    case null: {
      const values = { from: day(dates.range.from), to: day(dates.range.to) };
      const name = t("{from} to {to}", values);
      return {
        label: name,
        total: t("Credits, {from} to {to}", values),
        inline: name,
      };
    }
    case "today":
      return {
        label: t("Today"),
        total: t("Credits today"),
        inline: t("today"),
      };
    case "7":
      return {
        label: t("Last 7 days"),
        total: t("Credits, last 7 days"),
        inline: t("last 7 days"),
      };
    case "30":
      return {
        label: t("Last 30 days"),
        total: t("Credits, last 30 days"),
        inline: t("last 30 days"),
      };
    case "month":
      return {
        label: t("This month"),
        total: t("Credits this month"),
        inline: t("this month"),
      };
    case "last-month":
      return {
        label: t("Last month"),
        total: t("Credits last month"),
        inline: t("last month"),
      };
  }
}
