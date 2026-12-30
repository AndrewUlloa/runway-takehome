# Core: wait, upload, handle errors, start a session and total usage

These samples support every other page. Set `RUNWAYML_API_SECRET` first. For the TypeScript and JavaScript samples, run `npm install @runwayml/sdk` and `npm pkg set type=module` in your project.

Runway publishes official SDKs for Python and Node.js, and an official command line tool (`npm install -g @runwayml/cli`, or `brew install runwayml/tap/runway`). Go, Java, PHP and Ruby have no official SDK, so those samples are plain HTTP and use only the standard library (PHP also needs its cURL extension). JavaScript `fetch()` and Python `httpx` samples are plain HTTP too, for projects that don't use the SDKs.

Every HTTP request needs two headers: `Authorization: Bearer <key>` and `X-Runway-Version: 2024-11-06`. The SDKs add both. Keep the key on your server and never send it to a browser or an app.

## Wait for a task

<!-- operation: poll -->

`GET /v1/tasks/{id}`

`PENDING`, `RUNNING` and `THROTTLED` mean keep waiting. `THROTTLED` is a queue, not an error. `SUCCEEDED` has the `output` links, which expire, so download the files. `FAILED` and `CANCELLED` are final. The samples wait about five seconds between checks, with some random variation. A brief outage does not stop the task, so they keep checking after a 429, 502, 503 or 504. If the task fails, they print the reason and exit with an error.

#### Command line (official CLI)

```sh
runway tasks wait YOUR_ID -o ./output/
```

#### Python (official SDK)

```python
from runwayml import RunwayML, TaskFailedError

client = RunwayML()

try:
    task = client.text_to_video.create(
        model="gen4.5",
        prompt_text="A slow dolly through a greenhouse at dawn",
        ratio="1280:720",
        duration=5,
    ).wait_for_task_output()
    if task.status == "SUCCEEDED":
        print(task.output)
except TaskFailedError as error:
    raise SystemExit(f"Task failed: {error.task_details}")
```

#### TypeScript and JavaScript (official SDK)

```ts
import RunwayML, { TaskFailedError } from "@runwayml/sdk";

const client = new RunwayML();

try {
  const task = await client.textToVideo
    .create({
      model: "gen4.5",
      promptText: "A slow dolly through a greenhouse at dawn",
      ratio: "1280:720",
      duration: 5,
    })
    .waitForTaskOutput();
  console.log(task.output);
} catch (error) {
  if (!(error instanceof TaskFailedError)) throw error;
  console.error("Task failed:", error.taskDetails);
  process.exitCode = 1;
}
```

#### cURL (HTTP)

```bash
TASK_ID="YOUR_ID"

while true; do
  RESPONSE=$(curl --silent --show-error --write-out '\n%{http_code}' \
    "https://api.dev.runwayml.com/v1/tasks/$TASK_ID" \
    -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
    -H "X-Runway-Version: 2024-11-06") || exit 1
  CODE=${RESPONSE##*$'\n'}
  TASK=${RESPONSE%$'\n'*}
  case "$CODE" in
    200)
      case "$(echo "$TASK" | jq -r .status)" in
        SUCCEEDED) echo "$TASK" | jq -r '.output[]'; break ;;
        FAILED | CANCELLED) echo "$TASK" >&2; exit 1 ;;
      esac ;;
    429 | 502 | 503 | 504) ;; # Busy. Check again.
    *) echo "$TASK" >&2; exit 1 ;;
  esac
  sleep "5.$((RANDOM % 10))"
done
```

#### JavaScript fetch() (HTTP)

```mjs
const url = "https://api.dev.runwayml.com/v1/tasks/YOUR_ID";
const headers = {
  Authorization: `Bearer ${process.env.RUNWAYML_API_SECRET}`,
  "X-Runway-Version": "2024-11-06",
};

while (true) {
  const response = await fetch(url, { headers });
  // On 429, 502, 503 and 504 Runway is busy. Check again.
  if (![429, 502, 503, 504].includes(response.status)) {
    if (!response.ok) throw new Error(await response.text());
    const task = await response.json();
    if (task.status === "SUCCEEDED") {
      console.log(task.output);
      break;
    }
    if (["FAILED", "CANCELLED"].includes(task.status)) {
      throw new Error(JSON.stringify(task));
    }
  }
  await new Promise((done) => setTimeout(done, 5000 + Math.random() * 1000));
}
```

#### Python httpx (HTTP)

```py
import os
import random
import time

import httpx

headers = {
    "Authorization": f"Bearer {os.environ['RUNWAYML_API_SECRET']}",
    "X-Runway-Version": "2024-11-06",
}

while True:
    response = httpx.get(
        "https://api.dev.runwayml.com/v1/tasks/YOUR_ID", headers=headers
    )
    # On 429, 502, 503 and 504 Runway is busy. Check again.
    if response.status_code not in (429, 502, 503, 504):
        response.raise_for_status()
        task = response.json()
        if task["status"] == "SUCCEEDED":
            print(task["output"])
            break
        if task["status"] in ("FAILED", "CANCELLED"):
            raise SystemExit(f"Task failed: {task}")
    time.sleep(5 + random.random())
```

#### Go (HTTP, no official SDK)

