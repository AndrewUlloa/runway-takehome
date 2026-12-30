// The sample payment. Nobody can enter a real card, and nothing is charged.

export const TAX_RATE = 0.08875;

export const CARDS = [
  { value: "4242", label: "Visa ending in 4242" },
  { value: "0002", label: "Visa ending in 0002 (gets declined)" },
];

/** What dollars cost with tax. */
export function withTax(amount: number) {
  const tax = Math.round(amount * TAX_RATE * 100) / 100;
  return { tax, total: amount + tax };
}
