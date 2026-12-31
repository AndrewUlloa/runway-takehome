---
title: Product Campaign Image
summary: The Product Campaign Image Recipe generates four fashion campaign images from a product image and a style brief — hero visuals ready for placements.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: the video counterpart
  - /recipes/marketing-stock-image: brand stock imagery
---

```facts
Cost: $1.44
Makes: Four images
You send: One photo and a brief
Version: `2026-06`
```

::playground

The **Product Campaign Image** Recipe generates four fashion campaign images from a single product image and a style brief. It produces polished, hero-style visuals — while preserving your product across each image — that you can use across landing pages, ads, and social placements.

## How it works

Provide a product image to preserve across the campaign and a `prompt` describing the creative direction. The Recipe generates four on-brand campaign images and returns a task you wait on for the output.

## Inputs

| Input | Required | Description |
| - | - | - |
| `version` | Yes | Workflow version. Use a dated version like `2026-06` to pin behavior, or `unsafe-latest` to track the newest stable version. |
| `image` | Yes | Product image to preserve across the generated campaign, as `{ uri }`. |
| `prompt` | Yes | Style / creative brief for the campaign, e.g. "High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K" (max 3500 characters). |

`uri` accepts an HTTPS URL, a Runway upload URI, or a [data URI](/assets/inputs#images).

## Example

::sample product-campaign-image

The SDK examples wait for the finished output. With cURL, poll `GET /v1/tasks/{id}` for status and the output image URLs — see [Using the API](/guides/using-the-api).

## Tips for best results

* Use a high-resolution product photo with the product cleanly isolated from its background.
* Be specific in the brief — name the aesthetic, styling, and mood you want the campaign to convey.
* Generate a set and curate; the Recipe returns four variations to choose from.
* See [Reference media guidelines](/recipes/reference-media) for more.

## Reference

- [Product Campaign Image API Reference](/api/product-campaign-image): See the full request and response schema in the interactive explorer.
