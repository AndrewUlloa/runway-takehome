// The text inside interactive parts. A page in another language passes its words
// in, so the browser never downloads every translation. English is built in.

import { type ComponentType, createContext, useContext } from "react";
import {
  ago,
  clock,
  day,
  dollars,
  duration,
  monthDay,
  number,
  percent,
  seconds,
  shortDay,
  sinceDay,
  timeZone,
} from "./format";
import { fill, type Lang, localPath } from "./locales";

export interface Words {
  lang: Lang;
  /** A text without a translation shows in English. */
  strings: Record<string, string | undefined>;
}

/** Text and formats in one language. Pass English to `t`. */
export function textFor(words?: Words) {
  const lang = words?.lang ?? "en";
  const t = (text: string, values?: Record<string, string>) =>
    fill(words?.strings[text] ?? text, values);
  /** French and Portuguese also use the singular for some counts. */
  const count = (
    amount: number,
    one: string,
    many: string,
    values?: Record<string, string>,
  ) =>
    t(new Intl.PluralRules(lang).select(amount) === "one" ? one : many, {
      count: number(amount, lang),
      ...values,
    });
  return {
    lang,
    t,
    credits: (amount: number) =>
      count(amount, "{count} credit", "{count} credits"),
    trialCredits: (amount: number) =>
      count(amount, "{count} trial credit", "{count} trial credits"),
    daysLeft: (amount: number) =>
      count(amount, "{count} day left", "{count} days left"),
    number: (amount: number) => number(amount, lang),
    dollars: (amount: number, digits?: number) => dollars(amount, lang, digits),
    day: (time: number, long?: boolean) => day(time, lang, long),
    /** Such as "2 minutes ago", to go inside a sentence. */
    ago: (time: number) => ago(time, lang) ?? t("just now"),
    /** Such as "today" or "2 days ago". */
    sinceDay: (time: number) => sinceDay(time, lang),
    monthDay: (time: number) => monthDay(time, lang),
    percent: (part: number, digits?: number, signed?: boolean) =>
      percent(part, lang, digits, signed),
    count,
    clock: (time: number, withSeconds?: boolean) =>
      clock(time, lang, withSeconds),
    shortDay: (time: number, weekday?: boolean) =>
      shortDay(time, lang, weekday),
    duration: (ms: number) => duration(ms, lang),
    timeZone: () => timeZone(lang),
    seconds: (ms: number) => seconds(ms, lang),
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

/** Lets a page pass words to everything inside one interactive part. */
export const localized = <Props extends object>(Part: ComponentType<Props>) =>
  function Localized({ words, ...props }: Props & { words?: Words }) {
    return (
      <Language value={words}>
        <Part {...(props as unknown as Props)} />
      </Language>
    );
  };
