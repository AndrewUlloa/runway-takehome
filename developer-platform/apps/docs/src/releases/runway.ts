// Runway's own changelog. runway-changelog.md has its text, word for word, and
// this file points the links at our pages. Never edit the words here.

import { ROUTES } from "@repo/shared/content/links";
import { absolute } from "@repo/shared/content/site";
import { PRESETS } from "@repo/shared/sim/presets";
import { Marked } from "marked";
import source from "./runway-changelog.md?raw";

export const RUNWAY_CHANGELOG = "https://docs.dev.runwayml.com/changelog/";

export interface Entry {
  /** YYYY-MM-DD. */
  date: string;
  title: string;
  /** Its place in the changelog: 2026-12-21-tripo-h3-5-on-runway-dev, as on Runway's site. */
  id: string;
  /** Markdown, with links to our pages. */
  body: string;
  /** The first sentences, as plain text. */
  lead: string;
}

/** Our guide for a part of Runway's pricing or models page. */
const PARTS = new Map<string, string>([
  ["/guides/models#3d-mesh-generation", "/guides/3d"],
  ["/api#tag/Organization", "/api/query-usage"],
  ["/api#tag/Model-Router", "/model-routers"],
  ["https://dev.runway.com", ROUTES.console],
  ["https://dev.runway.com/usage", ROUTES.usage],
]);

/** Where one of Runway's links goes on this site. `model` is the entry's own. */
function addressOf(to: string, models: readonly string[]): string {
  const known = PARTS.get(to);
  if (known) return known;
  // Our playground opens a few models. The others stay on Runway's.
  const playable = to.startsWith("https://dev.runway.com/endpoints/")
    ? to.split("modelId=")[1]
    : undefined;
  if (PRESETS.some(({ draft }) => draft.request.model === playable))
    return `${ROUTES.playground}/${playable}`;
  if (!to.startsWith("/")) return to;
  const endpoint = /paths\/~1v1~1(?:recipes~1)?(\w+)\//.exec(to)?.[1];
  if (endpoint) return `/api/${endpoint.replaceAll("_", "-")}`;
  const [page, part] = to.split("#");
  const priced = /^price-(.+)$/.exec(part ?? "")?.[1];
  // Some prices have a row for one size: #price-happywan_prime-4k-sdr.
  const model = priced?.replace(/-.*$/, "");
  if (model) return `/models/${model}#price`;
  // Runway has one page for all models. Here each has its own.
  if (part && models.length && /^\/(guides\/models|assets\/inputs)$/.test(page))
    return `/models/${models[0]}`;
  return page;
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "-")
    .replace(/^-|-$/g, "");

/** The words alone, for search and descriptions. */
export const plain = (markdown: string) =>
  markdown.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "");

/** Enough sentences to say what is new. */
function leadOf(body: string) {
  let lead = "";
  for (const sentence of plain(body.split("\n\n")[0]).split(
    /(?<=[.!?])\s+(?=[A-Z])/,
  )) {
    if (lead.length >= 70) break;
    lead = `${lead} ${sentence}`.trim();
  }
  return lead;
}

export const ENTRIES: readonly Entry[] = source
  .split(/^## /m)
  .slice(1)
  .map((text) => {
    const [heading, , line, , ...rest] = text.split("\n");
    const date = new Date(`${line.split(" · ")[0]} UTC`)
      .toISOString()
      .slice(0, 10);
    const written = rest.join("\n").trim();
    const models = [...written.matchAll(/\(`([\w.]+)`\)/g)].map(([, id]) => id);
    const body = written.replace(
      /\]\(([^)\s]+)\)/g,
      (_, to) => `](${addressOf(to, models)})`,
    );
    return {
      date,
      title: plain(heading),
      id: `${date}-${slug(heading)}`,
      body,
      lead: leadOf(body),
    };
  });

const marked = new Marked();
export const htmlOf = (markdown: string) =>
  marked.parse(markdown, { async: false });

/** For a reader outside the site, such as an assistant or a feed. */
export const withFullLinks = (markdown: string) =>
  markdown.replace(/\]\((\/[^)]*)\)/g, (_, to) => `](${absolute(to)})`);
