// Turns a Markdown page into the blocks that Blocks.astro draws, and into the
// Markdown copy that assistants read. Beyond plain Markdown, a page can hold:
//
//   ::sample image-to-video     A code sample, by its name in samples.json
//   ::video abc123 A title    A YouTube video, by its ID
//   ::result A caption          The sample still, as the result of a call
//   ::playground                A button that opens the playground
//   ::browse                    Every section of the docs, with its first pages
//   ::latest                    The newest posts from the release blog
//   ::models                    The list of models
//   ::restricted                A sample of that list, with a model turned off
//
//   ```sh Terminal              Code in one language, with a title
//   ```facts                    "Price: $0.12 a second", in a box
//   ```fields                   "ratio | string | required | What it does"
//   ```cards                    "[Title](/path): Text", and {image} at the end
//   ```states                   A diagram: "# Column", then "NAME: what it is"
//
//   > [!NOTE] Title             A box. Also [!INFO], [!WARNING] and [!CAUTION].
//                               A link alone in its last paragraph is a button.
//
// A table with an empty header is a list of names and what they mean.

import type { CodeLanguage } from "@repo/shared/content/highlight";
import { SIDEBAR } from "@repo/shared/content/links";
import type { Lang } from "@repo/shared/content/locales";
import { fence, link } from "@repo/shared/content/markdown";
import { absolute } from "@repo/shared/content/site";
import { longDate, navLabel, translator } from "@repo/shared/content/translate";
import { Marked, type Token, type Tokens } from "marked";
import { namesOf, POSTS, postPath } from "../releases/posts";
import { anchorOf } from "./anchors";
import {
  type ContentPage,
  type Heading,
  headingOf,
  isHeading,
} from "./content";
import { MAKES, models } from "./models";
import { resolve } from "./pages";
import { getSample, sampleName } from "./sample-data";
import {
  FENCES,
  isSampleLanguage,
  MARKDOWN_LANGUAGES,
  SAMPLE_LANGUAGES,
} from "./samples";

export interface Card {
  title: string;
  href?: string;
  text: string;
  /** A file in assets/art, without its ending. */
  image?: string;
}

export interface Field {
  name: string;
  type: string;
  required: boolean;
  html: string;
}

export interface StateColumn {
  title: string;
  states: { name: string; text: string }[];
}

export type Block =
  | { kind: "html"; html: string }
  | { kind: "heading"; depth: number; heading: Heading; html: string }
  | { kind: "rows"; rows: { term: string; html: string }[] }
  | { kind: "table"; header: string[]; rows: string[][] }
  | { kind: "code"; title: string; language: CodeLanguage; code: string }
  | {
      kind: "callout";
      tone: Tone;
      title: string;
      html: string;
      action?: { label: string; href: string };
    }
  | { kind: "sample"; id: string }
  | { kind: "video"; id: string; title: string }
  | { kind: "result"; caption: string }
  | { kind: "facts"; facts: { label: string; html: string }[] }
  | { kind: "fields"; fields: Field[] }
  | { kind: "cards"; cards: Card[] }
  | { kind: "states"; columns: StateColumn[] }
  | { kind: "playground" }
  | { kind: "browse" }
  | { kind: "latest" }
  | { kind: "models" }
  | { kind: "restricted" };

export type Tone = "note" | "info" | "warning" | "danger";

/** Fence names, and how to color them. */
/** How each kind of code is colored. */
export const CODE: Record<string, CodeLanguage> = {
  bash: "sh",
  dotenv: "text",
  go: "go",
  html: "html",
  js: "javascript",
  json: "json",
  powershell: "powershell",
  python: "python",
  sh: "sh",
  text: "text",
  toml: "toml",
  ts: "typescript",
  tsx: "tsx",
};

/** One line about a page's part that isn't what the format allows. */
const wrong = (line: string) => new Error(`Can't read "${line}"`);

const lines = (token: Tokens.Code) =>
  token.text.split("\n").filter((line) => line.trim());

