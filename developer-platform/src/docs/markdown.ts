import { API_VERSION } from "../sim/request";
import { absolute, NOTICE } from "./site";

interface MarkdownPage {
  title: string;
  description: string;
  path: string;
  /** The date the content last changed, as YYYY-MM-DD. */
  updated: string;
  related: readonly string[];
  body: string;
}

/** A page for a model to read. Addresses are complete, because a copied page
 * leaves the site behind. */
export const markdownPage = ({
  title,
  description,
  path,
  updated,
  related,
  body,
}: MarkdownPage) => `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
url: ${absolute(path)}
last_updated: ${updated}
api_version: "${API_VERSION}"
related: [${related.map(absolute).join(", ")}]
docs_index: ${absolute("/llms.txt")}
---

# ${title}

> ${NOTICE}

${body.trim()}
`;

export const fence = (language: string, code: string) =>
  `\`\`\`${language}\n${code.trimEnd()}\n\`\`\``;

export const link = (label: string, path: string) =>
  `[${label}](${absolute(path)})`;
