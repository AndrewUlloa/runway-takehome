import { ROUTES } from "@repo/shared/content/links";
// Finds pages in the browser. The build writes the entries (search/index.ts), so
// nothing a person types leaves the page.

export const GROUPS = [
  "Failure code",
  "Guides",
  "Models",
  "API reference",
  "Platform",
  "Releases",
] as const;
export type Group = (typeof GROUPS)[number];

export interface Entry {
  path: string;
  title: string;
  /** One line under the title. */
  text: string;
  group: Group;
  /** Other names for it, such as a model ID, and its headings. */
  names: string;
  /** Each word of the page once. */
  words: string;
}

/** Small words that don't have to match. */
const SMALL = new Set(
  "a an and are can do for from how i in is it my of on or the to what with".split(
    " ",
  ),
);
const LATIN = /^[\p{Script=Latin}\p{N}._-]+$/u;

export const simplify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’']/g, "");

/** Whole words, with names such as seedance2_6 kept in one piece. */
export const wordsOf = (text: string) =>
  simplify(text)
    .split(/[^\p{L}\p{N}._-]+/u)
    .map((word) => word.replace(/^[._-]+|[._-]+$/g, ""))
    .filter(Boolean);

/** The parts of a name: seedance2_6 is seedance, 2 and 6. */
const partsOf = (word: string) =>
  word.split(/[._-]+|(?<=\p{L})(?=\p{N})|(?<=\p{N})(?=\p{L})/u).filter(Boolean);

const everyWord = (text: string) => [
  ...new Set(wordsOf(text).flatMap((word) => [word, ...partsOf(word)])),
];

interface Field {
  words: readonly string[];
  text: string;
  weight: number;
}
export interface Prepared {
  entry: Entry;
  fields: readonly Field[];
}

const field = (text: string, weight: number): Field => ({
  words: everyWord(text),
  text: simplify(text),
  weight,
});

export const prepare = (entries: readonly Entry[]): Prepared[] =>
  entries.map((entry) => ({
    entry,
    fields: [
      field(entry.title, 10),
      field(entry.names, 6),
      field(entry.text, 4),
      field(entry.words, 1),
    ],
  }));

const QUICKSTART = /^quick(start?|sta?|s)?$/;

/** How well one word fits a page. 0 when it isn't there. */
function scoreWord({ fields }: Prepared, word: string) {
  let best = 0;
  for (const { words, text, weight } of fields) {
    if (weight <= best) break;
    // Japanese has no spaces, so its words are looked for anywhere.
    if (!LATIN.test(word)) {
      if (text.includes(word)) best = Math.max(best, weight);
    } else if (words.includes(word)) best = Math.max(best, weight);
    else if (word.length > 1 && words.some((item) => item.startsWith(word)))
      best = Math.max(best, weight * 0.7);
  }
  const parts = partsOf(word);
  if (parts.length < 2) return best;
  // Every part has to be in the same field.
  const found = fields.find(({ words }) =>
    parts.every((part) => words.includes(part)),
  );
  // A title that spells a name another way beats a page that mentions it.
  return Math.max(best, (found?.weight ?? 0) * 0.6);
}

function search(pages: readonly Prepared[], words: readonly string[]) {
  const needed = words.filter((word) => !SMALL.has(word));
  const asked = needed.length ? needed : words;
  const phrase = words.join(" ");
  return pages
    .flatMap((page) => {
      let score = 0;
      for (const word of asked) {
        const points = scoreWord(page, word);
        if (!points) return [];
        score += points;
      }
      const title = page.fields[0].text;
      if (title === phrase) score += 20;
      else if (title.includes(phrase)) score += 8;
      // "rate limit" is a name for the limits, though a model has "rate" in its title.
      else if (words.length > 1 && page.fields[1].text.includes(phrase))
        score += 6;
      // Someone who types "quick" wants the first quickstart, not a product's.
      if (
        page.entry.path.endsWith(ROUTES.quickstart) &&
        QUICKSTART.test(phrase)
      )
        score += 12;
      return [{ entry: page.entry, score: score / asked.length }];
    })
    .sort((a, b) => b.score - a.score);
}

/** The closest pages to a whole question, which rarely has all its words on one
 * page. A word that few pages have counts for more, so small words fall away in
 * every language. */