```go
package main

import (
	"encoding/json"
	"fmt"
	"math/rand"
	"net/http"
	"os"
	"time"
)

type Task struct {
	Status      string   `json:"status"`
	Output      []string `json:"output"`
	Failure     string   `json:"failure"`
	FailureCode string   `json:"failureCode"`
}

func getTask(id string) (Task, error) {
	var task Task
	req, err := http.NewRequest("GET", "https://api.dev.runwayml.com/v1/tasks/"+id, nil)
	if err != nil {
		return task, err
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "2024-11-06")

	res, err := http.DefaultClient.Do(req)
	if err != nil {
		return task, err
	}
	defer res.Body.Close()
	switch res.StatusCode {
	case 200:
	case 429, 502, 503, 504:
		return task, nil // Busy. Check again.
	default:
		return task, fmt.Errorf("get task: %s", res.Status)
	}
	err = json.NewDecoder(res.Body).Decode(&task)
	return task, err
}

func main() {
	for {
		task, err := getTask("YOUR_ID")
		if err != nil {
			panic(err)
		}
		switch task.Status {
		case "SUCCEEDED":
			fmt.Println(task.Output)
			return
		case "FAILED", "CANCELLED":
			panic(task.Status + " " + task.FailureCode + ": " + task.Failure)
		}
		time.Sleep(5*time.Second + time.Duration(rand.Intn(1000))*time.Millisecond)
	}
}
```

#### Java (HTTP, no official SDK)

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
  // Use your JSON library here. The pattern keeps this sample free of dependencies.
  private static final Pattern STATUS = Pattern.compile("\"status\"\\s*:\\s*\"(\\w+)\"");

  public static void main(String[] args) throws Exception {
    HttpClient client = HttpClient.newHttpClient();
    HttpRequest request = HttpRequest.newBuilder(
            URI.create("https://api.dev.runwayml.com/v1/tasks/YOUR_ID"))
        .header("Authorization", "Bearer " + System.getenv("RUNWAYML_API_SECRET"))
        .header("X-Runway-Version", "2024-11-06")
        .build();

    while (true) {
      HttpResponse<String> response =
          client.send(request, HttpResponse.BodyHandlers.ofString());
      if (List.of(429, 502, 503, 504).contains(response.statusCode())) {
        Thread.sleep(5000 + (long) (Math.random() * 1000)); // Busy. Check again.
        continue;
      }
      if (response.statusCode() >= 400) {
        throw new RuntimeException(response.statusCode() + ": " + response.body());
      }
      Matcher matcher = STATUS.matcher(response.body());
      String status = matcher.find() ? matcher.group(1) : "UNKNOWN";
      switch (status) {
        case "SUCCEEDED" -> {
          System.out.println(response.body());
          return;
        }
        case "PENDING", "RUNNING", "THROTTLED" ->
            Thread.sleep(5000 + (long) (Math.random() * 1000));
        default -> throw new RuntimeException(response.body());
      }
    }
  }
}
```

#### PHP (HTTP, no official SDK)

```php
<?php

function getTask(string $id): ?array
{
    $request = curl_init("https://api.dev.runwayml.com/v1/tasks/$id");
    curl_setopt_array($request, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            "Authorization: Bearer " . getenv("RUNWAYML_API_SECRET"),
            "X-Runway-Version: 2024-11-06",
        ],
    ]);
    $response = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if (in_array($status, [429, 502, 503, 504], true)) {
        return null; // Busy. Check again.
    }
    if ($response === false || $status >= 400) {
        throw new RuntimeException("$status: " . ($response ?: curl_error($request)));
    }
    return json_decode($response, true, flags: JSON_THROW_ON_ERROR);
}

while (true) {
    $task = getTask("YOUR_ID");
    $status = $task["status"] ?? null;
    if ($status === "SUCCEEDED") {
        print_r($task["output"]);
        break;
    }
    if (in_array($status, ["FAILED", "CANCELLED"], true)) {
        throw new RuntimeException(json_encode($task));
    }
    usleep(5_000_000 + random_int(0, 1_000_000));
}
```

#### Ruby (HTTP, no official SDK)

```ruby
require "json"
require "net/http"

def get_task(id)
  uri = URI("https://api.dev.runwayml.com/v1/tasks/#{id}")
  headers = {
    "Authorization" => "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}",
    "X-Runway-Version" => "2024-11-06"
  }
  response = Net::HTTP.get_response(uri, headers)
  return {} if %w[429 502 503 504].include?(response.code) # Busy. Check again.
  raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

  JSON.parse(response.body)
end

loop do
  task = get_task("YOUR_ID")
  case task["status"]
  when "SUCCEEDED"
    puts task["output"]
    break
  when "FAILED", "CANCELLED"
    raise task.to_s
  end
  sleep 5 + rand
end
```

## Upload a file

<!-- operation: upload -->

<!-- from: /assets/uploads/#0 /assets/uploads/#2 /assets/uploads/#4 -->

`POST /v1/uploads`

Use this when your file has no public HTTPS link. Files can be 512 bytes to 200 MB, and the `runway://` link lasts 24 hours. With HTTP there are two steps: ask for an upload slot, then send the file to `uploadUrl` with every entry from `fields` first and `file` last. If the second step fails, start again from the first. The command line tool needs no upload step: pass a local file path to `runway generate` and it uploads the file for you.

