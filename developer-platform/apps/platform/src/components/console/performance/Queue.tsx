import { useText } from "@repo/shared/content/text";
import type { ApiRequest } from "@repo/shared/sim/console/ledger";
import {
  FEWEST_FOR_QUEUE,
  QUEUE_MS,
  queueMinutes,
  queueOf,
} from "@repo/shared/sim/console/performance";
import { type ComponentType, useEffect, useState } from "react";
import { Section } from "./Charts";
import { LineChart } from "./LineChart";
import type LiveLine from "./LiveLine";
import { Heads } from "./Tables";

/** Liveline, once it loads. Until then, or if it can't, the still chart shows. */
function useLiveLine(wanted: boolean) {
  const [line, setLine] = useState<{
    Line: ComponentType<Parameters<typeof LiveLine>[0]>;
  } | null>(null);
  useEffect(() => {
    if (!wanted || line) return;
    let gone = false;
    import("./LiveLine").then(
      ({ default: Line }) => {
        if (!gone) setLine({ Line });
      },
      () => {},
    );
    return () => {
      gone = true;
    };
  }, [wanted, line]);
  return wanted ? line?.Line : undefined;
}

/** How long one key's requests wait in the queue, as they leave it. */
export function Queue({
  requests,
  now,
  stoppedAt,
  still,
  table,
}: {
  /** One key's requests for one model. */
  requests: readonly ApiRequest[];
  now: number;
  /** When the page stopped updating, or null while it's live. */
  stoppedAt: number | null;
  /** Whether the visitor asked for less motion. */
  still: boolean;
  table: boolean;
}) {
  const text = useText();
  const { t, count, clock, seconds, spokenSeconds } = text;
  /** Reading holds the chart where it is, so the times don't move away. */
  const [reading, setReading] = useState<{ at: number; held: number } | null>(
    null,
  );
  const at = stoppedAt ?? reading?.held ?? now;
  const { left, waiting } = queueOf(requests, at);
  const enough = left.length >= FEWEST_FOR_QUEUE;
  const Line = useLiveLine(enough && stoppedAt === null && !still && !table);
  const newest = left.at(-1);
  const title = t("Queue wait, last 10 minutes");
  const longest = Math.max(1, ...left.map(({ waited }) => waited));
  const read = left.findIndex((one) => one.at === reading?.at);

  return (
    <Section
      note={[
        newest
          ? t("The newest request waited {time}.", {
              time: seconds(newest.waited),
            })
          : t("No request left the queue in this time."),
        waiting > 0 &&
          count(
            waiting,
            "{count} request is waiting now.",
            "{count} requests are waiting now.",
          ),
        !enough && !table && t("A live chart needs at least 5 requests."),
      ]
        .filter(Boolean)
        .join(" ")}
      title={title}
    >
      {table && newest ? (
        <table className="figures" data-kind="times">
          <caption className="visually-hidden">{title}</caption>
          <Heads
            heads={[
              [t("Time"), t("Time")],
              [t("Requests"), t("Requests")],
              [t("Typical wait"), t("Typical")],
              [t("Longest wait"), t("Longest")],
            ]}
          />
          <tbody>
            {queueMinutes(left, at).map((minute) => (
              <tr key={minute.to}>
                <th scope="row">
                  {t("{from} to {to}", {
                    from: clock(minute.from),
                    to: clock(minute.to),
                  })}
                </th>
                <td data-number>{text.number(minute.requests)}</td>
                {[minute.typical, minute.longest].map((ms, index) => (
                  <td data-number key={index === 0 ? "typical" : "longest"}>
                    {ms === null ? t("None") : seconds(ms)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        enough &&
        !table && (
          <LineChart
            dates={[t("10 minutes ago"), t("5 minutes ago"), t("Now")]}
            drawing={
              Line && (
                <Line
                  color="--color-chart-2"
                  lengthMs={QUEUE_MS}
                  hidden={read >= 0}
                  points={(reading ? queueOf(requests, now).left : left).map(
                    (one) => ({ at: one.at, value: one.waited }),
                  )}
                />
              )
            }
            format={seconds}
            label={title}
            lines={[
              {
                name: t("Waiting in the queue"),
                color: "var(--color-chart-2)",
                values: left.map(({ waited }) => waited),
              },
            ]}
            live={stoppedAt === null && !still}
            onRead={(point) =>
              setReading(
                point === null
                  ? null
                  : {
                      at: left[point].at,
                      held: reading?.held ?? Date.now(),
                    },
              )
            }
            places={left.map((one) => 1 - (at - one.at) / QUEUE_MS)}
            read={read < 0 ? null : read}
            speak={spokenSeconds}
            times={left.map((one) => clock(one.at, true))}
            top={longest}
          />
        )
      )}
    </Section>
  );
}
