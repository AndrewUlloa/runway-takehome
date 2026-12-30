import { useText } from "@repo/shared/content/text";
import { TIERS } from "@repo/shared/sim/tiers";
import { Badge } from "@repo/shared/ui/badge";
import type { Ref } from "react";
import { plain } from "../billing/words";

export function TierTable({
  mine,
  heading,
}: {
  mine: number;
  heading: Ref<HTMLHeadingElement>;
}) {
  const text = useText();
  const { t, number } = text;
  const range = ([from, to]: readonly [number, number]) =>
    from === to
      ? number(from)
      : t("{from} to {to}", { from: number(from), to: number(to) });
  const yours = (
    <Badge plain tone="success">
      {t("Your tier")}
    </Badge>
  );
  return (
    <section aria-labelledby="tiers" className="console-section">
      <div className="limits-title">
        <h2 id="tiers" ref={heading} tabIndex={-1}>
          {t("What each tier allows")}
        </h2>
        <p className="row-body">
          {t("Running at once and requests a day count for each model.")}
        </p>
      </div>
      <table className="figures max-md:hidden" data-kind="tiers">
        <caption className="visually-hidden">
          {t("What each tier allows")}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t("Tier")}</th>
            <th data-number scope="col">
              {t("Total bought")}
            </th>
            <th data-number scope="col">
              {t("At once")}
            </th>
            <th data-number scope="col">
              {t("Requests a day")}
            </th>
            <th data-number scope="col">
              {t("Buy in 30 days")}
            </th>
          </tr>
        </thead>
        <tbody>
          {TIERS.map(({ tier, from, atOnce, daily, monthly }) => (
            <tr key={tier}>
              <th scope="row">
                <span className="row-title">
                  <span className="font-medium">
                    {t("Tier {tier}", { tier: String(tier) })}
                  </span>
                  {tier === mine && yours}
                </span>
              </th>
              <td data-number>{from ? plain(from, text) : t("Start here")}</td>
              <td data-number>{range(atOnce)}</td>
              <td data-number>{range(daily)}</td>
              <td data-number>{plain(monthly, text)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="tier-list md:hidden">
        {TIERS.map(({ tier, from, atOnce, daily, monthly }) => (
          <li key={tier}>
            <p>
              <span className="font-medium">
                {t("Tier {tier}", { tier: String(tier) })}
              </span>
              {tier === mine ? (
                yours
              ) : (
                <span className="row-body">
                  {from
                    ? t("{amount} bought in total", {
                        amount: plain(from, text),
                      })
                    : t("Start here")}
                </span>
              )}
            </p>
            <p className="row-body">
              {t("{count} at once, {daily} a day", {
                count: range(atOnce),
                daily: range(daily),
              })}
            </p>
            <p className="row-body">
              {t("Buy up to {amount} in 30 days", {
                amount: plain(monthly, text),
              })}
            </p>
          </li>
        ))}
      </ul>
      <p className="row-body">{t("Requests a day depend on the model.")}</p>
    </section>
  );
}
