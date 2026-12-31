// Made-up figures for docs analytics. Nothing here is measured. The
// real page views are in Vercel Web Analytics. The same page always gets the same figures.

import { LANGS, type Lang } from "@repo/shared/content/locales";
import type { PageType } from "@repo/shared/content/page";
import type { GraphLink, GraphPage, GraphSearch } from "./graph";

/** The last day with figures. */
export const LAST_DAY = "2026-12-29";
export const RANGES = [7, 28, 90] as const;
export type Range = (typeof RANGES)[number];

/** Below this, a share says more about chance than about the page. */
export const FEW_VISITS = 100;
/** Below this many people, a first result could point to one of them. */
export const FEW_AGREED = 50;

export const ASSISTANTS = ["ChatGPT", "Claude", "Gemini", "Other assistants"];
const REASONS = [
  "Something is missing",
  "Code did not work",
  "Hard to follow",
  "Out of date",
];

/** People on a usual weekday, in every language. */
const USUAL: Record<PageType, number> = {
  home: 420,
  quickstart: 360,
  guide: 90,
  concept: 40,
  model: 70,
  recipe: 45,
  reference: 110,
  policy: 14,
  release: 30,
  platform: 120,
};

/** The share of visits in each language, in the order of LANGS. */
const LANGUAGE_SHARES = [70, 10, 7, 7, 6];

/** A number from 0 to 1 that depends only on the text. */
export function chance(text: string) {
  let hash = 2166136261;
  for (const letter of text) {
    hash ^= letter.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  return ((hash ^ (hash >>> 16)) >>> 0) / 2 ** 32;
}

/** Splits a whole number by weight, so that the parts add up to it. */
export function split(total: number, weights: readonly number[]) {
  const sum = weights.reduce((a, b) => a + b, 0);
  let given = 0;
  let passed = 0;
  return weights.map((weight) => {
    passed += weight;
    const next = Math.round((total * passed) / sum);
    const part = next - given;
    given = next;
    return part;
  });
}

const DAY = 86_400_000;
const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);
/** The days of a range, oldest first, as YYYY-MM-DD. */
export const daysOf = (range: number, before = 0) =>
  Array.from({ length: range }, (_, index) =>
    isoDay(Date.parse(LAST_DAY) - (before + range - 1 - index) * DAY),
  );

/** Release posts have a day they came out. Other pages were always there. */
export const publishedOn = ({ path, updated }: GraphPage) =>
  path.startsWith("/releases/") ? updated : undefined;

function visitsOn(page: GraphPage, date: string, lang?: Lang) {
  const published = publishedOn(page);
  if (published && date < published) return { people: 0, agents: 0 };
  const weekday = new Date(date).getUTCDay();
  const weekend = weekday === 0 || weekday === 6 ? 0.55 : 1;
  const monthsAgo = (Date.parse(LAST_DAY) - Date.parse(date)) / DAY / 30;
  const size = USUAL[page.type] * (0.4 + 1.4 * chance(page.path));
  const wave = (end: string) => 0.9 + 0.2 * chance(page.path + date + end);
  const all = {
    people: size * weekend * wave("p") * (1 - 0.05 * monthsAgo),
    agents:
      size *
      (0.3 + 0.7 * chance(`${page.path}a`)) *
      wave("a") *
      (1 - 0.14 * monthsAgo),
  };
  const part = (visits: number) => {
    const whole = Math.round(visits);
    return lang ? split(whole, LANGUAGE_SHARES)[LANGS.indexOf(lang)] : whole;
  };
  return { people: part(all.people), agents: part(all.agents) };
}

const add = (numbers: readonly number[]) =>
  numbers.reduce((sum, value) => sum + value, 0);

export interface PageFigures {
  page: GraphPage;
  /** One for each day of the range. */
  daily: { people: number; agents: number }[];
  people: number;
  agents: number;
  /** In the same number of days before. */
  before: { people: number; agents: number };
  /** Visits that copied code. Undefined when the page has no code. */
  copies?: number;
  /** People who let us link their visits to API calls. */
  agreed: number;
  /** Those who made their first video after this page. */
  succeeded: number;
  votes: number;
  helpful: number;
  /** Visits from a link in each assistant. */
  assistants: number[];
  /** The share of code copies that is usual for this type of page. */
  usualCopies?: number;
  needsWork: boolean;
}

function figuresOf(page: GraphPage, range: Range, lang?: Lang): PageFigures {
  const { path } = page;
  const on = (days: readonly string[]) =>
    days.map((date) => visitsOn(page, date, lang));
  const sum = (daily: PageFigures["daily"]) => ({
    people: add(daily.map(({ people }) => people)),
    agents: add(daily.map(({ agents }) => agents)),
  });
  const daily = on(daysOf(range));
  const { people, agents } = sum(daily);
  const share = (name: string, least: number, most: number) =>
    least + (most - least) * chance(path + name);
  const agreed = Math.round(people * share("agreed", 0.3, 0.5));
  const votes = Math.round(people * share("votes", 0.015, 0.035));
  return {
    page,
    daily,
    people,
    agents,
    before: sum(on(daysOf(range, range))),
    copies: page.hasCode
      ? Math.round(people * share("copies", 0.08, 0.5))
      : undefined,
    agreed,
    succeeded: Math.round(agreed * share("succeeded", 0.08, 0.34)),
    votes,
    helpful: Math.round(votes * share("helpful", 0.55, 0.96)),
    assistants: split(
      Math.round(people * share("assistants", 0.05, 0.16)),
      ASSISTANTS.map(
        (name, index) => [48, 31, 14, 7][index] * share(name, 0.6, 1.4),
      ),
    ),
    needsWork: false,
  };
}

