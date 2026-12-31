import { useTheme } from "@repo/shared/content/theme";
import { Liveline } from "liveline";

export interface LivePoint {
  /** In milliseconds. */
  at: number;
  value: number;
}

/** Liveline keeps this share of its width free after the newest moment, and
 * this much of the highest value free above and below. */
const AHEAD = 0.015;
const MARGIN = 0.12;
const PULSE_ROOM = 24;

/** Liveline reads hex and rgb() only, and the tokens are OKLCH, so the browser
 * paints the color and says what it painted. */
const asRgb = (color: string) => {
  const context = new OffscreenCanvas(1, 1).getContext("2d");
  if (!context) return color;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return `rgb(${red}, ${green}, ${blue})`;
};

const share = (part: number) => `${part * 100}%`;

/** A line that moves with the clock, drawn by Liveline on a canvas. It has no
 * text, so it goes inside a chart that reads the same points. */
export default function LiveLine({
  points,
  lengthMs,
  color,
  hidden,
}: {
  points: readonly LivePoint[];
  lengthMs: number;
  /** The name of a color token. */
  color: string;
  /** Whether a still chart shows in its place. Liveline can pause too, but then
   * it drifts when frames come late or the tab is in the background. */
  hidden: boolean;
}) {
  // Draws again in the new colors when the theme changes.
  useTheme();
  const style = getComputedStyle(document.documentElement);
  const data = points.map(({ at, value }) => ({
    time: at / 1000,
    value,
  }));
  const width = 1 / (1 - AHEAD);
  return (
    <div
      aria-hidden
      className="live-line"
      style={{
        width: `calc(${share(width)} + ${PULSE_ROOM}px)`,
        height: share(1 + 2 * MARGIN),
        insetBlockStart: share(-MARGIN),
        visibility: hidden ? "hidden" : undefined,
      }}
    >
      <Liveline
        badge={false}
        color={asRgb(style.getPropertyValue(color))}
        data={data}
        fill={false}
        formatTime={() => ""}
        grid={false}
        momentum={false}
        padding={{ top: 0, right: PULSE_ROOM, bottom: 0, left: 0 }}
        // Keeps zero in the chart.
        referenceLine={{ value: 0 }}
        scrub={false}
        theme={style.colorScheme === "light" ? "light" : "dark"}
        value={data.at(-1)?.value ?? 0}
        window={(lengthMs / 1000) * width}
      />
    </div>
  );
}
