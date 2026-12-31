import { readdirSync } from "node:fs";
import {
  LANGS,
  LOCALES,
  localPath,
  TRANSLATED,
} from "@repo/shared/content/locales";
import { PRESETS } from "@repo/shared/sim/presets";
import { describe, expect, it } from "vitest";
import { findPage, resolve } from "../content/pages";
import { CATEGORIES, CHANGES, DAYS_OF_CHANGES, wordsOfChange } from "./changes";
import { feed } from "./feed";
import { changelogFeed, releasesFeed } from "./feeds";
import { RELEASE_PAGES } from "./pages";
import { POSTS, postPath, runwayOf } from "./posts";
import { entryIn } from "./runway";
import source from "./runway-changelog.md?raw";

const newestFirst = (dates: readonly string[]) =>
  expect(dates).toEqual([...dates].sort().reverse());

describe("release posts and the changelog", () => {
  it("lists every change once, newest first", () => {
    expect(CHANGES).toHaveLength(107);
    newestFirst(CHANGES.map(({ date }) => date));
    newestFirst(POSTS.map(({ date }) => date));
    expect(DAYS_OF_CHANGES.flatMap(({ changes }) => changes)).toEqual(CHANGES);
    const names = CHANGES.map(({ date, runway }) => `${date} ${runway.title}`);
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

  it("opens the right model from Try in Playground", () => {
    const links = CHANGES.flatMap(({ runway: { body } }) =>
      [...body.matchAll(/\[Try in Playground\]\(([^)]+)\)/g)].map(
        ([, to]) => to,
      ),
    );
    expect(links).not.toHaveLength(0);
    expect(links).toContain("/playground/aleph2");
    for (const to of links)
      expect(to).toMatch(
        /^(\/playground\/[\w.]+|https:\/\/dev\.runway\.com\/endpoints\/\w+\?modelId=[\w.]+)$/,
      );
  });

  it("shows Runway's own words in English, with links that work here", () => {
    const unlinked = (text: string) => text.replaceAll(/\]\([^)]*\)/g, "]");
    for (const change of CHANGES) {
      const { body } = change.runway;
      expect(unlinked(source)).toContain(unlinked(body));
      expect(wordsOfChange(change, "en").text).toBe(body);
      for (const [, to] of body.matchAll(/\]\((\/[^)#]*)/g)) {
        const model = to.split("/playground/")[1];
        if (model)
          expect(PRESETS.map(({ draft }) => draft.request.model)).toContain(
            model,
          );
        else expect(findPage(to), `${change.runway.id}: ${to}`).toBeDefined();
      }
    }
    const ids = CHANGES.map(({ runway }) => runway.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("translates every entry with the same code, links and paragraphs", () => {
    const code = (text: string) => (text.match(/`[^`]+`/g) ?? []).sort();
    const links = (text: string) =>
      [...text.matchAll(/\]\(([^)]+)\)/g)].map(([, to]) => to).sort();
    for (const lang of TRANSLATED)
      for (const { runway } of CHANGES) {
        const { title, body, date, lead } = entryIn(runway, lang);
        const name = `${lang} ${runway.id}`;
        expect(title && lead, name).toBeTruthy();
        expect(date, name).toBe(runway.date);
        expect(body, name).not.toBe(runway.body);
        expect(new Set(code(body)), name).toEqual(new Set(code(runway.body)));
        expect(body.split("\n\n"), name).toHaveLength(
          runway.body.split("\n\n").length,
        );
        expect(links(body), name).toEqual(
          links(runway.body)
            .map((to) => {
              if (!to.startsWith("/")) return to;
              // The playground's models aren't in the list of pages.
              return resolve(to, lang) ?? localPath(to, lang);
            })
            .sort(),
        );
        for (const [, to] of body.matchAll(/\]\((\/[^)#]*)/g))
          if (!to.includes("/playground/"))
            expect(findPage(to), `${name}: ${to}`).toBeDefined();
      }
  });

  it("sends a post with a newer update to a later change of the same model", () => {
    for (const post of POSTS) {
      if (!post.newer) continue;
      const change = CHANGES.find(
        ({ runway }) => post.newer === `/changelog#${runway.id}`,
      );
      expect(change && change.date > post.date, post.slug).toBe(true);
      const model = /`([\w.]+)`/.exec(runwayOf(post).body)?.[1];
      expect(change?.model).toBe(model);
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
