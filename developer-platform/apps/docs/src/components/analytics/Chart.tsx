import { longDate } from "@repo/shared/content/translate";
import { type KeyboardEvent, type PointerEvent, useState } from "react";
import { number } from "./parts";

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

/** The next round number above, for the top of the axis. */
export function roundUp(value: number) {
  const size = 10 ** Math.floor(Math.log10(Math.max(value, 1)));
  const step = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10].find(
    (next) => next * size >= value,
  );
  return Math.max(Math.round((step ?? 10) * size), 4);
}

interface Line {
  name: string;
  /** One for each day. */
  values: readonly number[];
}

/** Lines over time. A pointer or the arrow keys read out a day. */
export function Chart({
  title,
  days,
  lines,
}: {
  title: string;
  days: readonly string[];
  lines: readonly Line[];
}) {
  const [at, setAt] = useState<number>();
  const top = roundUp(Math.max(...lines.flatMap(({ values }) => values)));
  const last = days.length - 1;
  const x = (index: number) => (index / last) * 100;
  const y = (value: number) => 100 - (value / top) * 100;
  const shown = at === undefined ? undefined : Math.min(at, last);

  const onPointer = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const share = (event.clientX - left) / width;
    setAt(Math.max(0, Math.min(last, Math.round(share * last))));
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const from = shown ?? last;
    const next = {
      ArrowLeft: from - 1,
      ArrowRight: from + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setAt(Math.max(0, Math.min(last, next)));
  };
  const read = (index: number) =>
    `${longDate(days[index], "en")}. ${lines
      .map(({ name, values }) => `${name}: ${number(values[index])}`)
      .join(". ")}`;
  const dotAt = shown ?? last;

  return (
    <div className="chart">
      <ul className="chart-legend">
        {lines.map(({ name, values }, index) => (
          <li data-line={index + 1} key={name}>
            {name}{" "}
            <span>{number(values.reduce((sum, value) => sum + value, 0))}</span>
          </li>
        ))}
      </ul>
      <div className="chart-frame">
        <div aria-hidden className="chart-axis">
          <span>{number(top)}</span>
          <span>{number(top / 2)}</span>
          <span>0</span>
        </div>
        <div
          aria-label={title}
          aria-valuemax={last}
          aria-valuemin={0}
          aria-valuenow={dotAt}
          aria-valuetext={read(dotAt)}
          className="chart-plot"
          onBlur={() => setAt(undefined)}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setAt(last);
          }}
          onKeyDown={onKeyDown}
          onPointerDown={onPointer}
          onPointerLeave={() => setAt(undefined)}
          onPointerMove={onPointer}
          role="slider"
          tabIndex={0}
        >
          <svg aria-hidden preserveAspectRatio="none" viewBox="0 0 100 100">
            {lines.map(({ name, values }, index) => (
              <polyline
                data-line={index + 1}
                key={name}
                points={values
                  .map((value, day) => `${x(day)},${y(value)}`)
                  .join(" ")}
              />
            ))}
          </svg>
          {shown !== undefined && (
            <span className="chart-day" style={{ left: `${x(shown)}%` }} />
          )}
          {lines.map(({ name, values }, index) => (
            <span
              className="chart-dot"
              data-line={index + 1}
              key={name}
              style={{ left: `${x(dotAt)}%`, top: `${y(values[dotAt])}%` }}
            />
          ))}
          {shown !== undefined && (
            <div
              className="chart-tip"
              data-side={shown > last / 2 ? "start" : "end"}
              style={{ left: `${x(shown)}%` }}
            >
              <p>{longDate(days[shown], "en")}</p>
              {lines.map(({ name, values }, index) => (
                <p data-line={index + 1} key={name}>
                  {name} <span>{number(values[shown])}</span>
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
      <p aria-hidden className="chart-ends">
        {[0, 1 / 3, 2 / 3, 1].map((part) => (
          <span key={part}>{shortDate(days[Math.round(last * part)])}</span>
        ))}
      </p>
      <details>
        <summary>Show as a table</summary>
        {/* biome-ignore lint/a11y/noNoninteractiveTabindex: it scrolls */}
        <div className="chart-table" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Day</th>
                {lines.map(({ name }) => (
                  <th key={name} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {days.map((day, index) => (
                <tr key={day}>
                  <th scope="row">{longDate(day, "en")}</th>
                  {lines.map(({ name, values }) => (
                    <td key={name}>{number(values[index])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
