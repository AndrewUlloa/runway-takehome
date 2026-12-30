// The text inside interactive parts. A page in another language passes its words
// in, so the browser never downloads every translation. English is built in.

import { type ComponentType, createContext, useContext } from "react";
import {
  ago,
  clock,
  day,
  dollars,
  duration,
  list,
  month,
  monthDay,
  number,
  percent,
  seconds,
  shortClock,
  shortDay,
  sinceDay,
  spokenSeconds,
  timeZone,
} from "./format";
import { fill, type Lang, localPath } from "./locales";

export interface Words {
  lang: Lang;
  /** Set while a page waits for its translation, so its English sentences don't
   * hold dates and numbers in another language. */
  formats?: Lang;
  /** A text without a translation shows in English. */
  strings: Record<string, string | undefined>;
}

/** Text and formats in one language. Pass English to `t`. */
export function textFor(words?: Words) {
  const lang = words?.lang ?? "en";
  const format = words?.formats ?? lang;
  const t = (text: string, values?: Record<string, string>) =>
    fill(words?.strings[text] ?? text, values);
  /** French and Portuguese also use the singular for some counts. */
  const count = (
    amount: number,
    one: string,
    many: string,
    values?: Record<string, string>,
  ) =>
    t(new Intl.PluralRules(format).select(amount) === "one" ? one : many, {
      count: number(amount, format),
      ...values,
    });
  return {
    lang,
    /** Set where the text is still in English on a page in another language, so
     * that a screen reader uses the right voice. */
    textLang: words?.formats,
    t,
    credits: (amount: number) =>
      count(amount, "{count} credit", "{count} credits"),
    trialCredits: (amount: number) =>
      count(amount, "{count} trial credit", "{count} trial credits"),
    daysLeft: (amount: number) =>
      count(amount, "{count} day left", "{count} days left"),
    number: (amount: number) => number(amount, format),
    dollars: (amount: number, digits?: number) =>
      dollars(amount, format, digits),
    day: (time: number, long?: boolean) => day(time, format, long),
    /** Such as "2 minutes ago", to go inside a sentence. */
    ago: (time: number) => ago(time, format) ?? t("just now"),
    /** Such as "today" or "2 days ago". */
    sinceDay: (time: number) => sinceDay(time, format),
    monthDay: (time: number) => monthDay(time, format),
    /** Such as "December". */
    month: (time: number) => month(time, format),
    percent: (part: number, digits?: number, signed?: boolean) =>
      percent(part, format, digits, signed),
    count,
    clock: (time: number, withSeconds?: boolean) =>
      clock(time, format, withSeconds),
    shortClock: (time: number) => shortClock(time, format),
    shortDay: (time: number, weekday?: boolean) =>
      shortDay(time, format, weekday),
    duration: (ms: number) => duration(ms, format),
    list: (items: readonly string[]) => list(items, format),
    timeZone: () => timeZone(format),
    seconds: (ms: number) => seconds(ms, format),
    spokenSeconds: (ms: number) => spokenSeconds(ms, format),
    /** The same page in this language. */
    to: (path: string) => localPath(path, lang),
  };
}
export type Text = ReturnType<typeof textFor>;

const Language = createContext<Words | undefined>(undefined);

/** Words passed in win over the ones from `localized`. */
export function useText(words?: Words) {
  const shared = useContext(Language);
  return textFor(words ?? shared);
}

/** Lets a page pass words to everything inside one interactive part. Without
 * words of its own, a part inside another one uses the same words. */
export const localized = <Props extends object>(Part: ComponentType<Props>) =>
  function Localized({ words, ...props }: Props & { words?: Words }) {
    const around = useContext(Language);
    const part = <Part {...(props as unknown as Props)} />;
    return (
      <Language value={words ?? around}>
        {words?.formats ? (
          <div className="contents" lang={words.formats}>
            {part}
          </div>
        ) : (
          part
        )}
      </Language>
    );
  };