/** Splits "Label: the rest" at its first colon. */
function pair(line: string): [string, string] {
  const at = line.indexOf(": ");
  if (at < 0) throw wrong(line);
  return [line.slice(0, at), line.slice(at + 2)];
}

function cardParts(line: string) {
  const [, title, path, text, image] =
    /^\[(.+?)\]\((\S+?)\): (.+?)(?: \{([\w-]+)\})?$/.exec(line) ?? [];
  if (!title) throw wrong(line);
  return { title, path, text, image };
}

function fieldParts(line: string) {
  const [name, type, required, ...text] = line.split(" | ");
  if (!text.length) throw wrong(line);
  return {
    name,
    type,
    required: required === "required",
    text: text.join(" | "),
  };
}

const directive = (token: Token) =>
  token.type === "paragraph"
    ? /^::(\w+)(?: (.+))?$/.exec((token as Tokens.Paragraph).text)
    : null;

function calloutParts(token: Tokens.Blockquote) {
  const [, name, title, text] =
    /^\[!(NOTE|INFO|WARNING|CAUTION)\] (.+)\n?([\s\S]*)$/.exec(token.text) ??
    [];
  if (!name) throw wrong(token.text);
  const tone = name === "CAUTION" ? "danger" : (name.toLowerCase() as Tone);
  return { tone, title, text };
}

const isRows = (token: Tokens.Table) => token.header.every(({ text }) => !text);

