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
  /** The docs app's own routes pick the Markdown file. A `path` in a rewrite's
   * destination can't: Vercel answers 404 when it names a static file. The ones
   * after "handle" are for addresses with no file, which show the 404 page. */
  services: {
    docs: {
      routes: (
        | { src: string; has: Condition[]; dest: string }
        | { handle: "filesystem" }
        | { src: string; dest: string; status: number }
      )[];
    };
  };
  headers: (Rule & { headers: { key: string; value: string }[] })[];
  rewrites: (Rule & {
    destination: { service: "docs" | "platform" };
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
  const app = config.rewrites.find(match)?.destination.service;
  if (!app) throw new Error(`No app answers ${path}.`);
  if (app === "docs")
    for (const item of config.services.docs.routes) {
      // The preview looks for the file, and answers 404 without one.
      if (!("has" in item)) break;
      const { src, has, dest } = item;
      const found = has.every(holds) && path.match(new RegExp(src));
      if (found) return { service: app, path: fill(dest, found), headers };
    }
  return { service: app, path, headers };
}
