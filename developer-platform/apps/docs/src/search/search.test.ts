import { describe, expect, it } from "vitest";
import { PAGES } from "../content/pages";
import { entriesFor } from ".";
import { distance, find, mark, prepare } from "./match";

const pages = prepare(entriesFor("en"));
const first = (query: string) => find(pages, query).groups[0]?.entries[0];

describe("search", () => {
  it("finds every page by its title", () => {
    for (const { path, title } of PAGES.filter(({ lang }) => lang === "en")) {
      const found = find(pages, title).groups.flatMap(({ entries }) => entries);
      expect(
        found.map((entry) => entry.path),
        title,
      ).toContain(path);
    }
  });

  it("finds names however they are typed", () => {
    for (const query of ["seedance2_6", "seedance 2.6", "Seedance2.6"])
      expect(first(query)?.path).toBe("/models/seedance2_6");
    expect(first("Seedance 2")?.path).toMatch(/^\/models\/seedance2/);
    expect(first("quick")?.path).toBe("/guides/quickstart");
  });

  it("finds the limits by the words people use for them", () => {
    const found = find(pages, "rate limit").groups.flatMap(({ entries }) =>
      entries.map(({ path }) => path),
    );
    for (const path of ["/guides/limits", "/errors/errors"])
      expect(found).toContain(path);
    expect(found[0]).toBe("/guides/limits");
  });

  it("finds a page by the console's own words, in every language", () => {
    for (const query of [
      "rotate",
      "rotate key",
      "rotate keys",
      "rotating",
      "revoke key",
    ])
      expect(first(query)?.path, query).toBe("/guides/api-keys");
    expect(first("budget")?.path).toBe("/guides/projects-and-environments");
    expect(first("receipt")?.path).toBe("/console/billing");
    expect(first("auto top-up")?.path).toBe("/usage/autobilling");
    const queries = {
      ja: "キー ローテーション",
      ko: "키 교체",
      fr: "renouveler clé",
      "pt-br": "rotacionar chave",
    };
    for (const [lang, query] of Object.entries(queries)) {
      const all = prepare(entriesFor(lang as keyof typeof queries));
      const { groups } = find(all, query);
      expect(groups[0]?.entries[0].path, lang).toBe(`/${lang}/guides/api-keys`);
    }
  });

  it("never shows two pages with one name in the same group", () => {
    const names = pages
      .filter(({ entry }) => !entry.path.includes("#"))
      .map(({ entry }) => `${entry.group}: ${entry.title}`);
    expect(names).toEqual([...new Set(names)]);
  });

  it("finds an endpoint by its address, not by the language of its sample", () => {
    expect(first("/v1/image_to_video")?.path).toBe("/api/image-to-video");
    expect(first("image_to_video")?.path).toBe("/api/image-to-video");
    const php = entriesFor("en").filter(({ words }) =>
      words.split(" ").includes("curl_init"),
    );
    expect(php.map(({ path }) => path)).not.toContain("/api/image-to-video");
  });

  it("ignores small words, but not when there is nothing else", () => {
    expect(first("how do I make my first video")?.path).toBe(
      "/guides/quickstart",
    );
    expect(find(pages, "the").count).toBeGreaterThan(0);
  });

  it("corrects a spelling mistake unless told not to", () => {
    const fixed = find(pages, "seedanse");
    expect(fixed.corrected).toBe("seedance");
    expect(fixed.count).toBeGreaterThan(0);
    expect(find(pages, "seedanse", { exact: true }).count).toBe(0);
    expect(find(pages, "seedance").corrected).toBeUndefined();
    expect(distance("chagnelog", "changelog", 2)).toBe(1);
  });

  it("gives nothing for nonsense, spaces or signs", () => {
    for (const query of ["xqzvwkj", "   ", "()*[", "?"])
      expect(find(pages, query).count).toBe(0);
  });

  it("looks in the reader's language", () => {
    const french = entriesFor("fr").map(({ path }) => path);
    expect(french).toContain("/fr/guides/quickstart");
    expect(french).not.toContain("/guides/quickstart");
    expect(french).toContain("/fr/releases");
    expect(french).toContain("/fr/changelog");
    expect(french).not.toContain("/changelog");
    const change = entriesFor("fr").find(({ title }) =>
      title.startsWith("Tripo H3.5 "),
    );
    expect(change?.path).toBe(
      "/fr/changelog#2026-12-21-tripo-h3-5-on-runway-dev",
    );
    expect(find(prepare(entriesFor("ja")), "動画").count).toBeGreaterThan(0);
  });

  it("marks what matched and keeps the text whole", () => {
    const parts = mark("Seedance 2.6 makes clips", ["seed"]);
    expect(parts.filter(({ match }) => match).map(({ text }) => text)).toEqual([
      "Seed",
    ]);
    for (const line of ["Créez votre vidéo", "動画を作る", "a  b — c"])
      expect(
        mark(line, ["vid", "動画", "b"])
          .map(({ text }) => text)
          .join(""),
      ).toBe(line);
  });

  it("finds the closest pages to a whole question, in every language", () => {
    const questions = {
      en: "How much does an image cost?",
      ja: "画像の料金はいくらですか？",
      ko: "이미지 비용은 얼마인가요?",
      fr: "Combien coûte une image ?",
      "pt-br": "Quanto custa uma imagem?",
    };
    for (const [lang, question] of Object.entries(questions)) {
      const all = prepare(entriesFor(lang as keyof typeof questions));
      const { count } = find(all, question, { loose: true });
      expect(count, lang).toBeGreaterThan(0);
    }
    const { groups } = find(pages, "Can I upload a file?", { loose: true });
    const closest = groups.map(({ entries }) => entries[0].path);
    expect(closest.slice(0, 2)).toEqual([
      "/api/create-upload",
      "/assets/uploads",
    ]);
    expect(find(pages, "xqzw blorp", { loose: true }).count).toBe(0);
  });
});
