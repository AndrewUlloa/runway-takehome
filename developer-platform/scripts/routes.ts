// Reads the rewrites and headers in vercel.json the way Vercel does, for the
// local preview and the tests. It covers only what that file uses.

import { readFileSync } from "node:fs";

interface Condition {
  type: "header";
  key: string;
  value: string;
}
interface Rule {
  source: string;
  has?: Condition[];
  missing?: Condition[];
}
interface Config {
  headers: (Rule & { headers: { key: string; value: string }[] })[];
  rewrites: (Rule & {
    destination: { service: "docs" | "platform"; path?: string };
  })[];
}

const config: Config = JSON.parse(
  readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
);

/** The app that answers a request, the file or page it gives, and the headers. */
export function route(path: string, accept = "") {
  const holds = ({ value }: Condition) => new RegExp(`^${value}$`).test(accept);
  const match = ({ source, has = [], missing = [] }: Rule) =>
    has.every(holds) && !missing.some(holds)
      ? // A slash at the end changes nothing.
        path.match(new RegExp(`^${source}/?$`))
      : null;
  const fill = (text: string, [, first = ""]: RegExpMatchArray) =>
    text.replaceAll("$1", first);

  const headers: Record<string, string> = {};
  for (const rule of config.headers) {
    const found = match(rule);
    if (found)
      for (const { key, value } of rule.headers)
        headers[key] = fill(value, found);
  }
  for (const rule of config.rewrites) {
    const found = match(rule);
    if (found) {
      const { service, path: target } = rule.destination;
      return { service, path: target ? fill(target, found) : path, headers };
    }
  }
  throw new Error(`No app answers ${path}.`);
}
