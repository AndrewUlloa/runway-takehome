import { LANGS } from "@repo/shared/content/locales";
import { describe, expect, it } from "vitest";
import { sectionsIn } from "../../content/ask-index";
import questions from "../../content/ask-questions.json";
import { suggestionsFor } from "../../content/ask-suggestions";
import { findPage, PAGES } from "../../content/pages";
import { citedIn } from "./cited";
import { mend } from "./mend";

describe("suggested questions", () => {
  it("offers four different ones on every page, in its language", () => {
    for (const page of PAGES) {
      const list = suggestionsFor(page, page.lang);
      expect(new Set(list).size, page.path).toBe(4);
      for (const question of list) {
        expect(question).not.toContain("{name}");
        expect(question.length, question).toBeLessThanOrEqual(110);
      }
    }
  });

  it("fits the page", () => {
    const [cost] = suggestionsFor(findPage("/guides/pricing"), "en");
    expect(cost).toBe("How much does a video cost?");
    expect(suggestionsFor(undefined, "en")).toHaveLength(4);
  });

  it("only names pages that exist, and has every language", () => {
    for (const [path, set] of Object.entries(questions)) {
      if (path.startsWith("/")) expect(findPage(path), path).toBeDefined();
      for (const lang of LANGS) expect(set[lang], path).toHaveLength(3);
    }
  });
});

describe("the index that answers come from", () => {
  it("holds every page of the docs", () => {
    for (const lang of LANGS) {
      const paths = new Set(sectionsIn(lang).map(({ path }) => path));
      for (const { path } of PAGES.filter((page) => page.lang === lang))
        expect(paths, path).toContain(path);
    }
  });
});

describe("an answer that is still arriving", () => {
  it("never shows half a mark", () => {
    const cases = {
      "Use **bold": "Use **bold**",
      "Use **bold*": "Use **bold**",
      "Use `code": "Use `code`",
      "Use `": "Use ",
      "It costs five [1": "It costs five",
      "It costs five [1, ": "It costs five",
      "See [the page](https://a.b": "See the page",
      "One\n- ": "One\n",
      "One\n``": "One\n",
      "One\n```py\nx = [1": "One\n```py\nx = [1",
      "Done.": "Done.",
    };
    for (const [before, after] of Object.entries(cases))
      expect(mend(before), before).toBe(after);
  });
});

describe("sources", () => {
  const sources = [1, 2, 3].map((id) => ({
    id,
    title: `Page ${id}`,
    heading: "",
    href: id === 3 ? "/1" : `/${id}`,
  }));

  it("lists the cited ones in order, once, and no made-up ones", () => {
    const cited = citedIn("Two [2], one [1, 2], again [3], none [9].", sources);
    expect(cited.map(({ id }) => id)).toEqual([2, 1]);
  });
});
