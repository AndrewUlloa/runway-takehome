import {
  addDays,
  CONSOLE_MODELS,
  lastUpdate,
  PLAYGROUND,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import {
  daysIn,
  lastDays,
  midnightOf,
  type Range,
} from "@repo/shared/sim/console/usage";
import { type Project, projectsOf } from "@repo/shared/sim/projects";
import type { DemoState } from "@repo/shared/sim/store";
import { cell } from "../usage/csv";

/** What one row stands for. */
export type Grain = "day" | "hour" | "request";
export type Format = "csv" | "jsonl";

export const DATES = [
  "month",
  "last-month",
  "30",
  "3-months",
  "12-months",
] as const;
export type ExportDates = (typeof DATES)[number];

export interface Spec {
  range: Range;
  grain: Grain;
  /** A project, or "all". */
  project: string;
  format: Format;
}

export interface ExportFile extends Spec {
  id: string;
  status: "preparing" | "ready" | "failed" | "none" | "deleted";
  /** Made by the monthly export. */
  monthly?: boolean;
  madeAt: number;
  rows: number;
  bytes: number;
}

/** The most rows in one file. */
export const MAX_ROWS = 25_000;
export const KEEP_DAYS = 7;

/** The first day of a month, counted from this one. */
export const monthStart = (now: number, offset: number) => {
  const date = new Date(now);
  return new Date(date.getFullYear(), date.getMonth() + offset, 1).getTime();
};

const month = (now: number, offset: number): Range => ({
  from: monthStart(now, offset),
  to: Math.min(addDays(monthStart(now, offset + 1), -1), midnightOf(now)),
});

export function rangeFor(dates: ExportDates, now: number): Range {
  switch (dates) {
    case "month":
      return month(now, 0);
    case "last-month":
      return month(now, -1);
    case "30":
      return lastDays(30, now);
    case "3-months":
      return { from: monthStart(now, -2), to: midnightOf(now) };
    case "12-months":
      return { from: monthStart(now, -11), to: midnightOf(now) };
  }
}

/** A range that starts on the 1st, as one range for each month. */
export function monthsIn({ from, to }: Range): Range[] {
  const months: Range[] = [];
  for (let start = from; start <= to; start = monthStart(start, 1))
    months.push({
      from: start,
      to: Math.min(addDays(monthStart(start, 1), -1), to),
    });
  return months;
}

type Row = Record<string, string | number | null>;

const pad = (value: number) => String(value).padStart(2, "0");
const dayOf = (time: number) => {
  const date = new Date(time);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

/** The same charges as the Usage page: no refunds or trial runs, and nothing
 * newer than the last full hour. */
export function rowsOf(
  state: DemoState,
  projects: readonly Project[],
  { range, grain, project }: Pick<Spec, "range" | "grain" | "project">,
  now: number,
  /** What to call the playground, which has no key. */
  playground: string,
): Row[] {
  const end = Math.min(addDays(range.to, 1), lastUpdate(now));
  // The sample's history is counted back from when it was loaded, which can be
  // after an older file was made.
  const latest = Math.max(now, state.sample?.at ?? now);
  const days = daysIn({ from: range.from, to: midnightOf(latest) });
  const byId = new Map(state.keys.map((key) => [key.id, key]));
  const sums = new Map<string, Row & { requests: number; credits: number }>();
  const rows: Row[] = [];
  for (const { id, name } of projects) {
    if (project !== "all" && project !== id) continue;
    for (const request of requestsOf(state, id, now, days).reverse()) {
      const { sentAt, charged, trial, keyId } = request;
      if (trial || charged === 0 || sentAt < range.from || sentAt >= end)
        continue;
      const about = {
        project: name,
        key: keyId === PLAYGROUND ? playground : (byId.get(keyId)?.name ?? ""),
        environment: byId.get(keyId)?.environment ?? "",
        model: CONSOLE_MODELS[request.model].name,
      };
      if (grain === "request") {
        rows.push({
          sent_at: new Date(sentAt).toISOString(),
          request: request.id,
          ...about,
          seconds: request.seconds,
          tag: request.tag,
          credits: charged,
          usd: (charged / 100).toFixed(2),
        });
        continue;
      }
      const time =
        grain === "day"
          ? dayOf(sentAt)
          : `${dayOf(sentAt)} ${pad(new Date(sentAt).getHours())}:00`;
      const place = [time, id, keyId, request.model].join("\n");
      const sum = sums.get(place);
      if (sum) {
        sum.requests += 1;
        sum.credits += charged;
      } else
        sums.set(place, {
          [grain]: time,
          ...about,
          requests: 1,
          credits: charged,
        });
    }
  }
  if (grain === "request")
    return rows.sort((a, b) =>
      String(a.sent_at).localeCompare(String(b.sent_at)),
    );
  return [...sums.entries()]
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .map(([, row]) => ({ ...row, usd: (row.credits / 100).toFixed(2) }));
}

export function write(rows: readonly Row[], format: Format): string {
  if (format === "jsonl")
    return rows.map((row) => `${JSON.stringify(row)}\n`).join("");
  const [first] = rows;
  if (!first) return "";
  const lines = [
    Object.keys(first),
    ...rows.map((row) => Object.values(row).map((value) => value ?? "")),
  ];
  return `\ufeff${lines.map((line) => line.map(cell).join(",")).join("\n")}\n`;
}

export const nameOf = ({ range, grain, format }: Spec) =>
  `usage_by_${grain}_${dayOf(range.from)}_${dayOf(range.to)}.${format}`;

/** The projects that whoever is viewing can see. */
export const visible = (
  state: DemoState,
  allowed: readonly string[] | null,
): Project[] =>
  projectsOf(state).filter(
    ({ id }) => allowed === null || allowed.includes(id),
  );