function closest(pages: readonly Prepared[], question: string) {
  const words = [...new Set(wordsOf(question).flatMap(pieces))]
    .map((word) => {
      const points = pages.map((page) => scoreWord(page, word));
      const found = points.filter(Boolean).length;
      return { word, points, rare: found && Math.log(pages.length / found) };
    })
    .filter(({ rare }) => rare > 1);
  const found = pages
    .map(({ entry }, index) => ({
      entry,
      score: words.reduce(
        (sum, { points, rare }) => sum + points[index] * rare,
        0,
      ),
    }))
    .filter(({ score }) => score)
    .sort((a, b) => b.score - a.score)
    .slice(0, CLOSEST);
  return { found, words: words.map(({ word }) => word) };
}
const CLOSEST = 6;

/** Japanese has no spaces, and Korean joins small words to longer ones. */
const pieces = (word: string) =>
  LATIN.test(word) || !("Segmenter" in Intl)
    ? [word]
    : [...new Intl.Segmenter(undefined, { granularity: "word" }).segment(word)]
        .filter(({ segment }) => segment.length > 1)
        .map(({ segment }) => segment);

/** The number of letters to add, drop, change or swap between two words. Stops
 * counting past the limit. */
export function distance(a: string, b: string, limit: number) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before: number[] = [];
  let last = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    for (let j = 1; j <= b.length; j += 1) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(
        last[j] + 1,
        row[j - 1] + 1,
        last[j - 1] + (same ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = last;
    last = row;
  }
  return last[b.length];
}

/** The closest word in a title or name, for one that is in no page. */
function correct(pages: readonly Prepared[], word: string) {
  if (word.length < 4 || pages.some((page) => scoreWord(page, word)))
    return word;
  const limit = word.length < 7 ? 1 : 2;
  let found = word;
  let least = limit + 1;
  for (const { fields } of pages)
    for (const { words } of fields.slice(0, 2))
      for (const item of words) {
        if (item.length < 4) continue;
        const steps = distance(word, item, limit);
        if (steps < least) {
          least = steps;
          found = item;
        }
      }
  return found;
}

const PER_GROUP = 5;
const MOST = 14;

export interface Results {
  groups: { group: Group; entries: Entry[] }[];
  count: number;
  /** What was searched for instead, after a spelling mistake. */
  corrected?: string;
  /** The words to mark in the results. */
  marked: readonly string[];
}

export function find(
  pages: readonly Prepared[],
  query: string,
  /** `loose` is for a whole question. */
  { exact = false, loose = false } = {},
): Results {
  let words = wordsOf(query);
  if (!words.length) return { groups: [], count: 0, marked: [] };
  let found = search(pages, words);
  if (loose) ({ found, words } = closest(pages, query));
  let corrected: string | undefined;
  if (!(found.length || exact || loose)) {
    const fixed = words.map((word) => correct(pages, word));
    if (fixed.join() !== words.join()) {
      found = search(pages, fixed);
      if (found.length) {
        words = fixed;
        corrected = fixed.join(" ");
      }
    }
  }

  // The group with the best match comes first.
  const groups: Results["groups"] = [];
  let count = 0;
  for (const { entry } of found) {
    if (count >= MOST) break;
    let place = groups.find(({ group }) => group === entry.group);
    if (!place) {
      place = { group: entry.group, entries: [] };
      groups.push(place);
    }
    if (place.entries.length >= PER_GROUP) continue;
    place.entries.push(entry);
    count += 1;
  }
  const marked = words.filter((word) => !SMALL.has(word));
  return { groups, count, corrected, marked: marked.length ? marked : words };
}

/** Splits a line into plain and matching parts. */
export function mark(line: string, words: readonly string[]) {
  const parts: { text: string; at: number; match: boolean }[] = [];
  let at = 0;
  for (const text of line.split(/([^\p{L}\p{N}._-]+)/u)) {
    if (!text) continue;
    const plain = simplify(text);
    const hit = words
      .filter((word) =>
        LATIN.test(word) ? plain.startsWith(word) : plain.includes(word),
      )
      .sort((a, b) => b.length - a.length)[0];
    // Accents can change a word's length, so those are marked whole.
    const start = hit ? plain.indexOf(hit) : 0;
    const cut =
      hit && plain.length === text.length
        ? [
            [text.slice(0, start), false],
            [text.slice(start, start + hit.length), true],
            [text.slice(start + hit.length), false],
          ]
        : [[text, Boolean(hit)]];
    for (const [piece, match] of cut as [string, boolean][]) {
      if (!piece) continue;
      const last = parts.at(-1);
      if (last && !last.match && !match) last.text += piece;
      else parts.push({ text: piece, at, match });
      at += piece.length;
    }
  }
  return parts;
}
