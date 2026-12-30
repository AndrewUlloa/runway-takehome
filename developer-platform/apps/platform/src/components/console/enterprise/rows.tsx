import { useText } from "@repo/shared/content/text";
import {
  COMMITMENT,
  RATE,
  YEAR_ENDS,
  YEAR_STARTS,
} from "@repo/shared/sim/contract";
import { Badge } from "@repo/shared/ui/badge";
import type { ReactNode } from "react";
import { Facts } from "../Facts";
import { MANAGER, OWNER } from "./examples";

export const DoneBadge = () => {
  const { t } = useText();
  return (
    <Badge plain tone="success">
      {t("Done")}
    </Badge>
  );
};

export const Row = ({
  title,
  badge,
  action,
  children,
}: {
  title: string;
  badge?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}) => (
  <li>
    <div>
      <p className="row-title">
        <span className="font-medium">{title}</span>
        {badge}
      </p>
      <p className="row-body">{children}</p>
    </div>
    {action}
  </li>
);

export function ContractFacts() {
  const { t, number, dollars, day } = useText();
  return (
    <section aria-labelledby="your-contract" className="console-section">
      <h2 id="your-contract">{t("Your contract")}</h2>
      <Facts
        rows={[
          [t("Contract credits"), number(COMMITMENT)],
          [t("Price"), t("{price} a credit", { price: dollars(RATE, 3) })],
          [
            t("Contract year"),
            t("{from} to {to}", {
              from: day(YEAR_STARTS, true),
              to: day(YEAR_ENDS, true),
            }),
          ],
          [t("Training"), t("Not used for training under your contract")],
          [t("Contract owner"), OWNER],
          [t("Account manager"), MANAGER],
        ]}
      />
    </section>
  );
}
