---
title: Seedream 5 Pro Layers
summary: Split a source image into a base image and editable transparent layers.
type: model
makes: image
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedream5_pro_layers`
Price: From $0.03 an image
Made by: ByteDance
```

::playground

## Seedream 5 Pro Layers

Seedream 5 Pro Layers (`seedream5_pro_layers`) separates one source image into a base image and editable transparent layers. Send one image to `POST /v1/text_to_image`; `promptText` is optional and can describe how to split the image. The default prompt asks the model to split the image automatically.

`resolution` accepts `auto` (the default), `1k`, `1.5k`, or `2k`. `optimizePromptMode` accepts `standard` (the default) or `fast`. `outputFormat` sets the base image format to `png` (the default) or `jpeg`; separated layers are always PNG with transparency. The request returns one decomposition, regardless of resolution.

::sample seedream-pro-layers

When the task succeeds, `output` contains the image URLs and `layers` describes the separated layers. Each layer's `uri` matches the output URL at the same index. Layer details may include a `name`, `zIndex` (stacking order), and `boundingBox` in absolute and normalized coordinates. See [image input requirements](/assets/inputs#seedream-layers-inputs) and [pricing](/guides/pricing#seedream-5-pro-layers).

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
| 1K and 1.5K | 3 credits a layer |
| 2K and auto | 5 credits a layer |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--seedream5_pro_layers
