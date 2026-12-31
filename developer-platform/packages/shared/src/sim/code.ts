// Turns a request into code that would work against the real API.
// TypeScript and JavaScript share one sample.
// Only Node and Python have official Runway SDKs. Go is a plain HTTP example
// that waits for the result itself.
// CLI flags follow the @runwayml/cli 0.1.1 readme.

import {
  API_BASE_URL,
  API_VERSION,
  type GenerationRequest,
  MODELS,
} from "./request";

export const LANGUAGES = [
  { id: "cli", label: "CLI" },
  { id: "python", label: "Python" },
  { id: "typescript", label: "TypeScript" },
  { id: "javascript", label: "JavaScript" },
  { id: "go", label: "Go" },
  { id: "curl", label: "cURL" },
] as const;

export type Language = (typeof LANGUAGES)[number]["id"];

/** A JSON string is also a valid JavaScript, Python and Go string, except that
 * those languages reject lone surrogates or raw line separators. JSON.stringify
 * escapes the first, and this escapes the second. */
const quote = (value: string) =>
  JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) =>
    char === "\u2028" ? "\\u2028" : "\\u2029",
  );

const FIELD_ORDER = [
  "model",
  "videoUri",
  "promptText",
  "ratio",
  "duration",
  "seed",
];

/** The fields that are set, in a fixed order, as name and value pairs. */
const entries = (request: GenerationRequest): [string, string | number][] =>
  Object.entries(request)
    .filter(([, value]) => value !== undefined)
    .sort(([a], [b]) => FIELD_ORDER.indexOf(a) - FIELD_ORDER.indexOf(b));

const fields = (
  request: GenerationRequest,
  line: (name: string, value: string) => string,
) =>
  entries(request).map(([name, value]) =>
    line(name, typeof value === "string" ? quote(value) : `${value}`),
  );

const split = (name: string, separator: string) =>
  name.replace(/[A-Z]/g, (letter) => `${separator}${letter.toLowerCase()}`);

/** text_to_image */
const endpoint = (request: GenerationRequest) => MODELS[request.model].endpoint;

/** textToImage */
const nodeMethod = (request: GenerationRequest) =>
  endpoint(request).replace(/_(\w)/g, (_, letter) => letter.toUpperCase());

const jsonBody = (request: GenerationRequest) =>
  `{\n${fields(request, (name, value) => `    "${name}": ${value}`).join(",\n")}\n  }`;

const shellQuote = (value: string) => `'${value.replaceAll("'", "'\\''")}'`;

const cli = (r: GenerationRequest) =>
  [
    `runway generate ${endpoint(r).replaceAll("_", "-")}`,
    ...entries(r).map(
      ([name, value]) =>
        `--${split(name, "-")} ${typeof value === "string" && name !== "model" ? shellQuote(value) : value}`,
    ),
    `-o output.${r.model === "gen4_image" ? "png" : "mp4"}\n`,
  ].join(" \\\n  ");

const node = (
  r: GenerationRequest,
) => `import RunwayML, { TaskFailedError } from "@runwayml/sdk";

const client = new RunwayML();

try {
  const task = await client.${nodeMethod(r)}
    .create({
${fields(r, (name, value) => `      ${name}: ${value},`).join("\n")}
    })
    .waitForTaskOutput();
  console.log(task.output[0]);
} catch (error) {
  if (!(error instanceof TaskFailedError)) throw error;
  console.error(error.taskDetails.failureCode);
  process.exitCode = 1;
}
`;

const python = (
  r: GenerationRequest,
) => `from runwayml import RunwayML, TaskFailedError

client = RunwayML()

try:
    task = client.${endpoint(r)}.create(
${fields(r, (name, value) => `        ${split(name, "_")}=${value},`).join("\n")}
    ).wait_for_task_output()
    print(task.output[0])
except TaskFailedError as error:
    raise SystemExit(error.task_details.failure_code)
`;

const curl = (
  r: GenerationRequest,
) => `curl -X POST ${API_BASE_URL}/v1/${endpoint(r)} \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}" \\
  -H "Content-Type: application/json" \\
  -d ${shellQuote(jsonBody(r))}

curl ${API_BASE_URL}/v1/tasks/TASK_ID \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}"
`;

const go = (r: GenerationRequest) => `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"time"
)

type Task struct {
	ID, Status, FailureCode string
	Output                  []string
}

func call(method, path string, body []byte) (task Task) {
	req, err := http.NewRequest(method, "${API_BASE_URL}/v1/"+path, bytes.NewReader(body))
	check(err)
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "${API_VERSION}")
	req.Header.Set("Content-Type", "application/json")

	res, err := http.DefaultClient.Do(req)
	check(err)
	defer res.Body.Close()
	data, err := io.ReadAll(res.Body)
	check(err)
	if res.StatusCode >= 400 {
		check(fmt.Errorf("%s: %s", res.Status, data))
	}
	check(json.Unmarshal(data, &task))
	return task
}

func check(err error) {
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func main() {
	body, err := json.Marshal(map[string]any{
${fields(r, (name, value) => `\t\t${`"${name}":`.padEnd(13)} ${value},`).join("\n")}
	})
	check(err)
	id := call("POST", "${endpoint(r)}", body).ID

	for {
		time.Sleep(5 * time.Second)
		switch task := call("GET", "tasks/"+id, nil); task.Status {
		case "SUCCEEDED":
			fmt.Println(task.Output[0])
			return
		case "FAILED", "CANCELLED":
			check(fmt.Errorf("%s %s", task.Status, task.FailureCode))
		}
	}
}
`;

const GENERATORS: Record<Language, (request: GenerationRequest) => string> = {
  cli,
  python,
  typescript: node,
  javascript: node,
  curl,
  go,
};

export const codeFor = (language: Language, request: GenerationRequest) =>
  GENERATORS[language](request);
