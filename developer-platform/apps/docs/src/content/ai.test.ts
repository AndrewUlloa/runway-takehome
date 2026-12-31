import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import {
  LANGS,
  LOCALES,
  localPath,
  TRANSLATED,
} from "@repo/shared/content/locales";
import { markdownPath, versionsOf } from "@repo/shared/content/page";
import {
  PLATFORM_PAGES,
  sectionCard,
  UNLISTED,
} from "@repo/shared/content/platform-pages";
import { structuredData } from "@repo/shared/content/schema";
import { HIDDEN, SITE, SOURCE } from "@repo/shared/content/site";
import { socialTags } from "@repo/shared/content/social";
import { textFor } from "@repo/shared/content/text";
import { type Group, wordsFor } from "@repo/shared/content/translate";
import { describe, expect, it } from "vitest";
import { missing, route } from "../../../../scripts/routes";
import { OPERATIONS } from "../api/operations";
import spec from "../api/spec.json";
import { RELEASE_PAGES } from "../releases/pages";
import { CONTENT } from "./content";
import {
  AI_CRAWLERS,
  llms,
  llmsFull,
  openapi,
  robots,
  sitemap,
  skill,
  skillIndex,
} from "./discovery";
import { findPage, PAGES } from "./pages";

/** A path in the workspace. */
const repo = (path: string) => new URL(`../../../../${path}`, import.meta.url);

const translations: Record<Group, Record<string, { fr?: string }>> = JSON.parse(
  readFileSync(repo("packages/shared/src/content/translations.json"), "utf8"),
);

const text = { title: "Title", description: "Description" };
const tags = (page: (typeof PAGES)[number], video = true) =>
  Object.fromEntries(
    socialTags(page, {
      ...text,
      exists: (path) => video || path.endsWith(".jpg"),
    }).map((tag) => ["property" in tag ? tag.property : tag.name, tag.content]),
  );
/** Images with their own words, used by several pages. */
const SHARED_ART = new Set(["console", "playground"]);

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

  it("has a translated image for every page", () => {
    const files = readdirSync(repo("apps/docs/public/og"));
    for (const { path, lang, title, versions, art } of PAGES) {
      expect(files, path).toContain(`${art.file}-og-${lang}.jpg`);
      expect(art.alt[lang], path).toBeDefined();
      // An image shows its own page's title, so a new title needs a new image.
      const english = versions.find((version) => version.lang === "en")?.path;
      const own = `/${art.file}` === english?.replaceAll(/(?<!^)\//g, "-");
      if (own && !SHARED_ART.has(art.file))
        expect(art.alt[lang], path).toContain(`${title}. `);
    }
  });

  it("leaves the video out until its file exists", () => {
    expect(tags(PAGES[0], false)["og:video"]).toBeUndefined();
    expect(tags(PAGES[0], false)["og:image"]).toBeDefined();
  });

  it("gives an unlisted page the image of its part of the platform", () => {
    const files = readdirSync(repo("apps/docs/public/og"));
    for (const lang of LANGS)
      for (const [path, file] of [
        ["/playground/history", "playground"],
        ["/organization/join", "console"],
      ]) {
        const { art } = sectionCard(path, "Title", lang);
        expect(art.file).toBe(file);
        expect(art.alt[lang]).toBeDefined();
        expect(files).toContain(`${art.file}-og-${lang}.jpg`);
        expect(files).toContain(`${art.file}-og-${lang}.mp4`);
      }
  });

  it("has images for the sample gift and share in every language", () => {
    const files = readdirSync(repo("apps/docs/public/og"));
    for (const lang of LANGS)
      for (const file of ["gift", "share"])
        expect(files).toContain(`${file}-og-${lang}.jpg`);
  });

  it("stops the build when an image is missing", () => {
    expect(() =>
      socialTags(PAGES[0], { ...text, exists: () => false }),
    ).toThrow("Missing");
  });
});

