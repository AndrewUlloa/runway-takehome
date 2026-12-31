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
   * after "handle" are for addresses with no file, which show the 404 page in
   * the language of the address. Vercel's Astro preset keeps everything under
   * /assets/ for a year. The guides there have their own routes, which end
   * before that rule. */
  services: {
    docs: {
      routes: (
        | { src: string; has: Condition[]; dest: string }
        | { src: string; dest: string; headers: Record<string, string> }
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

const fill = (text: string, [, first = ""]: RegExpMatchArray) =>
  text.replaceAll("$1", first);

/** The page for an address with no file. */
export function missing(path: string) {
  for (const item of config.services.docs.routes) {
    const found = "status" in item && path.match(new RegExp(`^${item.src}$`));
    if (found) return fill(item.dest, found);
  }
  throw new Error(`No page answers ${path}.`);
}

/** The app that answers a request, the file or page it gives, and the headers. */
export function route(path: string, accept = "") {
  const holds = ({ value }: Condition) => new RegExp(`^${value}$`).test(accept);
  const match = ({ source, has = [], missing = [] }: Rule) =>
    has.every(holds) && !missing.some(holds)
      ? // A slash at the end changes nothing.
        path.match(new RegExp(`^${source}/?$`))
      : null;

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
