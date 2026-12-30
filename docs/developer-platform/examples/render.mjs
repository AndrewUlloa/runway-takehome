// Turns one request into a complete sample in every language. Used by generate.mjs and verify.mjs.
//
// An operation can also set:
//   headers  extra request headers, such as usage tags
//   timeout  seconds to wait for the result before giving up
//   showId   print the task ID before waiting, so you can store it
//   extra    body fields that the Python SDK only accepts through extra_body
//   untyped  the SDK sends this request, but its types don't list the model yet
// { file: "example.png" } in a body stands for a local PNG sent as a data URI.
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
const isFile = (value) => typeof value === "object" && "file" in value;
const params = (op) => op.body ?? op.query;
const waits = (op) => ["task", "workflow", "wait"].includes(op.kind);
const usesFile = (op) => JSON.stringify(op.body ?? {}).includes('{"file":');
const resultPath = (op) =>
  op.kind === "workflow" || op.path.includes("workflow_invocations")
    ? "/v1/workflow_invocations/"
    : "/v1/tasks/";

function python(value, depth = 0, keep = false) {
  const pad = "    ".repeat(depth + 1);
  const end = "    ".repeat(depth);
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value !== "object") return JSON.stringify(value);
  if (isFile(value)) return `data_uri("${value.file}")`;
  if (Array.isArray(value)) {
    const items = value.map((v) => pad + python(v, depth + 1, keep));
    return `[\n${items.join(",\n")},\n${end}]`;
  }
  const rows = Object.entries(value).map(
    ([k, v]) =>
      `${pad}"${keep ? k : snake(k)}": ${python(v, depth + 1, keep)},`,
  );
  return `{\n${rows.join("\n")}\n${end}}`;
}

const key = (k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k));
function js(value, depth = 0) {
  const pad = "  ".repeat(depth + 1);
  const end = "  ".repeat(depth);
  if (typeof value !== "object") return JSON.stringify(value);
  if (isFile(value)) return `dataUri("${value.file}")`;
  if (Array.isArray(value)) {
    return `[\n${value.map((v) => `${pad}${js(v, depth + 1)},`).join("\n")}\n${end}]`;
  }
  const rows = Object.entries(value).map(
    ([k, v]) => `${pad}${key(k)}: ${js(v, depth + 1)},`,
  );
  return `{\n${rows.join("\n")}\n${end}}`;
}

const PYTHON_FILE = `

def data_uri(path):
    with open(path, "rb") as image:
        encoded = base64.b64encode(image.read()).decode()
    return f"data:image/png;base64,{encoded}"

`;
const JS_FILE = `
const dataUri = (path) =>
  \`data:image/png;base64,\${readFileSync(path, "base64")}\`;
`;

// Models in Runway's API file that the types of @runwayml/sdk 4.32.0 and runwayml 5.32.0 don't
// list yet. Both SDKs still send them. Remove a model once verify.mjs passes without it.
const UNLISTED = new Set([
  "ace_music_v1",
  "fish_drama_3",
  "fish_s2_1_pro",
  "kling_4_5",
  "krea_image_3",
  "mirelo_sfx_2_1",
  "muse_image_2",
  "muse_video_2",
  "nano_banana_3",
  "nano_banana_3_layers",
  "nano_banana_3_upscale",
  "pixverse_v7",
  "seed3d_3_0",
  "seed_audio_1_5",
  "seedance2_6",
  "tripo3d_h3_5",
]);
// Fields of those models that the Python SDK only accepts through extra_body.
const EXTRA = {
  nano_banana_3_upscale: ["resolution"],
  seed_audio_1_5: ["targetLanguage"],
};
// The Python SDK insists on a duration here, but this model rejects one.
const noDuration = (op) =>
  op.path === "/v1/video_to_audio" && op.body?.model === "seed_audio_1_5";
export const untyped = (op) => op.untyped || UNLISTED.has(op.body?.model);
const extraFields = (op) => op.extra ?? EXTRA[op.body?.model] ?? [];

