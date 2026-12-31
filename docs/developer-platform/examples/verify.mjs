// Runs every sample in this folder against a local stand-in for the API and checks what it sends.
// Samples that wait for a result also run a second time against a task that fails.
// It never contacts Runway and spends no credits.
//
// Setup, in an empty folder outside this repository:
//   npm init -y && npm pkg set type=module
//   npm install @runwayml/sdk @runwayml/cli typescript @types/node
//   python3 -m venv venv && venv/bin/pip install runwayml httpx pyright
// Run: node verify.mjs <that folder>
// Recheck a few: node verify.mjs <that folder> run-workflow poll
// Needs Go, Java, PHP with cURL, Ruby, curl and jq on the PATH.
import { execFile } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createServer } from "node:http";
import { availableParallelism } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual, promisify } from "node:util";
import { guides } from "./guides.mjs";
import { models } from "./models.mjs";
import { groups } from "./operations.mjs";
import { samplesFor, untyped } from "./render.mjs";

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const tools = resolve(process.argv[2] ?? ".");
const only = new Set(process.argv.slice(3));
const work = mkdtempSync(join(tools, "samples-"));
const operations = new Map(
  [...[...groups, ...guides].flatMap((g) => g.operations), ...models].map(
    (o) => [o.id, o],
  ),
);

const runners = {
  python: ["main.py", join(tools, "venv/bin/python"), ["main.py"]],
  ts: ["main.ts", process.execPath, ["--experimental-strip-types", "main.ts"]],
  js: ["main.mjs", process.execPath, ["main.mjs"]],
  mjs: ["main.mjs", process.execPath, ["main.mjs"]], // fetch(), without the SDK
  py: ["main.py", join(tools, "venv/bin/python"), ["main.py"]], // httpx, without the SDK
  bash: ["main.sh", "bash", ["main.sh"]],
  sh: ["cli.sh", "bash", ["cli.sh"]], // command line tool samples
  go: ["main.go", "go", ["run", "main.go"]],
  java: ["Main.java", "java", ["Main.java"]],
  php: ["main.php", "php", ["main.php"]],
  ruby: ["main.rb", "ruby", ["main.rb"]],
};

const samples = [];
for (const file of readdirSync(here).filter((f) => f.endsWith(".md"))) {
  const text = readFileSync(join(here, file), "utf8");
  for (const part of text.split("<!-- operation: ").slice(1)) {
    const id = part.slice(0, part.indexOf(" -->"));
    for (const [, lang, code] of part.matchAll(
      /^```(\w+)\n([\s\S]*?)^```$/gm,
    )) {
      if (runners[lang] && (!only.size || only.has(id)))
        samples.push({ id, lang, code });
    }
  }
}

for (const op of models) {
  if (only.size && !only.has(op.id)) continue;
  for (const { lang, code } of samplesFor(op))
    samples.push({ id: op.id, lang, code });
}

const TASK = "17f20503-6c24-4c16-946b-35dbbce2af2f";
const FAILURE = "SAFETY.INPUT.TEXT";
const PNG = `data:image/png;base64,${Buffer.from("SAMPLE-FILE".padEnd(600, ".")).toString("base64")}`;
const seenIds = new Set(samples.map((s) => s.id));

function describe(value) {
  if (Array.isArray(value)) return { type: "array", items: describe(value[0]) };
  if (typeof value !== "object") return { type: typeof value };
  // This pattern is how the command line tool knows that a field takes a file.
  if (value.file)
    return {
      anyOf: [
        { type: "string", pattern: "^https:\\/\\/.*" },
        { type: "string", pattern: "^data:image\\/.*" },
        { type: "string", pattern: "^runway:\\/\\/.*" },
      ],
    };
  const properties = Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, describe(item)]),
  );
  return { type: "object", properties };
}

// The command line tool builds its flags from this list, so describe only the request under test.
function catalog(id) {
  const op = operations.get(id);
  const models = [];
  if (op?.body?.model) {
    const { properties } = describe(op.body);
    properties.model = { const: op.body.model };
    const { model } = op.body;
    models.push({
      id: model,
      name: model,
      medium: "video",
      entries: [
        {
          path: op.path,
          requestName: model,
          state: "available",
          inputSchema: { type: "object", properties, required: ["model"] },
        },
      ],
    });
  }
  return { schemaVersion: 1, models, ungroupedEntries: [] };
}

