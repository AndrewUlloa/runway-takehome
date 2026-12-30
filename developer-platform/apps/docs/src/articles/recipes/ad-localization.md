---
title: Ad Localization
summary: The Ad Localization Recipe localizes an existing ad image for a target language — preserving visual creative and layout while adapting on-screen messaging.
type: recipe
updated: 2026-12-30
related:
  - /recipes/marketing-stock-image: on-brand stock imagery
  - /recipes/product-campaign-image: campaign visuals from a product photo
---

```facts
Cost: $0.21
Makes: One image
You send: One image ad
Version: `2026-06`
```

::playground

The **Ad Localization** Recipe localizes an existing ad image for a target language. Provide a reference ad and a `targetLanguage` code — the Recipe returns a localized version that keeps the visual creative and layout while adapting on-screen text.

## How it works

Provide a `referenceImage` of the ad to localize and a `targetLanguage` ISO-style code (for example `ja` for Japanese or `es` for Spanish). The Recipe returns a task you wait on for the localized output image.

## Inputs

| Input | Required | Description |
| - | - | - |
| `version` | Yes | Workflow version. Use a dated version like `2026-06` to pin behavior, or `unsafe-latest` to track the newest stable version. |
| `referenceImage` | Yes | Reference ad image to localize, as `{ uri }`. |
| `targetLanguage` | Yes | Target language code — for example `ja`, `es`, `zh`, `zh-Hant`, `fr`, `de`, `ko`, `pt`, `ar`, and others supported by the Recipe. |

`uri` accepts an HTTPS URL, a Runway upload URI, or a [data URI](/assets/inputs#images).

## Example

::sample ad-localization

The SDK examples wait for the finished output. With cURL, poll `GET /v1/tasks/{id}` for status and the output image URL — see [Using the API](/guides/using-the-api).

## Tips for best results

* Use a high-resolution source ad with readable on-screen text.
* Pick the `targetLanguage` that matches the market you are localizing for — codes are ISO-style (for example `ja`, not `Japanese`).
* Source ads with clear typography and contrast localize more reliably than heavily stylized layouts.
* See [Reference media guidelines](/recipes/reference-media) for image input guidance.

## Reference

- [Ad Localization API Reference](/api/ad-localization): See the full request and response schema in the interactive explorer.
