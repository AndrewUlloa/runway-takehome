import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SCRIPT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export const ANTI_SLOP_RULES = new Set([
  "no-chained-type-assertions",
  "no-conditional-empty-object-spread",
  "no-known-value-widening",
  "no-module-mocking",
  "no-object-parameters",
  "no-reflect-apply",
  "no-reflect-get",
  "no-runtime-typeof",
  "no-shape-in-symbol-names",
  "no-unknown-parameters",
  "no-unknown-returns",
  "no-unknown-type-aliases",
  "no-unsafe-dictionary-type",
  "no-widen-then-assert",
  "require-safety-comment-for-type-assertion",
]);
const ANTI_SLOP_CODE = /^anti-slop\(([^)]+)\)$/;
const SHA256 = /^[a-f0-9]{64}$/;
const SOURCE_FILE = /\.(?:[cm]?js|jsx|tsx?|mts|cts)$/;

function isRecord(value) {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- JSON diagnostics are untrusted I/O at this decoder boundary.
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function asNonEmptyString(value, description) {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- JSON diagnostics are untrusted I/O at this decoder boundary.
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${description} must be a non-empty string.`);
  }
  return value;
}

function normalizeRule(code) {
  const match = ANTI_SLOP_CODE.exec(code);
  if (!(match && ANTI_SLOP_RULES.has(match[1]))) {
    throw new Error(`Unexpected Oxlint diagnostic rule: ${code}`);
  }
  return match[1];
}

export function canonicalFileName(root, filename) {
  const absolute = resolve(root, filename);
  const canonical = relative(root, absolute).split(sep).join("/");
  if (canonical === "" || canonical === ".." || canonical.startsWith("../")) {
    throw new Error(
      `Oxlint reported a file outside the repository: ${filename}`,
    );
  }
  return canonical;
}

function lineIndexesForSpan(source, span) {
  if (!isRecord(span)) {
    throw new Error("Oxlint diagnostic label is missing a span.");
  }
  const { offset, length } = span;
  if (
    !(Number.isSafeInteger(offset) && Number.isSafeInteger(length)) ||
    offset < 0 ||
    length < 0 ||
    offset + length > source.length
  ) {
    throw new Error("Oxlint diagnostic label has an invalid UTF-8 byte span.");
  }

  const lastByte = length === 0 ? offset : offset + length - 1;
  let start = 0;
  let end = 0;
  for (let index = 0; index < source.length; index += 1) {
    if (source[index] === 10) {
      if (index < offset) {
        start += 1;
      }
      if (index < lastByte) {
        end += 1;
      }
    }
  }
  return { end, start };
}

function sourceLinesForDiagnostic(source, labels) {
  if (!Array.isArray(labels) || labels.length === 0) {
    throw new Error("Oxlint diagnostic is missing label spans.");
  }
  const lineBuffers = source.toString("utf8").split("\n");
  const lineIndexes = new Set();
  for (const label of labels) {
    if (!isRecord(label)) {
      throw new Error("Oxlint diagnostic label is malformed.");
    }
    const { start, end } = lineIndexesForSpan(source, label.span);
    for (let index = start; index <= end; index += 1) {
      lineIndexes.add(index);
    }
  }
  const orderedIndexes = [...lineIndexes].sort((left, right) => left - right);
  return {
    line: orderedIndexes[0] + 1,
    text: orderedIndexes.map((index) => lineBuffers[index].trim()).join("\n"),
  };
}

function hashDiagnostic(file, rule, sourceLines) {
  return createHash("sha256")
    .update(`${file}\u0000${rule}\u0000${sourceLines}`, "utf8")
    .digest("hex");
}

function entryKey(entry) {
  return `${entry.file}\u0000${entry.rule}\u0000${entry.hash}`;
}

function compareEntries(left, right) {
  return (
    left.file.localeCompare(right.file) ||
    left.rule.localeCompare(right.rule) ||
    left.hash.localeCompare(right.hash)
  );
}

export function parseOxlintOutput(output, { root, readFile = readFileSync }) {
  let parsed;
  try {
    parsed = JSON.parse(output);
  } catch (error) {
    throw new Error(`Oxlint did not return valid JSON: ${error.message}`, {
      cause: error,
    });
  }
  if (
    !(isRecord(parsed) && Array.isArray(parsed.diagnostics)) ||
    parsed.number_of_rules !== ANTI_SLOP_RULES.size ||
    !Number.isSafeInteger(parsed.number_of_files) ||
    parsed.number_of_files < 1
  ) {
    throw new Error(
      "Oxlint JSON must contain diagnostics, all 15 anti-slop rules, and at least one linted file.",
    );
  }

  const byKey = new Map();
  for (const diagnostic of parsed.diagnostics) {
    if (!isRecord(diagnostic)) {
      throw new Error("Oxlint JSON contains a malformed diagnostic.");
    }
    const code = asNonEmptyString(diagnostic.code, "Oxlint diagnostic code");
    const rule = normalizeRule(code);
    if (diagnostic.severity !== "error") {
      throw new Error(`Unexpected Oxlint diagnostic severity for ${code}.`);
    }
    const filename = asNonEmptyString(
      diagnostic.filename,
      "Oxlint diagnostic filename",
    );
    const file = canonicalFileName(root, filename);
    let source;
    try {
      source = readFile(resolve(root, file));
    } catch (error) {
      throw new Error(
        `Unable to read Oxlint diagnostic source ${file}: ${error.message}`,
        { cause: error },
      );
    }
    if (!Buffer.isBuffer(source)) {
      throw new Error(
        `Oxlint diagnostic source ${file} was not read as UTF-8 bytes.`,
      );
    }
    const sourceLines = sourceLinesForDiagnostic(source, diagnostic.labels);
    const entry = {
      count: 1,
      file,
      hash: hashDiagnostic(file, rule, sourceLines.text),
      line: sourceLines.line,
      message: asNonEmptyString(
        diagnostic.message,
        "Oxlint diagnostic message",
      ),
      rule,
    };
    const key = entryKey(entry);
    const previous = byKey.get(key);
    if (previous) {
      previous.count += 1;
    } else {
      byKey.set(key, entry);
    }
  }
  return [...byKey.values()].sort(compareEntries);
}

export function parseBaseline(source) {
  let parsed;
  try {
    parsed = JSON.parse(source);
  } catch (error) {
    throw new Error(`Anti-slop baseline is not valid JSON: ${error.message}`, {
      cause: error,
    });
  }
  if (
    !isRecord(parsed) ||
    parsed.schemaVersion !== 1 ||
    !Array.isArray(parsed.entries)
  ) {
    throw new Error(
      "Anti-slop baseline must use schemaVersion 1 with an entries array.",
    );
  }
  const entries = [];
  const seen = new Set();
  for (const value of parsed.entries) {
    if (!isRecord(value)) {
      throw new Error("Anti-slop baseline contains a malformed entry.");
    }
    const file = asNonEmptyString(value.file, "Baseline file");
    const rule = asNonEmptyString(value.rule, "Baseline rule");
    const hash = asNonEmptyString(value.hash, "Baseline hash");
    const { count } = value;
    const entry = { count, file, hash, rule };
    if (
      !(
        ANTI_SLOP_RULES.has(entry.rule) &&
        SHA256.test(entry.hash) &&
        Number.isSafeInteger(entry.count)
      ) ||
      entry.count < 1
    ) {
      throw new Error("Anti-slop baseline contains an invalid entry.");
    }
    const key = entryKey(entry);
    if (seen.has(key)) {
      throw new Error("Anti-slop baseline contains duplicate entries.");
    }
    seen.add(key);
    entries.push(entry);
  }
  return entries.sort(compareEntries);
}

export function compareBaseline(current, baseline) {
  const currentByKey = new Map(
    current.map((entry) => [entryKey(entry), entry]),
  );
  const baselineByKey = new Map(
    baseline.map((entry) => [entryKey(entry), entry]),
  );
  const added = [];
  const increased = [];
  const stale = [];

  for (const entry of current) {
    const saved = baselineByKey.get(entryKey(entry));
    if (!saved) {
      added.push(entry);
    } else if (entry.count > saved.count) {
      increased.push({ ...entry, baselineCount: saved.count });
    }
  }
  for (const entry of baseline) {
    const actual = currentByKey.get(entryKey(entry));
    if (!actual || actual.count < entry.count) {
      stale.push({ ...entry, currentCount: actual?.count ?? 0 });
    }
  }
  return { added, increased, stale };
}

export function pruneBaseline(current, baseline) {
  const currentByKey = new Map(
    current.map((entry) => [entryKey(entry), entry]),
  );
  return baseline
    .flatMap((entry) => {
      const actual = currentByKey.get(entryKey(entry));
      if (!actual) {
        return [];
      }
      return [{ ...entry, count: Math.min(entry.count, actual.count) }];
    })
    .sort(compareEntries);
}

export function serializeBaseline(entries) {
  const serializedEntries = entries
    .map(
      ({ file, rule, hash, count }) =>
        `    ${JSON.stringify({ file, rule, hash, count })}`,
    )
    .join(",\n");
  return `{\n  "schemaVersion": 1,\n  "entries": [\n${serializedEntries}\n  ]\n}\n`;
}

export function listSourceFiles(root) {
  const result = spawnSync(
    "git",
    ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
    { cwd: root, encoding: "utf8" },
  );
  if (result.error || result.status !== 0 || result.signal) {
    throw new Error(
      `Unable to discover source files with git: ${result.error?.message ?? "git ls-files failed"}.`,
    );
  }
  const files = [
    ...new Set(
      result.stdout.split("\0").filter((file) => SOURCE_FILE.test(file)),
    ),
  ];
  if (files.length === 0) {
    throw new Error(
      "Git source discovery returned no JavaScript or TypeScript files.",
    );
  }
  return files;
}

export function runOxlint(root = SCRIPT_ROOT) {
  const cli = resolve(root, "node_modules/oxlint/bin/oxlint");
  const files = listSourceFiles(root);
  const result = spawnSync(
    process.execPath,
    [
      cli,
      "-c",
      "config/anti-slop/oxlint.config.mjs",
      "--disable-nested-config",
      "--no-ignore",
      "--format",
      "json",
      "--",
      ...files,
    ],
    { cwd: root, encoding: "utf8", maxBuffer: 100 * 1024 * 1024 },
  );
  if (result.error) {
    throw new Error(`Unable to run Oxlint: ${result.error.message}`);
  }
  if (result.signal || (result.status !== 0 && result.status !== 1)) {
    throw new Error(
      `Oxlint failed before producing diagnostics (status ${result.status}, signal ${result.signal ?? "none"}).`,
    );
  }
  if (result.stderr.trim()) {
    throw new Error(`Oxlint wrote to stderr: ${result.stderr.trim()}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(result.stdout);
  } catch (error) {
    throw new Error(`Oxlint did not return valid JSON: ${error.message}`, {
      cause: error,
    });
  }
  if (!(isRecord(parsed) && Array.isArray(parsed.diagnostics))) {
    throw new Error("Oxlint JSON must contain a diagnostics array.");
  }
  if (
    (result.status === 0 && parsed.diagnostics.length > 0) ||
    (result.status === 1 && parsed.diagnostics.length === 0)
  ) {
    throw new Error("Oxlint exit status does not match its diagnostics.");
  }
  return result.stdout;
}

