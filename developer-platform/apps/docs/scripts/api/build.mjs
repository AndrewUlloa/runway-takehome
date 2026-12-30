// Writes src/api/spec.json from Runway's OpenAPI file:
//   node apps/docs/scripts/api/build.mjs path/to/openapi.json
// Every title and description is Runway's own. Only the addresses of its docs are
// changed, to this site's.

import { readFileSync, writeFileSync } from "node:fs";
import { reader } from "./schema.mjs";

const here = (path) => new URL(path, import.meta.url);
const [source] = process.argv.slice(2);
if (!source) throw new Error("Give the path to openapi.json");
const api = JSON.parse(readFileSync(source, "utf8"));

/** Runway's text, with links that work here. */
const describe = (text) =>
  text
    .replace(
      /(?<!\()https:\/\/docs\.dev\.runwayml\.com(\/[\w/-]+?)\/?(?=[\s.,)]|$)/g,
      (address, path) => `[${address}](${path})`,
    )
    .replace(
      /\]\((?:https:\/\/docs\.dev\.runwayml\.com)?(\/[^)#]*?)\/?(#[^)]*)?\)/g,
      (_, path, hash = "") => `](${path}${hash})`,
    )
    .replace(/\s*\n\s*/g, " ")
    .trim();
const schema = reader(describe);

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
          const found = schema.field(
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
        return {
          status,
          ...(!status.startsWith("2") && {
            text: describe(response.description),
          }),
          ...(content && schema.shape(content.schema, [at, status])),
        };
      },
    );
    operations.push({
      at,
      title: operation.summary,
      text: describe(operation.description),
      ...(names.some((ref) => ref?.endsWith("X-Runway-Tags")) && {
        tags: describe(api.components.parameters["X-Runway-Tags"].description),
      }),
      path: params("path"),
      query: params("query"),
      ...(media && { body: schema.shape(media.schema, [at]) }),
      responses,
    });
  }

const out = here("../../src/api/spec.json");
writeFileSync(out, `${JSON.stringify(operations, null, 1)}\n`);
console.log(`${operations.length} operations`);
