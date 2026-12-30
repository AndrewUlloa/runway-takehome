import { expect, test } from "vitest";
import {
  contractOf,
  daysLate,
  EXAMPLES,
  type ExampleId,
  invoicesOf,
  RATE,
} from "./contract";

const dayOf = (time: number | null) =>
  time === null ? null : new Date(time).toLocaleDateString("en-US");

test("the days and figures in the design notes follow from the contract", () => {
  expect(contractOf("overdue").total).toBe(1_512_400);
  for (const id of ["overdue", "used75", "used90"] as const)
    expect(dayOf(contractOf(id).runsOut)).toBe("3/22/2027");
  expect(dayOf(contractOf("restored").runsOut)).toBe("3/23/2027");
  expect(contractOf("unused")).toMatchObject({
    runsOut: null,
    expected: 1_286_200,
  });
  expect(contractOf("over").extra).toBe(43_400);
  expect(contractOf("capped").total).toBe(2_000_000);
});

test("the invoice is late by the right number of days", () => {
  const late = (id: ExampleId) => daysLate(EXAMPLES[id]);
  expect(
    ["due", "overdue", "final", "suspended"].map((id) => late(id as ExampleId)),
  ).toEqual([-16, 12, 31, 42]);
});

test("extra invoices add up to the extra use", () => {
  const ended = contractOf("ended");
  const extra = invoicesOf(ended).filter(({ part }) => part === null);
  expect(extra.map(({ amount }) => amount)).toEqual([755.2, 1416, 441.6]);
  expect(extra.reduce((sum, { amount }) => sum + amount, 0)).toBeCloseTo(
    ended.extra * RATE,
  );
});
