// Serves both built apps at localhost:4321, the way Vercel does: middleware.ts
// first, then the rewrites and headers in vercel.json. Run `pnpm build` before.
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import middleware, { config } from "../middleware.ts";

const PORT = 4321;
const PLATFORM_PORT = 4322;
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "apps/docs/dist");
const { headers, rewrites } = JSON.parse(
  await readFile(join(root, "vercel.json"), "utf8"),
);
const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".md": "text/markdown; charset=utf-8",
  ".mp4": "video/mp4",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};
/** The patterns in vercel.json are plain regular expressions. */
const matches = (source, path) => new RegExp(`^${source}$`).test(path);

const platform = spawn(
  "node_modules/.bin/next",
  ["start", "--hostname", "127.0.0.1", "--port", `${PLATFORM_PORT}`],
  { cwd: join(root, "apps/platform"), stdio: "inherit" },
);
process.on("exit", () => platform.kill());
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => process.exit());

async function docs(path, response) {
  for (const file of [path, join(path, "index.html")]) {
    try {
      const body = await readFile(join(dist, file));
      const type = TYPES[extname(file)];
      if (type && !response.hasHeader("Content-Type"))
        response.setHeader("Content-Type", type);
      response.end(body);
      return;
    } catch {
      // Not a file, so the next one is tried.
    }
  }
  response.writeHead(404).end("Not found");
}

createServer((incoming, response) => {
  const url = new URL(incoming.url, `http://127.0.0.1:${PORT}`);
  let path = decodeURIComponent(url.pathname);
  for (const rule of headers)
    if (matches(rule.source, path))
      for (const { key, value } of rule.headers) response.setHeader(key, value);

  if (config.matcher.includes(path.replace(/(.)\/$/, "$1"))) {
    const accept = incoming.headers.accept ?? "";
    const result = middleware(new Request(url, { headers: { accept } }));
    const target = result.headers.get("x-middleware-rewrite");
    if (target) path = new URL(target).pathname;
    for (const [key, value] of result.headers)
      if (!key.startsWith("x-middleware")) response.setHeader(key, value);
  }

  const { service } = rewrites.find(({ source }) =>
    matches(source, path),
  ).destination;
  if (service === "docs") return docs(path, response);
  const proxied = request(
    {
      port: PLATFORM_PORT,
      host: "127.0.0.1",
      path: incoming.url,
      method: incoming.method,
      headers: incoming.headers,
    },
    (answer) => {
      response.writeHead(answer.statusCode, answer.headers);
      answer.pipe(response);
    },
  );
  proxied.on("error", () => response.writeHead(502).end("Platform is off"));
  incoming.pipe(proxied);
}).listen(PORT, "127.0.0.1", () =>
  console.log(`Both apps are at http://localhost:${PORT}`),
);
