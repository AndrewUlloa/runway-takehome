// Writes the email map into docs/developer-platform/emails.md, so the document always matches content.mjs.
// Usage: node emails/map.mjs

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { groups } from "./content.mjs";

const doc = fileURLToPath(
  new URL("../docs/developer-platform/emails.md", import.meta.url),
);
const START = "<!-- map:start -->";
const END = "<!-- map:end -->";
const STATUS = { live: "Live", partial: "Partial", proposed: "Proposed" };
const KIND = {
  required: "Required",
  optional: "Optional",
  marketing: "Promotional",
};

const cell = (value) => String(value ?? "").replaceAll("|", "\\|");

const sections = groups.map((group) => {
  const rows = group.emails.map((email) =>
    [
      email.id,
      email.subject,
      email.trigger,
      email.to,
      email.opens,
      KIND[email.kind],
      STATUS[email.status],
      email.release,
    ]
      .map(cell)
      .join(" | "),
  );
  return [
    `### ${group.name}`,
    "",
    "| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...rows.map((row) => `| ${row} |`),
  ].join("\n");
});

const text = await readFile(doc, "utf8");
const from = text.indexOf(START);
const to = text.indexOf(END);
if (from === -1 || to === -1) {
  throw new Error(`Add ${START} and ${END} to ${doc}`);
}
await writeFile(
  doc,
  `${text.slice(0, from + START.length)}\n\n${sections.join("\n\n")}\n\n${text.slice(to)}`,
);
