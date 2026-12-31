// Finds the sections of the docs that fit a question, by their words (BM25).
// Names such as "gen4.5" or "X-Runway-Version" have to match exactly here, and
// no other service or database is needed. The model can search again in its own
// words when the first sections don't answer.

import type { Section } from "@repo/shared/lib/ask";

/** Shorter sections than this count as this long, so a two-word section
 * doesn't win with one of them. */
const SHORT = 40;
/** How much a longer section is held back, and how fast repeats stop counting. */
const LENGTH = 0.6;
const REPEATS = 1.3;
const IN_TITLE = 3;
const IN_HEADING = 4;
/** The page being read is the likeliest subject. */
const THIS_PAGE = 1.5;
/** Release posts repeat what the guides say, and get old. */
const OLD_NEWS = 0.6;
/** Pages of the console ask a visitor to sign up first, so a guide that says
 * the same goes before them. */
const BEHIND_SIGN_UP = 0.7;

/** Words that are in most questions, without accents. */
const COMMON = new Set(
  `a an and any one much are as at be by can could did do does for from get have how i if in into is it its me my of on or our should so that the their them then there these this to use using was we what when where which who why will with would you your
  au aux avec ce ces cette comment dans de des du elle en est et faire faut il j je la le les leur ma mes mon ne nous on ou par pas peut peux pour puis quand que quel quelle quelles quels qui quoi sa se ses son sont sur un une vos votre vous y
  ao aos as com como da das de do dos e ela ele em essa esse esta este eu faco isso isto mais meu meus minha na nas no nos o os ou para pela pelo por posso qual quais quando que se sem ser seu seus sua um uma voce`.split(
    /\s+/,
  ),
);

/** What people type, and the words that the docs use for it. */
const SAME = [
  "cost price pricing expensive cheap cheapest charge fee credits",
  "rotate rotation revoke replace leaked",
  "refund return credits back",
  "sso saml single sign-on",
  "concurrent concurrency parallel simultaneous once throttled limits tiers",
  "slow faster latency speed",
  "expire expires last lasts retention",
  "trial free playground sandbox",
  "cancel stop delete",
  "commercial attribution rights license",
  "coute cout prix tarif cher credits",
  "remboursement rembourser credits",
  "annuler arreter supprimer",
  "custa custo preco valor caro creditos",
  "reembolso creditos",
  "cancelar interromper excluir",
  "いくら 料金 価格 値段 費用 クレジット",
  "返金 クレジット",
  "交換 置き換え ローテーション",
  "キャンセル 停止 削除",
  "얼마 가격 요금 비용 크레딧",
  "환불 크레딧",
  "취소 중단 삭제",
];

const RUNS_ON =
  /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}ー]+/gu;

/** Longer forms of an English, French or Portuguese word count as the word. */
const stem = (word: string) =>
  /^\p{Script=Latin}{5,}$/u.test(word)
    ? word.replace(/(?:ing|ed|ly|es|s|e)$/, "")
    : word.replace(/(?<=^\p{Script=Latin}{3})s$/u, "");

export function wordsOf(text: string): string[] {
  const plain = text
    .normalize("NFKC")
    .replace(/([\p{Ll}\d])(\p{Lu})/gu, "$1 $2")
    .toLowerCase()
    .normalize("NFD")
    // Only Latin accents. A Japanese or Korean mark changes the letter.
    .replace(/(?<=\p{Script=Latin})\p{M}+/gu, "")
    .normalize("NFC");
  const words: string[] = [];
  // Japanese and Korean words run together, so each pair of letters counts.
  for (const [run] of plain.matchAll(RUNS_ON)) {
    const letters = [...run];
    if (letters.length === 1) words.push(run);
    for (let at = 1; at < letters.length; at += 1)
      words.push(`${letters[at - 1]}${letters[at]}`);
  }
  const rest = plain.replace(RUNS_ON, " ");
  // "gen4.5" is one name, and people also type "gen 4.5".
  for (const [name] of rest.matchAll(/[\p{L}\d]+(?:[._-][\p{L}\d]+)+/gu))
    words.push(name.replace(/[._-]/g, ""));
  for (const [name] of rest.matchAll(
    /\p{L}{2,}[ -]\d+(?:\.\d+)?(?![\p{L}\d])/gu,
  ))
    words.push(name.replace(/[ .-]/g, ""));
  for (const word of rest.split(/[^\p{L}\d]+/u))
    if (word && !COMMON.has(word)) words.push(stem(word));
  return words;
}

const SAME_WORDS = SAME.map((line) => wordsOf(line));

/** The words to look for, and how much each counts. */
function wanted(text: string) {
  const own = wordsOf(text);
  const words = new Map(own.map((word) => [word, 1]));
  for (const group of SAME_WORDS)
    if (group.some((word) => own.includes(word)))
      for (const word of group) if (!words.has(word)) words.set(word, 0.4);
  return words;
}

export const isConsole = ({ path }: Pick<Section, "path">) =>
  /^\/(?:[a-z-]+\/)?console(?:\/|$)/.test(path);

const withoutCode = (text: string) => text.replace(/^```[\s\S]*?^```/gm, "");

export interface Index {
  sections: readonly Section[];
  /** For each word, the sections that have it and how often. */
  found: Map<string, Map<number, number>>;
  lengths: readonly number[];
  average: number;
}

export function indexOf(sections: readonly Section[]): Index {
  const found: Index["found"] = new Map();
  const lengths = sections.map(({ title, heading, text }, at) => {
    let length = 0;
    const add = (words: string[], weight: number) => {
      for (const word of words) {
        const where = found.get(word) ?? new Map<number, number>();
        where.set(at, (where.get(at) ?? 0) + weight);
        found.set(word, where);
      }
      length += words.length;
    };
    add(wordsOf(title), IN_TITLE);
    add(wordsOf(heading), IN_HEADING);
    add(wordsOf(withoutCode(text)), 1);
    return length;
  });
  return {
    sections,
    found,
    lengths,
    average: lengths.reduce((sum, length) => sum + length, 0) / lengths.length,
  };
}

function scoresOf(index: Index, text: string, weight: number) {
  const scores = new Map<number, number>();
  for (const [word, counts] of wanted(text)) {
    const where = index.found.get(word);
    if (!where) continue;
    const rare = Math.log(
      1 + (index.sections.length - where.size + 0.5) / (where.size + 0.5),
    );
    for (const [at, times] of where) {
      const long =
        1 -
        LENGTH +
        (LENGTH * Math.max(index.lengths[at], SHORT)) / index.average;
      const score = (times * (REPEATS + 1)) / (times + REPEATS * long);
      scores.set(at, (scores.get(at) ?? 0) + weight * counts * rare * score);
    }
  }
  return scores;
}

export interface Query {
  text: string;
  /** The question before, which "and in Python?" needs. */
  before?: string;
  /** The page being read. */
  path?: string;
  /** Sections the model already has. */
  not?: ReadonlySet<Section>;
  limit: number;
  /** Leaves out what doesn't help this reader. */
  skip?: (section: Section) => boolean;
  /** At least this many from the page being read. */
  fromPage?: number;
}

export function retrieve(
  index: Index,
  { text, before = "", path, not, limit, skip, fromPage = 0 }: Query,
): Section[] {
  const scores = scoresOf(index, text, 1);
  for (const [at, score] of scoresOf(index, before, 0.35))
    scores.set(at, (scores.get(at) ?? 0) + score);

  const ranked = [...scores]
    .map(([at, score]) => {
      const section = index.sections[at];
      if (section.path === path) return { section, score: score * THIS_PAGE };
      const [, area] =
        /\/(releases|changelog|console)(\/|$)/.exec(section.path) ?? [];
      const held = area === "console" ? BEHIND_SIGN_UP : area ? OLD_NEWS : 1;
      return { section, score: score * held };
    })
    .sort((one, other) => other.score - one.score);

  const picked: Section[] = [];
  const texts = new Set<string>();
  const pick = (section: Section) => {
    // Many reference pages repeat the same section word for word.
    if (not?.has(section) || skip?.(section) || texts.has(section.text)) return;
    texts.add(section.text);
    picked.push(section);
  };

  // The page's first lines say what it is about, in few words that a search can
  // miss. When a question has no words to look for, the rest stands in too.
  const own = [
    ...index.sections.filter((section) => section.path === path).slice(0, 1),
    ...ranked.map(({ section }) => section),
    ...index.sections,
  ].filter((section) => section.path === path);
  for (const section of new Set(own)) {
    if (picked.length >= fromPage) break;
    pick(section);
  }
  for (const { section } of ranked) {
    if (picked.length >= limit) break;
    const same = picked.filter(({ path }) => path === section.path).length;
    // One long page shouldn't crowd out the others.
    if (section.path === path || same < 3) pick(section);
  }
  return picked;
}
