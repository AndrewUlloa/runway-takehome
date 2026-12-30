import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import {
  ANTI_SLOP_RULES,
  compareBaseline,
  listSourceFiles,
  main,
  parseBaseline,
  parseOxlintOutput,
  pruneBaseline,
  runOxlint,
} from "./anti-slop.mjs";

const CONFIG = "config/anti-slop/oxlint.config.mjs";

const root = new URL("..", import.meta.url).pathname;
const ANTI_SLOP_CODE = /^anti-slop\((.+)\)$/;

function output(diagnostics, files = 1, rules = 15) {
  return JSON.stringify({
    diagnostics,
    number_of_files: files,
    number_of_rules: rules,
  });
}

function diagnostic(
  filename,
  offset,
  length,
  code = "anti-slop(no-runtime-typeof)",
) {
  return {
    code,
    filename,
    labels: [{ span: { length, offset } }],
    message: "fixture finding",
    severity: "error",
  };
}

function parseFixture(source, diagnostics) {
  return parseOxlintOutput(output(diagnostics), {
    readFile: () => Buffer.from(source, "utf8"),
    root: "/fixture-root",
  });
}

test("fingerprints UTF-8 source lines and stay stable when line positions move", () => {
  const line = "const café = typeof input;\n";
  const offset = Buffer.byteLength("const café = ", "utf8");
  const first = parseFixture(`header\n${line}`, [
    diagnostic("fixture.ts", 7 + offset, 6),
  ]);
  const moved = parseFixture(`header\nextra\n${line}`, [
    diagnostic("fixture.ts", 13 + offset, 6),
  ]);

  assert.equal(first[0].line, 2);
  assert.equal(moved[0].line, 3);
  assert.equal(first[0].hash, moved[0].hash);
});

test("counts duplicate findings with the same baseline identity", () => {
  const line = "const result = typeof input;\n";
  const offset = Buffer.byteLength("const result = ", "utf8");
  const current = parseFixture(`${line}${line}`, [
    diagnostic("fixture.ts", offset, 6),
    diagnostic("fixture.ts", Buffer.byteLength(line, "utf8") + offset, 6),
  ]);
  const baseline = [{ ...current[0], count: 1 }];

  assert.equal(current.length, 1);
  assert.equal(current[0].count, 2);
  assert.equal(compareBaseline(current, baseline).increased.length, 1);
});

test("rejects malformed output, disabled rule coverage, and native diagnostics", () => {
  assert.throws(() =>
    parseOxlintOutput("{", {
      readFile: () => Buffer.from("const x = 1;\n"),
      root: "/fixture-root",
    }),
  );
  assert.throws(() =>
    parseOxlintOutput(output([], 1, 14), {
      readFile: () => Buffer.from("const x = 1;\n"),
      root: "/fixture-root",
    }),
  );
  assert.throws(() =>
    parseFixture("const x = 1;\n", [
      diagnostic("fixture.ts", 0, 1, "eslint(no-undef)"),
    ]),
  );
  assert.throws(() =>
    parseFixture("const x = 1;\n", [
      {
        ...diagnostic("fixture.ts", 0, 1),
        labels: [],
      },
    ]),
  );
});

test("pruning removes only resolved occurrences and never adds a new finding", () => {
  const hash = "a".repeat(64);
  const old = {
    count: 2,
    file: "existing.ts",
    hash,
    rule: "no-runtime-typeof",
  };
  const newFinding = {
    count: 1,
    file: "new.ts",
    hash: "b".repeat(64),
    rule: "no-runtime-typeof",
  };
  const pruned = pruneBaseline([{ ...old, count: 1 }, newFinding], [old]);

  assert.deepEqual(pruned, [{ ...old, count: 1 }]);
  assert.equal(
    compareBaseline([{ ...old, count: 1 }, newFinding], [old]).stale.length,
    1,
  );
  assert.deepEqual(
    parseBaseline(JSON.stringify({ entries: pruned, schemaVersion: 1 })),
    pruned,
  );
});

test("write and prune modes are refused in CI before Oxlint can run", () => {
  for (const mode of ["--write-baseline", "--prune"]) {
    let executions = 0;
    assert.throws(() =>
      main([mode], {
        environment: { CI: "1" },
        execute: () => {
          executions += 1;
          throw new Error("must not execute");
        },
        root: "/fixture-root",
      }),
    );
    assert.equal(executions, 0);
  }
});

