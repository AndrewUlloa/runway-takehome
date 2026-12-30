import { useText } from "@repo/shared/content/text";
import {
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useId,
} from "react";

export interface Line {
  name: string;
  color: string;
  dashed?: boolean;
  /** Null leaves a gap. */
  values: readonly (number | null)[];
}

interface Props {
  label: string;
  lines: readonly Line[];
  /** Where each point sits, from 0 at the start to 1 at the end. */
  places: readonly number[];
  /** The time that each point covers. */
  times: readonly string[];
  /** The labels under the chart. */
  dates: readonly string[];
  /** The top of the chart. */
  top: number;
  format: (value: number) => string;
  /** What a screen reader says for a value. */
  speak?: (value: number, line: Line) => string;
  limit?: { value: number; label: string };
  /** Marks the newest point while new requests keep arriving. */
  live: boolean;
  /** Draws the lines in place of this chart, until a point is being read. */
  drawing?: ReactNode;
  /** The point being read, or null. */
  read: number | null;
  onRead: (point: number | null) => void;
}

/** A point between two gaps, which no line reaches. */
const isAlone = (values: Line["values"], index: number) =>
  values[index] !== null &&
  (values[index - 1] ?? null) === null &&
  (values[index + 1] ?? null) === null;

/** Joins the points, and breaks where there is nothing to show. */
function pathOf(
  values: Line["values"],
  places: readonly number[],
  top: number,
) {
  return values
    .map((value, index) => {
      if (value === null) return "";
      const joins = index > 0 && values[index - 1] !== null;
      const point = `${places[index] * 100} ${100 - (value / top) * 100}`;
      return `${joins ? "L" : "M"}${point}`;
    })
    .join("");
}

/** Lines over time. It is one stop for the Tab key, and the arrow keys read
 * each point. Pointing at it or dragging along it does the same. */
export function LineChart({
  label,
  lines,
  places,
  times,
  dates,
  top,
  format,
  speak = format,
  limit,
  live,
  drawing,
  read,
  onRead,
}: Props) {
  const { t } = useText();
  const id = useId();
  const last = places.length - 1;
  const at = read ?? last;
  /** Whether this chart draws the lines itself. */
  const drawn = !drawing || read !== null;
  const isGap = lines.every(({ values }) => values[at] === null);

  const pointTo = ({ currentTarget, clientX }: PointerEvent<HTMLElement>) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    const place = (clientX - left) / width;
    const nearest = places.reduce(
      (best, one, index) =>
        Math.abs(one - place) < Math.abs(places[best] - place) ? index : best,
      0,
    );
    onRead(nearest);
  };
  const press = (event: KeyboardEvent) => {
    const next = {
      ArrowLeft: at - 1,
      ArrowDown: at - 1,
      ArrowRight: at + 1,
      ArrowUp: at + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      onRead(Math.min(last, Math.max(0, next)));
    } else if (event.key === "Escape") onRead(null);
  };

  return (
    <div className="chart" data-size="lines">
      <ul className="chart-legend">
        {lines.map(({ name, color, dashed }) => (
          <li key={name}>
            <svg aria-hidden height="4" viewBox="0 0 16 4" width="16">
              <path
                d="M0 2H16"
                stroke={color}
                strokeDasharray={dashed ? "4 3" : undefined}
                strokeWidth="2"
              />
            </svg>
            {name}
          </li>
        ))}
      </ul>
      <div className="chart-plot">
        <div
          aria-describedby={`${id}-keys`}
          aria-label={label}
          aria-valuemax={last}
          aria-valuemin={0}
          aria-valuenow={at}
          aria-valuetext={[
            times[at],
            isGap
              ? t("No requests")
              : lines
                  .flatMap((line) => {
                    const value = line.values[at];
                    return value === null
                      ? []
                      : [`${line.name}, ${speak(value, line)}`];
                  })
                  .join(". "),
          ].join(". ")}
          className="chart-lines"
          onBlur={() => onRead(null)}
          onFocus={({ currentTarget }) => {
            if (currentTarget.matches(":focus-visible")) onRead(at);
          }}
          onKeyDown={press}
          onPointerDown={pointTo}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") onRead(null);
          }}
          onPointerMove={pointTo}
          role="slider"
          tabIndex={0}
        >
          <div className="chart-area">
            {drawing}
            {drawn && (
              <svg
                aria-hidden
                height="100%"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
                width="100%"
              >
                {limit && (
                  <path
                    className="chart-limit"
                    d={`M0 ${100 - (limit.value / top) * 100}H100`}
                  />
                )}
                {/* The first line is drawn last, on top of the others. */}
                {[...lines].reverse().map(({ name, color, dashed, values }) => (
                  <path
                    d={pathOf(values, places, top)}
                    key={name}
                    stroke={color}
                    strokeDasharray={dashed ? "5 4" : undefined}
                  />
                ))}
              </svg>
            )}
            {drawn &&
              lines.map(({ name, color, values }) =>
                values.map(
                  (value, index) =>
                    value !== null &&
                    isAlone(values, index) && (
                      <span
                        className="chart-dot"
                        data-small
                        key={`${name} ${places[index]}`}
                        style={{
                          background: color,
                          insetInlineStart: `${places[index] * 100}%`,
                          insetBlockStart: `${100 - (value / top) * 100}%`,
                        }}
                      />
                    ),
                ),
              )}
            {read !== null && (
              <span
                className="chart-cursor"
                style={{ insetInlineStart: `${places[read] * 100}%` }}
              />
            )}
            {lines.map(({ name, color, values }, index) => {
              const shown = [
                ...(read === null ? [] : [read]),
                ...(live && drawn && index === 0 && read !== last
                  ? [last]
                  : []),
              ];
              return shown.map((point) => {
                const value = values[point];
                return value === null ? null : (
                  <span
                    className="chart-dot"
                    key={`${name} ${point === last}`}
                    style={{
                      background: color,
                      insetInlineStart: `${places[point] * 100}%`,
                      insetBlockStart: `${100 - (value / top) * 100}%`,
                    }}
                  />
                );
              });
            })}
            {read !== null && (
              <div
                aria-hidden
                className="chart-reading"
                style={{
                  // Beside the line, on the side with more room.
                  insetInlineStart: `clamp(0px, ${places[read] * 100}% ${
                    places[read] > 0.5
                      ? "- var(--reading-width) - var(--space-12)"
                      : "+ var(--space-12)"
                  }, 100% - var(--reading-width))`,
                }}
              >
                <p>{times[read]}</p>
                {isGap ? (
                  <p>{t("No requests")}</p>
                ) : (
                  <dl>
                    {lines.map(({ name, values }) => {
                      const value = values[read];
                      return (
                        value !== null && (
                          <div key={name}>
                            <dt>{name}</dt>
                            <dd>{format(value)}</dd>
                          </div>
                        )
                      );
                    })}
                  </dl>
                )}
              </div>
            )}
          </div>
        </div>
        <div aria-hidden className="chart-axis">
          {[top, top / 2, 0].map((value) => (
            <span key={value}>{format(value)}</span>
          ))}
        </div>
      </div>
      <div aria-hidden className="chart-dates">
        {dates.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>
      {limit && <p className="chart-limit-label">{limit.label}</p>}
      <p className="visually-hidden" id={`${id}-keys`}>
        {t("Use the arrow keys to read each time.")}
      </p>
    </div>
  );
}
