---
title: Marketing Stock Image
summary: The Marketing Stock Image Recipe generates polished, on-brand marketing stock images from a text brief and an optional brand logo — with control over how many images are returned and quality vs. latency controls.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: product-focused campaign visuals
  - /recipes/product-ad: product shot videos
---

```facts
Cost: From $0.09
Makes: 1 to 4 images
You send: A brief
Version: `2026-06`
```

::playground

The **Marketing Stock Image** Recipe generates polished marketing stock images from a text brief. Describe the subject, audience, channel, and mood you need — and optionally supply a brand logo to guide the look — and it returns campaign-ready imagery without a photoshoot.

## How it works

Provide a `prompt` describing the marketing image you want, and optionally a brand logo as `referenceImage` to steer the result. The Recipe generates one or more finished marketing stock images and returns a task you wait on for the output.

By default, the Recipe returns **4** images at **`high`** quality. Use `outputCount` to request fewer variations (1–4), and `quality` (`low`, `medium`, or `high`) to trade off speed and cost against fidelity.

## Inputs

| Input | Required | Description |
| - | - | - |
| `version` | Yes | Workflow version. Use a dated version like `2026-06` to pin behavior, or `unsafe-latest` to track the newest stable version. |
| `prompt` | Yes | Marketing image brief. Describe the subject, audience, channel, desired mood, setting, and any constraints (max 3500 characters). |
| `referenceImage` | No | Optional brand logo image to guide the result, as `{ uri }`. |
| `outputCount` | No | Number of images to generate, from `1` to `4`. Defaults to `4`. Each additional image adds credits at the selected `quality` tier; prompt processing is a fixed cost per call. |
| `quality` | No | Generation quality: `low`, `medium`, or `high`. Defaults to `high`. Lower values are faster and cheaper — see [Expected latency](#expected-latency) below. |

`uri` accepts an HTTPS URL, a Runway upload URI, or a [data URI](/assets/inputs#images).

## Expected latency

With `outputCount` set to `1`, typical end-to-end task times look like this:

| `quality` | Typical time |
| - | - |
| `low` | ~40–45 seconds |
| `medium` | ~65–75 seconds |
| `high` | ~3 minutes |

Times vary with prompt complexity and system load. Higher `outputCount` values increase total task time because the Recipe generates each image separately.

## Example

::sample marketing-stock-image

The SDK examples wait for the finished output. With cURL, poll `GET /v1/tasks/{id}` for status and the output image URLs — see [Using the API](/guides/using-the-api).

## Single image example

When you only need one option — or want a faster, lower-cost generation — set `outputCount` to `1` and choose a lower `quality`:

::sample stock-image-single

## Tips for best results

* Be specific in the brief — name the subject, audience, channel, mood, and setting, and call out any composition needs like copy space.
* Supply a brand logo as `referenceImage` when you need the output to align with your brand.
* Omit `outputCount` and `quality` for the default set of four high-quality variations; lower either when you want faster iterations or lower cost per call.
* Generate a few variations and curate, the same way you'd select from a stock library.
* See [Reference media guidelines](/recipes/reference-media) for more.

## Reference

- [Marketing Stock Image API Reference](/api/marketing-stock-image): See the full request and response schema in the interactive explorer.