function reply(id, request, requests, lang, fails, slow) {
  if (request.path === "/output.mp4") return {};
  if (lang === "sh" && request.path === "/v1/model_catalog") return catalog(id);
  if (request.path === "/upload") return {};
  if (request.path === "/v1/uploads") {
    return {
      uploadUrl: `http://${request.headers.host}/upload`,
      runwayUri: "runway://sample",
      fields: { key: "uploads/a b", policy: "x=y&z" },
    };
  }
  if (/^\/v1\/(tasks|workflow_invocations)\//.test(request.path)) {
    const checks = requests.filter((r) => r.path.includes("/tasks/")).length;
    if (slow)
      return { id: TASK, createdAt: "2026-12-29T00:00:00Z", status: "RUNNING" };
    // The first check of the wait sample gets a 503, the second is still queued.
    const done = id !== "poll" || checks > 2;
    if (fails) {
      return {
        id: TASK,
        createdAt: "2026-12-29T00:00:00Z",
        status: "FAILED",
        failure: "The task failed.",
        failureCode: FAILURE,
      };
    }
    return {
      id: TASK,
      createdAt: "2026-12-29T00:00:00Z",
      status: done ? "SUCCEEDED" : "THROTTLED",
      output: done
        ? [
            lang === "sh"
              ? `http://${request.headers.host}/output.mp4`
              : "https://example.com/output.mp4",
          ]
        : undefined,
    };
  }
  if (id === "start-session") {
    const time = "2026-12-29T00:00:00Z";
    const session = { id: TASK, createdAt: time, expiresAt: time };
    if (request.path.endsWith("/consume"))
      return { url: "wss://example.com", token: "sample", roomName: "room" };
    const gets = requests.filter((r) => r.method === "GET").length;
    return gets > 1
      ? { ...session, status: "READY", sessionKey: "session-key" }
      : { ...session, status: "NOT_READY" };
  }
  if (id === "roll-up-usage") {
    const row = (workspaceName, credits) => ({ workspaceName, credits });
    return request.query.has("cursor")
      ? { data: [row("Acme Video", 25)], hasMore: false, nextCursor: null }
      : {
          data: [row("Acme Video", 50), row("Acme Stills", 10)],
          hasMore: true,
          nextCursor: "next page",
        };
  }
  if (operations.get(id)?.kind === "list") {
    // Two pages, so a sample that stops after one is caught.
    return request.query.has("cursor")
      ? { data: [{ id: TASK }], hasMore: false, nextCursor: null }
      : { data: [{ id: TASK }], hasMore: true, nextCursor: "next page" };
  }
  return { id: TASK };
}

