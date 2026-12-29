// Runs every sample in this folder against a local stand-in for the API and checks what it sends.
// Samples that wait for a result also run a second time against a task that fails.
// It never contacts Runway and spends no credits.
//
// Setup, in an empty folder outside this repository:
//   npm init -y && npm pkg set type=module
//   npm install @runwayml/sdk @runwayml/cli typescript @types/node
//   python3 -m venv venv && venv/bin/pip install runwayml pyright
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
import { groups } from "./operations.mjs";

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const tools = resolve(process.argv[2] ?? ".");
const only = new Set(process.argv.slice(3));
const work = mkdtempSync(join(tools, "samples-"));
const operations = new Map(
  groups.flatMap((g) => g.operations).map((o) => [o.id, o]),
);

const runners = {
  python: ["main.py", join(tools, "venv/bin/python"), ["main.py"]],
  ts: ["main.ts", process.execPath, ["--experimental-strip-types", "main.ts"]],
  js: ["main.mjs", process.execPath, ["main.mjs"]],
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

const TASK = "17f20503-6c24-4c16-946b-35dbbce2af2f";
const FAILURE = "SAFETY.INPUT.TEXT";
const seenIds = new Set(samples.map((s) => s.id));

// The command line tool builds its flags from this list, so describe only the request under test.
function catalog(id) {
  const op = operations.get(id);
  const models = [];
  if (op?.body?.model) {
    const properties = Object.fromEntries(
      Object.entries(op.body).map(([key, value]) => [
        key,
        key === "model"
          ? { const: value }
          : Array.isArray(value)
            ? { type: "array" }
            : { type: typeof value },
      ]),
    );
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

function reply(id, request, polls, lang, fails) {
  if (request.path === "/output.mp4") return {};
  if (lang === "sh" && request.path === "/v1/model_catalog") return catalog(id);
  if (request.path === "/upload") return {};
  if (id === "upload") {
    return {
      uploadUrl: `http://${request.headers.host}/upload`,
      runwayUri: "runway://sample",
      fields: { key: "uploads/a b", policy: "x=y&z" },
    };
  }
  if (/^\/v1\/(tasks|workflow_invocations)\//.test(request.path)) {
    // The first check of the wait sample gets a 503, the second is still queued.
    const done = id !== "poll" || polls > 2;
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
  if (operations.get(id)?.kind === "list") return { data: [{ id: TASK }] };
  return { id: TASK };
}

function problems(id, requests, lang) {
  const found = [];
  const api = requests.filter(
    (r) =>
      r.path.startsWith("/v1/") &&
      (lang !== "sh" || id === "list-models" || r.path !== "/v1/model_catalog"),
  );
  for (const r of api) {
    if (r.headers.authorization !== "Bearer test-key") found.push("no key");
    if (r.headers["x-runway-version"] !== "2024-11-06")
      found.push("no version");
  }
  if (id === "poll") {
    const polls = api.filter((r) => r.path.startsWith("/v1/tasks/"));
    if (polls.length !== 3) found.push(`polled ${polls.length} times`);
    return found;
  }
  if (id === "upload") {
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
  if (!isDeepStrictEqual(body, op.body)) found.push(`body ${first.raw}`);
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

async function check({ id, lang, code, fails }, index) {
  const [name, command, args] = runners[lang];
  const cwd = join(work, `${index}-${id}-${lang}`);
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
    return res.end(JSON.stringify(reply(id, request, polls, lang, fails)));
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  const base = `http://127.0.0.1:${server.address().port}`;
  writeFileSync(
    join(cwd, name),
    code.replaceAll("https://api.dev.runwayml.com", base),
  );
  writeFileSync(join(cwd, "product.jpg"), "SAMPLE-FILE".padEnd(600, "."));
  try {
    await run(command, args, {
      cwd,
      timeout: 120_000,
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
    return fails ? ["hid a failed task"] : problems(id, requests, lang);
  } catch (error) {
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
  const helper = ["python", "ts", "js", "sh"].includes(lang);
  return helper && (kind === "task" || kind === "workflow");
};
const failures = samples
  .filter(waits)
  .map((sample) => ({ ...sample, fails: true }));

const queue = [...samples, ...failures].map((sample, index) => ({
  sample,
  index,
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
        `${sample.id} (${sample.lang}${sample.fails ? ", failed task" : ""}): ${found.join("; ")}`,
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
    ["--pythonpath", join(tools, "venv/bin/python"), work],
  ],
];
const typeResults = await Promise.allSettled(
  typeChecks.map(([command, args]) =>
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
  `All ${samples.length} samples passed, and ${failures.length} reported a failed task correctly.`,
);
