// The files that crawlers and coding agents look for.

import { createHash } from "node:crypto";
import { flatNav, ROUTES, SIDEBAR } from "@repo/shared/content/links";
import { LOCALES } from "@repo/shared/content/locales";
import { fence, link } from "@repo/shared/content/markdown";
import { markdownPath } from "@repo/shared/content/page";
import { PLATFORM_PAGES } from "@repo/shared/content/platform-pages";
import { BY_LANGUAGE, SAVE_KEY } from "@repo/shared/content/setup";
import {
  absolute,
  HIDDEN,
  OFFICIAL_DOCS,
  SOURCE,
} from "@repo/shared/content/site";
import { codeFor } from "@repo/shared/sim/code";
import { QUICKSTART } from "@repo/shared/sim/presets";
import {
  API_BASE_URL,
  API_VERSION,
  MAX_PROMPT_LENGTH,
  MAX_SEED,
  MODELS,
} from "@repo/shared/sim/request";
import { HOME, REFERENCE_NAV } from "../api/reference";
import { PAGES } from "./pages";

const model = MODELS["gen4.5"];

/** Crawlers for ChatGPT, Claude and Gemini. Naming them shows the choice was
 * made on purpose. */
export const AI_CRAWLERS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "Google-Extended",
];

/** These read a page only when someone shares its link, to draw the preview.
 * noindex still keeps the page out of search. */
export const PREVIEW_CRAWLERS = ["LinkedInBot", "Twitterbot"];

/** One group for everyone, because a crawler with its own group ignores "*".
 * While the site is hidden, link previews are the only exception. */
export function robots(hidden = HIDDEN) {
  const choice = hidden ? "no" : "yes";
  return `${["*", ...AI_CRAWLERS].map((name) => `User-agent: ${name}`).join("\n")}
Content-Signal: search=${choice}, ai-input=${choice}, ai-train=${choice}
${hidden ? "Disallow" : "Allow"}: /
${hidden ? `\n${PREVIEW_CRAWLERS.map((name) => `User-agent: ${name}`).join("\n")}\nAllow: /\n` : ""}
Sitemap: ${absolute("/sitemap.xml")}
`;
}

export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PAGES.map(
  ({ path, updated, versions }) =>
    `  <url><loc>${absolute(path)}</loc><lastmod>${updated}</lastmod>${
      versions.length > 1
        ? versions
            .map(
              (version) =>
                `<xhtml:link rel="alternate" hreflang="${LOCALES[version.lang].html}" href="${absolute(version.path)}"/>`,
            )
            .join("")
        : ""
    }</url>`,
).join("\n")}
</urlset>
`;

const entry = (path: string) => {
  const page = PAGES.find((item) => item.path === path);
  if (!page) throw new Error(`No page at ${path}`);
  return `- ${link(page.title, markdownPath(path))}: ${page.summary}`;
};

/** The rest of the docs in the sidebar's order, then pages it doesn't list. */
function docs() {
  const named = Object.values<string>(ROUTES).filter((path) =>
    PLATFORM_PAGES.some((page) => page.path === path),
  );
  const left = new Set(
    PAGES.filter(({ lang }) => lang === "en")
      .map(({ path }) => path)
      .filter((path) => !named.includes(path) && path !== ROUTES.quickstart),
  );
  const section = (title: string, paths: readonly string[]) => {
    const listed = paths.filter((path) => left.delete(path));
    return listed.length > 0
      ? `## ${title}\n\n${listed.map(entry).join("\n")}\n\n`
      : "";
  };
  return [
    ...SIDEBAR.map((group) =>
      section(
        group.label,
        flatNav([group]).map(({ path }) => path),
      ),
    ),
    section("API reference", [
      HOME,
      ...flatNav(REFERENCE_NAV).map(({ path }) => path),
    ]),
    section("More", [...left]),
  ].join("");
}

export const llms = () => `# Runway Dev concept

> How to make a first call to the Runway API. ${SOURCE} The accounts, keys, credits and results on this site are simulated.

Runway's official docs are at ${OFFICIAL_DOCS}. Use them for anything this demo does not cover.

Rules for the API:

- Send \`X-Runway-Version: ${API_VERSION}\` with every HTTP request.
- Creating a generation returns a task ID, not a file. Read \`GET /v1/tasks/{id}\` no more than once every five seconds.
- Official SDKs exist for Python and Node.js only. There is also an official command line tool.
- An API key works only after the account has paid credits.

## Start

${entry(ROUTES.quickstart)}
${entry(ROUTES.playground)}
${entry(ROUTES.compare)}

## Set up

${entry(ROUTES.signUp)}
${entry(ROUTES.credits)}
${entry(ROUTES.keys)}
${entry(ROUTES.console)}
${entry(ROUTES.usage)}
${entry(ROUTES.performance)}
${entry(ROUTES.requests)}
${entry(ROUTES.routers)}
${entry(ROUTES.settings)}
${entry(ROUTES.security)}
${entry(ROUTES.contract)}
${entry(ROUTES.enterprise)}
${entry(ROUTES.overview)}
${entry(ROUTES.members)}
${entry(ROUTES.approvals)}
${entry(ROUTES.organization)}
${entry(ROUTES.limits)}
${entry(ROUTES.status)}
${entry(ROUTES.retiring)}
${entry(ROUTES.policy)}
${entry(ROUTES.webhooks)}
${entry(ROUTES.terms)}
${entry(ROUTES.emails)}
${entry(ROUTES.exports)}
${entry(ROUTES.logIn)}
${entry(ROUTES.companyLogIn)}
${entry(ROUTES.resetPassword)}
${entry(ROUTES.support)}
${entry(ROUTES.help)}

${docs()}## Files

- ${link("OpenAPI", "/openapi.json")}: the two operations the quickstart uses
- ${link("Agent skill", "/.well-known/agent-skills/make-a-first-video/SKILL.md")}: steps for a coding agent to make a first video

## Other languages

${PAGES.filter(({ lang }) => lang !== "en")
  .map(
    ({ path, lang, title }) =>
      `- ${link(title, markdownPath(path))}: ${LOCALES[lang].name}`,
  )
  .join("\n")}

## Optional

- ${link("All pages in one file", "/llms-full.txt")}, without the endpoint pages
`;

