// Writes every sample to one JSON file, for sites that show them.
// Run: node export.mjs <folder>. It writes samples.json and responses.json there.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { guides } from "./guides.mjs";
import { models } from "./models.mjs";
import { groups } from "./operations.mjs";
import { samplesFor } from "./render.mjs";
import {
  errors,
  guideResponses,
  responses,
  routerErrors,
} from "./responses.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? here;
const LANGUAGES = {
  sh: "cli",
  python: "python",
  ts: "typescript",
  js: "javascript",
  bash: "curl",
  mjs: "fetch",
  py: "httpx",
  go: "go",
  java: "java",
  php: "php",
  ruby: "ruby",
};
const samples = {};

/** `from` lists the Runway snippets that a sample covers, such as "/guides/models/#4". */
function add(id, { from = [], ...sample }) {
  if (samples[id]) throw new Error(`Two samples named ${id}`);
  const [source, order] = from[0]?.split("#") ?? [];
  samples[id] = {
    ...sample,
    ...(source && { source, order: Number(order), from }),
  };
}

const rendered = (op) => ({
  title: op.title,
  operation: `${op.method} ${op.path}`,
  code: {
    ...Object.fromEntries(
      samplesFor(op).map(({ lang, code }) => [LANGUAGES[lang], code]),
    ),
    ...(op.body && {
      json: JSON.stringify(
        op.body,
        (_, value) =>
          value?.file ? `data:image/png;base64,<${value.file}>` : value,
        2,
      ),
    }),
  },
});

for (const op of groups.flatMap((group) => group.operations)) {
  const recipe = op.path.match(/^\/v1\/recipes\/(\w+)$/)?.[1];
  const page = recipe && `/recipes/${recipe.replaceAll("_", "-")}/`;
  add(op.id, {
    ...rendered(op),
    from: page ? [0, 1, 2].map((n) => `${page}#${n}`) : [],
  });
}
for (const op of guides.flatMap((group) => group.operations))
  add(op.id, { ...rendered(op), from: op.from });
for (const op of models) {
  const [endpoint, model] = op.id.split("/");
  add(`${endpoint.replaceAll("_", "-")}--${model}`, { ...rendered(op), model });
}

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const sections = (file) =>
  readFileSync(join(here, file), "utf8")
    .split(/^## /m)
    .slice(1)
    .map((text) => ({
      title: text.split("\n")[0],
      id: text.match(/<!-- operation: (.*?) -->/)?.[1],
      from: text.match(/<!-- from: (.*?) -->/)?.[1].split(" ") ?? [],
      blocks: [...text.matchAll(/^#### (.+)\n\n```(\w+)\n([\s\S]*?)\n```$/gm)],
    }));

for (const { title, id, from, blocks } of sections("core.md")) {
  if (!id) continue;
  const code = Object.fromEntries(
    blocks.map(([, , lang, text]) => [LANGUAGES[lang], text]),
  );
  // One sample serves both. It has no types to remove.
  if (code.typescript) code.javascript = code.typescript;
  if (code.javascript?.includes("Record<"))
    code.javascript = code.javascript.replace(/: Record<[^=]*>(?= =)/, "");
  // The plain HTTP upload samples already send bytes from memory.
  if (id === "upload-from-memory") {
    const { cli, python, typescript, javascript, ...http } =
      samples.upload.code;
    Object.assign(code, http);
  }
  add(id, { title, from, code });
}
for (const file of ["apps.md", "setup.md"]) {
  for (const { title, from, blocks } of sections(file)) {
    for (const [, name, lang, text] of blocks) {
      const isFile = file === "apps.md";
      add(`${slug(title)}--${slug(name)}`, {
        title: isFile ? title : `${title}: ${name}`,
        ...(isFile ? { file: name } : { label: name }),
        section: slug(title),
        from,
        code: { [lang]: text },
      });
    }
  }
}
for (const { id, title, from, body } of guideResponses)
  add(id, { title, from, code: { json: JSON.stringify(body, null, 2) } });

mkdirSync(out, { recursive: true });
const save = (name, data) =>
  writeFileSync(join(out, name), `${JSON.stringify(data, null, 2)}\n`);
save("samples.json", samples);
save("responses.json", { responses, errors, routerErrors });
console.log(`${Object.keys(samples).length} samples`);
