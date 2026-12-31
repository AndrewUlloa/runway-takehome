---
title: Nano Banana 3 Upscale
summary: Upscales one image.
type: model
makes: upscale
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Send a file and get a better one
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `nano_banana_3_upscale`
Price: From $0.06 an image
Made by: Google
```

::playground

## Nano Banana 3 Upscale

Nano Banana 3 Upscale (`nano_banana_3_upscale`) upscales one image on `POST /v1/image_upscale`. `resolution` sets the output size: `2k` (the default), `4k`, or `8k`. The output keeps the input's aspect ratio.

The input must be smaller than the size you pick. An image counts as 2K, 4K, or 8K once its width times height reaches 2048 × 2048, 4096 × 4096, or 8192 × 8192 pixels, and a request for a size the image already meets returns a 400.

::sample nano-banana-upscale

See [pricing](/guides/pricing#image-upscale-pricing).

## Input limits

| | |
| --- | --- |
| Image | One |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `2k`, `4k`, `8k` |

## Price

| | |
| --- | --- |
| 2K | 6 credits an image, or $0.06 |
| 4K | 12 credits an image, or $0.12 |
| 8K | 35 credits an image, or $0.35 |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample image-upscale--nano_banana_3_upscale