#### Python (official SDK)

```python
from pathlib import Path

from runwayml import RunwayML

client = RunwayML()

upload = client.uploads.create_ephemeral(file=Path("product.jpg"))

print(upload.uri)
```

#### TypeScript and JavaScript (official SDK)

```ts
import { createReadStream } from "node:fs";
import RunwayML from "@runwayml/sdk";

const client = new RunwayML();

const upload = await client.uploads.createEphemeral({
  file: createReadStream("product.jpg"),
});

console.log(upload.uri);
```

#### cURL (HTTP)

```bash
SLOT=$(curl --silent --fail-with-body -X POST "https://api.dev.runwayml.com/v1/uploads" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06" \
  -H "Content-Type: application/json" \
  -d '{"filename": "product.jpg", "type": "ephemeral"}') || { echo "$SLOT" >&2; exit 1; }

FORM=()
while IFS= read -r field; do
  FORM+=(--form-string "$field")
done < <(echo "$SLOT" | jq -r '.fields | to_entries[] | "\(.key)=\(.value)"')

curl --silent --fail-with-body "$(echo "$SLOT" | jq -r .uploadUrl)" \
  "${FORM[@]}" -F "file=@product.jpg" || exit 1

echo "$SLOT" | jq -r .runwayUri
```

#### JavaScript fetch() (HTTP)

```mjs
import { readFile } from "node:fs/promises";

const slotResponse = await fetch("https://api.dev.runwayml.com/v1/uploads", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.RUNWAYML_API_SECRET}`,
    "X-Runway-Version": "2024-11-06",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ filename: "product.jpg", type: "ephemeral" }),
});
if (!slotResponse.ok) throw new Error(await slotResponse.text());
const { uploadUrl, fields, runwayUri } = await slotResponse.json();

const form = new FormData();
for (const [name, value] of Object.entries(fields)) form.append(name, value);
form.append("file", new Blob([await readFile("product.jpg")]), "product.jpg");

const upload = await fetch(uploadUrl, { method: "POST", body: form });
if (!upload.ok) throw new Error(await upload.text());

console.log(runwayUri);
```

#### Python httpx (HTTP)

```py
import os

import httpx

response = httpx.post(
    "https://api.dev.runwayml.com/v1/uploads",
    headers={
        "Authorization": f"Bearer {os.environ['RUNWAYML_API_SECRET']}",
        "X-Runway-Version": "2024-11-06",
    },
    json={"filename": "product.jpg", "type": "ephemeral"},
)
response.raise_for_status()
slot = response.json()

with open("product.jpg", "rb") as file:
    upload = httpx.post(
        slot["uploadUrl"],
        data=slot["fields"],
        files={"file": ("product.jpg", file)},
    )
upload.raise_for_status()

print(slot["runwayUri"])
```

#### Go (HTTP, no official SDK)

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"strings"
)

type Slot struct {
	UploadURL string            `json:"uploadUrl"`
	RunwayURI string            `json:"runwayUri"`
	Fields    map[string]string `json:"fields"`
}

func check(err error) {
	if err != nil {
		panic(err)
	}
}

func main() {
	body := strings.NewReader(`{"filename": "product.jpg", "type": "ephemeral"}`)
	req, err := http.NewRequest("POST", "https://api.dev.runwayml.com/v1/uploads", body)
	check(err)
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "2024-11-06")
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	check(err)
	defer res.Body.Close()
	if res.StatusCode >= 400 {
		panic(res.Status)
	}
	var slot Slot
	check(json.NewDecoder(res.Body).Decode(&slot))

	file, err := os.Open("product.jpg")
	check(err)
	defer file.Close()

	var form bytes.Buffer
	writer := multipart.NewWriter(&form)
	for key, value := range slot.Fields {
		check(writer.WriteField(key, value))
	}
	part, err := writer.CreateFormFile("file", "product.jpg")
	check(err)
	_, err = io.Copy(part, file)
	check(err)
	check(writer.Close())

	upload, err := http.Post(slot.UploadURL, writer.FormDataContentType(), &form)
	check(err)
	defer upload.Body.Close()
	if upload.StatusCode >= 400 {
		panic(upload.Status)
	}
	fmt.Println(slot.RunwayURI)
}
```

