---
title: Running a Workflow
summary: Run a published Runway Workflow with one API request. Set inputs by node ID, wait for the invocation, and read its outputs, per-node errors, and cost.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Get the ID
  - /errors/task-failures: Look up a node's failure code
  - /assets/outputs: Save the files
---

Once you've [published a Workflow](/workflows/publishing), you run it by calling `POST /v1/workflows/{id}` with the version ID (the **Endpoint ID** in the Developer Portal). The request starts an invocation and returns its ID. Then poll `GET /v1/workflow_invocations/{id}`, or use the SDK's wait helper, until the invocation finishes. `GET /v1/tasks/{id}` doesn't return invocations.

## Find the input node IDs

A request sets an input by its node ID and the output key on that node: `prompt` for text inputs, and `image`, `video`, or `audio` for media inputs.

The version's page in the Developer Portal lists each exposed input's node ID. You can also read them from `GET /v1/workflows/{id}`, which returns the published graph. An input is exposed unless it's marked `exposedToApp: false`, and the key is the name under the node's `nodeOutputs`:

::sample workflow-input-node

## Run a Workflow

Pass your values in `nodeOutputs`. Inputs you leave out run with the value saved in the graph.

| Value | Shape | Use for |
| - | - | - |
| Primitive | `{ "type": "primitive", "value": … }` | Text inputs |
| Media | `{ "type": "image" \| "video" \| "audio", "uri": … }` | Images, video, and audio. `uri` accepts an HTTPS URL, a Runway upload URI, or a base64 [data URI](/assets/inputs) of up to 5 MB. |

The API doesn't reject a node ID or key that doesn't match an input; the run uses the saved value instead. Copy IDs from the version page.

::sample run-workflow-guide

The wait helpers give up after 10 minutes by default. A graph with several video steps can take longer, so pass a longer `timeout`: milliseconds in Node, seconds in Python. On timeout they throw `WorkflowInvocationTimedOutError` in Node and `WorkflowInvocationTimeoutError` in Python; the invocation keeps running, so you can keep polling.

## Invocation status

| Status | Meaning |
| - | - |
| `PENDING` | The invocation is queued. |
| `THROTTLED` | The invocation is queued and hasn't started. Treat it like `PENDING`. |
| `RUNNING` | The graph is running. `progress` rises from 0 to 1. |
| `SUCCEEDED` | No more nodes can run. Individual nodes can still have failed or been skipped; see [Partial runs](#partial-runs). |
| `FAILED` | The invocation stopped as a whole, usually because the graph couldn't start. Read `failure` and, when present, `failureCode`. |

Poll no more often than once every five seconds. The SDK wait helpers return when the invocation succeeds and throw `WorkflowInvocationFailedError` when it fails.

## Partial runs

An invocation succeeds once no more nodes can run, so a node can fail, for example on a moderated prompt or a provider outage, while the invocation as a whole succeeds. Nodes downstream of a failed node don't run, and neither does a node missing a required input. Don't rely on `status` alone: check `nodeErrors`, and check that `output` has every node you expect.

::sample workflow-partial-run

`nodeErrors` lists only the nodes that failed, not the nodes skipped after them. `failureCode` uses the same codes as [task failures](/errors/task-failures), and can be absent.

## Read the outputs

`output` maps node IDs to arrays of URLs for the outputs you exposed when you published. While the invocation is running, it includes exposed nodes that have already finished.

These URLs expire within 24–48 hours. Fetch the invocation again for fresh URLs, and download the files to your own storage rather than exposing the URLs in your product. See [Outputs](/assets/outputs).

## Cost

A run uses your Runway Dev credits, not your Runway app workspace's. It's billed for each node that runs, at that node's own price, with no separate charge for the Workflow. When every node has finished, `cost.credits` reports the total on a `SUCCEEDED` or `FAILED` invocation. It's omitted until then, so fetch the invocation again if it's missing. See [Pricing](/guides/pricing) for model rates.

## Request tags

You can set custom tags via the `X-Runway-Tags` header on the run to attribute its credits to things like a team, environment, or project. Every generation the Workflow starts inherits those tags. See [Request tags](/usage/request-tags).

## Cancel an invocation

To stop a `RUNNING` invocation, call `DELETE /v1/tasks/{id}` with the invocation ID, or `client.tasks.delete()` in the SDKs. No new nodes start, but nodes that have already started or are queued still run and are billed.

## Errors

* `POST /v1/workflows/{id}` returns `404` if the version doesn't exist, was deleted, or was published to a different project than your API key's.
* `POST /v1/workflows/{id}` returns `400` if a node in the published graph uses a model that is no longer available. Replace the node in the Runway app and publish a new version.
* `POST /v1/workflows/{id}` returns `400` if a media input can't be fetched or is over the [input limits](/assets/inputs).
* `GET /v1/workflow_invocations/{id}` returns `404` if the invocation doesn't exist or was cancelled or deleted. There is no `CANCELLED` status to poll for.

See [HTTP errors](/errors/errors) for the codes every endpoint can return.

## Reference

- [Workflows API Reference](/api/run-workflow): See the full request and response schemas in the interactive explorer.
