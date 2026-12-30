// The front page of the reference: what every request shares, then a list of
// every operation.

import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { UPDATED } from "@repo/shared/content/page";
import { API_BASE_URL } from "@repo/shared/sim/request";
import { samplesMarkdown } from "./markdown";
import { groupsIn } from "./operations";
import { COMMON_ERRORS, HOME, pathOf, referenceIn } from "./reference";
import { textIn } from "./text";

export function overviewIn(lang: Lang) {
  const t = textIn(lang);
  const sample = referenceIn(lang).find(({ id }) => id === "get-organization");
  if (!sample) throw new Error("The front page shows get-organization");
  return {
    title: t("API reference"),
    summary: t.runway("The API makes generative AI models available."),
    address: API_BASE_URL,
    sample,
    sampleTitle: t("Check your key"),
    headers: [
      {
        name: "Authorization",
        required: true,
        text: t.runway(
          "Be sure you're passing the key in the `Authorization` header. It should look like `Authorization: Bearer key_0123456789abcdef`.",
        ),
      },
      {
        name: "X-Runway-Version",
        required: true,
        text: t.runway(
          "The version of the RunwayML API being used. You can read more about versioning [here](/api-details/versioning).",
        ),
      },
      {
        name: "Content-Type",
        required: false,
        text: t("Send `application/json` when the request has a body."),
      },
    ],
    basics: [
      {
        label: t("Tasks"),
        text: t.runway(
          "Generation endpoints are asynchronous. They return a task `id`; poll `GET /v1/tasks/{id}` until `status` is `SUCCEEDED` or `FAILED`.",
        ),
      },
      {
        label: t("Lists"),
        text: t.runway(
          "Cursor from a previous response for fetching the next page of results.",
        ),
      },
      {
        label: t("Media"),
        text: t.runway("Assets can be provided via URLs or Data URIs."),
      },
      {
        label: t("Outputs"),
        text: t.runway(
          "It's important to note that these URLs are ephemeral: they will expire within 24-48 hours of accessing the API. We expect you to download the data at this endpoint and save it to your own storage.",
        ),
      },
    ],
    errors: Object.entries(COMMON_ERRORS).map(([status, text]) => ({
      status,
      text: t.runway(text),
    })),
  };
}

export function overviewMarkdown(lang: Lang) {
  const t = textIn(lang);
  const overview = overviewIn(lang);
  return markdownPage({
    title: overview.title,
    description: overview.summary,
    path: localPath(HOME, lang),
    updated: UPDATED,
    related: [],
    body: [
      overview.summary,
      fence("http", overview.address),
      `## ${t("Headers")}`,
      overview.headers
        .map(
          ({ name, required, text }) =>
            `- \`${name}\`${required ? ` (${t("required")})` : ""}: ${text}`,
        )
        .join("\n"),
      `## ${t("Basics")}`,
      overview.basics
        .map(({ label, text }) => `- ${label}: ${text}`)
        .join("\n"),
      `## ${t("Errors")}`,
      overview.errors
        .map(({ status, text }) => `- \`${status}\`: ${text}`)
        .join("\n"),
      `## ${t("Endpoints")}`,
      ...groupsIn(t).map(
        ({ title, text, operations }) =>
          `### ${title}\n\n${text}\n\n${operations
            .map(
              ({ id, at, title, summary }) =>
                `- ${link(title, `${localPath(pathOf(id), lang)}.md`)} (\`${at}\`): ${summary}`,
            )
            .join("\n")}`,
      ),
      `## ${overview.sampleTitle}`,
      samplesMarkdown(overview.sample.code, t),
    ].join("\n\n"),
  });
}