describe("staying hidden", () => {
  it("lets only link previews past robots.txt", () => {
    const allowed = robots(true)
      .split("\n\n")
      .filter((group) => group.includes("\nAllow: /"));
    expect(allowed).toEqual([
      "User-agent: LinkedInBot\nUser-agent: Twitterbot\nAllow: /",
    ]);
  });

  it("blocks every other crawler in robots.txt and in the headers", () => {
    const { headers } = JSON.parse(readFileSync(repo("vercel.json"), "utf8"));
    const header = headers[0].headers.find(
      ({ key }: { key: string }) => key === "X-Robots-Tag",
    );
    expect(headers[0].source).toBe("/(.*)");
    expect(header?.value === "noindex, nofollow").toBe(HIDDEN);
    expect(robots().includes("Disallow: /\n")).toBe(HIDDEN);
    expect(robots(true)).toContain("search=no, ai-input=no, ai-train=no");
  });

  it("doesn't let browsers keep the guides under /assets/", () => {
    const { services } = JSON.parse(readFileSync(repo("vercel.json"), "utf8"));
    const paths = PAGES.map(({ path }) => path).filter((path) =>
      path.startsWith("/assets/"),
    );
    expect(paths).not.toEqual([]);
    for (const path of paths.flatMap((path) => [path, `${path}.md`])) {
      const rule = services.docs.routes.find(
        ({ src, has }: { src?: string; has?: unknown }) =>
          src && !has && new RegExp(src).test(path),
      );
      expect(rule.headers["Cache-Control"], path).toContain("max-age=0");
      expect(rule.status, path).toBeUndefined();
    }
  });

  it("sends the old address to the same page on this one", () => {
    const { redirects } = JSON.parse(readFileSync(repo("vercel.json"), "utf8"));
    const { source, destination } = redirects[0];
    // Vercel's "/:path*" leaves out the home page.
    for (const path of ["/", "/console/keys", "/ja/guides/quickstart/"])
      expect(path.replace(new RegExp(`^${source}$`), destination)).toBe(
        SITE + path,
      );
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
      // TypeScript samples use the word undefined, so only the text counts.
      const prose = markdown
        .replace(/```[\s\S]*?```/g, "")
        // Runway's own sentence about a task's failure code.
        .replace("`INTERNAL` or an undefined or null value", "");
      expect(prose).not.toMatch(/undefined|\]\(\//);
    }
  });

  it("goes to an assistant that asks, and never to a browser", () => {
    const browser = "text/html,application/xhtml+xml,*/*;q=0.8";
    const assistant = "text/markdown, text/html, */*";
    for (const { path } of PAGES) {
      const file = markdownPath(path);
      const page = route(path, browser);
      expect(page.path).toBe(path);
      expect(page.headers.Link).toContain(`<${file}>; rel="alternate"`);
      expect(page.headers.Vary).toMatch(/^Accept,/);

      const markdown = route(path, assistant);
      expect(markdown).toMatchObject({ service: "docs", path: file });
      expect(markdown.headers.Link).toContain(`<${path}>; rel="canonical"`);
      expect(markdown.headers["Content-Type"]).toContain("text/markdown");
      expect(markdown.headers.Vary).toMatch(/^Accept,/);
    }
    expect(route("/sign-up/", assistant).path).toBe("/sign-up.md");
    expect(route("/sign-up").path).toBe("/sign-up");
    for (const less of ["text/markdown;q=0", "text/html, text/markdown;q=0.5"])
      expect(route("/sign-up", less).path).toBe("/sign-up");
  });

  it("leaves files and the component page alone", () => {
    for (const path of [
      "/llms.txt",
      "/sign-up.md",
      "/models/gen4.5.md",
      "/og/console-og-en.jpg",
      "/.well-known/api-catalog",
      "/components",
    ])
      expect(route(path, "text/markdown").path).toBe(path);
  });

  it("answers with the page when it has no Markdown", () => {
    for (const path of [
      "/playground/shared",
      "/playground/gifts",
      "/playground/shared/decision",
      "/playground/id-check",
      "/share/k7p2m",
      "/share/r4d8w",
      "/fr/gift/k3f9a",
      "/organization/join",
    ])
      expect(route(path, "text/markdown")).toMatchObject({
        service: "platform",
        path,
      });
  });
});