#### Java (HTTP, no official SDK)

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpRequest.BodyPublishers;
import java.net.http.HttpResponse;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
  static String send(HttpRequest.Builder request) throws Exception {
    HttpResponse<String> response =
        HttpClient.newHttpClient().send(request.build(), HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() >= 400) {
      throw new RuntimeException(response.statusCode() + ": " + response.body());
    }
    return response.body();
  }

  // Use your JSON library here. The pattern keeps this sample free of dependencies.
  static Matcher strings(String json) {
    return Pattern.compile("\"([^\"]+)\"\\s*:\\s*\"([^\"]*)\"").matcher(json);
  }

  static String field(String json, String name) {
    Matcher matcher = strings(json);
    while (matcher.find()) {
      if (matcher.group(1).equals(name)) return matcher.group(2);
    }
    throw new RuntimeException("No " + name + " in " + json);
  }

  public static void main(String[] args) throws Exception {
    String slot = send(HttpRequest.newBuilder(URI.create("https://api.dev.runwayml.com/v1/uploads"))
        .header("Authorization", "Bearer " + System.getenv("RUNWAYML_API_SECRET"))
        .header("X-Runway-Version", "2024-11-06")
        .header("Content-Type", "application/json")
        .POST(BodyPublishers.ofString("{\"filename\": \"product.jpg\", \"type\": \"ephemeral\"}")));

    // Send every entry from "fields" first, and the file last.
    String boundary = UUID.randomUUID().toString();
    String part = "--" + boundary + "\r\nContent-Disposition: form-data; name=\"";
    List<HttpRequest.BodyPublisher> form = new ArrayList<>();
    Matcher fields = strings(slot.replaceAll("(?s).*\"fields\"\\s*:\\s*\\{([^}]*)\\}.*", "$1"));
    while (fields.find()) {
      form.add(BodyPublishers.ofString(
          part + fields.group(1) + "\"\r\n\r\n" + fields.group(2) + "\r\n"));
    }
    form.add(BodyPublishers.ofString(part + "file\"; filename=\"product.jpg\"\r\n\r\n"));
    form.add(BodyPublishers.ofFile(Path.of("product.jpg")));
    form.add(BodyPublishers.ofString("\r\n--" + boundary + "--\r\n"));

    send(HttpRequest.newBuilder(URI.create(field(slot, "uploadUrl")))
        .header("Content-Type", "multipart/form-data; boundary=" + boundary)
        .POST(BodyPublishers.concat(form.toArray(HttpRequest.BodyPublisher[]::new))));

    System.out.println(field(slot, "runwayUri"));
  }
}
```

#### PHP (HTTP, no official SDK)

```php
<?php

function send(string $url, array $options): string
{
    $request = curl_init($url);
    curl_setopt_array($request, $options + [CURLOPT_RETURNTRANSFER => true]);
    $response = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($response === false || $status >= 400) {
        throw new RuntimeException("$status: " . ($response ?: curl_error($request)));
    }
    return $response;
}

$slot = json_decode(send("https://api.dev.runwayml.com/v1/uploads", [
    CURLOPT_HTTPHEADER => [
        "Authorization: Bearer " . getenv("RUNWAYML_API_SECRET"),
        "X-Runway-Version: 2024-11-06",
        "Content-Type: application/json",
    ],
    CURLOPT_POSTFIELDS => json_encode(["filename" => "product.jpg", "type" => "ephemeral"]),
]), true, flags: JSON_THROW_ON_ERROR);

send($slot["uploadUrl"], [
    CURLOPT_POSTFIELDS => $slot["fields"] + ["file" => new CURLFile("product.jpg")],
]);

echo $slot["runwayUri"];
```

#### Ruby (HTTP, no official SDK)

```ruby
require "json"
require "net/http"

def post(uri, request)
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
    http.request(request)
  end
  raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

  response.body
end

uri = URI("https://api.dev.runwayml.com/v1/uploads")
request = Net::HTTP::Post.new(uri)
request["Authorization"] = "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}"
request["X-Runway-Version"] = "2024-11-06"
request["Content-Type"] = "application/json"
request.body = JSON.generate(filename: "product.jpg", type: "ephemeral")
slot = JSON.parse(post(uri, request))

File.open("product.jpg", "rb") do |file|
  upload_uri = URI(slot["uploadUrl"])
  upload = Net::HTTP::Post.new(upload_uri)
  upload.set_form(slot["fields"].to_a + [["file", file]], "multipart/form-data")
  post(upload_uri, upload)
end

puts slot["runwayUri"]
```

Use the `runway://` link in any field that takes a link, such as `promptImage` or `videoUri`.

## Upload from memory

<!-- operation: upload-from-memory -->

<!-- from: /assets/uploads/#1 /assets/uploads/#3 -->

The SDKs also take bytes, with a filename so that Runway can tell the file type. The HTTP samples above already send bytes, so use those for the other languages.

#### Python (official SDK)

```python
from pathlib import Path

from runwayml import RunwayML

client = RunwayML()

data = Path("product.jpg").read_bytes()  # Or bytes that you made in memory
upload = client.uploads.create_ephemeral(file=("product.jpg", data))

print(upload.uri)
```

#### TypeScript and JavaScript (official SDK)

```ts
import { readFile } from "node:fs/promises";
import RunwayML, { toFile } from "@runwayml/sdk";

const client = new RunwayML();

const data = await readFile("product.jpg"); // Or bytes that you made in memory
const upload = await client.uploads.createEphemeral({
  file: await toFile(data, "product.jpg"),
});

console.log(upload.uri);
```

## Start a character session

<!-- operation: start-session -->

`POST /v1/realtime_sessions`, then `GET /v1/realtime_sessions/{id}`, then `POST /v1/realtime_sessions/{id}/consume`

A session takes a few seconds to become `READY`. The session key then buys one set of credentials for the browser. Run this on your server, because it uses your API key. Runway shows the last request in its guide, but it isn't in the API file, the SDKs or the command line tool. For a full Next.js route, see [Web servers and Characters apps](apps.md).

#### Python (official SDK)