function pythonSample(op) {
  const args = op.pathId ? [`    "${op.pathId}",`] : [];
  const added = Object.entries(op.body ?? {}).filter(([k]) =>
    extraFields(op).includes(k),
  );
  for (const [k, v] of Object.entries(params(op) ?? {})) {
    if (extraFields(op).includes(k)) continue;
    // Node IDs and output names inside nodeOutputs belong to the user, so they keep their spelling.
    args.push(`    ${snake(k)}=${python(v, 1, k === "nodeOutputs")},`);
  }
  if (noDuration(op)) {
    args.push(
      "    duration=omit,  # The SDK asks for this, but the model doesn't take it.",
    );
  }
  if (added.length) {
    args.push(`    extra_body=${python(Object.fromEntries(added), 1, true)},`);
  }
  if (op.headers) {
    args.push(`    extra_headers=${python(op.headers, 1, true)},`);
  }
  const call =
    args.length === 1 && op.pathId
      ? `client.${op.sdk}("${op.pathId}")`
      : `client.${op.sdk}(${args.length ? `\n${args.join("\n")}\n` : ""})`;
  const wait = `.wait_for_task_output(${op.timeout ? `timeout=${op.timeout}` : ""})`;
  const file = usesFile(op);
  const head = (names) =>
    `${file ? "import base64\n\n" : ""}from runwayml import ${names}${noDuration(op) ? ", omit" : ""}\n${file ? PYTHON_FILE : ""}\nclient = RunwayML()\n\n`;
  // Python's error text is only "Task failed", so print the details, which hold the failure code.
  if (
    op.kind === "workflow" ||
    (op.kind === "wait" && op.path.includes("workflow_inv"))
  ) {
    const start = op.kind === "workflow" ? `run = ${call}\n\n` : "";
    const id = op.kind === "workflow" ? "run.id" : `"${op.pathId}"`;
    return `${head("RunwayML, WorkflowInvocationFailedError")}${start}try:
    result = client.workflow_invocations.retrieve(${id})${wait}
except WorkflowInvocationFailedError as error:
    raise SystemExit(f"Workflow failed: {error.invocation_details}")

print(result)`;
  }
  if (waits(op)) {
    const start = op.showId ? `task = ${call}\nprint(task.id)\n\n` : "";
    const from = op.showId ? "task" : indent(call, "    ");
    return `${head("RunwayML, TaskFailedError")}${start}try:
    result = ${from}${wait}
except TaskFailedError as error:
    raise SystemExit(f"Task failed: {error.task_details}")

print(result)`;
  }
  if (op.kind === "list")
    return `${head("RunwayML")}for item in ${call}:\n    print(item)`;
  if (op.kind === "empty") return head("RunwayML") + call;
  return `${head("RunwayML")}result = ${call}\n\nprint(result)`;
}

function jsSample(op, typed) {
  const input = params(op);
  const method = op.sdk.split(".").map(camel).join(".");
  const file = usesFile(op);
  const top = [
    ...(file ? ['import { readFileSync } from "node:fs";'] : []),
    'import RunwayML from "@runwayml/sdk";',
    "",
    "const client = new RunwayML();",
    ...(file
      ? [typed ? JS_FILE.replace("(path)", "(path: string)") : JS_FILE]
      : [""]),
  ];
  const args = op.pathId ? [`"${op.pathId}"`] : [];
  if (input && typed && untyped(op)) {
    top.push(
      "// The SDK sends this request, but the types in version 4.32.0 don't cover it yet.",
      `const params = ${js(input)} as unknown as RunwayML.${op.type};`,
      "",
    );
    args.push("params");
  } else if (input && typed) {
    top.push(`const params: RunwayML.${op.type} = ${js(input)};`, "");
    args.push("params");
  } else if (input) {
    args.push(js(input));
  }
  if (op.headers)
    args.push(
      `{ headers: ${js(op.headers).replace(/\s+/g, " ").replace(", }", " }")} }`,
    );
  const call = `client.${method}(${args.join(", ")})`;
  const wait = `.waitForTaskOutput(${op.timeout ? `{ timeout: ${op.timeout} * 1000 }` : ""})`;
  const head = top.join("\n");
  if (op.kind === "workflow") {
    return `${head}
const run = await ${call};

const result = await client.workflowInvocations
  .retrieve(run.id)
  ${wait};

console.log(result);`;
  }
  if (waits(op) && op.showId) {
    return `${head}
// Don't await here. The wait helper belongs to the request, not to its response.
const request = ${call};

const { id } = await request;
console.log(id);

const result = await request${wait};

console.log(result);`;
  }
  if (waits(op))
    return `${head}\nconst result = await ${call}${wait};\n\nconsole.log(result);`;
  if (op.kind === "list")
    return `${head}\nfor await (const item of ${call}) {\n  console.log(item);\n}`;
  if (op.kind === "empty") return `${head}\nawait ${call};`;
  return `${head}\nconst result = await ${call};\n\nconsole.log(result);`;
}

