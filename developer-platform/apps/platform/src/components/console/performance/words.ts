import type { Text } from "@repo/shared/content/text";
import {
  CONSOLE_MODELS,
  type ConsoleModel,
} from "@repo/shared/sim/console/ledger";
import type { Slice, Span } from "@repo/shared/sim/console/performance";
import { midnightOf } from "@repo/shared/sim/console/usage";
import { DAY_MS } from "@repo/shared/sim/keys";

export const spanName = (span: Span, { t }: Text) =>
  ({
    hour: t("Last hour"),
    day: t("Last 24 hours"),
    week: t("Last 7 days"),
    month: t("Last 30 days"),
  })[span];

/** The two parts of a request's time. */
export const makingName = (model: ConsoleModel, { t }: Text) =>
  CONSOLE_MODELS[model].kind === "Image"
    ? t("Making the image")
    : t("Making the video");

/** How many days ago a time was, by the calendar. */
const daysAgo = (time: number, now: number) =>
  Math.round((midnightOf(now) - midnightOf(time)) / DAY_MS);

/** Such as "Today, 2 PM" or "Mon, Dec 28, 2 PM". */
export function moment(time: number, now: number, text: Text) {
  const { t, shortClock, shortDay } = text;
  const clock = shortClock(time);
  const ago = daysAgo(time, now);
  if (ago === 0) return t("Today, {time}", { time: clock });
  if (ago === 1) return t("Yesterday, {time}", { time: clock });
  return t("{day}, {time}", { day: shortDay(time, true), time: clock });
}

/** The time that one point covers. */
export function sliceName(slice: Slice, span: Span, now: number, text: Text) {
  const { t, shortClock, shortDay } = text;
  const { from, to } = slice;
  if (span === "month") {
    const last = to - 1;
    return midnightOf(from) === midnightOf(last)
      ? shortDay(from, true)
      : t("{from} to {to}", { from: shortDay(from), to: shortDay(last) });
  }
  // Midnight ends a day, so it needs no date of its own.
  const oneDay = daysAgo(from, now) - daysAgo(to - 1, now) <= 1;
  return t("{from} to {to}", {
    from: span === "hour" ? shortClock(from) : moment(from, now, text),
    to: oneDay ? shortClock(to) : moment(to, now, text),
  });
}

/** The start, the middle and the end, under a chart. */
export function axisDates(span: Span, from: number, now: number, text: Text) {
  const { shortClock, shortDay } = text;
  const half = (from + now) / 2;
  if (span === "hour") return [from, half, now].map(shortClock);
  if (span === "day")
    return [moment(from, now, text), shortClock(half), moment(now, now, text)];
  return [from, half, now].map((time) => shortDay(time));
}
