import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import {
  ACCESS_STOPS,
  COMMITMENT,
  type Contract,
  daysLate,
  type ExampleId,
  INVOICE,
  INVOICE_AMOUNT,
  INVOICE_DUE,
  NOTICE_BY,
  RATE,
  RENEWS,
  SUSPEND_FROM,
  YEAR_ENDS,
} from "@repo/shared/sim/contract";
import { Button, ButtonLink } from "@repo/shared/ui/button";
import type { ReactNode, Ref } from "react";
import { Notice } from "../Notice";
import type { Changes, ContractStep } from "./ContractDialog";

/** The one message that matters most on this day. */
export function ContractNotice({
  id,
  contract,
  changes,
  online,
  show,
  onDismiss,
  allowed,
  ref,
}: {
  id: ExampleId;
  contract: Contract;
  changes: Changes;
  online: boolean;
  show: (from: string, step: ContractStep) => void;
  onDismiss: () => void;
  /** Their role can pay, dispute and change the cap. */
  allowed: boolean;
  ref: Ref<HTMLElement>;
}) {
  const { t, to, count, dollars, day, monthDay, number, percent } = useText();
  const { total, runsOut, perDay, expected, extra, invoice } = contract;
  const { cap, contact, paid, dispute, noticeSent } = changes;
  const price = dollars(RATE, 3);

  const button = (step: ContractStep, label: string, second?: boolean) =>
    allowed && (
      <Button
        blocked={!online}
        id={`notice-${step}`}
        onClick={() => show(`notice-${step}`, step)}
        size="page"
        variant={second ? "ghost" : "secondary"}
      >
        {label}
      </Button>
    );
  const talk = (label: string, second?: boolean) => (
    <ButtonLink
      href={to(ROUTES.help)}
      size="page"
      variant={second ? "ghost" : "secondary"}
    >
      {label}
    </ButtonLink>
  );
  const notice = (
    tone: "info" | "success" | "warning" | "danger",
    title: string,
    body: string,
    ...actions: ReactNode[]
  ) => (
    <Notice
      action={
        actions.some(Boolean) && <div className="notice-actions">{actions}</div>
      }
      key={title}
      ref={ref}
      title={title}
      tone={tone}
    >
      {body}
    </Notice>
  );

  // Other roles don't see invoices, only what happens to the API.
  if (invoice === "open" && !allowed)
    return id === "suspended"
      ? notice(
          "danger",
          t("API access is off"),
          t("Your keys, settings and files are still here."),
        )
      : id === "final"
        ? notice(
            "danger",
            t("API access stops on {date}", { date: monthDay(ACCESS_STOPS) }),
            t("Requests still work."),
          )
        : null;
  if (invoice === "open") {
    const late = daysLate(contract);
    const suspended = id === "suspended";
    if (paid !== null)
      return notice(
        "info",
        t("Your payment for {id} is on its way", { id: INVOICE }),
        `${t("You told us that you sent {amount}.", { amount: dollars(paid) })} ${t("Bank transfers take up to 5 business days.")} ${
          suspended
            ? t("Access comes back when it arrives.")
            : t("Requests still work.")
        }`,
      );
    if (dispute) {
      const rest = INVOICE_AMOUNT - dispute.agreed;
      return dispute.agreed > 0
        ? notice(
            "warning",
            late > 0
              ? count(
                  late,
                  "{amount} of {id} is still {count} day overdue",
                  "{amount} of {id} is still {count} days overdue",
                  { amount: dollars(dispute.agreed), id: INVOICE },
                )
              : t("{amount} of {id} is still due on {date}", {
                  amount: dollars(dispute.agreed),
                  id: INVOICE,
                  date: monthDay(INVOICE_DUE),
                }),
            `${t("Priya Nair is checking the other {amount}, and we won't suspend access over it.", { amount: dollars(rest) })} ${
              suspended
                ? t("Pay the part you agree with to turn access back on.")
                : t("Pay the part you agree with to keep every key working.")
            }`,
            button(
              "pay",
              t("Pay {amount}", { amount: dollars(dispute.agreed) }),
            ),
          )
        : notice(
            "info",
            t("Priya Nair is checking {id}", { id: INVOICE }),
            suspended
              ? t("Access stays off until it's settled.")
              : t("We won't suspend access while it's being checked."),
          );
    }
    const pay = button("pay", t("Pay invoice"));
    const wrong = button("dispute", t("Something is wrong with it"), true);
    if (contact.startsWith("finance"))
      return notice(
        "success",
        t("Invoices now go to {email}", { email: contact }),
        late > 0
          ? count(
              late,
              "{id} is still {count} day overdue.",
              "{id} is still {count} days overdue.",
              { id: INVOICE },
            )
          : t("{id} is still due on {date}.", {
              id: INVOICE,
              date: monthDay(INVOICE_DUE),
            }),
        pay,
      );
    if (late <= 0)
      return notice(
        "info",
        count(
          -late,
          "Invoice {id} is due in {count} day",
          "Invoice {id} is due in {count} days",
          { id: INVOICE },
        ),
        t("{amount}, due on {date}. It went to {email}.", {
          amount: dollars(INVOICE_AMOUNT),
          date: monthDay(INVOICE_DUE),
          email: contact,
        }),
        pay,
      );
    const lateText = { id: INVOICE, amount: dollars(INVOICE_AMOUNT) };
    if (suspended)
      return notice(
        "danger",
        t("API access is off"),
        `${count(late, "Invoice {id} is {count} day overdue.", "Invoice {id} is {count} days overdue.", lateText)} ${t("Every request fails until {amount} arrives.", lateText)} ${t("Your keys, settings and files are still here.")}`,
        wrong,
        pay,
      );
    if (id === "final")
      return notice(
        "danger",
        t("API access stops on {date}", { date: monthDay(ACCESS_STOPS) }),
        `${count(late, "Invoice {id} is {count} day overdue.", "Invoice {id} is {count} days overdue.", lateText)} ${t("Pay {amount} before {date} to keep every key working.", { ...lateText, date: monthDay(ACCESS_STOPS) })}`,
        wrong,
        pay,
      );
    return notice(
      "danger",
      count(
        late,
        "Invoice {id} is {count} day overdue",
        "Invoice {id} is {count} days overdue",
        lateText,
      ),
      `${t("Requests still work.")} ${t("If it is unpaid on {date}, we can suspend API access after at least 10 more days' notice.", { date: monthDay(SUSPEND_FROM) })}`,
      wrong,
      pay,
    );
  }

  if (cap !== null && total >= cap)
    return notice(
      "danger",
      t("Requests are stopped by your hard cap"),
      `${t("You reached the {count} credits you set.", { count: number(cap) })} ${t("New requests fail with a 402 error until someone raises the cap or removes it.")}`,
      button("cap", t("Change hard cap")),
    );
  if (id === "capped")
    return notice(
      "success",
      t("Requests work again"),
      cap === null
        ? t("Extra use is invoiced each month at {price} a credit.", { price })
        : t("They stop when you reach {count} credits.", {
            count: number(cap),
          }),
    );
  if (id === "ended")
    return notice(
      "danger",
      t("Your contract ended on {date}", { date: monthDay(YEAR_ENDS) }),
      allowed
        ? `${t("API requests and the playground are off.")} ${t("You can still see usage, download invoices and disable keys.")}`
        : t("API requests and the playground are off."),
      talk(t("Talk to Priya")),
    );
  if (id === "ending")
    return notice(
      "success",
      t("We have your notice"),
      `${t("The contract ends on {date} and does not renew.", { date: day(YEAR_ENDS, true) })} ${t("Your keys work until the end of that day.")}`,
      talk(t("Plan the last weeks")),
    );
  if (noticeSent)
    return notice(
      "info",
      t("We're checking that your notice arrived"),
      `${t("You told us that you sent it.")} ${t("Priya Nair confirms it here once we have it.")} ${t("Until then, the contract is still set to renew.")}`,
    );
  if (id === "notice")
    return notice(
      "warning",
      t("7 days left to change or end your contract"),
      `${t("It renews for a year on {date}.", { date: monthDay(RENEWS) })} ${t("To change or end it, send written notice by {date}.", { date: monthDay(NOTICE_BY) })} ${t("If you want to renew as it is, do nothing.")}`,
      talk(t("Plan with Priya"), true),
      button("end", t("See how to end it")),
    );
  if (id === "renewing")
    return notice(
      "info",
      t("Your contract renews on {date}", { date: monthDay(RENEWS) }),
      `${t("The last day to give notice was {date}, so it runs for another year.", { date: monthDay(NOTICE_BY) })} ${t("If something has changed, talk to Priya Nair.")}`,
      talk(t("Talk to Priya")),
    );
  if (id === "restored")
    return notice(
      "success",
      t("API access is back on"),
      `${allowed ? `${t("We received {amount} for invoice {id}.", { amount: dollars(INVOICE_AMOUNT), id: INVOICE })} ` : ""}${t("Requests sent while access was off didn't run, so send them again if you need them.")}`,
    );
  const limit = cap === null && button("cap", t("Set a hard cap"), true);
  if (id === "over")
    return notice(
      "info",
      t("You've used all {count} committed credits", {
        count: number(COMMITMENT),
      }),
      `${t("Requests keep working.")} ${t("Extra use is invoiced each month at {price} a credit.", { price })} ${t("So far it is {count} credits.", { count: number(extra) })}`,
      limit,
      talk(t("Plan with Priya")),
    );
  if (id === "unused")
    return notice(
      "info",
      t("About {count} credits may go unused", {
        count: number(COMMITMENT - expected),
      }),
      `${t("At about {count} a day, you'll have used {used} when the contract ends on {date}.", { count: number(perDay), used: number(expected), date: monthDay(YEAR_ENDS) })} ${t("Your contract says what happens to the rest.")}`,
      talk(t("Plan with Priya")),
    );
  if (id === "used75" || id === "used90")
    return notice(
      id === "used75" ? "info" : "warning",
      t("You've used {percent} of your committed credits", {
        percent: percent(id === "used75" ? 0.75 : 0.9),
      }),
      `${t("At about {count} a day, they run out around {date}.", { count: number(perDay), date: monthDay(runsOut ?? YEAR_ENDS) })} ${
        cap === null
          ? `${t("Requests keep working after that.")} ${t("Extra use is invoiced each month at {price} a credit.", { price })}`
          : t("Requests stop when you reach {count} credits.", {
              count: number(cap),
            })
      }`,
      id === "used75" ? (
        <Button key="dismiss" onClick={onDismiss} size="page" variant="ghost">
          {t("Dismiss")}
        </Button>
      ) : (
        limit
      ),
      talk(t("Plan with Priya")),
    );
  return null;
}