describe("an address with no page", () => {
  it("shows the page not found screen in the language of the address", () => {
    for (const lang of TRANSLATED)
      for (const path of [`/${lang}/nope`, `/${lang}/guides/nope/`, `/${lang}`])
        expect(missing(path)).toBe(`/${lang}/404/index.html`);
    for (const path of ["/nope", "/frame", "/guides/fr", "/en/nope"])
      expect(missing(path)).toBe("/404.html");
  });
});

describe("discovery files", () => {
  // The component sheet is for design review, and the redesign post is a concept.
  const unlisted = [
    "404.astro",
    "components.astro",
    "blog/rebuilding-the-docs.astro",
    // This one draws the Markdown pages, which are counted on their own.
    "[...page].astro",
  ];

  it("lists every page, and only pages that exist", () => {
    const files = (folder: string) =>
      readdirSync(repo(folder), { recursive: true }).map(String);
    // A page that isn't translated yet is listed in English only.
    const everyLanguage = (path: string) =>
      (findPage(path)?.versions ?? versionsOf(path)).map(
        (version) => version.path,
      );
    const built = [
      ...files("apps/docs/src/pages")
        .filter(
          (file) =>
            file.endsWith(".astro") &&
            !/^(\[|api|releases|changelog|docs-analytics)/.test(file) &&
            !unlisted.includes(file),
        )
        .map((file) => `/${file.replace(".astro", "")}`),
      ...files("apps/platform/app/[lang]")
        .filter((file) => file.endsWith("page.tsx"))
        .map((file) => `/${file.replace("/page.tsx", "")}`)
        .filter((path) => path !== "/missing" && !UNLISTED.includes(path)),
    ].flatMap(everyLanguage);
    // One file makes a page for each operation in Runway's API.
    const reference = [
      "/api",
      ...spec.map(({ at }) => OPERATIONS.find((entry) => entry.at === at)?.id),
    ].flatMap((id) => everyLanguage(id === "/api" ? id : `/api/${id}`));
    const written = CONTENT.map(({ path, lang }) => localPath(path, lang));
    expect(PAGES.map(({ path }) => path).sort()).toEqual(
      [
        ...built,
        ...written,
        ...reference,
        ...RELEASE_PAGES.map(({ path }) => path),
      ].sort(),
    );
    const [list, map] = [llms(), sitemap()];
    for (const { path } of PAGES) {
      expect(list).toContain(`(${SITE}${markdownPath(path)})`);
      expect(map).toContain(`<loc>${SITE}${path}</loc>`);
    }
  });

  it("doesn't show readers the files made for crawlers", () => {
    for (const { path, markdown } of PAGES)
      expect(markdown, path).not.toMatch(/\]\([^)]*\/llms(-full)?\.txt/);
  });

  it("keeps the redesign post away from assistants and search", () => {
    for (const file of [llms(), llmsFull(), sitemap()])
      expect(file).not.toMatch(/\/blog|rebuilding-the-docs/i);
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
  it("names Runway as the author of its own text, and Andrew of the rest", () => {
    for (const page of PAGES) {
      const [main] = structuredData(page, text)["@graph"];
      expect(main).toMatchObject({
        url: `${SITE}${page.path}`,
        author: PLATFORM_PAGES.includes(page)
          ? { "@type": "Person", name: "Andrew Ulloa" }
          : { "@type": "Organization", name: "Runway" },
        publisher: { name: "Andrew Ulloa" },
      });
    }
  });
});

describe("translated pages", () => {
  const translated = PAGES.filter(({ lang }) => lang !== "en");

  it("links every version of a page to the others", () => {
    // A page is in every language, or in English only until it's approved.
    for (const { versions } of PAGES)
      expect([["en"], LANGS]).toContainEqual(
        versions.map((version) => version.lang),
      );
    for (const { path, versions } of translated) {
      expect(versions[0].lang).toBe("en");
      expect(versions.some((version) => version.path === path)).toBe(true);
      for (const version of versions)
        expect(findPage(version.path)?.versions).toEqual(versions);
    }
  });

  // A missing word would only show as English in the browser.
  it("sends every interactive part the words it uses", () => {
    const parts = {
      "packages/shared/src/components/CodeBlock.tsx": [],
      "packages/shared/src/components/CodeSamples.tsx": [],
      "packages/shared/src/components/CopyButton.tsx": [],
      "packages/shared/src/components/LanguageMenu.tsx": [],
      "packages/shared/src/components/ThemeSwitch.tsx": [],
      "apps/docs/src/components/docs/CopyPage.tsx": [],
      "apps/docs/src/components/docs/Feedback.tsx": ["shared", "feedback"],
      "apps/docs/src/components/docs/SamplePanel.tsx": [],
      "apps/docs/src/components/ask/AskButton.tsx": ["ask"],
      "apps/docs/src/components/ask/AskPanel.tsx": ["shared", "ask"],
      "apps/docs/src/components/ask/Composer.tsx": ["ask"],
      "apps/docs/src/components/ask/Conversation.tsx": ["shared", "ask"],
      "apps/docs/src/components/ask/Markdown.tsx": ["ask"],
      "apps/docs/src/components/search/Search.tsx": ["shared", "search"],
      "apps/platform/src/components/console/AccountMenu.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/HeaderState.tsx": [],
      "apps/platform/src/components/console/Offline.tsx": ["shared"],
      "apps/platform/src/components/console/SearchFilter.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/RoleNote.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/terms.tsx": ["shared"],
      "packages/shared/src/components/ui/dialog.tsx": ["shared"],
      "packages/shared/src/components/ui/calendar.tsx": ["shared", "keys"],
      "apps/platform/src/components/console/CreditsNotice.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/Filter.tsx": ["shared", "console"],
      "apps/platform/src/components/console/SampleButton.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/UsageChart.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/projects/ProjectSwitcher.tsx": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/home/Home.tsx": [
        "shared",
        "console",
        "home",
      ],
      "apps/platform/src/components/console/usage/Usage.tsx": [
        "shared",
        "console",
        "usage",
      ],
      "apps/platform/src/components/console/usage/CustomDates.tsx": [
        "shared",
        "console",
        "usage",
      ],
      "apps/platform/src/components/console/requests/Requests.tsx": [
        "shared",
        "console",
        "requests",
      ],
      "apps/platform/src/components/console/requests/RequestDetail.tsx": [
        "shared",
        "console",
        "requests",
      ],
      "apps/platform/src/components/console/use-console.ts": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/usage/dates.ts": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/usage/series.ts": [
        "shared",
        "console",
      ],
      "apps/platform/src/components/console/requests/status.ts": [
        "shared",
        "console",
        "requests",
      ],
      "packages/shared/src/sim/projects.ts": ["shared", "console"],
      "packages/shared/src/components/ui/combobox.tsx": ["shared", "console"],
      "packages/shared/src/components/ui/popover.tsx": ["shared"],
      "apps/platform/src/components/console/billing/AddCredits.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/AutobillingDialog.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/Billing.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/BillingNotice.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/History.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/PayDialog.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/PayWith.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/Receipts.tsx": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/billing/words.ts": [
        "shared",
        "console",
        "billing",
      ],
      "apps/platform/src/components/console/ExampleChooser.tsx": ["shared"],
      "apps/platform/src/components/console/Keys.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/settings/ProjectSettings.tsx": [
        "shared",
        "console",
        "settings",
      ],
      "apps/platform/src/components/console/settings/CapSection.tsx": [
        "shared",
        "console",
        "settings",
      ],
      "apps/platform/src/components/console/settings/EnvironmentsSection.tsx": [
        "shared",
        "console",
        "settings",
      ],
      "apps/platform/src/components/console/settings/NameSection.tsx": [
        "shared",
        "console",
        "settings",
      ],
      "apps/platform/src/components/console/security/Security.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/AuditLog.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/AuditTable.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/SignOnDialog.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/KeyRulesDialog.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/CopyLines.tsx": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/security/words.ts": [
        "shared",
        "console",
        "security",
      ],
      "apps/platform/src/components/console/performance/Performance.tsx": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/performance/LineChart.tsx": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/performance/Charts.tsx": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/performance/Queue.tsx": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/performance/Tables.tsx": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/performance/words.ts": [
        "shared",
        "console",
        "performance",
      ],
      "apps/platform/src/components/console/limits/Limits.tsx": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/limits/LimitsNotice.tsx": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/limits/CapDialog.tsx": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/limits/AskDialog.tsx": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/limits/TierTable.tsx": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/limits/words.ts": [
        "shared",
        "console",
        "limits",
      ],
      "apps/platform/src/components/console/contract/Contract.tsx": [
        "shared",
        "console",
        "contract",
      ],
      "apps/platform/src/components/console/contract/ContractNotice.tsx": [
        "shared",
        "console",
        "contract",
      ],
      "apps/platform/src/components/console/contract/ContractDialog.tsx": [
        "shared",
        "console",
        "contract",
      ],
      "apps/platform/src/components/console/contract/files.ts": [
        "shared",
        "console",
        "contract",
      ],
      ...Object.fromEntries(
        [
          "AskForm.tsx",
          "Enterprise.tsx",
          "Pilot.tsx",
          "rows.tsx",
          "Setup.tsx",
          "SetupDialog.tsx",
          "Signing.tsx",
        ].map((file) => [
          `apps/platform/src/components/console/enterprise/${file}`,
          ["shared", "console", "contract", "enterprise"] as Group[],
        ]),
      ),
      ...Object.fromEntries(
        [
          "AnswerDialog.tsx",
          "Approvals.tsx",
          "AskDialog.tsx",
          "CloseDialog.tsx",
          "Compare.tsx",
          "InviteDialog.tsx",
          "Join.tsx",
          "Leavers.tsx",
          "Left.tsx",
          "MemberDialog.tsx",
          "Members.tsx",
          "NoTeam.tsx",
          "OrganizationDialog.tsx",
          "OrganizationSettings.tsx",
          "Overview.tsx",
          "People.tsx",
          "roles.ts",
          "use-inviting.tsx",
        ].map((file) => [
          `apps/platform/src/components/console/team/${file}`,
          ["shared", "console", "team"] as Group[],
        ]),
      ),
      "apps/platform/src/components/console/account/CompanyLogIn.tsx": [
        "shared",
        "log-in",
        "company",
      ],
      "apps/platform/src/components/console/status/ApiStatus.tsx": [
        "shared",
        "console",
        "status",
      ],
      "apps/platform/src/components/console/status/UpdatesDialog.tsx": [
        "shared",
        "console",
        "status",
      ],
      "apps/platform/src/components/console/status/CancelDialog.tsx": [
        "shared",
        "console",
        "status",
      ],
      "apps/platform/src/components/console/retiring/Retiring.tsx": [
        "shared",
        "console",
        "retiring",
      ],
      "apps/platform/src/components/console/retiring/TryIt.tsx": [
        "shared",
        "console",
        "retiring",
      ],
      "apps/platform/src/components/console/policy/Appeal.tsx": [
        "shared",
        "console",
        "policy",
      ],
      "apps/platform/src/components/console/policy/DisableKey.tsx": [
        "shared",
        "console",
        "policy",
      ],
      "apps/platform/src/components/console/policy/Policy.tsx": [
        "shared",
        "console",
        "policy",
      ],
      "apps/platform/src/components/console/webhooks/Deliveries.tsx": [
        "shared",
        "console",
        "webhooks",
      ],
      "apps/platform/src/components/console/webhooks/HookForm.tsx": [
        "shared",
        "console",
        "webhooks",
      ],
      "apps/platform/src/components/console/webhooks/Webhooks.tsx": [
        "shared",
        "console",
        "webhooks",
      ],
      "apps/platform/src/components/console/webhooks/dialogs.tsx": [
        "shared",
        "console",
        "webhooks",
      ],
      "apps/platform/src/components/console/terms/ChangedTerms.tsx": [
        "shared",
        "console",
        "terms",
      ],
      "apps/platform/src/components/console/terms/TermsNotice.tsx": [
        "shared",
        "console",
        "terms",
      ],
      "apps/platform/src/components/console/emails/AddressDialog.tsx": [
        "shared",
        "console",
        "emails",
      ],
      "apps/platform/src/components/console/emails/EmailSettings.tsx": [
        "shared",
        "console",
        "emails",
      ],
      "apps/platform/src/components/console/emails/SlowDialog.tsx": [
        "shared",
        "console",
        "emails",
      ],
      "apps/platform/src/components/console/exports/Exports.tsx": [
        "shared",
        "console",
        "exports",
      ],
      "apps/platform/src/components/console/exports/MonthlyDialog.tsx": [
        "shared",
        "console",
        "exports",
      ],
      "apps/platform/src/components/console/exports/NewExport.tsx": [
        "shared",
        "console",
        "exports",
      ],
      "apps/platform/src/components/console/exports/model.ts": [
        "shared",
        "console",
        "exports",
      ],
      "packages/shared/src/sim/settings.ts": ["shared", "console"],
      "apps/platform/src/components/console/routers/RouterPages.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/RouterList.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/NewRouter.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/RouterDetail.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/RouterTest.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/RulesFields.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/routers/draft.ts": [
        "shared",
        "console",
        "routers",
      ],
      "packages/shared/src/sim/routers.ts": ["shared", "console", "routers"],
      "packages/shared/src/components/ui/multi-combobox.tsx": [
        "shared",
        "console",
        "routers",
      ],
      "apps/platform/src/components/console/account/LogIn.tsx": [
        "shared",
        "log-in",
      ],
      "apps/platform/src/components/console/account/ResetPassword.tsx": [
        "shared",
        "log-in",
      ],
      "apps/platform/src/components/console/account/sample.tsx": [
        "shared",
        "log-in",
      ],
      "apps/platform/src/components/console/help/Help.tsx": [
        "shared",
        "console",
        "help",
      ],
      "apps/platform/src/components/console/help/Support.tsx": [
        "shared",
        "help",
      ],
      "apps/platform/src/components/console/help/SupportForm.tsx": [
        "shared",
        "help",
      ],
      "apps/platform/src/components/console/keys/DisableDialog.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/Expiry.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/ExpiryDialog.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyDetail.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeysInExample.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/Leaked.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/MayBeLeaked.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/Unanswered.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/UnusualUse.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyFilters.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/CopyItem.tsx": [],
      "apps/platform/src/components/console/keys/KeyMenu.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyTable.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyHours.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyNotice.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeyPage.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/KeySettings.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/NameDialog.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/RotateDialog.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/Secret.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/Switching.tsx": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/keys/words.ts": [
        "shared",
        "console",
        "keys",
        "key",
      ],
      "apps/platform/src/components/console/SignUp.tsx": ["shared", "sign-up"],
      "apps/platform/src/components/playground/PlaygroundNav.tsx": ["nav"],
      "apps/platform/src/components/playground/Compare.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
        "compare",
      ],
      "apps/platform/src/components/playground/Gift.tsx": [
        "shared",
        "nav",
        "playground",
        "gifts",
        "gift",
      ],
      "apps/platform/src/components/playground/Decision.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
        "lists",
        "console",
        "decision",
      ],
      "apps/platform/src/components/playground/AnswerDialogs.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
        "lists",
        "console",
        "decision",
      ],
      "apps/platform/src/components/playground/LeftDialog.tsx": [
        "lists",
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/IdCheck.tsx": [
        "shared",
        "nav",
        "playground",
        "console",
        "id-check",
      ],
      "apps/platform/src/components/playground/Gifts.tsx": [
        "shared",
        "nav",
        "playground",
        "lists",
        "gifts",
      ],
      "apps/platform/src/components/playground/GiftDialog.tsx": [
        "shared",
        "nav",
        "playground",
        "gifts",
      ],
      "apps/platform/src/components/playground/ShareFields.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/LinkDialog.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/Import.tsx": [
        "shared",
        "nav",
        "playground",
        "import",
      ],
      "apps/platform/src/components/playground/ReportDialog.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/History.tsx": [
        "shared",
        "nav",
        "playground",
        "lists",
      ],
      "apps/platform/src/components/playground/List.tsx": [
        "shared",
        "nav",
        "playground",
        "lists",
      ],
      "apps/platform/src/components/playground/runs.ts": [
        "shared",
        "nav",
        "playground",
        "lists",
      ],
      "apps/platform/src/components/playground/Start.tsx": [
        "shared",
        "nav",
        "playground",
      ],
      "apps/platform/src/components/playground/SharedList.tsx": [
        "lists",
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/ShareDialog.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/SharePage.tsx": [
        "shared",
        "nav",
        "playground",
        "sharing",
      ],
      "apps/platform/src/components/playground/use-gate.tsx": [
        "shared",
        "nav",
        "playground",
      ],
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
      "apps/platform/src/components/playground/Role.tsx": [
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
    } satisfies Record<string, Group[]>;
    for (const [file, groups] of Object.entries<Group[]>(parts)) {
      const source = readFileSync(repo(file), "utf8");
      // A part that isn't translated yet is sent nothing, so look at the source.
      const sent = Object.assign(
        {},
        ...["controls" as const, ...groups].map((group) => translations[group]),
      );
      for (const [, text] of source.matchAll(/\bt\(\s*"([^"]+)"/g))
        expect(sent, `${file}: ${text}`).toHaveProperty([text]);
    }
  });

  it("keeps a part in one language until it is translated", () => {
    for (const group of Object.keys(translations) as Group[]) {
      const rows = Object.values(translations[group]);
      const words = wordsFor("fr", "shared", group);
      if (rows.some(({ fr }) => fr)) continue;
      expect(words, group).toEqual({ lang: "fr", formats: "en", strings: {} });
    }
    const { credits, to } = textFor({ lang: "fr", formats: "en", strings: {} });
    expect(credits(12_480)).toBe("12,480 credits");
    expect(to("/console")).toBe("/fr/console");
  });

  it("has no English sentences left in the Markdown", () => {
    for (const { markdown, path } of translated) {
      const text = markdown.replace(/```[\s\S]*?```/g, "");
      const prose = text
        .replace(/`[^`]*`/g, "")
        // An address on the same page is the English heading's.
        .replace(/https?:\/\/[^\s)]+|\]\(#[^)]+\)/g, "")
        // The API's own message, which people search for word for word.
        .replace("Asset size exceeds the limit", "");
      expect(prose, path).not.toMatch(/\b(the|your|you|with|and)\b/i);
      // An endpoint has names in braces, such as `GET /v1/tasks/{id}`.
      expect(text.replace(/`[A-Z]+ \/v1[^`]*`/g, ""), path).not.toMatch(
        /undefined|\{[a-z]\w*\}(?!`)/i,
      );
    }
  });
});

describe("one address for two apps", () => {
  it("sends each page to the app that has it", () => {
    const platform = PLATFORM_PAGES.map(({ path }) => path);
    for (const { path } of PAGES.filter(({ path }) => path !== "/")) {
      const app = platform.includes(path) ? "platform" : "docs";
      expect(route(path).service, path).toBe(app);
      expect(route(`${path}/`).service, path).toBe(app);
      expect(route(`${path}.md`).service, path).toBe("docs");
    }
    expect(route("/_next/static/chunks/a.js").service).toBe("platform");
    for (const path of ["/", "/llms.txt", "/ask.json", "/og/console-og-en.jpg"])
      expect(route(path).service).toBe("docs");
  });

  it("writes the month first in every English date", () => {
    const dayFirst =
      /\b\d{1,2} (January|February|March|April|May|June|July|August|September|October|November|December)\b/;
    for (const { lang, markdown, path } of PAGES)
      if (lang === "en") expect(markdown, path).not.toMatch(dayFirst);
  });
});