function problems(id, requests, lang, output) {
  const found = [];
  const uploads = !id.startsWith("upload") && lang === "sh";
  const api = requests.filter(
    (r) =>
      r.path.startsWith("/v1/") &&
      !(uploads && r.path === "/v1/uploads") &&
      (lang !== "sh" || id === "list-models" || r.path !== "/v1/model_catalog"),
  );
  for (const r of api) {
    const key = r.path.endsWith("/consume") ? "session-key" : "test-key";
    if (r.headers.authorization !== `Bearer ${key}`) found.push("no key");
    if (r.headers["x-runway-version"] !== "2024-11-06")
      found.push("no version");
  }
  if (id === "poll") {
    const polls = api.filter((r) => r.path.startsWith("/v1/tasks/"));
    if (polls.length !== 3) found.push(`polled ${polls.length} times`);
    return found;
  }
  if (id === "start-session") {
    const sent = api.map((r) => `${r.method} ${r.path.split(TASK).pop()}`);
    const wanted = [
      "POST /v1/realtime_sessions",
      "GET ",
      "GET ",
      "POST /consume",
    ];
    if (!isDeepStrictEqual(sent, wanted)) found.push(sent.join(", "));
    if (![TASK, "wss://example.com"].every((text) => output.includes(text)))
      found.push("didn't print the credentials");
    return found;
  }
  if (id === "roll-up-usage") {
    if (!/Video\W+75/.test(output) || !/Stills\W+10/.test(output))
      found.push(`wrong totals ${output}`);
    return found;
  }
  if (id.startsWith("upload")) {
    const form = requests.find((r) => r.path === "/upload")?.raw ?? "";
    const order = ["uploads/a b", "x=y&z", "SAMPLE-FILE"].map((s) =>
      form.indexOf(s),
    );
    if (order.includes(-1) || order[2] < Math.max(order[0], order[1])) {
      found.push("bad upload form");
    }
    return found;
  }
  const op = operations.get(id);
  const first = api[0];
  if (!first) return ["sent nothing"];
  const path = op.path.replace(/\{\w+\}/, op.pathId ?? "");
  if (first.method !== op.method || first.path !== path) {
    found.push(`sent ${first.method} ${first.path}`);
  }
  const body = first.raw ? JSON.parse(first.raw) : undefined;
  // The command line tool uploads local files. The other samples send them as data URIs.
  const wanted =
    op.body &&
    JSON.parse(JSON.stringify(op.body), (_, value) =>
      value?.file ? (lang === "sh" ? "runway://sample" : PNG) : value,
    );
  if (!isDeepStrictEqual(body, wanted)) {
    found.push(`body ${first.raw.slice(0, 600)}`);
  }
  for (const [key, value] of Object.entries(op.headers ?? {})) {
    const sent = first.headers[key.toLowerCase()]?.replaceAll(", ", ",");
    if (sent !== value) found.push(`${key} ${sent}`);
  }
  if (["task", "workflow"].includes(op.kind)) {
    const parent = op.kind === "task" ? "tasks" : "workflow_invocations";
    const id =
      lang !== "bash" ? TASK : `YOUR_${op.kind === "task" ? "TASK" : "RUN"}_ID`;
    if (!api.slice(1).some((r) => r.path === `/v1/${parent}/${id}`))
      found.push("never read the result");
  }
  if (op.kind === "list" && lang !== "bash") {
    const next = api[1]?.query.get("cursor");
    if (next !== "next page") found.push(`second page ${next}`);
  }
  // The command line tool fetches the whole catalog and filters it on your computer.
  if (lang === "sh") return found;
  for (const [key, value] of Object.entries(op.query ?? {})) {
    const sent = first.query.get(key);
    const same =
      sent === value || (sent && Date.parse(sent) === Date.parse(value));
    if (!same) found.push(`query ${key}=${sent}`);
  }
  return found;
}