function formatFinding(entry, suffix = "") {
  return `  ${entry.file}:${entry.line ?? "?"} ${entry.rule}${suffix} — ${entry.message ?? "baseline entry"}`;
}

function reportComparison(comparison) {
  const totalNew = comparison.added.length + comparison.increased.length;
  console.error(
    `anti-slop: ${totalNew} new/increased group(s), ${comparison.stale.length} stale baseline group(s).`,
  );
  for (const entry of comparison.added) {
    console.error(formatFinding(entry));
  }
  for (const entry of comparison.increased) {
    console.error(
      formatFinding(entry, ` (${entry.baselineCount} → ${entry.count})`),
    );
  }
  for (const entry of comparison.stale) {
    console.error(
      `  ${entry.file} ${entry.rule} (${entry.currentCount}/${entry.count} remaining; run --prune)`,
    );
  }
}

function reportInventory(entries) {
  const total = entries.reduce((sum, entry) => sum + entry.count, 0);
  const fileCount = new Set(entries.map((entry) => entry.file)).size;
  const byRule = new Map();
  for (const entry of entries) {
    byRule.set(entry.rule, (byRule.get(entry.rule) ?? 0) + entry.count);
  }
  console.log(
    `anti-slop inventory: ${total} finding(s) in ${fileCount} file(s), ${entries.length} baseline group(s).`,
  );
  for (const [rule, count] of [...byRule.entries()].sort(([left], [right]) =>
    left.localeCompare(right),
  )) {
    console.log(`  ${rule} ${count}`);
  }
}

