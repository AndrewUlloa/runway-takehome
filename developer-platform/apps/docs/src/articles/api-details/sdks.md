---
title: SDKs
summary: Official SDKs for Python and Node.js send the headers, retry errors and wait for results.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: The steps behind every request
  - /errors/errors: Which errors the SDKs retry
  - /guides/task-lifecycle: What each task status means
---

## Install

| | |
| --- | --- |
| Python | 3.9 or later. Includes type hints. |
| Node.js | TypeScript types included. Works with npm, yarn and pnpm. |
| Command line | For testing and scripts, on macOS, Windows and Linux |

::sample install--python

::sample install--typescript-and-javascript

::sample install--command-line-homebrew

::sample install--command-line-npm

There is no official SDK for Go, Java, PHP, Ruby or other languages. The samples in these docs show the plain HTTP request instead. For plain HTTP in Python, install `httpx`.

::sample install--python-httpx

## Save your key

These commands ask for your key without showing it, and save it in a `.env` file that Git ignores.

::sample save-your-api-key--macos-and-linux

::sample save-your-api-key--windows

The command line tool can sign in for you, then show your account and credits.

::sample save-your-api-key--command-line

::sample check-your-sign-in-and-credits--command-line

## Run a sample

Save a sample from any page as `image` with the ending of your language, in the same folder as `.env`. Then run it.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

## Find a method

Each endpoint has a method with the same name. Python uses `snake_case` and Node uses `camelCase`.

| Endpoint | Python | Node.js |
| --- | --- | --- |
| `POST /v1/text_to_image` | `client.text_to_image.create` | `client.textToImage.create` |
| `POST /v1/image_to_video` | `client.image_to_video.create` | `client.imageToVideo.create` |
| `POST /v1/text_to_video` | `client.text_to_video.create` | `client.textToVideo.create` |
| `POST /v1/character_performance` | `client.character_performance.create` | `client.characterPerformance.create` |

A new model can work in the API before the SDK knows its name. Python lets you send a missing field in `extra_body`.

## Wait for a result

Creating a task returns its ID at once. Add the wait method to get the finished task instead.

::sample wait-for-output

If the task fails, the method raises `TaskFailedError`, with the task in `task_details` or `taskDetails`.

## Set a time limit

The method waits up to 30 minutes. A shorter limit suits a web request.

::sample limit-the-wait

When the time is up, Python raises `TaskTimeoutError` and Node throws `TaskTimedOutError`. Setting the limit to `None` or `null` waits forever, which can hold up your server when Runway is busy.

> [!WARNING] The task keeps running
> A time limit or a closed connection stops the waiting, not the task. [Cancel the task](/guides/task-lifecycle#stop-a-task) if you no longer need it.

## Wait in another request

Store the ID when you create the task. You can then wait for it later, or from another server.

::sample store-the-id

::sample wait-from-id

To check once without waiting, read the task.

::sample read-task

## Wait inside a web server

Stop waiting when the visitor leaves. These examples pass an `AbortSignal` to the wait method.

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts
