---
title: How a task runs
summary: A task is one generation. You start it, wait while it runs and collect the result when it finishes.
type: concept
updated: 2026-12-30
related:
  - /assets/outputs: Save files before their links expire
  - /errors/task-failures: Look up a failure code and what to do next
  - /usage/tiers: How many tasks can run at once
---

## Task states

The API answers with a task ID straight away.

::sample created-task

The `status` field then moves through these states and ends at one of three results.

```states
# Waiting
PENDING: In line to start
THROTTLED: Over your limit
# Working
RUNNING: Making the output
# Finished
SUCCEEDED: Ready to download
FAILED: Read the failure code
CANCELLED: You stopped it
```

::sample pending-task

## Check on a task

The SDKs check for you. If you call the API directly, ask for the task every five seconds or more, and add a small random delay.

::sample get-task

## Stop a task

Delete a task that is waiting or running to cancel it. Deleting a finished task removes its output.

::sample delete-task

When your code stops waiting, the task doesn't stop. Cancel it if you no longer need the result.

## What to do next

| | |
| --- | --- |
| `THROTTLED` | You reached the number of tasks your tier can run at once. The task starts on its own, so do not resend it. |
| `FAILED` | Read `failureCode`. It tells you whether to try again. |
| `CANCELLED` | You stopped the task. There is nothing to download. |

## Use it in a guide

```cards
[Start from an image](/guides/video): Send a still and wait for the clip. {start-from-an-image}
[Choose a model](/guides/choose-a-model): Compare price, length and inputs. {choose-a-model}
[Go live](/guides/go-live): Watch tasks once real people use them. {go-live}
```