const pathFor = (op) => op.path.replace(/\{\w+\}/, op.pathId ?? "");
const urlFor = (op) =>
  BASE + pathFor(op) + (op.query ? `?${new URLSearchParams(op.query)}` : "");
const FILE = "EXAMPLE_PNG";
const json = (op, file = FILE) =>
  JSON.stringify(
    op.body,
    (_, v) => (v && typeof v === "object" && "file" in v ? file : v),
    2,
  );
const extra = (op, line) =>
  Object.entries(op.headers ?? {})
    .map(([k, v]) => line(k, v))
    .join("");

function curlSample(op) {
  const auth = [
    '-H "Authorization: Bearer $RUNWAYML_API_SECRET"',
    `-H "X-Runway-Version: ${VERSION}"`,
  ];
  const get = (path) =>
    [`curl --fail-with-body "${BASE}${path}"`, ...auth].join(" \\\n  ");
  if (op.kind === "wait") return get(pathFor(op));
  const file = usesFile(op);
  const lines = [
    `curl --fail-with-body ${op.method === "GET" ? "" : `-X ${op.method} `}"${urlFor(op)}"`,
    ...auth,
    ...Object.entries(op.headers ?? {}).map(([k, v]) => `-H "${k}: ${v}"`),
  ];
  if (op.body) lines.push('-H "Content-Type: application/json"');
  if (file) lines.push(`-d @- <<JSON\n${json(op, "$IMAGE")}\nJSON`);
  else if (op.body) lines.push(`-d '${json(op).replaceAll("'", "'\\''")}'`);
  const image = file
    ? "IMAGE=\"data:image/png;base64,$(base64 < example.png | tr -d '\\n')\"\n\n"
    : "";
  const create = image + lines.join(" \\\n  ");
  if (!waits(op)) return create;
  const [name, id] =
    op.kind === "workflow" ? ["run", "YOUR_RUN_ID"] : ["task", "YOUR_TASK_ID"];
  return `${create}

# Put the ID from the response here. Repeat every 5 seconds until the ${name} ends.
${get(resultPath(op) + id)}`;
}

function fetchSample(op) {
  const file = usesFile(op);
  const headers = [
    "  Authorization: `Bearer ${process.env.RUNWAYML_API_SECRET}`,",
    `  "X-Runway-Version": "${VERSION}",`,
    ...(op.body ? ['  "Content-Type": "application/json",'] : []),
    ...Object.entries(op.headers ?? {}).map(([k, v]) => `  "${k}": "${v}",`),
  ].join("\n");
  const top = `${file ? 'import { readFileSync } from "node:fs";\n' : ""}${file ? `${JS_FILE}\n` : ""}const headers = {\n${headers}\n};\n\n`;
  const options = op.body
    ? `{
  method: "${op.method}",
  headers,
  body: JSON.stringify(${js(op.body, 1)}),
}`
    : op.method === "GET"
      ? "{ headers }"
      : `{ method: "${op.method}", headers }`;
  if (op.kind === "list") {
    return `${top}const url = new URL("${urlFor(op)}");

while (true) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(await response.text());
  const page = await response.json();
  for (const item of page.data) console.log(item);
  if (!page.hasMore) break;
  url.searchParams.set("cursor", page.nextCursor);
}`;
  }
  const create = `${top}const response = await fetch("${urlFor(op)}", ${options});
if (!response.ok) throw new Error(await response.text());`;
  if (op.kind === "empty") return create;
  if (!waits(op)) return `${create}\n\nconsole.log(await response.json());`;
  const start =
    op.kind === "wait"
      ? `${top}const id = "${op.pathId}";\n`
      : `${create}\nconst { id } = await response.json();\n${op.showId ? "console.log(id);\n" : ""}`;
  return `${start}${op.timeout ? `const deadline = Date.now() + ${op.timeout} * 1000;\n` : ""}
while (true) {
  const check = await fetch(\`${BASE}${resultPath(op)}\${id}\`, { headers });
  if (!check.ok) throw new Error(await check.text());
  const result = await check.json();
  if (result.status === "SUCCEEDED") {
    console.log(result);
    break;
  }
  if (["FAILED", "CANCELLED"].includes(result.status)) {
    throw new Error(JSON.stringify(result));
  }
${op.timeout ? '  if (Date.now() > deadline) throw new Error("Timed out");\n' : ""}  await new Promise((done) => setTimeout(done, 5000));
}`;
}

