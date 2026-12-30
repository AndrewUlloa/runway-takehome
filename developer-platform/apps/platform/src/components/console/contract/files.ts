import type { Text } from "@repo/shared/content/text";
import {
  COMMITMENT,
  type InvoiceRow,
  NOTICE_BY,
  RATE,
  YEAR_ENDS,
  YEAR_STARTS,
} from "@repo/shared/sim/contract";
import { ORGANIZATION } from "@repo/shared/sim/organization";
import { download } from "../usage/csv";

/** Text files that say they are samples, so nobody takes one for a real one. */
const sample = (name: string, lines: readonly string[], { t }: Text) =>
  download(
    name,
    [
      t(
        "SAMPLE from a design concept. Not a real document, and nothing is owed.",
      ),
      "",
      ...lines,
    ].join("\n"),
  );

export const downloadContract = (text: Text) => {
  const { t, day, number, dollars } = text;
  sample(
    "sample-contract.txt",
    [
      t("Contract for {organization}", { organization: ORGANIZATION }),
      t("{from} to {to}", {
        from: day(YEAR_STARTS, true),
        to: day(YEAR_ENDS, true),
      }),
      t("{count} credits at {price} each", {
        count: number(COMMITMENT),
        price: dollars(RATE, 3),
      }),
    ],
    text,
  );
};

export const downloadInvoice = (
  { id, date, amount }: InvoiceRow,
  text: Text,
) => {
  const { t, day, dollars } = text;
  sample(
    `sample-${id}.txt`,
    [
      t("Invoice {id} for {organization}", { id, organization: ORGANIZATION }),
      day(date, true),
      dollars(amount),
      t("Bank details would be here."),
    ],
    text,
  );
};

export const downloadNotice = (text: Text) => {
  const { t, day } = text;
  sample(
    "sample-notice-letter.txt",
    [
      t("{organization} ends its contract on {date}.", {
        organization: ORGANIZATION,
        date: day(YEAR_ENDS, true),
      }),
      t("This notice must arrive by {date}.", { date: day(NOTICE_BY, true) }),
      t("Signed for {organization}:", { organization: ORGANIZATION }),
    ],
    text,
  );
};
