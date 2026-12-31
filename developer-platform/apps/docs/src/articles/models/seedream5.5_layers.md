---
title: Seedream 5.5 Layers
summary: Split a source image into a base image and editable transparent layers.
type: model
makes: image
added: 2026-11-12
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedream5.5_layers`
Price: From $0.02 an image
Made by: ByteDance
```

::playground

## Seedream 5.5 Layers

Seedream 5.5 Layers (`seedream5.5_layers`) separates one source image into a base image and editable transparent layers, in the same way as [Seedream 5 Pro Layers](/models/seedream5_pro_layers). Send one image to `POST /v1/text_to_image`; `promptText` is optional and can describe which elements to separate.

`resolution` accepts `auto` (the default), `1k`, `1.5k`, or `2k`. `outputFormat` sets the base image format to `png` (the default) or `jpeg`; separated layers are always PNG with transparency. `maxImages` sets the most images the task may return, counting the base image, from 2–100 (default 30). `optimizePromptMode` is not supported.

::sample seedream-layers

The completed task has the same `output` and `layers` fields as Seedream 5 Pro Layers. Each returned image is billed, so a lower `maxImages` lowers the credits a task needs to start. See [image input requirements](/assets/inputs#seedream-layers-inputs) and [pricing](/guides/pricing#seedream-5-5-layers).

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters. You can leave it out. |
| Images | One, which it needs |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Resolution | `auto`, `1k`, `1.5k`, `2k` |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| 1K and 1.5K | 2 credits a layer |
| 2K and auto | 4 credits a layer |
| Your image | 0.8 credits |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--seedream5.5_layers
