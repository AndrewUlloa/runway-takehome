// The front page of the reference: what every request shares, then a list of
// every operation.

import { type Lang, localPath } from "@repo/shared/content/locales";
import { fence, link, markdownPage } from "@repo/shared/content/markdown";
import { UPDATED } from "@repo/shared/content/page";
import { API_BASE_URL, API_VERSION } from "@repo/shared/sim/request";
import { samplesMarkdown } from "./markdown";
import { groupsIn } from "./operations";
import { HOME, pathOf, referenceIn } from "./reference";
import { textIn } from "./text";

export function overviewIn(lang: Lang) {
  const t = textIn(lang);
  const sample = referenceIn(lang).find(({ id }) => id === "get-organization");
  if (!sample) throw new Error("The front page shows get-organization");
  return {
    title: t("API reference"),
    summary: t("Every endpoint of the Runway API, with its fields and errors."),
    address: API_BASE_URL,
    sample,
    sampleTitle: t("Check your key"),
    headers: [
      {
        name: "Authorization",
        required: true,
        text: t(
          "The word `Bearer`, a space and your API key. Keep the key on your server.",
        ),
      },
      {
        name: "X-Runway-Version",
        required: true,
        text: t("The API version, `{version}`. The SDKs send it for you.", {
          version: API_VERSION,
        }),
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
        text: t(
          "Generating takes a while, so the API returns a task ID first. Read the task at most once every five seconds until it is done.",
        ),
      },
      {
        label: t("Lists"),
        text: t(
          "A long list comes in pages. Send `nextCursor` from one page as `cursor` to get the next.",
        ),
      },
      {
        label: t("Media"),
        text: t(
          "A field that takes a file accepts an HTTPS link, a `runway://` upload or a data URI.",
        ),
      },
      {
        label: t("Outputs"),
        text: t(
          "Links to results stop working after 24 to 48 hours. Save the files to your own storage.",
        ),
      },
    ],
    errors: [
      {
        status: "400",
        text: t(
          "A field is missing or wrong. Read `error`, then fix the request.",
        ),
      },
      { status: "401", text: t("The key is missing, wrong or disabled.") },
      {
        status: "404",
        text: t("The address is wrong, or nothing has this ID."),
      },
      {
        status: "429",
        text: t(
          "Too many requests. Wait, then try again. The SDKs do this for you.",
        ),
      },
      {
        status: "502, 503, 504",
        text: t("Runway is busy. Wait longer after each attempt."),
      },
    ],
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
