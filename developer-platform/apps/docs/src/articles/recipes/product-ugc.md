---
title: Product UGC
summary: The Product UGC Recipe generates UGC-style promo videos from a reference image of a creator and a reference image of the product they promote.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: product shot videos without a creator
  - /recipes/multi-shot-video: Multi-Shot Video
---

```facts
Cost: From $1.92
Makes: One vertical video
You send: Two photos
Version: `2026-06`
```

::playground

The **Product UGC** Recipe generates vertical, user-generated-content–style promo videos. Provide a reference image of the on-camera creator and a reference image of the product, and the Recipe produces an authentic, social-ready clip of the creator promoting the product.

## How it works

Submit a character image (the person presenting) and a product image, plus optional `productInfo` and `userConcept` to steer the script and tone. The Recipe generates a UGC-style video in the casual, handheld aesthetic that performs well on social channels. It returns a task you wait on for the finished output.

## Inputs

| Input | Required | Description |
| - | - | - |
| `version` | Yes | Workflow version. Use a dated version like `2026-06` to pin behavior, or `unsafe-latest` to track the newest stable version. |
| `characterImage` | Yes | Image of the creator who appears on camera, as `{ uri }`. Aspect ratio (width / height) must be between 0.4 and 4. |
| `productImage` | Yes | Image of the product being promoted, as `{ uri }`. Aspect ratio (width / height) must be between 0.4 and 4. |
| `productInfo` | No | Product details and creative brief — what the product is, key benefits, and anything the script should reference (max 2500 characters). |
| `userConcept` | No | Creative direction — tone, voice register, a specific message, or an entire dialog script (max 3500 characters). |
| `duration` | No | Output length in seconds (4–15). Defaults to 15. |
| `ratio` | No | Output aspect ratio: `720:1280` or `1080:1920`. |
| `audio` | No | Whether to generate audio. Defaults to `true`. |

`uri` accepts an HTTPS URL, a Runway upload URI, or a [data URI](/assets/inputs#images).

## Example

::sample product-ugc

The SDK examples wait for the finished output. With cURL, poll `GET /v1/tasks/{id}` for status and the output video URL — see [Using the API](/guides/using-the-api).

## Tips for best results

* Use a clear, well-lit reference of the creator with the face visible and unobstructed.
* Provide a clean product image so the product reads clearly when the creator presents it.
* Use `userConcept` to set the tone or supply a full script when you need specific messaging.
* Make sure you have the rights and consent to use any person's likeness as a reference.
* See [Reference media guidelines](/recipes/reference-media) for more.

## Reference

- [Product UGC API Reference](/api/product-ugc): See the full request and response schema in the interactive explorer.