function httpxSample(op) {
  const file = usesFile(op);
  const imports = [
    ...(file ? ["import base64"] : []),
    "import os",
    ...(waits(op) ? ["import time"] : []),
    "",
    "import httpx",
  ].join("\n");
  const headers = [
    `    "Authorization": f"Bearer {os.environ['RUNWAYML_API_SECRET']}",`,
    `    "X-Runway-Version": "${VERSION}",`,
    ...Object.entries(op.headers ?? {}).map(([k, v]) => `    "${k}": "${v}",`),
  ].join("\n");
  const top = `${imports}\n${file ? PYTHON_FILE : ""}\nheaders = {\n${headers}\n}\n\n`;
  const verb = op.method.toLowerCase();
  if (op.kind === "list") {
    return `${top}params = ${op.query ? python(op.query, 0, true) : "{}"}

while True:
    response = httpx.get(
        "${BASE}${pathFor(op)}",
        headers=headers,
        params=params,
    )
    response.raise_for_status()
    page = response.json()
    for item in page["data"]:
        print(item)
    if not page["hasMore"]:
        break
    params["cursor"] = page["nextCursor"]`;
  }
  const create = `${top}response = httpx.${verb}(
    "${BASE}${pathFor(op)}",
    headers=headers,
${op.query ? `    params=${python(op.query, 1, true)},\n` : ""}${op.body ? `    json=${python(op.body, 1, true)},\n` : ""})
response.raise_for_status()`;
  if (op.kind === "empty") return create;
  if (!waits(op)) return `${create}\n\nprint(response.json())`;
  const start =
    op.kind === "wait"
      ? `${top}result_id = "${op.pathId}"\n`
      : `${create}\nresult_id = response.json()["id"]\n${op.showId ? "print(result_id)\n" : ""}`;
  return `${start}${op.timeout ? `deadline = time.monotonic() + ${op.timeout}\n` : ""}
while True:
    response = httpx.get(
        f"${BASE}${resultPath(op)}{result_id}",
        headers=headers,
    )
    response.raise_for_status()
    result = response.json()
    if result["status"] == "SUCCEEDED":
        print(result)
        break
    if result["status"] in ("FAILED", "CANCELLED"):
        raise SystemExit(f"Failed: {result}")
${op.timeout ? '    if time.monotonic() > deadline:\n        raise SystemExit("Timed out")\n' : ""}    time.sleep(5)`;
}

