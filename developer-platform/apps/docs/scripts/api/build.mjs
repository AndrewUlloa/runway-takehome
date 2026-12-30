// Writes src/api/spec.json from Runway's OpenAPI file:
//   node apps/docs/scripts/api/build.mjs path/to/openapi.json
// The spec holds facts only. Every description is our own, from texts.json, and
// is found by a hash of Runway's text. When Runway changes a description, its
// hash has no text and the build stops, so a new one gets written.

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { reader } from "./schema.mjs";

const here = (path) => new URL(path, import.meta.url);
const [source] = process.argv.slice(2);
if (!source) throw new Error("Give the path to openapi.json");
const api = JSON.parse(readFileSync(source, "utf8"));
const texts = JSON.parse(readFileSync(here("texts.json"), "utf8"));

const missing = new Set();
const used = new Set();
const describe = (text, trail) => {
  const key = createHash("sha256").update(text).digest("hex").slice(0, 10);
  used.add(key);
  if (!(key in texts)) missing.add(`${key} ${trail.join(".")}: ${text}`);
  return texts[key];
};
const { field, shape } = reader(describe);

/** Some lists of values are only in Runway's text, as `name` items. */
const listed = (text) =>
  [...text.matchAll(/`([a-z]+(?:[._][a-z_]+)+)`/g)].map(([, name]) => name);

const operations = [];
for (const [path, methods] of Object.entries(api.paths))
  for (const [method, operation] of Object.entries(methods)) {
    const at = `${method.toUpperCase()} ${path}`;
    const names = (operation.parameters ?? []).map(({ $ref }) => $ref);
    const params = (where) =>
      (operation.parameters ?? [])
        .filter((param) => param.in === where)
        .map((param) => {
          const found = field(
            param.name,
            {
              ...param.schema,
              description: param.description ?? param.schema.description,
            },
            param.required,
            [at, param.name],
          );
          if (param.name === "actions")
            found.values ??= listed(param.description);
          return found;
        });
    const media =
      operation.requestBody && Object.values(operation.requestBody.content)[0];
    const responses = Object.entries(operation.responses).map(
      ([status, response]) => {
        const content = response.content && Object.values(response.content)[0];
        return { status, ...(content && shape(content.schema, [at, status])) };
      },
    );
    operations.push({
      at,
      ...(names.some((ref) => ref?.endsWith("X-Runway-Tags")) && {
        tags: true,
      }),
      path: params("path"),
      query: params("query"),
      ...(media && { body: shape(media.schema, [at]) }),
      responses,
    });
  }

if (missing.size)
  throw new Error(
    `Write a text for each of these in texts.json:\n${[...missing].join("\n")}`,
  );
for (const key of Object.keys(texts))
  if (!used.has(key)) console.warn(`Not used any more: ${key} ${texts[key]}`);

const out = here("../../src/api/spec.json");
writeFileSync(out, `${JSON.stringify(operations, null, 1)}\n`);
console.log(`${operations.length} operations`);
