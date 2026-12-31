---
title: Nano Banana 3 Layers
summary: Splits one source image into editable transparent PNG layers.
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `nano_banana_3_layers`
Price: $0.24 an image
Made by: Google
```

::playground

## Nano Banana 3 Layers

Nano Banana 3 Layers (`nano_banana_3_layers`) splits one source image into editable transparent PNG layers. Send one image to `POST /v1/text_to_image`; `promptText` is optional and can describe which elements to separate. Without it, the model chooses the layers.

::sample nano-banana-layers

When the task succeeds, `output` contains one URL per layer and `layers` describes each layer, with its `boundingBox` on the source image in absolute and normalized coordinates. Each layer's `uri` matches the output URL at the same index. See [pricing](/guides/pricing#image-generation-pricing).

## Input limits

| | |
| --- | --- |
| Prompt | Up to 45,000 characters. You can leave it out. |
| Images | One, which it needs |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Price

| | |
| --- | --- |
| Any image | 24 credits, however many layers you get |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--nano_banana_3_layers
