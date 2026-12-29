// Turns a request into code that would work against the real API.
// Only Node and Python have official Runway SDKs. Go is a plain HTTP example.

import { API_BASE_URL, API_VERSION, type GenerationRequest } from "./request";

export const LANGUAGES = [
  { id: "node", label: "Node", sdk: true },
  { id: "python", label: "Python", sdk: true },
  { id: "curl", label: "cURL", sdk: false },
  { id: "go", label: "Go", sdk: false },
] as const;

export type Language = (typeof LANGUAGES)[number]["id"];

/** A JSON string is also a valid JavaScript, Python and Go string, except that
 * those languages reject lone surrogates or raw line separators. JSON.stringify
 * escapes the first, and this escapes the second. */
const quote = (value: string) =>
  JSON.stringify(value).replace(/[\u2028\u2029]/g, (char) =>
    char === "\u2028" ? "\\u2028" : "\\u2029",
  );

/** One line per field, leaving out a seed that wasn't set. */
const fields = (
  request: GenerationRequest,
  line: (name: keyof GenerationRequest, value: string) => string,
) =>
  (["model", "videoUri", "promptText", "seed"] as const)
    .filter((name) => request[name] !== undefined)
    .map((name) => {
      const value = request[name];
      return line(name, typeof value === "string" ? quote(value) : `${value}`);
    });

const PYTHON_NAMES = {
  model: "model",
  videoUri: "video_uri",
  promptText: "prompt_text",
  seed: "seed",
};

const jsonBody = (request: GenerationRequest) =>
  `{\n${fields(request, (name, value) => `    "${name}": ${value}`).join(",\n")}\n  }`;

const node = (
  r: GenerationRequest,
) => `import RunwayML, { TaskFailedError } from "@runwayml/sdk";

// Reads your key from RUNWAYML_API_SECRET.
const client = new RunwayML();

try {
  const task = await client.videoToVideo
    .create({
${fields(r, (name, value) => `      ${name}: ${value},`).join("\n")}
    })
    .waitForTaskOutput();
  console.log(task);
} catch (error) {
  if (error instanceof TaskFailedError) {
    console.error(error.taskDetails);
  } else {
    throw error;
  }
}
`;

const python = (
  r: GenerationRequest,
) => `from runwayml import RunwayML, TaskFailedError

# Reads your key from RUNWAYML_API_SECRET.
client = RunwayML()

try:
    task = client.video_to_video.create(
${fields(r, (name, value) => `        ${PYTHON_NAMES[name]}=${value},`).join("\n")}
    ).wait_for_task_output()
    print(task)
except TaskFailedError as error:
    print(error.task_details)
`;

const curl = (
  r: GenerationRequest,
) => `curl -X POST ${API_BASE_URL}/v1/video_to_video \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}" \\
  -H "Content-Type: application/json" \\
  -d '${jsonBody(r).replaceAll("'", "'\\''")}'
`;

const go = (r: GenerationRequest) => `package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
)

func main() {
	body, err := json.Marshal(map[string]any{
${fields(r, (name, value) => `\t\t${`"${name}":`.padEnd(13)} ${value},`).join("\n")}
	})
	if err != nil {
		panic(err)
	}

	req, err := http.NewRequest("POST", "${API_BASE_URL}/v1/video_to_video", strings.NewReader(string(body)))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "${API_VERSION}")
	req.Header.Set("Content-Type", "application/json")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer res.Body.Close()

	// The response holds a task ID. Poll GET /v1/tasks/{id} for the result.
	task, err := io.ReadAll(res.Body)
	if err != nil {
		panic(err)
	}
	fmt.Println(res.Status, string(task))
}
`;

const GENERATORS: Record<Language, (request: GenerationRequest) => string> = {
  node,
  python,
  curl,
  go,
};

export const codeFor = (language: Language, request: GenerationRequest) =>
  GENERATORS[language](request);