/** Markdown to HTML, with links in the page's language. */
function renderer(lang: Lang) {
  const marked = new Marked({
    renderer: {
      image({ href, text }) {
        return `<img src="${href}" alt="${text.replaceAll('"', "&quot;")}" loading="lazy" decoding="async">`;
      },
      link({ href, tokens }) {
        const words = this.parser.parseInline(tokens);
        const to = /^[/#]/.test(href)
          ? href.startsWith("#")
            ? href
            : resolve(href, lang)
          : href;
        // The page isn't written yet, so the words stay without a link.
        return to ? `<a href="${to}">${words}</a>` : words;
      },
    },
  });
  return {
    inline: (text: string) => marked.parseInline(text) as string,
    block: (text: string) => marked.parse(text) as string,
  };
}

/** Everything on a page, in order. */
export function blocksOf({ tokens, lang }: ContentPage): Block[] {
  const { inline, block } = renderer(lang);

  const code = (token: Tokens.Code): Block => {
    const [name, ...title] = (token.lang ?? "").split(" ");
    switch (name) {
      case "facts":
        return {
          kind: "facts",
          facts: lines(token).map((line) => {
            const [label, text] = pair(line);
            return { label, html: inline(text) };
          }),
        };
      case "fields":
        return {
          kind: "fields",
          fields: lines(token).map((line) => {
            const { text, ...field } = fieldParts(line);
            return { ...field, html: inline(text) };
          }),
        };
      case "cards":
        return {
          kind: "cards",
          cards: lines(token).map((line) => {
            const { path, ...card } = cardParts(line);
            return { ...card, href: resolve(path, lang) };
          }),
        };
      case "states": {
        const columns: StateColumn[] = [];
        for (const line of lines(token)) {
          if (line.startsWith("# "))
            columns.push({ title: line.slice(2), states: [] });
          else {
            const [state, text] = pair(line);
            columns.at(-1)?.states.push({ name: state, text });
          }
        }
        return { kind: "states", columns };
      }
      default: {
        const language = CODE[name];
        if (!language || !title.length) throw wrong(`\`\`\`${token.lang}`);
        return {
          kind: "code",
          title: title.join(" "),
          language,
          code: token.text,
        };
      }
    }
  };

  return tokens.flatMap((token): Block | [] => {
    if (token.type === "space") return [];
    if (isHeading(token)) {
      const heading = headingOf(token);
      return {
        kind: "heading",
        depth: token.depth,
        heading,
        html: inline(token.text.replace(/\s*\{#[\w.-]+\}$/, "")),
      };
    }
    if (token.type === "code") return code(token as Tokens.Code);
    if (token.type === "blockquote") {
      const { text, ...callout } = calloutParts(token as Tokens.Blockquote);
      const [last, label, path] = /\n\n\[([^\]]+)\]\((\S+)\)$/.exec(text) ?? [];
      if (!last) return { kind: "callout", ...callout, html: block(text) };
      const href = resolve(path, lang);
      if (!href) throw wrong(last.trim());
      return {
        kind: "callout",
        ...callout,
        html: block(text.slice(0, -last.length)),
        action: { label, href },
      };
    }
    if (token.type === "table") {
      const table = token as Tokens.Table;
      const rows = table.rows.map((row) => row.map(({ text }) => inline(text)));
      return isRows(table)
        ? { kind: "rows", rows: rows.map(([term, html]) => ({ term, html })) }
        : {
            kind: "table",
            header: table.header.map(({ text }) => inline(text)),
            rows,
          };
    }
    const [, name, value = ""] = directive(token) ?? [];
    switch (name) {
      case undefined:
        return { kind: "html", html: block(token.raw) };
      case "sample":
        getSample(value);
        return { kind: "sample", id: value };
      case "video": {
        const [, id, title] = /^([\w-]+) (.+)$/.exec(value) ?? [];
        if (!id) throw wrong(token.raw);
        return { kind: "video", id, title };
      }
      case "result":
        return { kind: "result", caption: value };
      case "playground":
      case "browse":
      case "latest":
      case "models":
      case "restricted":
        return { kind: name };
      default:
        throw wrong(token.raw);
    }
  });
}

/** Every address a page links to, for the test that checks them. */
export const linksIn = ({ tokens }: ContentPage) =>
  tokens
    .filter(
      (token) =>
        token.type !== "code" || (token as Tokens.Code).lang === "cards",
    )
    .flatMap(({ raw }) =>
      [...raw.matchAll(/\]\((\/[^)\s]*)\)/g)].map(([, path]) => path),
    );

/** The samples a page shows. */
export const samplesIn = ({ tokens }: ContentPage) =>
  tokens.flatMap((token) => {
    const [, name, id] = directive(token) ?? [];
    return name === "sample" ? [id] : [];
  });

/** The pages that people look for most, for the docs home. */
const POPULAR = new Set([
  "/guides/quickstart",
  "/guides/using-the-api",
  "/guides/choose-a-model",
  "/guides/ai-tools",
  "/guides/video",
  "/guides/image",
  "/guides/audio",
  "/guides/3d",
  "/model-routers",
  "/workflows",
  "/recipes",
  "/characters",
  "/guides/go-live",
  "/errors/task-failures",
  "/guides/webhooks",
  "/usage/tiers",
  "/usage/organizations-and-roles",
  "/guides/api-keys",
  "/guides/usage-and-performance",
  "/guides/pricing",
  "/policies/usage-rules",
  "/api-details/moderation",
  "/policies/data-and-retention",
  "/policies/warnings-and-appeals",
]);

/** The docs home's list of sections, with four pages from each. */
export const sections = (lang: Lang) =>
  SIDEBAR.map(({ label, items }) => ({
    id: anchorOf(label),
    title: navLabel(label, lang),
    pages: items
      .filter(({ path }) => POPULAR.has(path))
      .map((item) => ({
        label: navLabel(item.label, lang),
        href: resolve(item.path, lang),
      })),
  }));

/** Invented models, because no real one is turned off. */
export const RESTRICTED = [
  { id: "sample_model_a", name: "Sample model A", makes: "Video", off: false },
  { id: "sample_model_b", name: "Sample model B", makes: "Video", off: true },
  { id: "sample_model_c", name: "Sample model C", makes: "Image", off: false },
] as const;

/** The newest release posts, for the docs home. */
export const latest = (lang: Lang) =>
  POSTS.slice(0, 4).map((post) => ({
    title: namesOf(post, lang).title,
    href: resolve(postPath(post.slug), lang) ?? postPath(post.slug),
    date: post.date,
    label: longDate(post.date, lang),
  }));

/** Markdown with complete addresses in the links to this site. */
export const completeLinks = (text: string, lang: Lang) =>
  text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_, label, path) => {
    const to = resolve(path, lang);
    return to ? `[${label}](${absolute(to)})` : label;
  });

