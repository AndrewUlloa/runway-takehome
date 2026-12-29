const number = new Intl.NumberFormat("en-US");

export const credits = (amount: number) =>
  `${number.format(amount)} ${amount === 1 ? "credit" : "credits"}`;

export const dollars = (amount: number) =>
  amount.toLocaleString("en-US", { style: "currency", currency: "USD" });

export const day = (
  time: number,
  options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  },
) => new Date(time).toLocaleDateString("en-US", options);
