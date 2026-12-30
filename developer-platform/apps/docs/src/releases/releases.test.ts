import { readdirSync } from "node:fs";
import { LANGS, LOCALES } from "@repo/shared/content/locales";
import { describe, expect, it } from "vitest";
import { findPage } from "../content/pages";
import { CATEGORIES, CHANGES, DAYS_OF_CHANGES } from "./changes";
import { feed } from "./feed";
import { changelogFeed, releasesFeed } from "./feeds";
import { RELEASE_PAGES } from "./pages";
import { POSTS, postPath } from "./posts";

const newestFirst = (dates: readonly string[]) =>
  expect(dates).toEqual([...dates].sort().reverse());

describe("release posts and the changelog", () => {
  it("lists every change once, newest first", () => {
    expect(CHANGES).toHaveLength(107);
    newestFirst(CHANGES.map(({ date }) => date));
    newestFirst(POSTS.map(({ date }) => date));
    expect(DAYS_OF_CHANGES.flatMap(({ changes }) => changes)).toEqual(CHANGES);
    const names = CHANGES.map(({ date, title }) => `${date} ${title}`);
    expect(new Set(names).size).toBe(names.length);
    for (const { category } of [...CHANGES, ...POSTS])
      expect(CATEGORIES).toContain(category);
  });

  it("links each post from its own change", () => {
    const linked = CHANGES.flatMap(({ post }) => post ?? []);
    expect(new Set(linked)).toEqual(new Set(POSTS.map(({ slug }) => slug)));
    for (const { slug, date } of POSTS) {
      expect(findPage(postPath(slug))).toBeDefined();
      expect(
        CHANGES.some((one) => one.post === slug && one.date === date),
      ).toBe(true);
    }
  });

  it("has a card for every post and a link image for every page", () => {
    const files = (folder: string) =>
      readdirSync(new URL(folder, import.meta.url));
    const cards = files("../assets/releases/");
    const images = files("../../public/og/");
    for (const { slug } of POSTS) expect(cards).toContain(`${slug}.jpg`);
    for (const { art } of RELEASE_PAGES)
      expect(images).toContain(`${art.file}-og-en.jpg`);
  });

  it("writes a safe feed", () => {
    const text = feed({ title: "Changelog", text: "All", path: "/changelog" }, [
      {
        title: 'A & B <b>"',
        text: "x",
        path: "/changelog#2026-01-02",
        date: "2026-01-02",
        category: "Models",
      },
    ]);
    expect(text).toContain("<title>A &amp; B &lt;b&gt;&quot;</title>");
    expect(text).toContain("<pubDate>Fri, 02 Jan 2026 00:00:00 GMT</pubDate>");
  });

  it("has both feeds in every language", async () => {
    for (const lang of LANGS)
      for (const make of [releasesFeed, changelogFeed]) {
        const text = await make(lang).text();
        expect(text).toContain(`<language>${LOCALES[lang].html}</language>`);
        for (const [, path] of text.matchAll(/<link>https:\/\/[^/]+([^<#]+)/g))
          expect(findPage(path)?.lang, path).toBe(lang);
      }
  });
});
