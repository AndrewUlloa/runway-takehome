import { useText } from "@repo/shared/content/text";
import type { Usage } from "@repo/shared/sim/console/usage";

export interface Series {
  id: string;
  name: string;
  color: string;
  /** Credits on each day, in the order of `usage.days`. */
  days: readonly number[];
}

/** There are five chart colors, so a sixth key would repeat one. */
export const CHART_COLORS = [1, 2, 3, 4, 5].map(
  (index) => `var(--color-chart-${index})`,
);

const STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

/** The lowest round number that the tallest bar fits under. */
export function axisTop(largest: number) {
  if (largest <= 10) return 10;
  const size = 10 ** Math.floor(Math.log10(largest));
  return (STEPS.find((step) => step * size >= largest) ?? 10) * size;
}

interface Props {
  usage: Pick<Usage, "days" | "credits">;
  series: readonly Series[];
  /** The dates in words, such as "last 30 days". */
  dates: string;
  legend?: boolean;
  size?: "home" | "usage";
  /** Names each day under its bar, where there are few. */
  everyDay?: boolean;
}

/** Credits by day, stacked. The bars are one image to a screen reader, and the
 * page has the same numbers in a table. */
export function UsageChart({
  usage,
  series,
  dates,
  legend = true,
  size = "usage",
  everyDay,
}: Props) {
  const { t, lang, textLang, number, credits, shortDay } = useText();
  const { days } = usage;
  const top = axisTop(Math.max(...days.map((day) => day.credits)));
  const busiest = days.reduce((best, day) =>
    day.credits > best.credits ? day : best,
  );
  const middle = Math.floor((days.length - 1) / 2);
  const labels =
    days.length < 3 ? days : [days[0], days[middle], days[days.length - 1]];
  return (
    <div className="chart" data-every={everyDay || undefined} data-size={size}>
      {legend && (
        <ul className="chart-legend">
          {series.map(({ id, name, color }) => (
            <li key={id}>
              <span className="swatch" style={{ background: color }} />
              {name}
            </li>
          ))}
        </ul>
      )}
      <div
        aria-label={`${t("Credits by day, {dates}.", { dates })} ${t("{credits} in total.", { credits: credits(usage.credits) })} ${t("The busiest day was {day}, with {credits}.", { day: shortDay(busiest.date), credits: credits(busiest.credits) })}`}
        className="chart-plot"
        role="img"
      >
        <div className="chart-bars">
          {days.map(({ date }, index) => (
            <div key={date}>
              {series.map(({ id, color, days: values }) =>
                values[index] > 0 ? (
                  <span
                    key={id}
                    style={{
                      background: color,
                      height: `${(values[index] / top) * 100}%`,
                    }}
                  />
                ) : null,
              )}
            </div>
          ))}
        </div>
        <div className="chart-axis">
          {[top, top / 2, 0].map((value) => (
            <span key={value}>{number(value)}</span>
          ))}
        </div>
      </div>
      <div aria-hidden className="chart-dates">
        {everyDay
          ? days.map(({ date }) => (
              <span key={date}>
                <span className="max-md:hidden">
                  {new Date(date).toLocaleDateString(textLang ?? lang, {
                    weekday: "short",
                  })}{" "}
                </span>
                {new Date(date).getDate()}
              </span>
            ))
          : labels.map(({ date }) => <span key={date}>{shortDay(date)}</span>)}
      </div>
    </div>
  );
}
