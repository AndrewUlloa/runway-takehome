// The Markdown copy of a reference page. Models share most fields, so each
// field is listed once with the models that have it.

import { localPath } from "@repo/shared/content/locales";
import { fence, markdownPage } from "@repo/shared/content/markdown";
import { UPDATED } from "@repo/shared/content/page";
import { API_VERSION } from "@repo/shared/sim/request";
import {
  FENCES,
  SAMPLE_LANGUAGES,
  type SampleLanguage,
} from "../content/samples";
import type { Group, Row } from "./fields";
import { HOME, type Picker, type Reference, relatedTo } from "./reference";
import { sampleIn } from "./sample-code";
import { type Text, textIn } from "./text";

const field = (t: Text, row: Row, depth = 0, note = ""): string => {
  const pad = "  ".repeat(depth);
  const flags = [
    row.type,
    ...(row.required ? [t("required")] : []),
    ...(row.deprecated ? [t("deprecated")] : []),
  ].join(", ");
  const texts = t.joined([
    ...row.texts,
    ...(note ? [note] : []),
    ...(row.values.length
      ? [
          t("Values: {values}.", {
            values: t.list(row.values.map((value) => `\`${value}\``)),
          }),
        ]
      : []),
  ]);
  return [
    `${pad}- \`${row.name}\` (${flags})${texts ? `: ${texts}` : ""}`,
    ...row.meanings.map(({ value, text }) => `${pad}  - \`${value}\`: ${text}`),
    ...row.groups.map((group) => fieldGroup(t, group, depth + 1)),
  ].join("\n");
};

const fieldGroup = (t: Text, { title, text, rows }: Group, depth = 0): string =>
  [
    `${"  ".repeat(depth)}- ${title}${text ? `. ${text}` : ""}`,
    ...rows.map((row) => field(t, row, depth + 1)),
  ].join("\n");

const fields = (t: Text, rows: readonly Row[], groups: readonly Group[] = []) =>
  [
    ...rows.map((row) => field(t, row)),
    ...groups.map((group) => fieldGroup(t, group)),
  ].join("\n");

function byVariant(t: Text, { on, variants }: Picker) {
  const seen = new Map<string, { row: Row; tags: string[] }>();
  for (const { tag, rows } of variants)
    for (const row of rows) {
      if (row.name === on) continue;
      const key = JSON.stringify(row);
      const found = seen.get(key);
      if (found) found.tags.push(tag);
      else seen.set(key, { row, tags: [tag] });
    }
  const all = variants.length;
  const code = (tags: readonly string[]) =>
    t.list(tags.map((tag) => `\`${tag}\``));
  return [
    `- \`${on}\` (string, ${t("required")}): ${t("One of these, and the other fields depend on it: {values}.", { values: code(variants.map(({ tag }) => tag)) })}`,
    ...[...seen.values()]
      .sort((a, b) => a.row.name.localeCompare(b.row.name))
      .map(({ row, tags }) =>
        field(
          t,
          row,
          0,
          tags.length === all ? "" : t("For {values}.", { values: code(tags) }),
        ),
      ),
  ].join("\n");
}

const json = (value: unknown) => fence("json", JSON.stringify(value, null, 2));

export const samplesMarkdown = (code: Reference["code"], t: Text) =>
  SAMPLE_LANGUAGES.map(({ id, label }) => {
    const sample = sampleIn(code, id as SampleLanguage);
    return `### ${label} (${t(sample.tag)})\n\n${fence(FENCES[sample.language], sample.code)}`;
  }).join("\n\n");

export function operationMarkdown(page: Reference) {
  const { sections, picker, response, errors, examples, notes = [] } = page;
  const { costs } = page;
  const t = textIn(page.lang);
  const priced = (tag: string) => {
    const { credits, note } = costs?.[tag] ?? {};
    return t.joined([
      ...(credits
        ? [t("Costs {credits} credits.", { credits: t.number(credits) })]
        : []),
      ...(note ? [note] : []),
    ]);
  };
  const requests = Object.entries(page.variants ?? {}).flatMap(([tag, code]) =>
    "json" in code && typeof code.json === "string"
      ? [
          `- \`${tag}\`: \`${JSON.stringify(JSON.parse(code.json))}\` ${priced(tag)}`.trim(),
        ]
      : [],
  );
  const body = [
    page.summary,
    fence(
      "http",
      `${page.method} https://api.dev.runwayml.com${page.address}\nX-Runway-Version: ${API_VERSION}`,
    ),
    ...notes,
    ...(sections.length
      ? [
          `## ${t("Parameters")}`,
          ...sections.map(
            ({ title, rows, groups }) =>
              `### ${title}\n\n${picker && !rows.length && !groups.length ? byVariant(t, picker) : fields(t, rows, groups)}`,
          ),
        ]
      : []),
    `## ${t("Response")}`,
    response.rows.length || response.groups.length
      ? `${t("Status `{status}`.", { status: response.status })}\n\n${fields(t, response.rows, response.groups)}`
      : t("Status `{status}`, with no body.", { status: response.status }),
    ...examples
      .filter(({ body }) => body !== undefined)
      .map(
        ({ status, title, body }) =>
          `### ${t("{status} response", { status: String(status) })}${title ? `: ${title}` : ""}\n\n${json(body)}`,
      ),
    ...(page.costs?.[picker?.first ?? ""]?.note
      ? [page.costs[picker?.first ?? ""].note]
      : []),
    `## ${t("Errors")}`,
    errors
      .map(({ status, text, rows, groups }) =>
        [
          `- \`${status}\`: ${text}`,
          ...rows.map((row) => field(t, row, 1)),
          ...groups.map((group) => fieldGroup(t, group, 1)),
        ].join("\n"),
      )
      .join("\n"),
    `## ${t("Samples")}`,
    samplesMarkdown(page.code, t),
    ...(requests.length
      ? [`## ${t("Request body for each choice")}`, requests.join("\n")]
      : []),
  ].join("\n\n");
  return markdownPage({
    title: page.title,
    description: page.summary,
    path: localPath(page.path, page.lang),
    updated: UPDATED,
    related: relatedTo(page)
      .map(({ path }) => path)
      .filter((path) => path.startsWith(HOME))
      .map((path) => localPath(path, page.lang)),
    body,
  });
}
