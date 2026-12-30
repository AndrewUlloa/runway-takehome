---
title: Run a workflow
summary: Send a version's ID with your inputs, wait for the run, then check every output.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Get the ID
  - /errors/task-failures: Look up a node's failure code
  - /assets/outputs: Save the files
---

## Find your input IDs

Your request names each input by the ID of its node. Copy them from the version's page in the developer portal, or read them with `GET /v1/workflows/{id}`. An input looks like this:

::sample workflow-input-node

Here the node's ID is the `id`, and the key to send is `prompt`. Other nodes use `image`, `video` or `audio`.

## Start a run

::sample run-workflow-guide

| Kind | What to send |
| --- | --- |
| Text | `type` is `primitive`, and the text goes in `value` |
| Image, video or audio | `type` is `image`, `video` or `audio`, and the link goes in `uri` |

An input that you leave out uses the value saved in the workflow.

> [!WARNING] A wrong ID gives no error
> If an ID or key doesn't match an input, the run uses the saved value and carries on. Check your IDs if a result ignores what you sent.

## Wait for it

Ask for `/v1/workflow_invocations/{id}` every five seconds, with the ID you got back. `/v1/tasks/{id}` doesn't find runs.

| Status | What it means |
| --- | --- |
| `PENDING` | Waiting to start |
| `THROTTLED` | Waiting for a free place. There is nothing to do. |
| `RUNNING` | At work. `progress` goes from 0 to 1. |
| `SUCCEEDED` | Every node that could run has finished. Some may have failed. |
| `FAILED` | The whole run stopped. Read `failure` and `failureCode`. |

The SDKs stop waiting after ten minutes, while the run carries on. The sample waits longer, because several video steps can take more time than that.

## Check every output

A run can succeed when one of its nodes failed. The nodes that depend on it are then skipped.

::sample workflow-partial-run

- `nodeErrors` lists the nodes that failed, but not the ones that were skipped.
- `output` has the files, listed by node. Check that every node you expect is there.

The links work for 24 to 48 hours, so [save the files](/assets/outputs). Ask for the run again to get new links.

## What a run costs

You pay for each node that runs, at its normal price, from your developer credits. The workflow itself is free. When every node is finished, `cost.credits` has the total. Add [request tags](/usage/request-tags) to see the cost by customer or team.

## Stop a run

Send `DELETE /v1/tasks/{id}` with the run's ID. No new nodes start, but you still pay for the ones that already did. After that, asking for the run returns a `404`.

## If a request fails

| You get | Why |
| --- | --- |
| `404` when you start a run | The version was deleted, or it belongs to another project |
| `400` when you start a run | A file couldn't be read or is [too large](/assets/inputs), or a node uses a model that is gone. Change the node in the app and publish again. |
| `404` when you ask for a run | It was stopped or deleted, or never existed |
