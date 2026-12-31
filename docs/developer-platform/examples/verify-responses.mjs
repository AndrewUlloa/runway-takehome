// Checks every example response against Runway's API file.
// Run: node verify-responses.mjs <openapi.json> <a folder with ajv and ajv-formats installed>
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { groups } from "./operations.mjs";
import { errors, responses, routerErrors } from "./responses.mjs";

const [file, tools] = process.argv.slice(2);
const load = createRequire(join(resolve(tools), "index.js"));
const Ajv = load("ajv/dist/2020").default;
const api = JSON.parse(readFileSync(file, "utf8"));
const ajv = new Ajv({ strict: false, allErrors: true });
load("ajv-formats").default(ajv);
ajv.addSchema({ $id: "api", ...api });

const operations = [
  ...groups.flatMap((group) => group.operations),
  { id: "upload", method: "POST", path: "/v1/uploads" },
];
let failed = 0;
let checked = 0;
const report = (text) => {
  failed += 1;
  console.error(text);
};
for (const { id, method, path } of operations) {
  const documented = api.paths[path][method.toLowerCase()].responses;
  const examples = [...(responses[id] ?? [])];
  if (!examples.length) report(`${id}: no example`);
  const routes = path.startsWith("/v1/generate/");
  for (const status of Object.keys(documented).filter((s) => s >= 400)) {
    const body = (routes && routerErrors[status]) || errors[status];
    if (body) examples.push({ status, body });
  }
  for (const { status, title = "", body } of examples) {
    checked += 1;
    const response = documented[status];
    if (!response) {
      report(
        `${id}: ${status} isn't in the API file (${Object.keys(documented)})`,
      );
      continue;
    }
    const schema = response.content?.["application/json"]?.schema;
    if (!schema !== !body) report(`${id} ${status}: a body on one side only`);
    if (!schema || !body) continue;
    const text = JSON.stringify(schema).replaceAll('"#/', '"api#/');
    const { $schema, ...rest } = JSON.parse(text);
    const validate = ajv.compile(rest);
    if (!validate(body)) {
      const seen = validate.errors
        .slice(0, 6)
        .map(
          (e) => `${e.instancePath} ${e.message} ${JSON.stringify(e.params)}`,
        );
      report(`${id} ${status} ${title}:\n  ${seen.join("\n  ")}`);
    }
  }
}
if (failed) process.exit(1);
console.log(`All ${checked} example responses match the API file.`);
