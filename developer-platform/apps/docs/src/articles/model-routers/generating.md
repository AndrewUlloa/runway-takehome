---
title: Generate with a router
summary: Send your router's ID and what you want. The answer says which model ran and what it cost.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: Change what the router can pick
  - /guides/task-lifecycle: Wait for the result
  - /errors/troubleshooting: Fix a request that fails
---

## Before you start

You need a [router](/model-routers/configuration). These samples use the config ID `preview-fast`, so replace it with yours.

Send the shape as `aspectRatio`, such as `16:9`. The sizes that single models use in `ratio`, such as `1280:720`, don't work here.

## Make a video

Set `role` to `first` to start the video with your image.

::sample router-video

## Make an image

You can ask for up to ten images with `outputCount`, and add up to 16 reference images.

::sample router-image

## Make audio

::sample router-audio

`type` says what `promptText` means:

| | |
| --- | --- |
| `speech` | A script to read aloud. `voice` picks who reads it. |
| `audio` | A sound to make, from 0.5 to 30 seconds. You can add `referenceAudios`, or `loop` it. |
| `music` | A song or instrumental, from 3 to 600 seconds |

## See what it picked

The answer names the model, the router, its goal and the cost in credits. You pay that model's [normal price](/guides/pricing).

## Test it for free

Add `dryRun` and nothing is made or charged. You get the model it would pick and an estimate of the cost. If the real request would fail, this one fails in the same way.

::sample router-dry-run

The SDKs have no setting for this yet, so the SDK samples add the field themselves. A dry run still counts toward your [limits](/guides/limits).

## Let an agent choose

A script or an agent can tune a router by itself:

1. Create or change a router with `/v1/routers`.
2. Do a dry run with the exact input you plan to send.
3. Read `model`, `estimatedCost` and `resolvedSettings` under `routing`.
4. Change the settings and try again, or send the real request.

## No eligible model

No model fits both the router and the request. The error names the rule that left nothing. You can:

- Allow more models.
- Raise the price limit for that kind of output.
- Ask for less, such as a shorter video or a more common shape.