```python
import time

import httpx
from runwayml import RunwayML

client = RunwayML()

session_id = client.realtime_sessions.create(
    model="gwm1_avatars",
    avatar={
        "type": "custom",
        "avatar_id": "YOUR_ID",
    },
).id

for _ in range(60):
    session = client.realtime_sessions.retrieve(session_id)
    if session.status == "READY":
        break
    if session.status not in ("NOT_READY",):
        raise SystemExit(f"The session didn't start: {session}")
    time.sleep(1)
else:
    raise SystemExit("The session wasn't ready after 60 seconds.")

# This request uses the session key, not your API key. It works once.
response = httpx.post(
    f"{client.base_url}/v1/realtime_sessions/{session_id}/consume",
    headers={
        "Authorization": f"Bearer {session.session_key}",
        "X-Runway-Version": "2024-11-06",
    },
)
response.raise_for_status()

# Send these to the browser.
print({"sessionId": session_id, **response.json()})
```

#### TypeScript and JavaScript (official SDK)

```ts
import RunwayML from "@runwayml/sdk";

const client = new RunwayML();

const { id: sessionId } = await client.realtimeSessions.create({
  model: "gwm1_avatars",
  avatar: { type: "custom", avatarId: "YOUR_ID" },
});

let sessionKey;
for (let i = 0; i < 60 && !sessionKey; i++) {
  const session = await client.realtimeSessions.retrieve(sessionId);
  if (session.status === "READY") {
    sessionKey = session.sessionKey;
  } else if (session.status === "NOT_READY") {
    await new Promise((done) => setTimeout(done, 1000));
  } else {
    throw new Error(`The session didn't start: ${JSON.stringify(session)}`);
  }
}
if (!sessionKey) throw new Error("The session wasn't ready after 60 seconds.");

// This request uses the session key, not your API key. It works once.
const response = await fetch(
  `${client.baseURL}/v1/realtime_sessions/${sessionId}/consume`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${sessionKey}`,
      "X-Runway-Version": "2024-11-06",
    },
  },
);
if (!response.ok) throw new Error(await response.text());

// Send these to the browser.
console.log({ sessionId, ...(await response.json()) });
```

#### cURL (HTTP)

```bash
API="https://api.dev.runwayml.com/v1/realtime_sessions"

call() { # call METHOD URL KEY [BODY]
  curl --silent --show-error --fail-with-body -X "$1" "$2" \
    -H "Authorization: Bearer $3" \
    -H "X-Runway-Version: 2024-11-06" \
    ${4:+-H "Content-Type: application/json" -d "$4"}
}

SESSION=$(call POST "$API" "$RUNWAYML_API_SECRET" \
  '{"model": "gwm1_avatars", "avatar": {"type": "custom", "avatarId": "YOUR_ID"}}') ||
  { echo "$SESSION" >&2; exit 1; }
ID=$(echo "$SESSION" | jq -r .id)

for _ in $(seq 60); do
  SESSION=$(call GET "$API/$ID" "$RUNWAYML_API_SECRET") || { echo "$SESSION" >&2; exit 1; }
  STATUS=$(echo "$SESSION" | jq -r .status)
  [ "$STATUS" = "NOT_READY" ] || break
  sleep 1
done
[ "$STATUS" = "READY" ] || { echo "$SESSION" >&2; exit 1; }

# This request uses the session key, not your API key. It works once.
# Send the sessionId, url, token and roomName to the browser.
CREDENTIALS=$(call POST "$API/$ID/consume" "$(echo "$SESSION" | jq -r .sessionKey)") ||
  { echo "$CREDENTIALS" >&2; exit 1; }
echo "$CREDENTIALS" | jq --arg id "$ID" '{sessionId: $id} + .'
```

#### JavaScript fetch() (HTTP)

```mjs
const api = "https://api.dev.runwayml.com/v1/realtime_sessions";

async function call(url, key, options) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${key}`,
      "X-Runway-Version": "2024-11-06",
      ...(options?.body && { "Content-Type": "application/json" }),
    },
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

const key = process.env.RUNWAYML_API_SECRET;
const { id: sessionId } = await call(api, key, {
  method: "POST",
  body: JSON.stringify({
    model: "gwm1_avatars",
    avatar: { type: "custom", avatarId: "YOUR_ID" },
  }),
});

let session;
for (let i = 0; i < 60; i++) {
  session = await call(`${api}/${sessionId}`, key);
  if (session.status !== "NOT_READY") break;
  await new Promise((done) => setTimeout(done, 1000));
}
if (session.status !== "READY") throw new Error(JSON.stringify(session));

// This request uses the session key, not your API key. It works once.
const credentials = await call(`${api}/${sessionId}/consume`, session.sessionKey, {
  method: "POST",
});

// Send these to the browser.
console.log({ sessionId, ...credentials });
```

#### Python httpx (HTTP)

```py
import os
import time

import httpx

API = "https://api.dev.runwayml.com/v1/realtime_sessions"
KEY = os.environ["RUNWAYML_API_SECRET"]


def call(method, url, key, body=None):
    headers = {
        "Authorization": f"Bearer {key}",
        "X-Runway-Version": "2024-11-06",
    }
    response = httpx.request(method, url, headers=headers, json=body)
    response.raise_for_status()
    return response.json()


