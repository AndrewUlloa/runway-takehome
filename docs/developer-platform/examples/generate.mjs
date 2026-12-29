// Writes one Markdown page of code samples per API group. Run: node generate.mjs
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { groups } from "./operations.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const BASE = "https://api.dev.runwayml.com";
const VERSION = "2024-11-06";

const camel = (s) => s.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
const snake = (s) => {
  const out = s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
  return out === "from" ? "from_" : out;
};
const indent = (text, pad) =>
  text
    .split("\n")
    .map((line, i) => (i && line ? pad + line : line))
    .join("\n");

function python(value, depth = 0, userKeys = false) {
  const pad = "    ".repeat(depth + 1);
  const end = "    ".repeat(depth);
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) {
    const items = value.map((v) => pad + python(v, depth + 1, userKeys));
    return `[\n${items.join(",\n")},\n${end}]`;
  }
  const rows = Object.entries(value).map(
    ([k, v]) =>
      `${pad}"${userKeys ? k : snake(k)}": ${python(v, depth + 1, userKeys)},`,
  );
  return `{\n${rows.join("\n")}\n${end}}`;
}

function js(value, depth = 0) {
  const pad = "  ".repeat(depth + 1);
  const end = "  ".repeat(depth);
  if (typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) {
    return `[\n${value.map((v) => `${pad}${js(v, depth + 1)},`).join("\n")}\n${end}]`;
  }
  const rows = Object.entries(value).map(
    ([k, v]) => `${pad}${k}: ${js(v, depth + 1)},`,
  );
  return `{\n${rows.join("\n")}\n${end}}`;
}

const params = (op) => op.body ?? op.query;

function pythonSample(op) {
  const args = op.pathId ? [`    "${op.pathId}",`] : [];
  for (const [k, v] of Object.entries(params(op) ?? {})) {
    // Node IDs and output names inside nodeOutputs belong to the user, so they keep their spelling.
    args.push(`    ${snake(k)}=${python(v, 1, k === "nodeOutputs")},`);
  }
  const call = `client.${op.sdk}(${args.length ? `\n${args.join("\n")}\n` : ""})`;
  const head = "from runwayml import RunwayML\n\nclient = RunwayML()\n\n";
  // Python's error text is only "Task failed", so print the details, which hold the failure code.
  if (op.kind === "task") {
    return `from runwayml import RunwayML, TaskFailedError

client = RunwayML()

try:
    result = ${indent(call, "    ")}.wait_for_task_output()
except TaskFailedError as error:
    raise SystemExit(f"Task failed: {error.task_details}")

print(result)`;
  }
  if (op.kind === "workflow") {
    return `from runwayml import RunwayML, WorkflowInvocationFailedError

client = RunwayML()

run = ${call}

try:
    result = client.workflow_invocations.retrieve(run.id).wait_for_task_output()
except WorkflowInvocationFailedError as error:
    raise SystemExit(f"Workflow failed: {error.invocation_details}")

print(result)`;
  }
  if (op.kind === "list") {
    return `${head}for item in ${call}:\n    print(item)`.replace(
      /\(\n {4}(.*),\n\)/,
      "($1)",
    );
  }
  if (op.kind === "empty") return head + call;
  return `${head}result = ${call}\n\nprint(result)`;
}

function jsSample(op, typed) {
  const input = params(op);
  const method = op.sdk.split(".").map(camel).join(".");
  const head = [
    'import RunwayML from "@runwayml/sdk";',
    "",
    "const client = new RunwayML();",
    "",
  ];
  const args = op.pathId ? [`"${op.pathId}"`] : [];
  if (input && typed) {
    head.push(`const params: RunwayML.${op.type} = ${js(input)};`, "");
    args.push("params");
  } else if (input) {
    args.push(js(input));
  }
  const call = `client.${method}(${args.join(", ")})`;
  const top = head.join("\n");
  if (op.kind === "workflow") {
    return `${top}
const run = await ${call};

const result = await client.workflowInvocations
  .retrieve(run.id)
  .waitForTaskOutput();

console.log(result);`;
  }
  if (op.kind === "task") {
    return `${top}\nconst result = await client.${method}(${args.join(", ")}).waitForTaskOutput();\n\nconsole.log(result);`;
  }
  if (op.kind === "list") {
    return `${top}\nfor await (const item of ${call}) {\n  console.log(item);\n}`;
  }
  if (op.kind === "empty") return `${top}\nawait ${call};`;
  return `${top}\nconst result = await ${call};\n\nconsole.log(result);`;
}

