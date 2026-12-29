import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import middleware, { config } from "../../middleware";
import {
  AI_CRAWLERS,
  llms,
  openapi,
  robots,
  sitemap,
  skill,
  skillIndex,
} from "./discovery";
import { type Lang, LOCALES, PAGES } from "./pages";
import { structuredData } from "./schema";
import { HIDDEN, SITE, SOURCE } from "./site";
import { socialTags } from "./social";

const text = { title: "Title", description: "Description" };
const tags = (page: (typeof PAGES)[number], lang: Lang, video = true) =>
  Object.fromEntries(
    socialTags(page, {
      ...text,
      lang,
      exists: (path) => video || path.endsWith(".jpg"),
    }).map((tag) => ["property" in tag ? tag.property : tag.name, tag.content]),
  );
const ask = (path: string, accept?: string) =>
  middleware(
    new Request(`${SITE}${path}`, { headers: accept ? { accept } : {} }),
  );
const target = (response: Response) =>
  response.headers.get("x-middleware-rewrite");

describe("link previews", () => {
  it("has an image and a matching video in every language", () => {
    for (const page of PAGES) {
      for (const lang of Object.keys(LOCALES) as Lang[]) {
        const found = tags(page, lang);
        const art = page.art.alt[lang] ? lang : "en";
        expect(found["og:image"]).toBe(
          `${SITE}/og/${page.art.file}-og-${art}.jpg`,
        );
        expect(found["og:video"]).toBe(
          found["og:image"].replace(".jpg", ".mp4"),
        );
        expect(found["og:locale"]).toBe(LOCALES[lang]);
        expect(found["og:image:alt"]).toBe(page.art.alt[art]);
      }
    }
  });

  it("leaves the video out until its file exists", () => {
    expect(tags(PAGES[0], "en", false)["og:video"]).toBeUndefined();
    expect(tags(PAGES[0], "en", false)["og:image"]).toBeDefined();
  });

  it("stops the build when an image is missing", () => {
    expect(() =>
      socialTags(PAGES[0], { ...text, exists: () => false }),
    ).toThrow("Missing");
  });
});

describe("staying hidden", () => {
  it("blocks every crawler in robots.txt and in the headers", () => {
    const { headers } = JSON.parse(readFileSync("vercel.json", "utf8"));
    const header = headers[0].headers.find(
      ({ key }: { key: string }) => key === "X-Robots-Tag",
    );
    expect(headers[0].source).toBe("/(.*)");
    expect(header?.value === "noindex, nofollow").toBe(HIDDEN);
    expect(robots().includes("Disallow: /\n")).toBe(HIDDEN);
    expect(robots(true)).toContain("search=no, ai-input=no, ai-train=no");
  });

  it("can name and allow the AI crawlers at launch", () => {
    const open = robots(false);
    for (const name of AI_CRAWLERS) {
      expect(open).toContain(`User-agent: ${name}\n`);
    }
    expect(open).not.toContain("Disallow");
    expect(open).toContain("search=yes, ai-input=yes, ai-train=yes");
  });
});

describe("Markdown", () => {
  it("carries its own address and date on every page", () => {
    for (const { markdown, path } of PAGES) {
      expect(markdown).toContain(`url: ${SITE}${path}\n`);
      expect(markdown).toMatch(/last_updated: \d{4}-\d{2}-\d{2}\n/);
      expect(markdown).not.toMatch(/independent concept/i);
      expect(markdown).not.toMatch(/undefined|\]\(\//);
    }
  });

  it("goes to an assistant that asks, and never to a browser", () => {
    const browser = "text/html,application/xhtml+xml,*/*;q=0.8";
    for (const { path } of PAGES) {
      const page = ask(path, browser);
      expect(target(page)).toBeNull();
      expect(page.headers.get("link")).toContain(`<${path}.md>`);
      expect(page.headers.get("vary")).toBe("Accept");

      const markdown = ask(path, "text/markdown, text/html, */*");
      expect(target(markdown)).toBe(`${SITE}${path}.md`);
      expect(markdown.headers.get("vary")).toBe("Accept");
    }
    expect(target(ask("/", "text/markdown"))).toBe(`${SITE}/index.md`);
    expect(target(ask("/sign-up/", "text/markdown"))).toBe(
      `${SITE}/sign-up.md`,
    );
    expect(target(ask("/sign-up"))).toBeNull();
    expect(target(ask("/sign-up", "text/markdown;q=0"))).toBeNull();
    expect(
      target(ask("/sign-up", "text/html, text/markdown;q=0.5")),
    ).toBeNull();
  });

  it("runs on every page", () => {
    expect(config.matcher).toEqual(["/", ...PAGES.map(({ path }) => path)]);
  });
});

describe("discovery files", () => {
  it("lists every page, and only pages that exist", () => {
    const built = readdirSync("src/pages", { recursive: true })
      .map(String)
      .filter((file) => file.endsWith(".astro") && file !== "components.astro")
      .map((file) => `/${file.replace(".astro", "")}`);
    expect(PAGES.map(({ path }) => path).sort()).toEqual(built.sort());
    for (const { path } of PAGES) {
      expect(llms()).toContain(`(${SITE}${path}.md)`);
      expect(sitemap()).toContain(`<loc>${SITE}${path}</loc>`);
    }
  });

  it("says where the machine-read files come from", () => {
    expect(llms()).toContain(SOURCE);
    expect(openapi().info.description).toContain(SOURCE);
    expect(skill()).toContain("Not published by Runway.");
  });

  it("gives the skill's real checksum", () => {
    const [{ digest }] = skillIndex().skills;
    const hash = createHash("sha256").update(skill()).digest("hex");
    expect(digest).toBe(`sha256:${hash}`);
  });

  it("describes the call that the quickstart makes", () => {
    expect(Object.keys(openapi().paths)).toEqual([
      "/v1/text_to_video",
      "/v1/tasks/{id}",
    ]);
  });
});

describe("structured data", () => {
  it("names Andrew, not Runway, as the author", () => {
    for (const page of PAGES) {
      const [main] = structuredData(page, text)["@graph"];
      expect(main).toMatchObject({
        url: `${SITE}${page.path}`,
        author: { "@type": "Person", name: "Andrew Ulloa" },
        publisher: { name: "Andrew Ulloa" },
      });
    }
  });
});
