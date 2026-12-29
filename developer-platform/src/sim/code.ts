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

const jsonBody = (request: GenerationRequest, indent: string) =>
  [
    "{",
    `${indent}  "model": ${quote(request.model)},`,
    `${indent}  "promptText": ${quote(request.promptText)},`,
    `${indent}  "ratio": ${quote(request.ratio)},`,
    `${indent}  "duration": ${request.duration}`,
    `${indent}}`,
  ].join("\n");

const node = (
  r: GenerationRequest,
) => `import RunwayML, { TaskFailedError } from "@runwayml/sdk";

// Reads your key from RUNWAYML_API_SECRET.
const client = new RunwayML();

try {
  const task = await client.textToVideo
    .create({
      model: ${quote(r.model)},
      promptText: ${quote(r.promptText)},
      ratio: ${quote(r.ratio)},
      duration: ${r.duration},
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
    task = client.text_to_video.create(
        model=${quote(r.model)},
        prompt_text=${quote(r.promptText)},
        ratio=${quote(r.ratio)},
        duration=${r.duration},
    ).wait_for_task_output()
    print(task)
except TaskFailedError as error:
    print(error.task_details)
`;

const curl = (
  r: GenerationRequest,
) => `curl -X POST ${API_BASE_URL}/v1/text_to_video \\
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \\
  -H "X-Runway-Version: ${API_VERSION}" \\
  -H "Content-Type: application/json" \\
  -d '${jsonBody(r, "  ").replaceAll("'", "'\\''")}'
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
		"model":      ${quote(r.model)},
		"promptText": ${quote(r.promptText)},
		"ratio":      ${quote(r.ratio)},
		"duration":   ${r.duration},
	})
	if err != nil {
		panic(err)
	}

	req, err := http.NewRequest("POST", "${API_BASE_URL}/v1/text_to_video", strings.NewReader(string(body)))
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
