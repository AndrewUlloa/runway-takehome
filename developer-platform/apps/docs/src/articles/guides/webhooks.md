---
title: Webhooks
summary: The Runway API doesn't send webhooks yet. Check on a task instead, or send your own when it finishes.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: What each task status means
  - /api-details/sdks: Wait for a result with one method
---

## What you can do today

There is no setting for a webhook address on a task or a project. To learn that a task is finished, read it.

- **In a script,** use the wait method in the [SDK](/api-details/sdks). It checks for you.
- **In an app,** store the task ID, answer your user, and let a background job read the task.

::sample wait-from-id

## Send your own

A small worker gives the rest of your system the same result as a webhook:

1. Save the task ID when you create the task.
2. Every five seconds or more, read the tasks that haven't finished.
3. When one ends, download the file, then call your own address with the ID and the status.
4. Mark it as sent, so a restart doesn't send it twice.

Give the worker its own list of open tasks rather than a timer for each one. It then survives a restart.

## If you use Characters

A [server tool](/characters/tools/server-tools) lets a character call your server during a live session. That is a different feature, and it doesn't report on tasks.
