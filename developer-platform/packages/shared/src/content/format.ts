import { type Lang, LOCALES } from "./locales";

export const number = (amount: number, lang: Lang = "en") =>
  amount.toLocaleString(LOCALES[lang].number);

export const credits = (amount: number) =>
  `${number(amount)} ${amount === 1 ? "credit" : "credits"}`;

/** Each language writes US dollars as the approved translations do. */
export function dollars(amount: number, lang: Lang = "en", digits = 2) {
  const text = amount.toLocaleString(LOCALES[lang].number, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  if (lang === "fr") return `${text}\u00a0$`;
  if (lang === "pt-br") return `US$\u00a0${text}`;
  return `$${text}`;
}

const SHORT_DATE: Intl.DateTimeFormatOptions = {
  month: "short",
  day: "numeric",
  year: "numeric",
};

export const day = (time: number, lang: Lang = "en", long = false) =>
  new Date(time).toLocaleDateString(
    LOCALES[lang].number,
    long ? { dateStyle: "long" } : SHORT_DATE,
  );

/** A day in the next year, such as January 28. French writes the 1st as 1er. */
export const monthDay = (time: number, lang: Lang = "en") => {
  const text = new Date(time).toLocaleDateString(LOCALES[lang].number, {
    month: "long",
    day: "numeric",
  });
  return lang === "fr" ? text.replace(/^1 /, "1er ") : text;
};

export const month = (time: number, lang: Lang = "en") =>
  new Date(time).toLocaleDateString(LOCALES[lang].number, { month: "long" });

/** A date as people type it, such as 12/31/2026. */
const TYPED: Record<Lang, { format: string; order: readonly DatePart[] }> = {
  en: { format: "MM/DD/YYYY", order: ["month", "date", "year"] },
  ja: { format: "YYYY/MM/DD", order: ["year", "month", "date"] },
  ko: { format: "YYYY/MM/DD", order: ["year", "month", "date"] },
  fr: { format: "JJ/MM/AAAA", order: ["date", "month", "year"] },
  "pt-br": { format: "DD/MM/AAAA", order: ["date", "month", "year"] },
};
type DatePart = "year" | "month" | "date";

export const dateFormat = (lang: Lang) => TYPED[lang].format;

export function typedDate(date: Date, lang: Lang) {
  const parts = {
    year: String(date.getFullYear()),
    month: String(date.getMonth() + 1).padStart(2, "0"),
    date: String(date.getDate()).padStart(2, "0"),
  };
  return TYPED[lang].order.map((part) => parts[part]).join("/");
}

/** Turns down days that don't exist. */
export function parseDate(text: string, lang: Lang) {
  const { order } = TYPED[lang];
  const digits = text.trim().split("/");
  const parts = { year: Number.NaN, month: Number.NaN, date: Number.NaN };
  if (digits.length !== order.length) return;
  for (const [index, part] of order.entries()) {
    const size = part === "year" ? /^\d{4}$/ : /^\d{1,2}$/;
    if (!size.test(digits[index])) return;
    parts[part] = Number(digits[index]);
  }
  const parsed = new Date(parts.year, parts.month - 1, parts.date);
  return parsed.getMonth() === parts.month - 1 ? parsed : undefined;
}

/** Set `signed` for a change, such as +14%. */
export const percent = (
  part: number,
  lang: Lang = "en",
  digits = 0,
  signed = false,
) =>
  part.toLocaleString(LOCALES[lang].number, {
    style: "percent",
    maximumFractionDigits: digits,
    signDisplay: signed ? "exceptZero" : "auto",
  });

/** A time of day, such as 2:09 PM. */
export const clock = (time: number, lang: Lang = "en", withSeconds = false) =>
  new Date(time).toLocaleTimeString(LOCALES[lang].number, {
    hour: "numeric",
    minute: "2-digit",
    second: withSeconds ? "2-digit" : undefined,
  });

/** Such as 2 PM, or 2:10 PM when it isn't on the hour. It stays on one line. */
export const shortClock = (time: number, lang: Lang = "en") =>
  (lang === "en" && new Date(time).getMinutes() === 0
    ? new Date(time).toLocaleTimeString(LOCALES.en.number, { hour: "numeric" })
    : clock(time, lang)
  ).replace(/\s/, "\u00a0");

/** Such as Dec 14, or Mon, Dec 14 with the weekday. */
export const shortDay = (time: number, lang: Lang = "en", weekday = false) =>
  new Date(time).toLocaleDateString(LOCALES[lang].number, {
    weekday: weekday ? "short" : undefined,
    month: "short",
    day: "numeric",
  });

/** Such as "one, two and three". */
export const list = (items: readonly string[], lang: Lang = "en") =>
  new Intl.ListFormat(LOCALES[lang].html).format(items);

/** Such as Eastern Time. */
export const timeZone = (lang: Lang = "en") =>
  new Intl.DateTimeFormat(LOCALES[lang].number, { timeZoneName: "longGeneric" })
    .formatToParts(new Date())
    .find(({ type }) => type === "timeZoneName")?.value ?? "";

export const seconds = (ms: number, lang: Lang = "en") => {
  const amount = Math.round(ms / 1000);
  if (lang === "en") return `${amount} s`;
  if (lang === "ja") return `${amount}秒`;
  return amount.toLocaleString(LOCALES[lang].html, {
    style: "unit",
    unit: "second",
    unitDisplay: "short",
  });
};

/** Whole words for a screen reader, such as 34 seconds. */
export const spokenSeconds = (ms: number, lang: Lang = "en") =>
  Math.round(ms / 1000).toLocaleString(LOCALES[lang].html, {
    style: "unit",
    unit: "second",
    unitDisplay: "long",
  });

/** Such as 41 s, or 1 min 12 s from a minute up. */
export const duration = (ms: number, lang: Lang = "en") => {
  const amount = Math.round(ms / 1000);
  if (amount < 60) return seconds(ms, lang);
  const minutes = Math.floor(amount / 60);
  const left = amount % 60;
  if (lang === "ja") return left ? `${minutes}分${left}秒` : `${minutes}分`;
  if (lang === "ko") return left ? `${minutes}분 ${left}초` : `${minutes}분`;
  return left ? `${minutes} min ${left} s` : `${minutes} min`;
};

/** A running clock, such as 0:14. */
export const stopwatch = (ms: number) => {
  const amount = Math.floor(ms / 1000);
  return `${Math.floor(amount / 60)}:${String(amount % 60).padStart(2, "0")}`;
};

/** The site's Japanese has no space after a number, but the browser adds one. */
const relative = (
  amount: number,
  unit: Intl.RelativeTimeFormatUnit,
  lang: Lang,
) => {
  const text = new Intl.RelativeTimeFormat(LOCALES[lang].html, {
    numeric: "auto",
  }).format(amount, unit);
  return lang === "ja" ? text.replaceAll(" ", "") : text;
};

const midnight = (time: number) => new Date(time).setHours(0, 0, 0, 0);

/** Counts by the calendar, so yesterday evening is yesterday. */
export const sinceDay = (time: number, lang: Lang) =>
  relative(
    -Math.round((midnight(Date.now()) - midnight(time)) / 86_400_000),
    "day",
    lang,
  );

/** Nothing for the last minute. */
export function ago(time: number, lang: Lang) {
  const minutes = Math.floor((Date.now() - time) / 60_000);
  if (minutes < 1) return;
  if (minutes < 60) return relative(-minutes, "minute", lang);
  if (minutes < 60 * 24)
    return relative(-Math.floor(minutes / 60), "hour", lang);
  return sinceDay(time, lang);
}

export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

/** Keeps words such as "five-second" whole at the end of a line. */
export const keepHyphens = (text: string) =>
  text.replace(/(\S)-(?=\S)/g, "$1\u2060-\u2060");