function goSample(op) {
  const many = waits(op) || op.kind === "list";
  const file = usesFile(op);
  const imports = ["fmt", "io", "net/http", "os"];
  if (op.body || many) imports.push("strings");
  if (many) imports.push("encoding/json");
  if (waits(op)) imports.push("time");
  if (op.kind === "list") imports.push("net/url");
  if (file) imports.push("encoding/base64");
  imports.sort();
  const head = `package main

import (
${imports.map((i) => `\t"${i}"`).join("\n")}
)
`;
  const send = (
    type,
  ) => `	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "${VERSION}")
${type ? '\treq.Header.Set("Content-Type", "application/json")\n' : ""}${extra(op, (k, v) => `\treq.Header.Set("${k}", "${v}")\n`)}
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
`;
  if (!many) {
    const body = op.body
      ? `\tbody := strings.NewReader(\`${json(op)}\`)\n`
      : "";
    return `${head}
func main() {
${body}	req, err := http.NewRequest("${op.method}", "${urlFor(op)}", ${op.body ? "body" : "nil"})
	if err != nil {
		panic(err)
	}
${send(op.body)}	fmt.Println(string(data))
}`;
  }
  const call = `${head}
func call(method, url, body string) []byte {
	req, err := http.NewRequest(method, url, strings.NewReader(body))
	if err != nil {
		panic(err)
	}
${send(op.body)}	return data
}

func parse(data []byte, into any) {
	if err := json.Unmarshal(data, into); err != nil {
		panic(err)
	}
}
`;
  if (op.kind === "list") {
    const joint = op.query ? "&" : "?";
    return `${call}
func main() {
	cursor := ""
	for {
		var page struct {
			Data       []json.RawMessage
			HasMore    bool
			NextCursor string
		}
		parse(call("GET", "${urlFor(op)}"+cursor, ""), &page)
		for _, item := range page.Data {
			fmt.Println(string(item))
		}
		if !page.HasMore {
			return
		}
		cursor = "${joint}cursor=" + url.QueryEscape(page.NextCursor)
	}
}`
      .replace(
        "func call(method, url, body string)",
        "func call(method, address, body string)",
      )
      .replace(
        "http.NewRequest(method, url,",
        "http.NewRequest(method, address,",
      );
  }
  const image = file
    ? `	image, err := os.ReadFile("example.png")
	if err != nil {
		panic(err)
	}
	dataURI := "data:image/png;base64," + base64.StdEncoding.EncodeToString(image)
	body := strings.Replace(\`${json(op)}\`, "${FILE}", dataURI, 1)

`
    : "";
  const start =
    op.kind === "wait"
      ? `	id := "${op.pathId}"\n`
      : `${image}	var created struct{ ID string }
	parse(call("${op.method}", "${urlFor(op)}", ${file ? "body" : `\`${json(op)}\``}), &created)
	id := created.ID
${op.showId ? "\tfmt.Println(id)\n" : ""}`;
  return `${call}
func main() {
${start}${op.timeout ? `	deadline := time.Now().Add(${op.timeout} * time.Second)\n` : ""}
	for {
		data := call("GET", "${BASE}${resultPath(op)}"+id, "")
		var result struct{ Status string }
		parse(data, &result)
		switch result.Status {
		case "SUCCEEDED":
			fmt.Println(string(data))
			return
		case "FAILED", "CANCELLED":
			panic(string(data))
		}
${op.timeout ? '\t\tif time.Now().After(deadline) {\n\t\t\tpanic("timed out")\n\t\t}\n' : ""}		time.Sleep(5 * time.Second)
	}
}`;
}

function javaSample(op) {
  const many = waits(op) || op.kind === "list";
  const file = usesFile(op);
  const text = op.body
    ? `"""
        ${indent(json(op).replaceAll("\\", "\\\\"), "        ")}
        """${file ? `.replace("${FILE}", dataUri)` : ""}`
    : '""';
  const headers = `        .header("Authorization", "Bearer " + System.getenv("RUNWAYML_API_SECRET"))
        .header("X-Runway-Version", "${VERSION}")
${op.body ? '        .header("Content-Type", "application/json")\n' : ""}${extra(op, (k, v) => `        .header("${k}", "${v}")\n`)}`;
  const imports = [
    ...(op.kind === "list"
      ? ["java.net.URLEncoder", "java.nio.charset.StandardCharsets"]
      : []),
    ...(file
      ? ["java.nio.file.Files", "java.nio.file.Path", "java.util.Base64"]
      : []),
    ...(many ? ["java.util.regex.Matcher", "java.util.regex.Pattern"] : []),
    "java.net.URI",
    "java.net.http.HttpClient",
    "java.net.http.HttpRequest",
    "java.net.http.HttpResponse",
  ]
    .sort()
    .map((i) => `import ${i};`)
    .join("\n");
  if (!many) {
    return `${imports}

