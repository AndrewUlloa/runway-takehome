---
title: Fix a failed task
summary: Read failureCode on the task. It tells you whether to change the request or send it again.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Errors that stop a request before a task starts
  - /api-details/moderation: What Runway checks and blocks
  - /assets/inputs: Limits for the files you send
---

## Find the code

A failed task has the status `FAILED`, a message in `failure` and a code in `failureCode`. Use the code in your program. The message can change.

## Which ones to retry

In the terminal, the command prints the code after `Code:`.

| Code starts with | What it means | Try again? |
| --- | --- | --- |
| `SAFETY` | The prompt, a file or the result was blocked | No. Change it first. |
| `INPUT_PREPROCESSING.SAFETY.TEXT` | The prompt was blocked | No. Change it first. |
| `INPUT_PREPROCESSING.INTERNAL` | The check itself failed | Yes, after a delay |
| `INTERNAL.BAD_OUTPUT` | The result wasn't good enough | Yes, after you change the prompt |
| `ASSET.INVALID` | A file doesn't suit the model | No. Fix the file. |
| `THIRD_PARTY.UNAVAILABLE` | The model's provider is down | Yes, later |
| `INTERNAL` | Something went wrong at Runway | Yes, after a delay |

## SAFETY

Runway's checks blocked the request or its result. `SAFETY.INPUT` means something you sent. `SAFETY.OUTPUT` means what the model made. The last part, such as `TEXT`, hints at the source. It can be wrong, so use it to investigate and don't show it to your users.

> [!WARNING] A blocked input uses credits
> Runway gives credits back for other failures, but not for `SAFETY.INPUT`. Too many blocked requests can also [suspend your account](/api-details/moderation).

## INPUT_PREPROCESSING.SAFETY.TEXT

The prompt was blocked before the model ran. Change it before you send it again.

## INPUT_PREPROCESSING.INTERNAL

The check itself failed, not your prompt. Wait a moment and send the same request.

## INTERNAL.BAD_OUTPUT

The model made something that didn't pass Runway's quality check. The most common code is `INTERNAL.BAD_OUTPUT.01`. Look for these causes, then try again:

- The image or video you sent has a logo, a watermark or text over it.
- The prompt asks for text in the picture.
- The prompt asks the model to write a prompt, rather than describing the scene.

## ASSET.INVALID

A file doesn't suit this model. Check its size, length and shape against the model's page. The same file will fail again.

## THIRD_PARTY.UNAVAILABLE

The company that runs this model couldn't answer. Wait a few minutes. If you can't wait, use another model or a [Model Router](/model-routers).

## INTERNAL

Something went wrong at Runway. An empty code means the same. Wait, then send the request again.
