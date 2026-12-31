// Picks the prepared answer for a question. This runs in the browser, so the
// question never leaves it.

import type { Lang } from "@repo/shared/content/locales";
import type { Language } from "@repo/shared/sim/code";

/** Text can differ by code language. It follows the page's language tabs. */
export type ByLanguageText = string | Record<Language, string>;

export type Block =
  | {
      kind: "text";
      /** Backticks mark code, and square brackets mark the link. */
      text: ByLanguageText;
      href?: string;
    }
  | { kind: "code"; code: ByLanguageText; title: string };

export interface Answer {
  id: string;
  question: string;
  /** Any one of these finds the answer. Every word in it must be there, and a
   * word also matches its longer forms, so "fail" finds "failed". */
  match: readonly string[];
  /** The English words, on a translated page. */
  matchEnglish?: readonly string[];
  blocks: readonly Block[];
  sources: readonly { label: string; href: string }[];
}

export const inLanguage = (text: ByLanguageText, language: Language) =>
  typeof text === "string" ? text : text[language];

/** Subjects that the Quickstart doesn't cover. Without this list, "How much
 * does an image cost?" would get the price of a video. */
const NOT_COVERED: Record<Lang, RegExp> = {
  en: /\b(40[045]\b|50[0234]\b|3d|act.?two|aleph|audio|avatar|cancel|character|commercial|copyright|delete|enterprise|image|invoice|lip.?sync|mcp|music|photo|plugin|recipe|refund|router|sound|speech|style|team|upscal|voice|webhook|workflow)/,
  ja: /画像|音声|音楽|声|写真|返金|請求書|領収書|キャンセル|削除|商用|著作権|チーム|企業|エンタープライズ|キャラクター|アバター|アップスケール|レシピ|ワークフロー|プラグイン|ルーター|スタイル/,
  ko: /이미지|오디오|음성|음악|목소리|사진|환불|청구서|영수증|취소|삭제|상업|저작권|팀|기업|엔터프라이즈|캐릭터|아바타|업스케일|레시피|워크플로|플러그인|라우터|스타일/,
  fr: /\b(annul|commercia|droits? d auteur|entreprise|equipe|facture|musique|personnage|recette|rembours|routeur|son\b|supprim|voix)/,
  "pt-br":
    /\b(apagar|cancel|comercia|direitos? autora|empresa|equipe|estilo|excluir|fatura|foto|imagem|imagens|musica|nota fiscal|personagem|receita|reembols|roteador|som\b|voz)/,
};

/** Japanese and Korean words run together, so any part of the text counts. */
const RUNS_ON: readonly Lang[] = ["ja", "ko"];

function simplify(text: string, lang: Lang) {
  // Full-width letters and digits become plain ones.
  const plain = text.normalize("NFKC").toLowerCase();
  const letters =
    lang === "fr" || lang === "pt-br"
      ? plain.normalize("NFD").replace(/\p{M}/gu, "").replace(/[’']/g, " ")
      : plain.replace(/[’']/g, "");
  return letters.replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim();
}

function best(
  answers: readonly Answer[],
  match: (answer: Answer) => readonly string[],
  has: (stem: string) => boolean,
) {
  let found: Answer | null = null;
  let most = 0;
  for (const answer of answers) {
    for (const phrase of match(answer)) {
      const stems = phrase.split(" ");
      // The phrase with more words says more about the question.
      if (stems.length > most && stems.every(has)) {
        found = answer;
        most = stems.length;
      }
    }
  }
  return found;
}

export function findAnswer(
  answers: readonly Answer[],
  question: string,
  lang: Lang = "en",
): Answer | null {
  const asked = simplify(question, lang);
  const exact = answers.find(
    (answer) => simplify(answer.question, lang) === asked,
  );
  if (exact) return exact;
  if (NOT_COVERED[lang].test(asked) || NOT_COVERED.en.test(asked)) return null;

  const words = asked.split(" ");
  const starts = (stem: string) => words.some((word) => word.startsWith(stem));
  return (
    best(
      answers,
      ({ match }) => match,
      RUNS_ON.includes(lang) ? (stem) => asked.includes(stem) : starts,
    ) ??
    // People also type English on a translated page. It comes second, because
    // "env" starts the French "envoyer" too.
    best(answers, ({ matchEnglish }) => matchEnglish ?? [], starts)
  );
}
