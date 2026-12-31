import { useText } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
} from "@repo/shared/sim/console/ledger";
import {
  type Slice,
  type Span,
  startOf,
} from "@repo/shared/sim/console/performance";
import { type ReactNode, useState } from "react";
import { LineChart } from "./LineChart";
import { axisDates, makingName, sliceName } from "./words";

const SECOND = 1000;
/** The usual times of a video take less than half of the chart, so a slow day
 * stands out. */
const TOPS = [10, 20, 50, 100, 200, 400, 1000].map((top) => top * SECOND);
const VIDEO_TOP = 100 * SECOND;

/** How long requests took, and how many ran at once. Reading a time in one
 * chart shows the same time in the other. */
export function Charts({
  slices,
  span,
  now,
  model,
  tier,
  limit,
  one,
  live,
}: {
  slices: readonly Slice[];
  span: Span;
  now: number;
  model: ConsoleModel;
  tier: number;
  /** How many can run at once. */
  limit: number;
  /** Whether the page shows a single key. */
  one: boolean;
  live: boolean;
}) {
  const text = useText();
  const { t, number, seconds, spokenSeconds } = text;
  /** The start of the slice being read, which stays when a new one comes. */
  const [reading, setReading] = useState<number | null>(null);
  const found = slices.findIndex(
    ({ from, to }) => reading !== null && reading >= from && reading < to,
  );
  const from = startOf(span, now);
  const shared = {
    places: slices.map(
      (slice) => ((slice.from + slice.to) / 2 - from) / (now - from),
    ),
    times: slices.map((slice) => sliceName(slice, span, now, text)),
    dates: axisDates(span, from, now, text),
    live,
    read: found < 0 ? null : found,
    onRead: (point: number | null) => {
      if (point === null) return setReading(null);
      const slice = slices[point];
      setReading((slice.from + slice.to) / 2);
    },
  };
  const { name, kind } = CONSOLE_MODELS[model];
  const longest = Math.max(
    kind === "Image" ? 0 : VIDEO_TOP,
    ...slices.flatMap(({ making, waiting }) => [making ?? 0, waiting ?? 0]),
  );
  const most = Math.max(limit, ...slices.map(({ atOnce }) => atOnce));
  const gaps = slices.some(({ making }) => making === null);
  return (
    <div className="charts">
      <Section
        note={
          gaps
            ? t("A gap is a time with no requests.")
            : t("Half of the requests were faster, half slower.")
        }
        title={t("Seconds per request")}
      >
        <LineChart
          {...shared}
          format={seconds}
          label={t("Seconds per request")}
          lines={[
            {
              name: makingName(model, text),
              color: "var(--color-chart-1)",
              values: slices.map(({ making }) => making),
            },
            {
              name: t("Waiting in the queue"),
              color: "var(--color-chart-2)",
              dashed: true,
              values: slices.map(({ waiting }) => waiting),
            },
          ]}
          speak={spokenSeconds}
          top={TOPS.find((top) => top >= longest) ?? longest}
        />
      </Section>
      <Section
        note={
          one
            ? t("Your limit counts all your keys together.")
            : t("Your limit counts each model on its own.")
        }
        title={t("Most requests running at once")}
      >
        <LineChart
          {...shared}
          format={number}
          label={t("Most requests running at once")}
          limit={{
            value: limit,
            label: t("Dashed line: your Tier {tier} limit, {count} at once", {
              tier: String(tier),
              count: number(limit),
            }),
          }}
          lines={[
            {
              name: t("{model} requests", { model: name }),
              color: "var(--color-chart-1)",
              values: slices.map(({ atOnce }) => atOnce),
            },
          ]}
          top={2 * Math.ceil((most + 1) / 2)}
        />
      </Section>
    </div>
  );
}

/** A titled part of the page. */
export const Section = ({
  title,
  note,
  children,
}: {
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) => (
  <section aria-label={title} className="console-section">
    <div className="limits-title">
      <h2>{title}</h2>
      {note && <p className="row-body">{note}</p>}
    </div>
    {children}
  </section>
);