public class Main {
  public static void main(String[] args) throws Exception {
${op.body ? `    String body = ${text};\n\n` : ""}    HttpRequest request = HttpRequest.newBuilder(URI.create("${urlFor(op)}"))
${headers}        .method("${op.method}", ${op.body ? "HttpRequest.BodyPublishers.ofString(body)" : "HttpRequest.BodyPublishers.noBody()"})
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
  const helpers = `${imports}

public class Main {
  private static final HttpClient CLIENT = HttpClient.newHttpClient();

  static String call(String method, String url, String body) throws Exception {
    HttpRequest request = HttpRequest.newBuilder(URI.create(url))
${headers}        .method(method, HttpRequest.BodyPublishers.ofString(body))
        .build();
    HttpResponse<String> response =
        CLIENT.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() >= 400) {
      throw new RuntimeException(response.statusCode() + ": " + response.body());
    }
    return response.body();
  }

  // Use your JSON library here. The pattern keeps this sample free of dependencies.
  static String field(String json, String name) {
    Matcher matcher = Pattern.compile("\\"" + name + "\\"\\\\s*:\\\\s*\\"([^\\"]+)\\"").matcher(json);
    return matcher.find() ? matcher.group(1) : "";
  }
`;
  if (op.kind === "list") {
    return `${helpers}
  public static void main(String[] args) throws Exception {
    String cursor = "";
    do {
      String page = call("GET", "${urlFor(op)}" + cursor, "");
      System.out.println(page);
      String next = field(page, "nextCursor");
      cursor = next.isEmpty() ? "" : "${op.query ? "&" : "?"}cursor=" + URLEncoder.encode(next, StandardCharsets.UTF_8);
    } while (!cursor.isEmpty());
  }
}`;
  }
  const image = file
    ? `    byte[] image = Files.readAllBytes(Path.of("example.png"));
    String dataUri = "data:image/png;base64," + Base64.getEncoder().encodeToString(image);
`
    : "";
  const start =
    op.kind === "wait"
      ? `    String id = "${op.pathId}";\n`
      : `${image}    String created = call("${op.method}", "${urlFor(op)}", ${text});
    String id = field(created, "id");
${op.showId ? "    System.out.println(id);\n" : ""}`;
  return `${helpers}
  public static void main(String[] args) throws Exception {
${start}${op.timeout ? `    long deadline = System.nanoTime() + ${op.timeout}L * 1_000_000_000L;\n` : ""}
    while (true) {
      String result = call("GET", "${BASE}${resultPath(op)}" + id, "");
      switch (field(result, "status")) {
        case "SUCCEEDED" -> {
          System.out.println(result);
          return;
        }
        case "FAILED", "CANCELLED" -> throw new RuntimeException(result);
        default -> Thread.sleep(5000);
      }
${op.timeout ? '      if (System.nanoTime() > deadline) {\n        throw new RuntimeException("Timed out");\n      }\n' : ""}    }
  }
}`;
}

function rubySample(op) {
  const verb = op.method[0] + op.method.slice(1).toLowerCase();
  const many = waits(op) || op.kind === "list";
  const file = usesFile(op);
  const tags = (name) => extra(op, (k, v) => `${name}["${k}"] = "${v}"\n`);
  const text = op.body
    ? `<<~'JSON'${file ? `.sub("${FILE}", data_uri)` : ""}
  ${indent(json(op), "  ")}
JSON
`
    : "";
  if (!many) {
    return `require "net/http"

uri = URI("${urlFor(op)}")
request = Net::HTTP::${verb}.new(uri)
request["Authorization"] = "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}"
request["X-Runway-Version"] = "${VERSION}"
${op.body ? 'request["Content-Type"] = "application/json"\n' : ""}${tags("request")}${op.body ? `request.body = ${text}` : ""}
response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
  http.request(request)
end
raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

puts response.body`;
  }
  const helper = `require "json"
require "net/http"

def call(type, url, body = nil)
  uri = URI(url)
  request = type.new(uri)
  request["Authorization"] = "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}"
  request["X-Runway-Version"] = "${VERSION}"
${op.body ? '  request["Content-Type"] = "application/json"\n' : ""}${extra(op, (k, v) => `  request["${k}"] = "${v}"\n`)}  request.body = body
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
    http.request(request)
  end
  raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

  JSON.parse(response.body)
end

`;
  if (op.kind === "list") {
    return `${helper}query = ${
      op.query
        ? `{ ${Object.entries(op.query)
            .map(([k, v]) => `"${k}" => "${v}"`)
            .join(", ")} }`
        : "{}"
    }

loop do
  page = call(Net::HTTP::Get, "${BASE}${pathFor(op)}?#{URI.encode_www_form(query)}")
  puts page["data"]
  break unless page["hasMore"]

  query["cursor"] = page["nextCursor"]
end`;
  }
  const image = file
    ? `data_uri = "data:image/png;base64,#{[File.binread("example.png")].pack("m0")}"\n`
    : "";
  const start =
    op.kind === "wait"
      ? `id = "${op.pathId}"\n`
      : `${image}created = call(Net::HTTP::${verb}, "${urlFor(op)}", ${text.replace("'JSON'", "'JSON')").replace(")).sub", ")")}id = created["id"]\n${op.showId ? "puts id\n" : ""}`;
  return `${helper}${start.replace(`<<~'JSON').sub("${FILE}", data_uri)`, `<<~'JSON'.sub("${FILE}", data_uri))`)}${op.timeout ? `deadline = Process.clock_gettime(Process::CLOCK_MONOTONIC) + ${op.timeout}\n` : ""}
loop do
  result = call(Net::HTTP::Get, "${BASE}${resultPath(op)}#{id}")
  case result["status"]
  when "SUCCEEDED"
    puts JSON.pretty_generate(result)
    break
  when "FAILED", "CANCELLED"
    raise result.to_json
  end
${op.timeout ? '  raise "Timed out" if Process.clock_gettime(Process::CLOCK_MONOTONIC) > deadline\n\n' : ""}  sleep 5
end`;
}

