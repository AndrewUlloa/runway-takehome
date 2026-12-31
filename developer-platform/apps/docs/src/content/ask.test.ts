import { TRANSLATED } from "@repo/shared/content/locales";
import { describe, expect, it } from "vitest";
import { referenceIn } from "../api/reference";
import { answers, suggestions } from "./ask";
import { findAnswer } from "./ask-match";
import { findContent } from "./content";

const guides = import.meta.glob<string>("../articles/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const ANSWERS = answers("en");
const SUGGESTIONS = suggestions("en");

const find = (question: string) => findAnswer(ANSWERS, question)?.id ?? null;

describe("Ask AI", () => {
  it("finds the answer to every question it offers", () => {
    for (const { id, question } of ANSWERS) expect(find(question)).toBe(id);
    expect(SUGGESTIONS).toHaveLength(4);
  });

  it.each([
    ["how much is a 5 second video", "price"],
    ["I'm getting 401 unauthorized", "unauthorized"],
    ["where do I save my API key?", "save-key"],
    ["create an api key", "key"],
    ["npm install", "install"],
    ["my task says THROTTLED", "throttled"],
    ["does a failed task cost credits", "failed"],
    ["I ran out of credits", "credits"],
    ["is there a free trial", "try"],
    ["how long does it take", "ready"],
    ["can I make vertical clips", "length"],
    ["when do links expire", "download"],
    ["which python version do i need", "runtime"],
    ["what does 429 mean", "too-many"],
    ["what does error code 429 mean", "too-many"],
    ["what does error code 401 mean", "unauthorized"],
    ["am I at my limit", "throttled"],
    ["does it work with node 18", "runtime"],
    ["what version of the API do I use", "version"],
    ["install the python sdk", "install"],
  ])("understands %j", (question, id) => {
    expect(find(question)).toBe(id);
  });

  it.each([
    "How much does an image cost?",
    "Can I get a refund?",
    "Do you support webhooks?",
    "What is the weather like?",
    "what does error code 503 mean",
    "hello",
    "???",
  ])("says it has no answer for %j", (question) => {
    expect(find(question)).toBeNull();
  });

  it("links only to sections that exist", () => {
    for (const { sources } of ANSWERS) {
      expect(sources.length).toBeGreaterThan(0);
      for (const { href } of sources) {
        const [path, id] = href.split("#");
        const page = findContent(path);
        expect(page, href).toBeDefined();
        if (id) expect(page?.anchors).toContain(id);
      }
    }
  });

  it("uses only words that the pages it links to have", () => {
    const plain = (text: string) => text.replace(/[`[\]]|\([^)]*\)/g, "");
    for (const { blocks, sources } of ANSWERS) {
      const pages = sources.map(
        ({ href }) => guides[`../articles${href.split("#")[0]}.md`],
      );
      const markdown = pages.join("\n");
      for (const block of blocks) {
        if (block.kind === "code" || typeof block.text !== "string") continue;
        // The reference has the endpoints, and the model pages don't.
        const [, endpoint] =
          /^\*{0,2}Endpoint\*{0,2}: `POST (.+)`\.$/.exec(block.text) ?? [];
        if (endpoint) {
          const known = referenceIn("en").map(({ address }) => address);
          expect(known).toContain(endpoint);
          continue;
        }
        const text = plain(block.text)
          .replace(/^(Length|Size|Endpoint|Model|API version): /, "")
          .replace(/\.$/, "");
        expect(plain(markdown)).toContain(text);
      }
    }
  });

  it.each(TRANSLATED)("answers every question it offers in %s", (lang) => {
    const all = answers(lang);
    for (const { id, question, blocks, sources } of all) {
      expect(findAnswer(all, question, lang)?.id).toBe(id);
      // The links stay in the reader's language.
      for (const block of blocks)
        if (block.kind === "text" && block.href)
          expect(block.href).toMatch(new RegExp(`^/${lang}/`));
      // A guide that isn't translated yet opens in English.
      for (const { href } of sources) {
        const [path] = href.split("#");
        const inEnglish = findContent(path) && !findContent(path, lang);
        if (!inEnglish) expect(href).toMatch(`/${lang}/`);
      }
    }
    expect(all.map(({ id }) => id)).toEqual(ANSWERS.map(({ id }) => id));
  });

  it.each([
    ["ja", "5秒の動画はいくら", "price"],
    ["ja", "４０１エラーになります", "unauthorized"],
    ["ja", "APIキーを作成したい", "key"],
    ["ja", "キーはどこに保存する？", "save-key"],
    ["ja", "失敗したタスクにクレジットはかかる？", "failed"],
    ["ja", "クレジットが足りない", "credits"],
    ["ja", "縦の動画は作れますか", "length"],
    ["ja", "ダウンロードの方法", "download"],
    ["ja", "無料で試せますか", "try"],
    ["ja", "Pythonのバージョンは？", "runtime"],
    ["ja", "APIのバージョンは？", "version"],
    ["ja", "429とは何ですか", "too-many"],
    ["ja", "タスクがTHROTTLEDです", "throttled"],
    ["ja", "エラーコード503", null],
    ["ja", "画像の料金はいくら", null],
    ["ko", "5초 영상은 얼마예요", "price"],
    ["ko", "키를 어디에 저장하나요", "save-key"],
    ["ko", "API 키를 만들고 싶어요", "key"],
    ["ko", "실패한 작업도 크레딧이 드나요", "failed"],
    ["ko", "크레딧이 부족해요", "credits"],
    ["ko", "얼마나 걸리나요", "ready"],
    ["ko", "무료로 사용해 볼 수 있나요", "try"],
    ["ko", "세로 영상을 만들 수 있나요", "length"],
    ["ko", "파이썬 버전은 뭐가 필요해요", "runtime"],
    ["ko", "429는 무슨 뜻이에요", "too-many"],
    ["ko", "이미지 비용은 얼마인가요", null],
    ["fr", "quel est le prix d’une vidéo de 5 secondes", "price"],
    ["fr", "où enregistrer ma clé ?", "save-key"],
    ["fr", "j'ai une erreur 401", "unauthorized"],
    ["fr", "je n'ai plus de crédits", "credits"],
    ["fr", "une tâche échouée coûte-t-elle des crédits", "failed"],
    ["fr", "combien de temps ça prend", "ready"],
    ["fr", "comment envoyer une requête", "send"],
    ["fr", "est-ce que je peux essayer gratuitement", "try"],
    ["fr", "créer une vidéo verticale", "length"],
    ["fr", "quelle version de Python faut-il", "runtime"],
    ["fr", "que veut dire le code erreur 429", "too-many"],
    ["fr", "combien coûte une image", null],
    ["pt-br", "qual é o preço de um vídeo", "price"],
    ["pt-br", "onde salvo minha chave?", "save-key"],
    ["pt-br", "quero criar uma chave", "key"],
    ["pt-br", "fiquei sem créditos", "credits"],
    ["pt-br", "tarefa com falha gasta crédito?", "failed"],
    ["pt-br", "quanto tempo demora", "ready"],
    ["pt-br", "como baixar o vídeo", "download"],
    ["pt-br", "é grátis?", "try"],
    ["pt-br", "como criar um vídeo vertical", "length"],
    ["pt-br", "qual versão do node preciso", "runtime"],
    ["pt-br", "o que é o código de erro 429", "too-many"],
    ["pt-br", "quanto custa uma imagem", null],
  ] as const)("understands %s %j", (lang, question, id) => {
    expect(findAnswer(answers(lang), question, lang)?.id ?? null).toBe(id);
  });

  it.each([
    ["ja", "npm install", "install"],
    ["ko", "how much does it cost", "price"],
    ["fr", "where do I save my API key", "save-key"],
    ["pt-br", "my task is throttled", "throttled"],
  ] as const)("understands English on a %s page", (lang, question, id) => {
    expect(findAnswer(answers(lang), question, lang)?.id).toBe(id);
  });
});
