// Serves both built apps at localhost:4321, the way Vercel does, with
// the rewrites and headers in vercel.json. Run `pnpm build` before.
import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { createServer, request } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { missing, route } from "./routes.ts";

const PORT = 4321;
const PLATFORM_PORT = 4322;
const root = fileURLToPath(new URL("..", import.meta.url));
const dist = join(root, "apps/docs/dist");
const TYPES = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".jpg": "image/jpeg",
  ".js": "text/javascript",
  ".json": "application/json",
  ".md": "text/markdown; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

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
  response.setHeader("Content-Type", TYPES[".html"]);
  response.writeHead(404).end(await readFile(join(dist, missing(path))));
}

createServer((incoming, response) => {
  const url = new URL(incoming.url, `http://127.0.0.1:${PORT}`);
  const { service, path, headers } = route(
    decodeURIComponent(url.pathname),
    incoming.headers.accept,
  );
  for (const [key, value] of Object.entries(headers))
    response.setHeader(key, value);
  if (service === "docs") return docs(path, response);
  const lower = Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [key.toLowerCase(), value]),
  );
  const proxied = request(
    {
      port: PLATFORM_PORT,
      host: "127.0.0.1",
      path: incoming.url,
      method: incoming.method,
      headers: incoming.headers,
    },
    (answer) => {
      // vercel.json wins over the app's own headers.
      response.writeHead(answer.statusCode, { ...answer.headers, ...lower });
      answer.pipe(response);
    },
  );
  proxied.on("error", () => response.writeHead(502).end("Platform is off"));
  incoming.pipe(proxied);
}).listen(PORT, "127.0.0.1", () =>
  console.log(`Both apps are at http://localhost:${PORT}`),
);