body = {
    "model": "gwm1_avatars",
    "avatar": {"type": "custom", "avatarId": "YOUR_ID"},
}
session_id = call("POST", API, KEY, body)["id"]

session = {}
for _ in range(60):
    session = call("GET", f"{API}/{session_id}", KEY)
    if session["status"] != "NOT_READY":
        break
    time.sleep(1)
if session["status"] != "READY":
    raise SystemExit(f"The session didn't start: {session}")

# This request uses the session key, not your API key. It works once.
credentials = call("POST", f"{API}/{session_id}/consume", session["sessionKey"])

# Send these to the browser.
print({"sessionId": session_id, **credentials})
```

#### Go (HTTP, no official SDK)

```go
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"
	"time"
)

const api = "https://api.dev.runwayml.com/v1/realtime_sessions"

func call(method, url, key, body string, into any) {
	req, err := http.NewRequest(method, url, strings.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+key)
	req.Header.Set("X-Runway-Version", "2024-11-06")
	if body != "" {
		req.Header.Set("Content-Type", "application/json")
	}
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
	if err := json.Unmarshal(data, into); err != nil {
		panic(err)
	}
}

func main() {
	key := os.Getenv("RUNWAYML_API_SECRET")
	var session struct{ ID, Status, SessionKey, Failure string }
	call("POST", api, key, `{"model": "gwm1_avatars", "avatar": {"type": "custom", "avatarId": "YOUR_ID"}}`, &session)

	for range 60 {
		call("GET", api+"/"+session.ID, key, "", &session)
		if session.Status != "NOT_READY" {
			break
		}
		time.Sleep(time.Second)
	}
	if session.Status != "READY" {
		panic(session.Status + ": " + session.Failure)
	}

	// This request uses the session key, not your API key. It works once.
	credentials := map[string]any{}
	call("POST", api+"/"+session.ID+"/consume", session.SessionKey, "", &credentials)

	// Send these to the browser.
	credentials["sessionId"] = session.ID
	fmt.Println(credentials)
}
```

#### Java (HTTP, no official SDK)

```java
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
  private static final String API = "https://api.dev.runwayml.com/v1/realtime_sessions";
  private static final HttpClient CLIENT = HttpClient.newHttpClient();

  static String call(String method, String url, String key, String body) throws Exception {
    HttpRequest.Builder request = HttpRequest.newBuilder(URI.create(url))
        .header("Authorization", "Bearer " + key)
        .header("X-Runway-Version", "2024-11-06")
        .method(method, HttpRequest.BodyPublishers.ofString(body));
    if (!body.isEmpty()) request.header("Content-Type", "application/json");
    HttpResponse<String> response =
        CLIENT.send(request.build(), HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() >= 400) {
      throw new RuntimeException(response.statusCode() + ": " + response.body());
    }
    return response.body();
  }

  // Use your JSON library here. The pattern keeps this sample free of dependencies.
  static String field(String json, String name) {
    Matcher matcher = Pattern.compile("\"" + name + "\"\\s*:\\s*\"([^\"]+)\"").matcher(json);
    return matcher.find() ? matcher.group(1) : "";
  }

  public static void main(String[] args) throws Exception {
    String key = System.getenv("RUNWAYML_API_SECRET");
    String body = """
        {"model": "gwm1_avatars", "avatar": {"type": "custom", "avatarId": "YOUR_ID"}}
        """;
    String id = field(call("POST", API, key, body), "id");

    String session = "";
    for (int i = 0; i < 60; i++) {
      session = call("GET", API + "/" + id, key, "");
      if (!field(session, "status").equals("NOT_READY")) break;
      Thread.sleep(1000);
    }
    if (!field(session, "status").equals("READY")) throw new RuntimeException(session);

    // This request uses the session key, not your API key. It works once.
    String credentials =
        call("POST", API + "/" + id + "/consume", field(session, "sessionKey"), "");

    // Send the session ID and these credentials to the browser.
    System.out.println(id);
    System.out.println(credentials);
  }
}
```

#### PHP (HTTP, no official SDK)

```php
<?php

const API = "https://api.dev.runwayml.com/v1/realtime_sessions";

function call(string $method, string $url, string $key, ?array $body = null): array
{
    $headers = ["Authorization: Bearer $key", "X-Runway-Version: 2024-11-06"];
    $request = curl_init($url);
    if ($body !== null) {
        $headers[] = "Content-Type: application/json";
        curl_setopt($request, CURLOPT_POSTFIELDS, json_encode($body));
    }
    curl_setopt_array($request, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => $headers,
    ]);
    $response = curl_exec($request);
    $status = curl_getinfo($request, CURLINFO_RESPONSE_CODE);
    if ($response === false || $status >= 400) {
        throw new RuntimeException("$status: " . ($response ?: curl_error($request)));
    }
    return json_decode($response, true, flags: JSON_THROW_ON_ERROR);
}

$key = getenv("RUNWAYML_API_SECRET");
$sessionId = call("POST", API, $key, [
    "model" => "gwm1_avatars",
    "avatar" => ["type" => "custom", "avatarId" => "YOUR_ID"],
])["id"];

for ($i = 0; $i < 60; $i++) {
    $session = call("GET", API . "/$sessionId", $key);
    if ($session["status"] !== "NOT_READY") {
        break;
    }
    sleep(1);
}
if ($session["status"] !== "READY") {
    throw new RuntimeException(json_encode($session));
}