const urlFor = (op) => {
  const query = op.query ? `?${new URLSearchParams(op.query)}` : "";
  return BASE + op.path.replace(/\{\w+\}/, op.pathId ?? "") + query;
};
const json = (op) => JSON.stringify(op.body, null, 2);

function curlSample(op) {
  const lines = [
    `curl --fail-with-body -X ${op.method} "${urlFor(op)}"`,
    '-H "Authorization: Bearer $RUNWAYML_API_SECRET"',
    `-H "X-Runway-Version: ${VERSION}"`,
  ];
  if (op.body) {
    lines.push('-H "Content-Type: application/json"', `-d '${json(op)}'`);
  }
  return lines.join(" \\\n  ");
}

function goSample(op) {
  const imports = ["fmt", "io", "net/http", "os"];
  if (op.body) imports.push("strings");
  const body = op.body ? `\tbody := strings.NewReader(\`${json(op)}\`)\n` : "";
  return `package main

import (
${imports.map((i) => `\t"${i}"`).join("\n")}
)

func main() {
${body}	req, err := http.NewRequest("${op.method}", "${urlFor(op)}", ${op.body ? "body" : "nil"})
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "${VERSION}")
${op.body ? '\treq.Header.Set("Content-Type", "application/json")\n' : ""}
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	data, err := io.ReadAll(res.Body)
	if err != nil {
		panic(err)
	}
	if res.StatusCode >= 400 {
		panic(fmt.Sprintf("%s: %s", res.Status, data))
	}
	fmt.Println(string(data))
}`;
}

function javaSample(op) {
  const publisher = op.body
    ? "HttpRequest.BodyPublishers.ofString(body)"
    : "HttpRequest.BodyPublishers.noBody()";
  const body = op.body
    ? `    String body = """
        ${indent(json(op), "        ")}
        """;

`
    : "";
  return `import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class Main {
  public static void main(String[] args) throws Exception {
${body}    HttpRequest request = HttpRequest.newBuilder(URI.create("${urlFor(op)}"))
        .header("Authorization", "Bearer " + System.getenv("RUNWAYML_API_SECRET"))
        .header("X-Runway-Version", "${VERSION}")
${op.body ? '        .header("Content-Type", "application/json")\n' : ""}        .method("${op.method}", ${publisher})
        .build();

    HttpResponse<String> response =
        HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() >= 400) {
      throw new RuntimeException(response.statusCode() + ": " + response.body());
    }
    System.out.println(response.body());
  }
}`;
}

function rubySample(op) {
  const verb = op.method[0] + op.method.slice(1).toLowerCase();
  const body = op.body
    ? `request["Content-Type"] = "application/json"
request.body = <<~JSON
  ${indent(json(op), "  ")}
JSON
`
    : "";
  return `require "net/http"

uri = URI("${urlFor(op)}")
request = Net::HTTP::${verb}.new(uri)
request["Authorization"] = "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}"
request["X-Runway-Version"] = "${VERSION}"
${body}
response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(request)
end
raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

puts response.body`;
}

function phpSample(op) {
  const headers = [
    '        "Authorization: Bearer " . getenv("RUNWAYML_API_SECRET"),',
    `        "X-Runway-Version: ${VERSION}",`,
  ];
  if (op.body) headers.push('        "Content-Type: application/json",');
  const body = op.body
    ? `    CURLOPT_POSTFIELDS => <<<'JSON'
        ${indent(json(op), "        ")}
        JSON,
`
    : "";
  return `<?php

$request = curl_init("${urlFor(op)}");
curl_setopt_array($request, [
    CURLOPT_CUSTOMREQUEST => "${op.method}",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
${headers.join("\n")}
    ],
${body}]);

$response = curl_exec($request);
if ($response === false) {
    throw new RuntimeException(curl_error($request));
}
$status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
if ($status >= 400) {
    throw new RuntimeException("$status: $response");
}

echo $response;`;
}

