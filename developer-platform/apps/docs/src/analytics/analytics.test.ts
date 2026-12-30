import type { PageType } from "@repo/shared/content/page";
import { describe, expect, it } from "vitest";
import { roundUp } from "../components/analytics/Chart";
import { linkCounts } from "../components/analytics/views";
import { findPage } from "../content/pages";
import {
  clicksByLink,
  daysOf,
  FEW_VISITS,
  figuresFor,
  LAST_DAY,
  searchesAfter,
  searchFigures,
  split,
  total,
} from "./figures";
import { type GraphPage, graph, linksOf } from "./graph";
import { needsOf } from "./needs";
import { VIEWS } from "./views";

const real = graph();
const page = (path: string, type: PageType, hasCode = true): GraphPage => ({
  path,
  title: path,
  type,
  typeName: type,
  updated: LAST_DAY,
  hasCode,
});

describe("links between pages", () => {
  it("reads both places, once each, and leaves out the page itself", () => {
    const site = "https://first-call-demo.vercel.app";
    const markdown = `---
related: [${site}/b, ${site}/a]
---
[B](${site}/b.md) [B](${site}/b#part) [C](${site}/c) [X](https://example.com/d)`;
    expect(linksOf("/a", markdown)).toEqual([
      { from: "/a", to: "/b", place: "text" },
      { from: "/a", to: "/c", place: "text" },
      { from: "/a", to: "/b", place: "related" },
    ]);
  });

  it("joins only pages that exist", () => {
    expect(real.links).toContainEqual({
      from: "/guides/quickstart",
      to: "/console/keys",
      place: "text",
    });
    for (const { from, to } of real.links) {
      expect(findPage(from)).toBeDefined();
      expect(findPage(to)).toBeDefined();
    }
  });

  it("asks for a link only when the site has a page to link to", () => {
    const recipe = page("/recipes/a", "recipe");
    const pages = [recipe, page("/playground", "platform")];
    expect(needsOf(recipe, { pages, links: [] })).toEqual([
      { label: "Playground", met: false },
    ]);
    const links = [
      { from: "/recipes/a", to: "/playground", place: "text" as const },
    ];
    expect(needsOf(recipe, { pages, links })[0].met).toBe(true);
    const [count] = linkCounts(figuresFor(pages, 7), {
      pages,
      links,
      searches: [],
    });
    expect(count).toMatchObject({ into: 0, out: 1, missing: [], toFix: true });
  });

  it("names a closest page only when its title has one of the words", () => {
    for (const { results, closest, query } of real.searches) {
      if (results) expect(closest).toBeUndefined();
      if (closest)
        expect(
          query.split(" ").some((word) => closest.toLowerCase().includes(word)),
        ).toBe(true);
    }
  });

  it("isn't listed for readers", () => {
    for (const { path } of Object.values(VIEWS))
      expect(findPage(path)).toBeUndefined();
  });
});

describe("sample figures", () => {
  it("are the same every time, and short periods are part of long ones", () => {
    const [week, month] = [7, 28].map((range) =>
      figuresFor(real.pages, range as 7 | 28),
    );
    expect(figuresFor(real.pages, 7)).toEqual(week);
    week.forEach(({ daily, before }, index) => {
      expect(month[index].daily.slice(-7)).toEqual(daily);
      expect(
        month[index].daily
          .slice(-14, -7)
          .reduce((sum, { people }) => sum + people, 0),
      ).toBe(before.people);
    });
    expect(daysOf(90).at(-1)).toBe(LAST_DAY);
    expect(daysOf(7, 7).at(-1)).toBe("2026-12-22");
  });

  it("add up", () => {
    const all = figuresFor(real.pages, 28);
    const languages = (["en", "ja", "ko", "fr", "pt-br"] as const).map((lang) =>
      total(figuresFor(real.pages, 28, lang), "people"),
    );
    expect(
      split(
        languages.reduce((a, b) => a + b),
        [1],
      ),
    ).toEqual([total(all, "people")]);
    for (const one of all) {
      expect(one.helpful).toBeLessThanOrEqual(one.votes);
      expect(one.copies === undefined).toBe(!one.page.hasCode);
    }
    for (const { times, opened } of searchFigures(real.searches, 28))
      expect(opened).toBeLessThanOrEqual(times);
  });

  it("never gives one page more than there is in all", () => {
    for (const range of [7, 28, 90] as const) {
      const all = figuresFor(real.pages, range);
      const searches = searchFigures(real.searches, range);
      const clicks = clicksByLink(real.links, all);
      const after = new Map<string, number>();
      for (const one of all) {
        for (const { name, value } of searchesAfter(one, all, searches))
          after.set(name, (after.get(name) ?? 0) + value);
        const arrived = real.links
          .filter(({ to }) => to === one.page.path)
          .map((link) => clicks.get(link) ?? 0)
          .reduce((sum, clicks) => sum + clicks, 0);
        expect(arrived, one.page.path).toBeLessThanOrEqual(one.people);
      }
      expect(after.size).toBeGreaterThan(0);
      for (const { query, times } of searches)
        expect(after.get(query) ?? 0).toBeLessThanOrEqual(times);
    }
  });

  it("shares a page's visits between any number of links", () => {
    const small = page("/policies/a", "policy");
    const many = Array.from({ length: 300 }, (_, index) =>
      page(`/guides/${index}`, "guide"),
    );
    const all = figuresFor([small, ...many], 28);
    const links = many.map(({ path }) => ({
      from: path,
      to: small.path,
      place: "text" as const,
    }));
    const sum = [...clicksByLink(links, all).values()].reduce((a, b) => a + b);
    expect(sum).toBeGreaterThan(0);
    expect(sum).toBeLessThanOrEqual(all[0].people);
  });

  it("starts a release on its day", () => {
    const [one] = figuresFor([page("/releases/x", "release")], 7);
    expect(one.daily.slice(0, 6).every(({ people }) => people === 0)).toBe(
      true,
    );
    expect(one.people).toBeGreaterThan(0);
  });

  it("flags only busy pages that few people copy from", () => {
    const many = Array.from({ length: 200 }, (_, index) =>
      page(`/guides/${index}`, "guide", index % 5 !== 0),
    );
    const flagged = figuresFor(many, 28).filter((one) => one.needsWork);
    expect(flagged.length).toBeGreaterThan(0);
    expect(flagged.length).toBeLessThan(40);
    for (const { people, copies = 1, usualCopies = 0 } of flagged) {
      expect(people).toBeGreaterThan(FEW_VISITS);
      expect(copies / people).toBeLessThan(usualCopies);
    }
    // Three pages are too few to compare.
    const few = figuresFor(many.slice(1, 4), 28);
    expect(few.some((one) => one.needsWork)).toBe(false);
  });

  it("rounds the axis up", () => {
    expect([0, 3, 7, 11, 340, 2061].map(roundUp)).toEqual([
      4, 4, 8, 12, 400, 2400,
    ]);
  });
});
