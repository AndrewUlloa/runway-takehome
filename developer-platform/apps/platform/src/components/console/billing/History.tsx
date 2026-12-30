import { useText } from "@repo/shared/content/text";
import { taxOn } from "@repo/shared/sim/billing";
import type { DemoState } from "@repo/shared/sim/store";
import { type Payment, paymentsOf } from "@repo/shared/sim/tiers";
import { Badge } from "@repo/shared/ui/badge";
import { Button } from "@repo/shared/ui/button";
import { useState } from "react";

const SHORT_LIST = 8;

interface Row {
  at: number;
  what: string;
  amount: string;
  tone: "success" | "danger";
  status: string;
  payment?: Payment;
}

/** Every payment, failed try and return, newest first. */
export function History({
  state,
  online,
  onReceipt,
  onQuestion,
}: {
  state: DemoState;
  online: boolean;
  onReceipt: (payment: Payment, from: string) => void;
  /** Missing when the person's role can't ask. */
  onQuestion?: () => void;
}) {
  const { t, credits, dollars, day } = useText();
  const [whole, setWhole] = useState(false);
  const priceOf = (amount: number) =>
    dollars(amount / 100 + taxOn(amount / 100));
  const tries = ["", t("first try"), t("second try"), t("third try")];
  const { returned } = state.billing;

  const rows: Row[] = [
    ...paymentsOf(state).map((payment) => ({
      at: payment.at,
      what: payment.auto
        ? t("Autobilling, {credits}", { credits: credits(payment.credits) })
        : credits(payment.credits),
      amount: priceOf(payment.credits),
      tone: "success" as const,
      status: t("Paid"),
      payment,
    })),
    ...state.billing.tries.map(({ at, credits: amount, number }) => ({
      at,
      what: t("Autobilling, {try}", { try: tries[number] }),
      amount: priceOf(amount),
      tone: "danger" as const,
      status: t("Failed"),
    })),
    ...returned.map(({ at, credits: amount, request }) => ({
      at,
      what: t("Returned for request {id}", { id: request }),
      amount: credits(amount),
      tone: "success" as const,
      status: t("Returned"),
    })),
  ].sort((a, b) => b.at - a.at);
  const shown = whole ? rows : rows.slice(0, SHORT_LIST);

  const receipt = ({ payment, at }: Row, where: string) => {
    const id = `receipt-${where}-${at}`;
    return (
      payment && (
        <button
          aria-label={t("Receipt for {date}", { date: day(at, true) })}
          className="receipt-link"
          id={id}
          onClick={() => onReceipt(payment, id)}
          type="button"
        >
          {t("Receipt")}
        </button>
      )
    );
  };
  const badge = ({ tone, status }: Row) => (
    <Badge plain tone={tone}>
      {status}
    </Badge>
  );

  return (
    <section aria-labelledby="history" className="console-section">
      <div className="report-head">
        <h2 id="history">{t("History")}</h2>
        {rows.length > 0 && onQuestion && (
          <Button
            blocked={!online}
            id="question"
            onClick={onQuestion}
            size="page"
            variant="secondary"
          >
            {t("Question a charge")}
          </Button>
        )}
      </div>
      {rows.length === 0 ? (
        <p className="text-text-secondary">
          {t("No payments yet.")} {t("Each one shows up here right away.")}
        </p>
      ) : (
        <div>
          <table className="figures max-md:hidden" data-kind="payments">
            <caption className="visually-hidden">{t("History")}</caption>
            <thead className="visually-hidden">
              <tr>
                <th scope="col">{t("Date")}</th>
                <th scope="col">{t("Payment")}</th>
                <th scope="col">{t("Status")}</th>
                <th scope="col">{t("Amount")}</th>
                <th scope="col">{t("Receipt")}</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((row) => (
                <tr key={`${row.what}${row.at}`}>
                  <td>{day(row.at)}</td>
                  <th scope="row">{row.what}</th>
                  <td>{badge(row)}</td>
                  <td data-number>{row.amount}</td>
                  <td>{receipt(row, "table")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="payment-list md:hidden">
            {shown.map((row) => (
              <li key={`${row.what}${row.at}`}>
                <p className="font-medium">{row.what}</p>
                <p>{row.amount}</p>
                <p className="payment-date">
                  {day(row.at)}
                  {badge(row)}
                </p>
                {receipt(row, "list")}
              </li>
            ))}
          </ul>
        </div>
      )}
      {!whole && rows.length > SHORT_LIST && (
        <Button
          className="justify-self-start max-md:w-full"
          onClick={() => setWhole(true)}
          size="page"
          variant="secondary"
        >
          {t("Show all {count}", { count: String(rows.length) })}
        </Button>
      )}
      {returned.map(({ request, credits: amount }) => (
        <p className="row-body" key={request}>
          {t(
            "Request {id} failed on our side, so its {credits} went back to your balance, not to your card.",
            { id: request, credits: credits(amount) },
          )}
        </p>
      ))}
    </section>
  );
}