// The command line tool covers generation, reading and cancelling a task, and listing models.
const CLI_GROUPS = new Set(["video", "image", "audio", "3d"]);
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function cliSample(op, group) {
  if (op.id === "get-task") return `runway tasks get ${op.pathId}`;
  if (op.id === "delete-task") return `runway tasks cancel ${op.pathId}`;
  if (op.id === "list-models")
    return "runway models list --endpoint text-to-video";
  if (!CLI_GROUPS.has(group.slug)) return undefined;
  const { model, ...rest } = op.body;
  const endpoint = op.path.replace("/v1/", "").replaceAll("_", "-");
  const command = `runway generate ${endpoint} --model ${model}`;
  if (Object.values(rest).some((v) => typeof v === "object")) {
    return `${command} \\\n  -o ./output/ --input - <<'JSON'\n${JSON.stringify(rest, null, 2)}\nJSON`;
  }
  const flags = Object.entries(rest).map(([k, v]) =>
    v === true
      ? `--${kebab(k)}`
      : v === false
        ? `--no-${kebab(k)}`
        : `--${kebab(k)} ${typeof v === "string" && /[^\w.:/-]/.test(v) ? JSON.stringify(v) : v}`,
  );
  return [command, ...flags, "-o ./output/"].join(" \\\n  ");
}

const block = (name, lang, code) =>
  `#### ${name}\n\n\`\`\`${lang}\n${code}\n\`\`\``;

function section(op, group) {
  const cli = cliSample(op, group);
  const typed = params(op) !== undefined;
  const wait =
    op.kind === "task"
      ? !op.sdk
        ? "Returns a task ID. The command line sample waits and downloads the result. The HTTP samples print the ID, which you then [poll](core.md#wait-for-a-task)."
        : "Returns a task ID. The SDK samples wait for the result. The HTTP samples print the ID, which you then [poll](core.md#wait-for-a-task)."
      : op.kind === "workflow"
        ? "Returns an invocation ID. Poll `GET /v1/workflow_invocations/{id}`, not `/v1/tasks/{id}`. The SDK samples wait with the helper on `workflow_invocations.retrieve`. A run can succeed even if some nodes failed, so check `nodeErrors` too."
        : op.kind === "list"
          ? "Returns one page. The SDK samples fetch every page. With HTTP, pass `nextCursor` back as `cursor`."
          : "";
  const sdk = !op.sdk
    ? []
    : typed
      ? [
          block("TypeScript (official SDK)", "ts", jsSample(op, true)),
          block("JavaScript (official SDK)", "js", jsSample(op, false)),
        ]
      : [
          block(
            "TypeScript and JavaScript (official SDK)",
            "ts",
            jsSample(op, false),
          ),
        ];
  return [
    `## ${op.title}`,
    `<!-- operation: ${op.id} -->`,
    `\`${op.method} ${op.path}\``,
    wait,
    op.sdk ? "" : "Neither official SDK has this endpoint yet.",
    cli && block("Command line (official CLI)", "sh", cli),
    op.sdk && block("Python (official SDK)", "python", pythonSample(op)),
    ...sdk,
    block("cURL (HTTP)", "bash", curlSample(op)),
    block("Go (HTTP, no official SDK)", "go", goSample(op)),
    block("Java (HTTP, no official SDK)", "java", javaSample(op)),
    block("PHP (HTTP, no official SDK)", "php", phpSample(op)),
    block("Ruby (HTTP, no official SDK)", "ruby", rubySample(op)),
  ]
    .filter(Boolean)
    .join("\n\n");
}

for (const group of groups) {
  const page = [
    `# ${group.title}: code samples`,
    "<!-- Generated by generate.mjs from operations.mjs. Do not edit by hand. -->",
    "Set `RUNWAYML_API_SECRET` first. Replace every `example.com` link and `YOUR_ID` with your own. The TypeScript samples need `npm pkg set type=module` in your project.",
    ...(group.operations.some((op) => ["task", "workflow"].includes(op.kind))
      ? [
          "**Blocked requests can use credits.** Moderation can fail a generation after the request succeeds. When that happens, read the [failure code](https://docs.dev.runwayml.com/errors/task-failures/) before trying again.",
        ]
      : []),
    ...group.operations.map((op) => section(op, group)),
  ].join("\n\n");
  writeFileSync(join(here, `${group.slug}.md`), `${page}\n`);
}
