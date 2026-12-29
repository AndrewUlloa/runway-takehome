// Writes every email as HTML and plain text in every language.
// Usage: node emails/build.mjs <output folder>
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { emails, OPT_IN_FOOTER } from "./content.mjs";
import { renderHtml, renderText } from "./template.mjs";

export const LOCALES = ["en", "ja", "ko", "fr", "pt-BR"];

const here = import.meta.dirname;
const out = process.argv[2];
if (!out) {
  console.error("Usage: node emails/build.mjs <output folder>");
  process.exit(2);
}

// Shown under each design file, outside the email itself. Remove it before real use.
const CONCEPT =
  "Independent concept by Andrew Ulloa. Not affiliated with Runway. Sample data.";

const missing = [];

// Emails that Developers can opt in to also get a version they can turn off.
function withOptIn(email) {
  if (!email.to.includes("Developers can opt in")) {
    return [email];
  }
  const { reason, link, action } = OPT_IN_FOOTER;
  const links = [link, ...email.links.filter((label) => label !== link)];
  return [
    email,
    {
      ...email,
      action,
      ...email.optIn,
      slug: `${email.slug}-opted-in`,
      reason,
      links,
    },
  ];
}

async function translator(locale) {
  if (locale === "en") {
    return (text) => text;
  }
  const strings = JSON.parse(
    await readFile(join(here, "locales", `${locale}.json`), "utf8"),
  );
  const same = new Set(
    JSON.parse(await readFile(join(here, "locales", "same.json"), "utf8")),
  );
  return (text) => {
    if (strings[text]) {
      return strings[text];
    }
    if (!same.has(text)) {
      missing.push(`${locale}: ${text}`);
    }
    return text;
  };
}

await mkdir(join(out, "assets"), { recursive: true });
await copyFile(
  join(here, "assets", "runway-wordmark.png"),
  join(out, "assets", "runway-wordmark.png"),
);

for (const locale of LOCALES) {
  const t = await translator(locale);
  const folder = join(out, locale);
  await mkdir(folder, { recursive: true });
  for (const email of emails.flatMap(withOptIn)) {
    const name = `${email.id}-${email.slug}`;
    const options = { locale, t, assets: "../assets", concept: CONCEPT };
    await writeFile(
      join(folder, `${name}.html`),
      renderHtml(email, options).replace(/\n+/g, "\n"),
    );
    await writeFile(
      join(folder, `${name}.txt`),
      `${t(email.subject)}\n\n${renderText(email, options)}`,
    );
  }
}

if (missing.length) {
  console.error(`${missing.length} missing translations:`);
  console.error([...new Set(missing)].join("\n"));
  process.exit(1);
}
console.log(
  `${emails.length} emails in ${LOCALES.length} languages, HTML and text.`,
);
