import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import {
  LANGS,
  LOCALES,
  localPath,
  TRANSLATED,
} from "@repo/shared/content/locales";
import { findPage, PAGES } from "@repo/shared/content/pages";
import { structuredData } from "@repo/shared/content/schema";
import { HIDDEN, SITE, SOURCE } from "@repo/shared/content/site";
import { socialTags } from "@repo/shared/content/social";
import { type Group, wordsFor } from "@repo/shared/content/translate";
import { describe, expect, it } from "vitest";
import middleware, { config } from "../../../../middleware";
import {
  AI_CRAWLERS,
  llms,
  openapi,
  robots,
  sitemap,
  skill,
  skillIndex,
} from "./discovery";

/** A path in the workspace. */
const repo = (path: string) => new URL(`../../../../${path}`, import.meta.url);

const text = { title: "Title", description: "Description" };
const tags = (page: (typeof PAGES)[number], video = true) =>
  Object.fromEntries(
    socialTags(page, {
      ...text,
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
      const { lang } = page;
      const found = tags(page);
      const art = page.art.alt[lang] ? lang : "en";
      expect(found["og:image"]).toBe(
        `${SITE}/og/${page.art.file}-og-${art}.jpg`,
      );
      expect(found["og:video"]).toBe(found["og:image"].replace(".jpg", ".mp4"));
      expect(found["og:locale"]).toBe(LOCALES[lang].og);
      expect(found["og:image:alt"]).toBe(page.art.alt[art]);
    }
  });

  it("leaves the video out until its file exists", () => {
    expect(tags(PAGES[0], false)["og:video"]).toBeUndefined();
    expect(tags(PAGES[0], false)["og:image"]).toBeDefined();
  });

  it("stops the build when an image is missing", () => {
    expect(() =>
      socialTags(PAGES[0], { ...text, exists: () => false }),
    ).toThrow("Missing");
  });
});

describe("staying hidden", () => {
  it("blocks every crawler in robots.txt and in the headers", () => {
    const { headers } = JSON.parse(readFileSync(repo("vercel.json"), "utf8"));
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
    const files = (folder: string) =>
      readdirSync(repo(folder), { recursive: true }).map(String);
    const everyLanguage = (path: string) =>
      LANGS.map((lang) => localPath(path, lang));
    const built = [
      ...files("apps/docs/src/pages")
        .filter((file) => /^(?!components|\[).*\.astro$/.test(file))
        .map((file) => `/${file.replace(".astro", "")}`),
      ...files("apps/platform/app/[lang]")
        .filter((file) => file.endsWith("page.tsx"))
        .map((file) => `/${file.replace("/page.tsx", "")}`),
    ].flatMap(everyLanguage);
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

describe("translated pages", () => {
  const translated = PAGES.filter(({ lang }) => lang !== "en");

  it("covers the four languages, and links every version to the others", () => {
    expect(translated).toHaveLength(
      (TRANSLATED.length * PAGES.length) / LANGS.length,
    );
    for (const { path, versions } of translated) {
      expect(versions.map((version) => version.lang)).toEqual(LANGS);
      expect(versions.some((version) => version.path === path)).toBe(true);
      for (const version of versions)
        expect(findPage(version.path)?.versions).toEqual(versions);
    }
  });

  // A missing word would only show as English in the browser.
  it("sends every interactive part the words it uses", () => {
    const parts: Record<string, Group[]> = {
      "packages/shared/src/components/CodeBlock.tsx": [],
      "packages/shared/src/components/CodeSamples.tsx": [],
      "packages/shared/src/components/CopyButton.tsx": [],
      "packages/shared/src/components/LanguageMenu.tsx": [],
      "packages/shared/src/components/ThemeSelect.tsx": [],
      "packages/shared/src/components/ThemeSwitch.tsx": [],
      "apps/docs/src/components/docs/ByLanguage.tsx": [],
      "apps/docs/src/components/docs/CopyPage.tsx": [],
      "apps/docs/src/components/docs/Feedback.tsx": [],
      "apps/platform/src/components/console/AccountMenu.tsx": ["shared"],
      "apps/platform/src/components/console/HeaderState.tsx": [],
      "apps/platform/src/components/console/Offline.tsx": ["shared"],
      "apps/platform/src/components/terms.tsx": ["shared"],
      "packages/shared/src/components/ui/dialog.tsx": ["shared"],
      "packages/shared/src/components/ui/calendar.tsx": ["shared", "keys"],
      "apps/platform/src/components/console/Billing.tsx": ["shared", "billing"],
      "apps/platform/src/components/console/Keys.tsx": ["shared", "keys"],
      "apps/platform/src/components/console/SignUp.tsx": ["shared", "sign-up"],
      "apps/platform/src/components/playground/PlaygroundNav.tsx": ["nav"],
      "apps/platform/src/components/playground/CodePane.tsx": [
        "shared",
        "nav",
        "playground",
      ],
      "apps/platform/src/components/playground/Playground.tsx": [
        "shared",
        "nav",
        "playground",
      ],
      "apps/platform/src/components/playground/ResultPane.tsx": [
        "shared",
        "nav",
        "playground",
      ],
      "apps/platform/src/components/playground/Settings.tsx": [
        "shared",
        "nav",
        "playground",
      ],
      "apps/platform/src/components/playground/sign-up-steps.tsx": [
        "shared",
        "nav",
        "playground",
      ],
    };
    for (const [file, groups] of Object.entries(parts)) {
      const source = readFileSync(repo(file), "utf8");
      const sent = wordsFor("fr", ...groups)?.strings ?? {};
      for (const [, text] of source.matchAll(/\bt\(\s*"([^"]+)"/g))
        expect(sent, `${file}: ${text}`).toHaveProperty([text]);
    }
  });

  it("has no English sentences left in the Markdown", () => {
    for (const { markdown } of translated) {
      const prose = markdown.replace(/```[\s\S]*?```/g, "");
      expect(prose).not.toMatch(/\b(the|your|you|with|and)\b/i);
      expect(prose).not.toMatch(/undefined|\{\w+\}(?!`)/);
    }
  });
});

describe("one address for two apps", () => {
  const { rewrites } = JSON.parse(readFileSync(repo("vercel.json"), "utf8"));
  const appFor = (path: string) =>
    rewrites.find(({ source }: { source: string }) =>
      new RegExp(`^${source}$`).test(path),
    ).destination.service;

  it("sends each page to the app that has it", () => {
    for (const { path } of PAGES) {
      const app = path.includes("/guides/") ? "docs" : "platform";
      expect(appFor(path), path).toBe(app);
      expect(appFor(`${path}/`), path).toBe(app);
      expect(appFor(`${path}.md`), path).toBe("docs");
    }
    expect(appFor("/_next/static/chunks/a.js")).toBe("platform");
    for (const path of ["/", "/llms.txt", "/ask.json", "/og/console-og-en.jpg"])
      expect(appFor(path)).toBe("docs");
  });
});