// This request uses the session key, not your API key. It works once.
$credentials = call("POST", API . "/$sessionId/consume", $session["sessionKey"]);

// Send these to the browser.
echo json_encode(["sessionId" => $sessionId] + $credentials, JSON_UNESCAPED_SLASHES);
```

#### Ruby (HTTP, no official SDK)

```ruby
require "json"
require "net/http"

API = "https://api.dev.runwayml.com/v1/realtime_sessions"
KEY = ENV.fetch("RUNWAYML_API_SECRET")

def call(type, url, key, body = nil)
  uri = URI(url)
  request = type.new(uri)
  request["Authorization"] = "Bearer #{key}"
  request["X-Runway-Version"] = "2024-11-06"
  if body
    request["Content-Type"] = "application/json"
    request.body = JSON.generate(body)
  end
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
    http.request(request)
  end
  raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

  JSON.parse(response.body)
end

session_id = call(Net::HTTP::Post, API, KEY, {
  model: "gwm1_avatars",
  avatar: { type: "custom", avatarId: "YOUR_ID" }
})["id"]

session = {}
60.times do
  session = call(Net::HTTP::Get, "#{API}/#{session_id}", KEY)
  break if session["status"] != "NOT_READY"

  sleep 1
end
raise session.to_s if session["status"] != "READY"

# This request uses the session key, not your API key. It works once.
credentials = call(Net::HTTP::Post, "#{API}/#{session_id}/consume", session["sessionKey"])

# Send these to the browser.
puts JSON.generate({ "sessionId" => session_id }.merge(credentials))
```

## Total usage by workspace

<!-- operation: roll-up-usage -->

<!-- from: /usage/workspace-reporting/#6 -->

`GET /v1/organization/webapp/usage`

Reads every page and adds up the credits for each workspace. The command line tool doesn't cover this endpoint.

#### Python (official SDK)

```python
from runwayml import RunwayML

client = RunwayML()
credits: dict[str, float] = {}

for item in client.organization.webapp.list_usage(
    from_="2026-01-01",
    to="2026-02-01",
):
    name = item.workspace_name
    credits[name] = credits.get(name, 0) + item.credits

print(credits)
```

#### TypeScript and JavaScript (official SDK)

```ts
import RunwayML from "@runwayml/sdk";

const client = new RunwayML();
const credits: Record<string, number> = {};

for await (const item of client.organization.webapp.listUsage({
  from: "2026-01-01",
  to: "2026-02-01",
})) {
  credits[item.workspaceName] = (credits[item.workspaceName] ?? 0) + item.credits;
}

console.log(credits);
```

#### cURL (HTTP)

```bash
URL="https://api.dev.runwayml.com/v1/organization/webapp/usage"
CURSOR=""
ROWS=""

while true; do
  PAGE=$(curl --silent --fail-with-body -G "$URL" \
    -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
    -H "X-Runway-Version: 2024-11-06" \
    --data-urlencode "from=2026-01-01" \
    --data-urlencode "to=2026-02-01" \
    ${CURSOR:+--data-urlencode "cursor=$CURSOR"}) || { echo "$PAGE" >&2; exit 1; }
  ROWS+=$(echo "$PAGE" | jq -c '.data[]')$'\n'
  CURSOR=$(echo "$PAGE" | jq -r '.nextCursor // empty')
  [ -n "$CURSOR" ] || break
done

echo "$ROWS" | jq -s 'group_by(.workspaceName)
  | map({key: .[0].workspaceName, value: map(.credits) | add})
  | from_entries'
```

#### JavaScript fetch() (HTTP)

```mjs
const headers = {
  Authorization: `Bearer ${process.env.RUNWAYML_API_SECRET}`,
  "X-Runway-Version": "2024-11-06",
};

const credits = {};
const url = new URL("https://api.dev.runwayml.com/v1/organization/webapp/usage?from=2026-01-01&to=2026-02-01");

while (true) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(await response.text());
  const page = await response.json();
  for (const { workspaceName, credits: spent } of page.data) {
    credits[workspaceName] = (credits[workspaceName] ?? 0) + spent;
  }
  if (!page.hasMore) break;
  url.searchParams.set("cursor", page.nextCursor);
}

console.log(credits);
```

#### Python httpx (HTTP)

```py
import os
from collections import Counter

import httpx

headers = {
    "Authorization": f"Bearer {os.environ['RUNWAYML_API_SECRET']}",
    "X-Runway-Version": "2024-11-06",
}

params = {
    "from": "2026-01-01",
    "to": "2026-02-01",
}

credits = Counter()

while True:
    response = httpx.get(
        "https://api.dev.runwayml.com/v1/organization/webapp/usage",
        headers=headers,
        params=params,
    )
    response.raise_for_status()
    page = response.json()
    for item in page["data"]:
        credits[item["workspaceName"]] += item["credits"]
    if not page["hasMore"]:
        break
    params["cursor"] = page["nextCursor"]

print(dict(credits))
```

#### Go (HTTP, no official SDK)

```go
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
)

func call(method, address, body string) []byte {
	req, err := http.NewRequest(method, address, strings.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("RUNWAYML_API_SECRET"))
	req.Header.Set("X-Runway-Version", "2024-11-06")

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
	return data
}

