import type { Text } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  lastUpdate,
  requestsOf,
} from "@repo/shared/sim/console/ledger";
import {
  daysIn,
  type Filters,
  matching,
  midnightOf,
  type Range,
} from "@repo/shared/sim/console/usage";
import { type Console, keyName } from "../use-console";

/** Quotes a cell. A name that starts like a formula gets a quote mark first, so
 * a spreadsheet doesn't run it. */
export const cell = (value: string | number) => {
  const text = String(value);
  const safe =
    typeof value === "string" && /^[=+\-@\t]/.test(text) ? `'${text}` : text;
  return /[",\n]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe;
};

const day = (time: number) => {
  const date = new Date(time);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

/** One row for each day, key, model and tag. It adds up to the page's total. */
export function usageCsv(
  { state, project, keys }: Console,
  range: Range,
  filters: Filters,
  now: number,
  text: Text,
) {
  const rows = new Map<
    string,
    { cells: string[]; requests: number; credits: number }
  >();
  const all = requestsOf(
    state,
    project.id,
    now,
    daysIn({ from: range.from, to: midnightOf(now) }),
  );
  for (const request of matching(all, filters, keys)) {
    const { sentAt, charged, trial, keyId, model, tag } = request;
    const date = midnightOf(sentAt);
    if (trial || charged === 0 || sentAt >= lastUpdate(now)) continue;
    if (date < range.from || date > range.to) continue;
    const cells = [
      day(sentAt),
      keyName(keyId, keys, text),
      keys.find((key) => key.id === keyId)?.environment ?? "",
      CONSOLE_MODELS[model].name,
      tag ?? "",
    ];
    const name = cells.join("\n");
    const row = rows.get(name) ?? { cells, requests: 0, credits: 0 };
    row.requests += 1;
    row.credits += charged;
    rows.set(name, row);
  }
  return [
    [
      "date",
      "key",
      "environment",
      "model",
      "tag",
      "requests",
      "credits",
      "usd",
    ],
    ...[...rows.values()]
      .sort((a, b) => a.cells.join().localeCompare(b.cells.join()))
      .map(({ cells, requests, credits }) => [
        ...cells,
        requests,
        credits,
        (credits / 100).toFixed(2),
      ]),
  ]
    .map((row) => row.map(cell).join(","))
    .join("\n");
}

/** Saves a file that was made on this page. Nothing is sent. */
export const download = (name: string, content: string) =>
  save(
    name,
    new Blob([`\ufeff${content}\n`], { type: "text/csv;charset=utf-8" }),
  );

export function save(name: string, file: Blob) {
  const url = URL.createObjectURL(file);
  const link = Object.assign(document.createElement("a"), {
    href: url,
    download: name,
  });
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