function phpSample(op) {
  const many = waits(op) || op.kind === "list";
  const file = usesFile(op);
  const list = [
    '"Authorization: Bearer " . getenv("RUNWAYML_API_SECRET"),',
    `"X-Runway-Version: ${VERSION}",`,
    ...(op.body ? ['"Content-Type: application/json",'] : []),
    ...Object.entries(op.headers ?? {}).map(([k, v]) => `"${k}: ${v}",`),
  ];
  const text = (pad) => `<<<'JSON'\n${pad}${indent(json(op), pad)}\n${pad}JSON`;
  if (!many) {
    return `<?php

$request = curl_init("${urlFor(op)}");
curl_setopt_array($request, [
    CURLOPT_CUSTOMREQUEST => "${op.method}",
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
${list.map((l) => `        ${l}`).join("\n")}
    ],
${op.body ? `    CURLOPT_POSTFIELDS => ${text("        ")},\n` : ""}]);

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
  const helper = `<?php

function call(string $method, string $url, string $body = ""): array
{
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
${list.map((l) => `            ${l}`).join("\n")}
        ],
    ]);
    if ($body !== "") {
        curl_setopt($request, CURLOPT_POSTFIELDS, $body);
    }
    $response = curl_exec($request);
    if ($response === false) {
        throw new RuntimeException(curl_error($request));
    }
    $status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($status >= 400) {
        throw new RuntimeException("$status: $response");
    }
    return json_decode($response, true, flags: JSON_THROW_ON_ERROR);
}

`;
  if (op.kind === "list") {
    return `${helper}$query = [${
      op.query
        ? Object.entries(op.query)
            .map(([k, v]) => `"${k}" => "${v}"`)
            .join(", ")
        : ""
    }];

do {
    $page = call("GET", "${BASE}${pathFor(op)}?" . http_build_query($query));
    print_r($page["data"]);
    $query["cursor"] = $page["nextCursor"];
} while ($page["hasMore"]);`;
  }
  const image = file
    ? `$dataUri = "data:image/png;base64," . base64_encode(file_get_contents("example.png"));