func parse(data []byte, into any) {
	if err := json.Unmarshal(data, into); err != nil {
		panic(err)
	}
}

func main() {
	credits := map[string]float64{}
	cursor := ""
	for {
		var page struct {
			Data []struct {
				WorkspaceName string
				Credits       float64
			}
			HasMore    bool
			NextCursor string
		}
		parse(call("GET", "https://api.dev.runwayml.com/v1/organization/webapp/usage?from=2026-01-01&to=2026-02-01"+cursor, ""), &page)
		for _, item := range page.Data {
			credits[item.WorkspaceName] += item.Credits
		}
		if !page.HasMore {
			fmt.Println(credits)
			return
		}
		cursor = "&cursor=" + url.QueryEscape(page.NextCursor)
	}
}
```

#### Java (HTTP, no official SDK)

```java
import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Main {
  private static final HttpClient CLIENT = HttpClient.newHttpClient();

  static String call(String method, String url, String body) throws Exception {
    HttpRequest request = HttpRequest.newBuilder(URI.create(url))
        .header("Authorization", "Bearer " + System.getenv("RUNWAYML_API_SECRET"))
        .header("X-Runway-Version", "2024-11-06")
        .method(method, HttpRequest.BodyPublishers.ofString(body))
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
    Matcher matcher = Pattern.compile("\"" + name + "\"\\s*:\\s*\"?([^\",}]+)").matcher(json);
    return matcher.find() ? matcher.group(1) : "";
  }

  public static void main(String[] args) throws Exception {
    Map<String, Double> credits = new TreeMap<>();
    Pattern row = Pattern.compile("\\{[^{}]*\\}");
    String cursor = "";
    do {
      String page = call("GET", "https://api.dev.runwayml.com/v1/organization/webapp/usage?from=2026-01-01&to=2026-02-01" + cursor, "");
      Matcher rows = row.matcher(page);
      while (rows.find()) {
        double spent = Double.parseDouble(field(rows.group(), "credits"));
        credits.merge(field(rows.group(), "workspaceName"), spent, Double::sum);
      }
      String next = field(page, "nextCursor");
      cursor = next.isEmpty() || next.equals("null") ? "" : "&cursor=" + URLEncoder.encode(next, StandardCharsets.UTF_8);
    } while (!cursor.isEmpty());
    System.out.println(credits);
  }
}
```

#### PHP (HTTP, no official SDK)

```php
<?php

function call(string $method, string $url, string $body = ""): array
{
    $request = curl_init($url);
    curl_setopt_array($request, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            "Authorization: Bearer " . getenv("RUNWAYML_API_SECRET"),
            "X-Runway-Version: 2024-11-06",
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

$credits = [];
$query = ["from" => "2026-01-01", "to" => "2026-02-01"];

do {
    $page = call("GET", "https://api.dev.runwayml.com/v1/organization/webapp/usage?" . http_build_query($query));
    foreach ($page["data"] as $item) {
        $name = $item["workspaceName"];
        $credits[$name] = ($credits[$name] ?? 0) + $item["credits"];
    }
    $query["cursor"] = $page["nextCursor"];
} while ($page["hasMore"]);

print_r($credits);
```

#### Ruby (HTTP, no official SDK)

```ruby
require "json"
require "net/http"

def call(type, url, body = nil)
  uri = URI(url)
  request = type.new(uri)
  request["Authorization"] = "Bearer #{ENV.fetch("RUNWAYML_API_SECRET")}"
  request["X-Runway-Version"] = "2024-11-06"
  request.body = body
  response = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https") do |http|
    http.request(request)
  end
  raise "#{response.code}: #{response.body}" unless response.is_a?(Net::HTTPSuccess)

  JSON.parse(response.body)
end

credits = Hash.new(0)
query = { "from" => "2026-01-01", "to" => "2026-02-01" }

loop do
  page = call(Net::HTTP::Get, "https://api.dev.runwayml.com/v1/organization/webapp/usage?#{URI.encode_www_form(query)}")
  page["data"].each { |item| credits[item["workspaceName"]] += item["credits"] }
  break unless page["hasMore"]

  query["cursor"] = page["nextCursor"]
end

puts credits
```

## Handle errors

| Status | Meaning | Retry |
| --- | --- | --- |
| 400 | A field is wrong. Read `error` in the response | No |
| 401 | The key is missing or not valid | No |
| 402 (Proposed) | The credit balance is empty or a spending cap was reached. Runway does not document what it returns today | No. Add credits or raise the cap |
| 404 | The item does not exist or is not yours | No |
| 405 | Wrong HTTP method for this path | No |
| 429 | Too many requests, or the daily generation limit was reached | Yes, but a daily limit clears over 24 hours |
| 502, 503, 504 | Runway is overloaded | Yes |

Retry with increasing waits and add up to 50% at random. The SDKs retry on their own, twice by default. A generation that fails moderation is not an HTTP error: the create call succeeds and the task later becomes `FAILED`.

Sources: [HTTP errors](https://docs.dev.runwayml.com/errors/errors/), [uploads](https://docs.dev.runwayml.com/assets/uploads/), [AI context file](https://docs.dev.runwayml.com/ai-context.md).
