# Core: wait, upload and handle errors

These three samples support every other page. Set `RUNWAYML_API_SECRET` first. For the TypeScript and JavaScript samples, run `npm install @runwayml/sdk` and `npm pkg set type=module` in your project.

Runway publishes official SDKs for Python and Node.js, and an official command line tool (`npm install -g @runwayml/cli`, or `brew install runwayml/tap/runway`). Go, Java, PHP and Ruby have no official SDK, so those samples are plain HTTP and use only the standard library (PHP also needs its cURL extension).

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

Java has no multipart support in its standard library, so there is no Java upload sample here. Host the file at an HTTPS link, or add a multipart library.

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
