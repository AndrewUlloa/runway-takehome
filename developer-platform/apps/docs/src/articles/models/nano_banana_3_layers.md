---
title: Nano Banana 3 Layers
summary: Splits an image into clear layers you can edit.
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

## What it does

- Splits one image into [layers](/guides/image).

Without a prompt, the model chooses the layers. `layers` on the finished task says where each one goes.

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