test("all fifteen anti-slop rules fire against the real configured plugin", () => {
  const directory = mkdtempSync(join(tmpdir(), "anti-slop-test-"));
  const fixture = join(directory, "canary.ts");
  const source = `import { vi } from "vitest";
const source = { id: "a" };
const cast = source as unknown as string;
const spread = { ...(true ? source : {}) };
const widened: Record<string, string> = { id: "a" };
vi.mock("./dependency");
function broadObject(value: object) {}
Reflect.apply(() => null, null, []);
Reflect.get(source, "id");
const runtimeType = typeof source;
const ShapeName = 1;
function raw(value: unknown) {}
function rawReturn(): unknown { return source; }
type HiddenUnknown = unknown;
type UnsafeDictionary = Record<string, unknown>;
const lost: unknown = source;
const regained = lost as string;
const unsupported = source as string;
function isToken(value: unknown): value is string { return typeof value === "string"; }
function isTokenAssertion(value: unknown): asserts value is string { if (typeof value !== "string") throw new Error("invalid"); }
const exists = typeof window !== "undefined";
const known = { id: "a" } as const;
`;
  writeFileSync(fixture, source, "utf8");
  try {
    const result = spawnSync(
      process.execPath,
      [
        "node_modules/oxlint/bin/oxlint",
        "-c",
        CONFIG,
        "--format",
        "json",
        fixture,
      ],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(result.status, 1, result.stderr);
    const parsed = JSON.parse(result.stdout);
    assert.equal(parsed.number_of_rules, ANTI_SLOP_RULES.size);
    assert.equal(parsed.number_of_files, 1);
    const fired = new Set(
      parsed.diagnostics.map((entry) => entry.code.match(ANTI_SLOP_CODE)?.[1]),
    );
    assert.deepEqual(fired, ANTI_SLOP_RULES);
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});

test("the configured type-guard allowances stay usable", () => {
  const directory = mkdtempSync(join(tmpdir(), "anti-slop-test-"));
  const fixture = join(directory, "allowed.ts");
  const source = `function isToken(value: unknown): value is string { return typeof value === "string"; }
function isTokenAssertion(value: unknown): asserts value is string { if (typeof value !== "string") throw new Error("invalid"); }
const exists = typeof window !== "undefined";
const known = { id: "a" } as const;
`;
  writeFileSync(fixture, source, "utf8");
  try {
    const result = spawnSync(
      process.execPath,
      [
        "node_modules/oxlint/bin/oxlint",
        "-c",
        CONFIG,
        "--format",
        "json",
        fixture,
      ],
      { cwd: root, encoding: "utf8" },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout).diagnostics, []);
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});

test("source discovery checks cached and untracked sources despite ignore files", () => {
  const directory = mkdtempSync(join(tmpdir(), "anti-slop-test-"));
  writeFileSync(
    join(directory, ".gitignore"),
    "tracked.ts\nignored.ts\n",
    "utf8",
  );
  writeFileSync(join(directory, ".eslintignore"), "untracked.ts\n", "utf8");
  mkdirSync(join(directory, "config/anti-slop"), { recursive: true });
  writeFileSync(
    join(directory, CONFIG),
    `import antiSlop from "ultracite/oxlint/anti-slop";\nexport default { extends: [antiSlop], categories: { correctness: "off" } };\n`,
    "utf8",
  );
  writeFileSync(
    join(directory, "tracked.ts"),
    "const tracked = typeof input;\n",
    "utf8",
  );
  writeFileSync(
    join(directory, "untracked.ts"),
    "const untracked = typeof input;\n",
    "utf8",
  );
  writeFileSync(
    join(directory, "ignored.ts"),
    "export const ignored = 1;\n",
    "utf8",
  );
  try {
    assert.equal(
      spawnSync("git", ["init", "-q"], { cwd: directory }).status,
      0,
    );
    assert.equal(
      spawnSync("git", ["add", ".gitignore", ".eslintignore", CONFIG], {
        cwd: directory,
      }).status,
      0,
    );
    assert.equal(
      spawnSync("git", ["add", "-f", "tracked.ts"], { cwd: directory }).status,
      0,
    );
    symlinkSync(
      join(root, "node_modules"),
      join(directory, "node_modules"),
      "dir",
    );
    assert.deepEqual(listSourceFiles(directory).sort(), [
      CONFIG,
      "tracked.ts",
      "untracked.ts",
    ]);
    const { diagnostics } = JSON.parse(runOxlint(directory));
    assert.deepEqual(diagnostics.map((entry) => entry.filename).sort(), [
      "tracked.ts",
      "untracked.ts",
    ]);
  } finally {
    rmSync(directory, { force: true, recursive: true });
  }
});