$body = str_replace("${FILE}", $dataUri, ${text("    ")});
`
    : "";
  const start =
    op.kind === "wait"
      ? `$id = "${op.pathId}";\n`
      : `${image}$id = call("${op.method}", "${urlFor(op)}", ${file ? "$body" : text("    ")})["id"];\n${op.showId ? 'echo $id, "\\n";\n' : ""}`;
  return `${helper}${start}${op.timeout ? `$deadline = time() + ${op.timeout};\n` : ""}
while (true) {
    $result = call("GET", "${BASE}${resultPath(op)}$id");
    if ($result["status"] === "SUCCEEDED") {
        print_r($result);
        break;
    }
    if (in_array($result["status"], ["FAILED", "CANCELLED"], true)) {
        throw new RuntimeException(json_encode($result));
    }
${op.timeout ? '    if (time() > $deadline) {\n        throw new RuntimeException("Timed out");\n    }\n' : ""}    sleep(5);
}`;
}

// The command line tool covers generation with a named model, reading and cancelling a task, and listing models.
const CLI_ENDPOINTS =
  /^\/v1\/((text|image|video|audio|speech)_to_\w+|character_performance|(video|image)_upscale|sound_effect|voice_(dubbing|isolation))$/;
const kebab = (s) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

function cliSample(op) {
  const limit = op.timeout ? ` --timeout ${op.timeout}` : "";
  if (op.kind === "wait" && op.path.startsWith("/v1/tasks/"))
    return `runway tasks wait ${op.pathId} -o ./output/`;
  if (op.path === "/v1/tasks/{id}")
    return `runway tasks ${op.method === "GET" ? "get" : "cancel"} ${op.pathId}`;
  if (op.path === "/v1/model_catalog")
    return "runway models list --endpoint text-to-video";
  if (!CLI_ENDPOINTS.test(op.path)) return undefined;
  const { model, ...rest } = op.body;
  const endpoint = op.path.replace("/v1/", "").replaceAll("_", "-");
  const tags = (op.headers?.["X-Runway-Tags"]?.split(",") ?? []).map(
    (tag) => `--tag ${tag}`,
  );
  const command = `runway generate ${endpoint} --model ${model}${limit}`;
  const nested = Object.values(rest).some(
    (v) => typeof v === "object" && !isFile(v),
  );
  if (nested) {
    const start = [command, ...tags].join(" \\\n  ");
    const input = JSON.stringify(rest, (_, v) => (v?.file ? v.file : v), 2);
    return `${start} \\\n  -o ./output/ --input - <<'JSON'\n${input}\nJSON`;
  }
  const word = (v) =>
    typeof v === "string" && /[^\w.:/-]/.test(v)
      ? `'${v.replaceAll("'", "'\\''")}'`
      : v;
  const flags = Object.entries(rest).map(([k, v]) =>
    v === true
      ? `--${kebab(k)}`
      : v === false
        ? `--no-${kebab(k)}`
        : `--${kebab(k)} ${word(v?.file ?? v)}`,
  );
  return [command, ...flags, ...tags, "-o ./output/"].join(" \\\n  ");
}

/** Every sample for one operation. `lang` is the code fence, and is different for each one. */
export function samplesFor(op) {
  const sdk = Boolean(op.sdk);
  const typed = params(op) !== undefined;
  return [
    ["Command line (official CLI)", "sh", cliSample(op)],
    ["Python (official SDK)", "python", sdk && pythonSample(op)],
    [
      typed
        ? "TypeScript (official SDK)"
        : "TypeScript and JavaScript (official SDK)",
      "ts",
      sdk && jsSample(op, true),
    ],
    ["JavaScript (official SDK)", "js", sdk && typed && jsSample(op, false)],
    ["cURL (HTTP)", "bash", curlSample(op)],
    ["JavaScript with fetch (HTTP)", "mjs", fetchSample(op)],
    ["Python with httpx (HTTP)", "py", httpxSample(op)],
    ["Go (HTTP, no official SDK)", "go", goSample(op)],
    ["Java (HTTP, no official SDK)", "java", javaSample(op)],
    ["PHP (HTTP, no official SDK)", "php", phpSample(op)],
    ["Ruby (HTTP, no official SDK)", "ruby", rubySample(op)],
  ]
    .filter(([, , code]) => code)
    .map(([name, lang, code]) => ({ name, lang, code }));
}