function usageError(args) {
  throw new Error(`Unknown anti-slop arguments: ${args.join(" ")}`);
}

export function main(args = process.argv.slice(2), dependencies = {}) {
  const root = dependencies.root ?? SCRIPT_ROOT;
  const baselinePath =
    dependencies.baselinePath ??
    resolve(root, "config/anti-slop/baseline.json");
  const execute = dependencies.execute ?? runOxlint;
  const read = dependencies.readFile ?? readFileSync;
  const write = dependencies.writeFile ?? writeFileSync;
  const environment = dependencies.environment ?? process.env;
  if (
    args.length > 1 ||
    (args.length === 1 &&
      !["--inventory", "--prune", "--write-baseline"].includes(args[0]))
  ) {
    usageError(args);
  }
  const mode = args[0] ? args[0].slice(2) : "check";
  if (environment.CI && (mode === "prune" || mode === "write-baseline")) {
    throw new Error(`${mode} is disabled when CI is set.`);
  }
  const output = execute(root);
  const current = parseOxlintOutput(output, { readFile: read, root });

  if (mode === "inventory") {
    reportInventory(current);
    return 0;
  }
  if (mode === "write-baseline") {
    if (existsSync(baselinePath)) {
      throw new Error(
        `Refusing to overwrite existing anti-slop baseline: ${baselinePath}`,
      );
    }
    write(baselinePath, serializeBaseline(current), "utf8");
    console.log(`anti-slop: wrote ${current.length} baseline group(s).`);
    return 0;
  }

  const baseline = parseBaseline(read(baselinePath, "utf8"));
  const comparison = compareBaseline(current, baseline);
  if (mode === "prune" && comparison.stale.length > 0) {
    const pruned = pruneBaseline(current, baseline);
    write(baselinePath, serializeBaseline(pruned), "utf8");
    console.log(
      `anti-slop: removed ${baseline.length - pruned.length} resolved group(s) from baseline.`,
    );
    comparison.stale = [];
  }
  if (
    comparison.added.length ||
    comparison.increased.length ||
    comparison.stale.length
  ) {
    reportComparison(comparison);
    return 1;
  }
  console.log(
    `anti-slop: ${current.reduce((sum, entry) => sum + entry.count, 0)} baseline finding(s) unchanged.`,
  );
  return 0;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    process.exitCode = main();
  } catch (error) {
    console.error(`anti-slop: ${error.message}`);
    process.exitCode = 2;
  }
}
