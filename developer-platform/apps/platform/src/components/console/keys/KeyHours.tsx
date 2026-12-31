import { useText } from "@repo/shared/content/text";
import type { KeyActivity } from "@repo/shared/sim/key-activity";
import { ButtonLink } from "@repo/shared/ui/button";

export function KeyHours({
  hours,
  failing,
  usual,
  href,
}: {
  hours: KeyActivity["hours"];
  /** The key ended, so its requests fail. */
  failing: boolean;
  /** Requests in most hours, when the last one had far more. */
  usual?: number;
  href: string;
}) {
  const { t, clock, number, timeZone } = useText();
  const most = Math.max(1, ...hours.map(({ made }) => made));
  return (
    <section aria-labelledby="key-hours" className="key-section" data-hours>
      <div>
        <h2 id="key-hours">
          {failing ? t("Failed requests by hour") : t("Requests by hour")}
        </h2>
        <p className="row-body">
          {t("Hours start at the time shown, {zone}.", { zone: timeZone() })}
          {usual !== undefined &&
            ` ${t("About {count} is usual.", { count: number(usual) })}`}
        </p>
      </div>
      <table
        aria-labelledby="key-hours"
        className="key-hours"
        data-failing={failing || undefined}
      >
        <thead className="visually-hidden">
          <tr>
            <th scope="col">{t("Hour")}</th>
            <td />
            <th scope="col">
              {failing ? t("Failed requests") : t("Requests")}
            </th>
          </tr>
        </thead>
        <tbody>
          {hours.map(({ start, made }) => (
            <tr key={start}>
              <th scope="row">{clock(start)}</th>
              <td aria-hidden>
                {made > 0 && (
                  <span style={{ width: `${(made / most) * 100}%` }} />
                )}
              </td>
              <td>{number(made)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <ButtonLink href={href} size="page" variant="secondary">
        {t("See usage")}
      </ButtonLink>
    </section>
  );
}