/** English only, so the same page isn't in the file five times. The reference
 * has a front page here and one file for each endpoint, because all of them
 * together are too long to read at once. */
export const llmsFull = () =>
  PAGES.filter(
    ({ lang, path }) => lang === "en" && !path.startsWith(`${HOME}/`),
  )
    .map(({ markdown }) => markdown)
    .join("\n");

const id = { type: "string", format: "uuid" };
const taskStates = [
  "PENDING",
  "THROTTLED",
  "RUNNING",
  "SUCCEEDED",
  "FAILED",
  "CANCELLED",
];
const version = {
  name: "X-Runway-Version",
  in: "header",
  required: true,
  schema: { type: "string", const: API_VERSION },
};
const json = (description: string, properties: object, required: string[]) => ({
  description,
  content: {
    "application/json": { schema: { type: "object", properties, required } },
  },
});
const unauthorized = {
  description: "The key is missing, mistyped or disabled.",
};

/** Only what the quickstart uses, in our own words. */
export const openapi = () => ({
  openapi: "3.1.0",
  info: {
    title: "Runway API, first call only",
    version: API_VERSION,
    description: `${SOURCE} This describes two operations. Runway publishes the full file at ${OFFICIAL_DOCS}/openapi.json.`,
  },
  servers: [{ url: API_BASE_URL }],
  security: [{ key: [] }],
  paths: {
    [`/v1/${model.endpoint}`]: {
      post: {
        operationId: "createTextToVideo",
        summary: "Start a video from a text prompt",
        parameters: [version],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["model", "promptText", "ratio", "duration"],
                properties: {
                  model: { const: "gen4.5" },
                  promptText: {
                    type: "string",
                    minLength: 1,
                    maxLength: MAX_PROMPT_LENGTH,
                  },
                  ratio: { enum: model.ratios },
                  duration: {
                    type: "integer",
                    minimum: model.minSeconds,
                    maximum: model.maxSeconds,
                  },
                  seed: { type: "integer", minimum: 0, maximum: MAX_SEED },
                },
              },
              example: QUICKSTART.request,
            },
          },
        },
        responses: {
          200: json("The task was created.", { id }, ["id"]),
          401: unauthorized,
        },
      },
    },
    "/v1/tasks/{id}": {
      get: {
        operationId: "getTask",
        summary: "Read a task, at most once every five seconds",
        parameters: [
          { name: "id", in: "path", required: true, schema: id },
          version,
        ],
        responses: {
          200: json(
            "The task. A finished task has output, and a failed one has failureCode.",
            {
              id,
              status: { enum: taskStates },
              output: {
                type: "array",
                items: { type: "string", format: "uri" },
                description: "Links that stop working after 24 to 48 hours.",
              },
              failureCode: { type: "string" },
            },
            ["id", "status"],
          ),
          401: unauthorized,
        },
      },
    },
  },
  components: { securitySchemes: { key: { type: "http", scheme: "bearer" } } },
});

/** RFC 9727. There is no status page to list. */
export const apiCatalog = () => ({
  linkset: [
    {
      anchor: API_BASE_URL,
      "service-desc": [
        { href: absolute("/openapi.json"), type: "application/json" },
      ],
      "service-doc": [
        { href: absolute(ROUTES.quickstart), type: "text/html" },
        { href: absolute(`${ROUTES.quickstart}.md`), type: "text/markdown" },
      ],
    },
  ],
});

const SKILL = {
  name: "make-a-first-video",
  description:
    "Use when someone wants to generate a video from a text prompt with the Runway API for the first time, in Python, Node.js, Go, cURL or the command line. Not published by Runway.",
};

export const skill = () => `---
name: ${SKILL.name}
description: ${JSON.stringify(SKILL.description)}
---

# Make a first video with the Runway API

1. Check that \`RUNWAYML_API_SECRET\` is set. If it isn't, ask the person to create a key and run the command below themselves. Never ask them to paste a key into the chat.

${fence("sh", SAVE_KEY)}

2. Say what it costs before running anything. Gen-4.5 uses ${model.creditsPerSecond} credits a second, and one credit is $0.01. Wait for a yes.
3. Install the SDK with \`${BY_LANGUAGE.python.install}\` or \`${BY_LANGUAGE.typescript.install}\`.
4. Send the request. Lengths are whole seconds from ${model.minSeconds} to ${model.maxSeconds}, and sizes are ${model.ratios.join(" or ")}.

${fence("python", codeFor("python", QUICKSTART.request))}

5. Download the file at once. The link stops working after 24 to 48 hours.

If the status is \`THROTTLED\`, wait and do not resend. If it is \`FAILED\`, report \`failureCode\`. On \`401\`, check the key.

Samples in other languages: ${absolute(`${ROUTES.quickstart}.md`)}
`;

export const skillIndex = () => ({
  $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json",
  skills: [
    {
      ...SKILL,
      type: "skill-md",
      url: `/.well-known/agent-skills/${SKILL.name}/SKILL.md`,
      digest: `sha256:${createHash("sha256").update(skill()).digest("hex")}`,
    },
  ],
});
