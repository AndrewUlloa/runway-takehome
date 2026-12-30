---
title: Multi-Shot Video
summary: The Multi-Shot Video Recipe generates videos that cut between multiple shots, reusing Runway's multi-shot workflow to tell richer product and brand stories.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: Product Ad
  - /recipes/product-swap: Product Swap
---

```facts
Cost: $0.13 or $0.17 a second
Makes: One video
You send: A story or a shot list
Version: `2026-06`
```

::playground

The **Multi-Shot Video** Recipe generates videos composed of multiple shots that cut between scenes, reusing Runway's multi-shot workflow. Use it when a single continuous take isn't enough — product narratives, brand spots, and sequences that need variety and pacing.

## How it works

Choose a mode. In **auto** mode, you provide a single story prompt and the Recipe decomposes it into a set of shots for you. In **custom** mode, you provide your own shot list of 3–5 shots and the Recipe polishes and assembles them. Either way, the Recipe returns a task you wait on for the finished output.

## Inputs

| Input | Required | Description |
| - | - | - |
| `mode` | Yes | `auto` decomposes a story prompt into shots; `custom` polishes a shot list you provide. |
| `version` | Yes | Workflow version. Use a dated version like `2026-06` to pin behavior, or `unsafe-latest` to track the newest stable version. |
| `prompt` | auto only | Story prompt to decompose into shots (max 2500 characters). |
| `shots` | custom only | An ordered list of 3–5 shots, each with a `prompt` (3–512 characters) and a `duration` in seconds. Per-shot durations must sum to `duration`. |
| `firstFrame` | No | Optional image used as the first frame of the output video, as `{ uri }`. |
| `ratio` | No | Output dimensions. 720p ratios (`1280:720`, `720:1280`, `960:960`) use the standard tier; 1080p ratios (`1920:1080`, `1080:1920`, `1440:1440`) use the pro tier. Defaults to `1280:720`. |
| `duration` | No | Total output length in seconds: `5`, `10`, or `15`. Defaults to 10. |
| `audio` | No | Whether to generate audio. Defaults to `true`. |

## Example

Auto mode decomposes a single story prompt into shots:

::sample multi-shot-video

Custom mode polishes and assembles a shot list you provide. Per-shot durations must sum to `duration`:

::sample multi-shot-custom

The SDK examples wait for the finished output. With cURL, poll `GET /v1/tasks/{id}` for status and the output video URL — see [Using the API](/guides/using-the-api).

## Tips for best results

* Write one clear idea per shot — keep each shot's prompt focused on a single scene.
* In custom mode, order shots the way you want them to play; the Recipe preserves sequence.
* In custom mode, make sure each shot's `duration` adds up to the total `duration`.
* Reuse the same product or style language across shots for visual consistency.
* See [Reference media guidelines](/recipes/reference-media) for more.

## Reference

- [Multi-Shot Video API Reference](/api/multi-shot-video): See the full request and response schema in the interactive explorer.