/** The page as plain Markdown, with complete addresses. */
export function markdownBody({ tokens, lang }: ContentPage) {
  const linked = (text: string) => completeLinks(text, lang);

  const t = translator(lang);
  const sample = (id: string) => {
    const { code } = getSample(id);
    const name = sampleName(id, t);
    const known = MARKDOWN_LANGUAGES.filter((language) => code[language]);
    if (!known.length)
      return Object.entries(code)
        .map(
          ([kind, text]) =>
            `**${name}**\n\n${fence(isSampleLanguage(kind) ? FENCES[kind] : kind, text)}`,
        )
        .join("\n\n");
    return known
      .map((language) => {
        const { label } =
          SAMPLE_LANGUAGES.find(({ id }) => id === language) ?? {};
        return `**${label}: ${name}**\n\n${fence(FENCES[language], code[language] ?? "")}`;
      })
      .join("\n\n");
  };

  const code = (token: Tokens.Code) => {
    const [name, ...title] = (token.lang ?? "").split(" ");
    switch (name) {
      case "facts":
        return lines(token)
          .map(pair)
          .map(([label, text]) => `- ${label}: ${linked(text)}`)
          .join("\n");
      case "fields":
        return lines(token)
          .map(fieldParts)
          .map(
            ({ name, type, required, text }) =>
              `- \`${name}\` (${type}${required ? ", required" : ""}): ${linked(text)}`,
          )
          .join("\n");
      case "cards":
        return lines(token)
          .map((line) => `- ${linked(line.replace(/ \{[\w-]+\}$/, ""))}`)
          .join("\n");
      case "states":
        return lines(token)
          .filter((line) => !line.startsWith("# "))
          .map(pair)
          .map(([state, text]) => `- \`${state}\`: ${text}`)
          .join("\n");
      default:
        return `**${title.join(" ")}**\n\n${fence(name, token.text)}`;
    }
  };

  return tokens
    .filter(({ type }) => type !== "space")
    .map((token) => {
      if (token.type === "code") return code(token as Tokens.Code);
      if (token.type === "blockquote") {
        const { title, text } = calloutParts(token as Tokens.Blockquote);
        return `**${title}${/[.?!]$/.test(title) ? "" : "."}** ${linked(text)}`.trim();
      }
      if (isHeading(token))
        return token.raw.trim().replace(/\s*\{#[\w.-]+\}$/, "");
      const [, name, value = ""] = directive(token) ?? [];
      if (name === "sample") return sample(value);
      if (name === "video") {
        const [id, ...title] = value.split(" ");
        return link(title.join(" "), `https://www.youtube.com/watch?v=${id}`);
      }
      if (name === "browse")
        return sections(lang)
          .map(
            ({ title, pages }) =>
              `- ${title}: ${pages.map(({ label, href }) => (href ? link(label, href) : label)).join(", ")}`,
          )
          .join("\n");
      if (name === "latest")
        return latest(lang)
          .map(({ title, href, label }) => `- ${label}: ${link(title, href)}`)
          .join("\n");
      if (name === "models")
        return [
          `| ${[t("Model"), t("Makes"), t("What it does"), t("Price")].join(" | ")} |`,
          "| --- | --- | --- | --- |",
          ...models(lang).map(
            ({ id, path, name, makes, text, price }) =>
              `| ${link(name, resolve(path, lang) ?? path)} \`${id}\` | ${t(MAKES[makes])} | ${text} | ${price} |`,
          ),
        ].join("\n");
      if (name === "restricted")
        return [
          `| ${[t("Model"), t("Makes"), t("What it does")].join(" | ")} |`,
          "| --- | --- | --- |",
          ...RESTRICTED.map(
            (row) =>
              `| ${t(row.name)} \`${row.id}\` | ${t(row.makes)} | [${t("What it does")}]${row.off ? ` (${t("Turned off by your admin")})` : ""} |`,
          ),
        ].join("\n");
      if (name) return "";
      return linked(token.raw.trim());
    })
    .filter(Boolean)
    .join("\n\n");
}
