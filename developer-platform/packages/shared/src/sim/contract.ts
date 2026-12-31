// An example organization that pays by contract. Each example has its own day,
// and nothing here is saved.

import { DAY_MS } from "./keys";

export const COMMITMENT = 2_000_000;
/** Dollars for one credit under the contract. */
export const RATE = 0.008;
export const INVOICE = "INV-2041";
export const INVOICE_AMOUNT = 4000;

const on = (year: number, month: number, date: number) =>
  new Date(year, month - 1, date).getTime();

export const INVOICE_DUE = on(2026, 12, 17);
/** Unpaid after this, access can be suspended with 10 days' notice. */
export const SUSPEND_FROM = on(2027, 1, 16);
export const ACCESS_STOPS = on(2027, 1, 28);
export const YEAR_STARTS = on(2026, 5, 17);
export const YEAR_ENDS = on(2027, 5, 16);
export const RENEWS = on(2027, 5, 17);
export const NOTICE_BY = on(2027, 3, 17);

export const CONTRACT_PROJECTS = [
  "Storyboard app",
  "Catalog tests",
  "Internal tools",
] as const;

interface Example {
  day: number;
  /** Credits used by each project so far. They add up to the total. */
  used: readonly [number, number, number];
  perDay: number;
  invoice: "open" | "paid";
}

const example = (
  day: number,
  used: Example["used"],
  invoice: Example["invoice"] = "paid",
  perDay = 5900,
): Example => ({ day, used, invoice, perDay });

export const EXAMPLES = {
  contract: example(on(2026, 12, 29), [1_094_300, 312_700, 105_400]),
  due: example(on(2026, 12, 1), [974_800, 278_500, 93_900], "open"),
  overdue: example(on(2026, 12, 29), [1_094_300, 312_700, 105_400], "open"),
  final: example(on(2027, 1, 17), [1_175_400, 335_900, 113_200], "open"),
  suspended: example(on(2027, 1, 28), [1_222_300, 349_400, 117_700], "open"),
  restored: example(on(2027, 1, 29), [1_222_300, 349_400, 117_700]),
  used75: example(on(2026, 12, 27), [1_085_800, 310_200, 104_600]),
  used90: example(on(2027, 2, 16), [1_303_500, 372_500, 125_500]),
  unused: example(on(2026, 12, 29), [581_200, 166_100, 55_900], "paid", 3500),
  capped: example(on(2027, 3, 22), [1_447_100, 413_500, 139_400]),
  over: example(on(2027, 3, 29), [1_478_500, 422_500, 142_400]),
  notice: example(on(2027, 3, 10), [1_397_400, 399_300, 134_600]),
  ending: example(on(2027, 3, 12), [1_405_900, 401_800, 135_400]),
  renewing: example(on(2027, 3, 18), [1_431_600, 409_000, 137_900]),
  ended: example(on(2027, 5, 17), [1_683_400, 481_000, 162_200]),
} as const satisfies Record<string, Example>;
export type ExampleId = keyof typeof EXAMPLES;

export const isExample = (id: string | null): id is ExampleId =>
  id !== null && Object.hasOwn(EXAMPLES, id);

export interface Contract extends Example {
  total: number;
  /** Credits past the commitment. */
  extra: number;
  /** When the commitment is used up at this pace, or null if the year ends
   * first. */
  runsOut: number | null;
  /** What the year's total will be at this pace. */
  expected: number;
}

const days = (from: number, to: number) => Math.round((to - from) / DAY_MS);

export function contractOf(id: ExampleId): Contract {
  const found: Example = EXAMPLES[id];
  const { day, used, perDay } = found;
  const total = used.reduce((sum, amount) => sum + amount, 0);
  const left = COMMITMENT - total;
  const date = new Date(day);
  date.setDate(date.getDate() + Math.ceil(left / perDay));
  return {
    ...found,
    total,
    extra: Math.max(0, -left),
    runsOut: left > 0 && date.getTime() <= YEAR_ENDS ? date.getTime() : null,
    expected: total + perDay * days(day, YEAR_ENDS),
  };
}

/** Days past the due date, or before it when negative. */
export const daysLate = ({ day }: Pick<Example, "day">) =>
  days(INVOICE_DUE, day);

export interface InvoiceRow {
  id: string;
  date: number;
  /** Which part of the contract, or the month of extra use. */
  part: number | null;
  extraIn: number | null;
  amount: number;
  /** When it has to be paid, or null once it is. */
  due: number | null;
}

/** Newest first. */
export function invoicesOf({ day, invoice, extra }: Contract): InvoiceRow[] {
  const part = (id: string, date: number, number: number): InvoiceRow => ({
    id,
    date,
    part: number,
    extraIn: null,
    amount: INVOICE_AMOUNT,
    due: null,
  });
  // Extra use is invoiced the month after. The rest came after the year ended.
  const extras: InvoiceRow[] =
    day > YEAR_ENDS
      ? [
          {
            id: "INV-2467",
            date: day,
            month: 5,
            credits: extra - 232_200,
            due: on(2027, 6, 16),
          },
          {
            id: "INV-2431",
            date: on(2027, 5, 1),
            month: 4,
            credits: 177_000,
            due: on(2027, 5, 31),
          },
          {
            id: "INV-2344",
            date: on(2027, 4, 1),
            month: 3,
            credits: 55_200,
            due: null,
          },
        ].map(({ id, date, month, credits, due }) => ({
          id,
          date,
          part: null,
          extraIn: on(2027, month, 1),
          amount: Math.round(credits * RATE * 100) / 100,
          due,
        }))
      : [];
  return [
    ...extras,
    part("INV-2188", on(2027, 2, 17), 4),
    {
      ...part(INVOICE, on(2026, 11, 17), 3),
      due: invoice === "open" ? INVOICE_DUE : null,
    },
    part("INV-1876", on(2026, 8, 17), 2),
    part("INV-1702", YEAR_STARTS, 1),
  ].filter(({ date }) => date <= day);
}