async function check({ id, lang, code, fails, slow }, index) {
  const [name, command, args] = runners[lang];
  const cwd = join(work, folderOf({ id, lang }, index));
  mkdirSync(cwd);
  const requests = [];
  const server = createServer(async (req, res) => {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const url = new URL(req.url, "http://localhost");
    const request = {
      method: req.method,
      path: url.pathname,
      query: url.searchParams,
      headers: req.headers,
      raw: Buffer.concat(chunks).toString(),
    };
    requests.push(request);
    const polls = requests.filter((r) =>
      r.path.startsWith("/v1/tasks/"),
    ).length;
    if (req.method === "DELETE") return res.writeHead(204).end();
    res.setHeader("Content-Type", "application/json");
    if (
      id === "poll" &&
      !fails &&
      polls === 1 &&
      request.path.includes("/tasks/")
    )
      return res.writeHead(503).end('{"error":"busy"}');
    return res.end(
      JSON.stringify(reply(id, request, requests, lang, fails, slow)),
    );
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = `http://127.0.0.1:${server.address().port}`;
  writeFileSync(
    join(cwd, name),
    code.replaceAll("https://api.dev.runwayml.com", base),
  );
  for (const file of ["product.jpg", "example.png"])
    writeFileSync(join(cwd, file), "SAMPLE-FILE".padEnd(600, "."));
  try {
    const { stdout } = await run(command, args, {
      cwd,
      timeout: slow ? 60_000 : 300_000,
      env: {
        ...process.env,
        PATH: `${join(tools, "node_modules/.bin")}:${process.env.PATH}`,
        CI: "1",
        RUNWAY_CACHE_DIR: join(cwd, "cache"),
        RUNWAY_CONFIG_DIR: join(cwd, "config"),
        RUNWAYML_API_SECRET: "test-key",
        RUNWAYML_BASE_URL: base,
      },
    });
    if (slow) return ["didn't stop at its time limit"];
    return fails ? ["hid a failed task"] : problems(id, requests, lang, stdout);
  } catch (error) {
    if (slow) return error.killed ? ["didn't stop at its time limit"] : [];
    if (fails) {
      const said = `${error.stdout}${error.stderr}`;
      return said.includes(FAILURE) ? [] : ["did not say why the task failed"];
    }
    return [String(error.stderr || error.message).slice(-600)];
  } finally {
    server.closeAllConnections();
    server.close();
  }
}

let failed = 0;
for (const id of operations.keys()) {
  if (!only.size && !seenIds.has(id)) {
    failed += 1;
    console.error(`${id}: no samples`);
  }
}

const waits = ({ id, lang }) => {
  if (id === "poll") return true;
  const kind = operations.get(id)?.kind;
  // The model samples share one template, which the other samples already cover.
  const shared = id.includes("/");
  return (
    lang !== "bash" && !shared && ["task", "workflow", "wait"].includes(kind)
  );
};
const failures = samples
  .filter(waits)
  .map((sample) => ({ ...sample, fails: true }));
// Shorten the time limit, never finish the task, and check that the sample gives up.
const slow = samples
  .filter(({ id, lang }) => operations.get(id)?.timeout && lang !== "bash")
  .map((sample) => ({
    ...sample,
    code: sample.code.replace(String(operations.get(sample.id).timeout), "2"),
    slow: true,
  }));

const queue = [...samples, ...failures, ...slow].map((sample, index) => ({
  sample,
  index,
}));
const folderOf = ({ id, lang }, index) =>
  `${index}-${id.replaceAll("/", "-")}-${lang}`;
const queued = queue.map(({ sample, index }) => ({
  sample,
  folder: folderOf(sample, index),
}));
const counts = {};
const worker = async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const { sample, index } = job;
    const found = await check(sample, index);
    counts[sample.lang] ??= { passed: 0, failed: 0 };
    counts[sample.lang][found.length ? "failed" : "passed"] += 1;
    if (found.length) {
      failed += 1;
      console.error(
        `${sample.id} (${sample.lang}${sample.fails ? ", failed task" : sample.slow ? ", time limit" : ""}): ${found.join("; ")}`,
      );
    }
  }
};
// SDK samples mostly wait between polls, so more of them than cores can run at once.
await Promise.all(
  Array.from({ length: Math.max(8, availableParallelism() * 3) }, worker),
);
console.table(counts);

const typeChecks = [
  [
    "npx",
    [
      "tsc",
      "--noEmit",
      "--strict",
      "--skipLibCheck",
      "--target",
      "es2022",
      "--module",
      "nodenext",
      "--moduleResolution",
      "nodenext",
      "--types",
      "node",
      ...readdirSync(work)
        .filter((d) => d.endsWith("-ts"))
        .map((d) => join(work, d, "main.ts")),
    ],
  ],
  [
    join(tools, "venv/bin/pyright"),
    [
      "--pythonpath",
      join(tools, "venv/bin/python"),
      // Requests that the SDK sends but has no types for yet would only report that.
      ...queued
        .filter(
          ({ sample: { id, lang } }) =>
            ["python", "py"].includes(lang) &&
            !(operations.has(id) && untyped(operations.get(id))),
        )
        .map(({ folder }) => join(work, folder, "main.py")),
    ],
  ],
];
const typeResults = await Promise.allSettled(
  typeChecks.map(
    ([command, args]) =>
      // With no file to check, both tools would check the whole folder.
      /main\.\w+$/.test(args.at(-1)) &&
      run(command, args, { cwd: tools, maxBuffer: 1e8 }),
  ),
);
for (const [index, result] of typeResults.entries()) {
  const name = index === 0 ? "TypeScript" : "Python";
  if (result.status === "rejected") {
    failed += 1;
    console.error(`${name} types:\n${result.reason.stdout || result.reason}`);
  } else {
    console.log(`${name} types: passed`);
  }
}

if (failed) {
  console.error(`${failed} problems. Files kept in ${work}`);
  process.exit(1);
}
rmSync(work, { recursive: true });
console.log(
  `All ${samples.length} samples passed, ${failures.length} reported a failed task and ${slow.length} stopped at their time limit.`,
);