/** Pages of one type need at least this many to be compared. */
const FEWEST_TO_COMPARE = 4;

/** A page needs work when it's in the top quarter of its type for visits and
 * the bottom quarter for code copies. */
export function figuresFor(
  pages: readonly GraphPage[],
  range: Range,
  lang?: Lang,
): PageFigures[] {
  const all = pages.map((page) => figuresOf(page, range, lang));
  const copyShare = ({ copies = 0, people }: PageFigures) => copies / people;
  for (const type of new Set(pages.map(({ type }) => type))) {
    const same = all.filter(
      ({ page, copies, people }) =>
        page.type === type && copies !== undefined && people >= FEW_VISITS,
    );
    if (same.length < FEWEST_TO_COMPARE) continue;
    const quarter = Math.floor(same.length / 4);
    const byCopies = [...same].sort((a, b) => copyShare(a) - copyShare(b));
    const quiet = byCopies.slice(0, quarter);
    const usual = copyShare(byCopies[Math.floor(same.length / 2)]);
    for (const item of same) item.usualCopies = usual;
    for (const item of [...same]
      .sort((a, b) => b.people - a.people)
      .slice(0, quarter))
      item.needsWork = quiet.includes(item);
  }
  return all;
}

export const total = (
  figures: readonly PageFigures[],
  key:
    | "people"
    | "agents"
    | "agreed"
    | "copies"
    | "succeeded"
    | "votes"
    | "helpful",
) => add(figures.map((item) => item[key] ?? 0));

/** At most this share of a page's visits comes from links in the docs. The rest
 * comes from search, assistants and other sites. */
const FROM_LINKS = 0.7;

/** How often people followed each link. The links into a page share its visits,
 * so they never add up to more than it has, however many there are. */
export function clicksByLink(
  links: readonly GraphLink[],
  figures: readonly PageFigures[],
) {
  const people = new Map(figures.map((one) => [one.page.path, one.people]));
  const tries = links.map(({ from, to, place }) => ({
    to,
    clicks:
      (people.get(from) ?? 0) * (0.01 + 0.09 * chance(`${from}>${to}${place}`)),
  }));
  const into = new Map<string, number>();
  for (const { to, clicks } of tries)
    into.set(to, (into.get(to) ?? 0) + clicks);
  return new Map(
    links.map((link, index) => {
      const { to, clicks } = tries[index];
      const room = ((people.get(to) ?? 0) * FROM_LINKS) / (into.get(to) || 1);
      return [link, Math.floor(clicks * Math.min(1, room))];
    }),
  );
}

/** Why people said a page did not help. */
export function reasonsFor({ page, votes, helpful }: PageFigures) {
  const parts = split(
    votes - helpful,
    REASONS.map((name) => 0.2 + chance(page.path + name)),
  );
  return REASONS.map((name, index) => ({ name, value: parts[index] })).sort(
    (a, b) => b.value - a.value,
  );
}

/** How often each search ran, and how many opened a result or tried again. */
export const searchFigures = (
  searches: readonly GraphSearch[],
  range: Range,
  lang?: Lang,
) =>
  searches
    .map((search) => {
      const { query, results } = search;
      const all = Math.round(
        range * (results ? 3 + 15 * chance(query) : 1 + 6 * chance(query)),
      );
      const times = lang
        ? split(all, LANGUAGE_SHARES)[LANGS.indexOf(lang)]
        : all;
      const share = results ? 0.55 + 0.38 * chance(`${query}o`) : 0;
      return {
        ...search,
        times,
        opened: Math.round(times * share),
        again: Math.round(times * (0.08 + 0.2 * chance(`${query}a`))),
      };
    })
    .sort((a, b) => b.times - a.times);

/** The rest start on another site or on a page that isn't listed. */
const SEARCHES_AFTER_A_PAGE = 0.6;

/** What people searched for most after one page. Every page gets a part of a
 * search's total, so the parts never add up to more than it. */
export function searchesAfter(
  { page }: PageFigures,
  all: readonly PageFigures[],
  searches: ReturnType<typeof searchFigures>,
) {
  const at = all.findIndex((item) => item.page.path === page.path);
  return searches
    .map(({ query, times }) => ({
      name: query,
      value: split(
        Math.round(times * SEARCHES_AFTER_A_PAGE),
        all.map((item) => item.people * (0.1 + chance(item.page.path + query))),
      )[at],
    }))
    .filter(({ value }) => value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, 4);
}
