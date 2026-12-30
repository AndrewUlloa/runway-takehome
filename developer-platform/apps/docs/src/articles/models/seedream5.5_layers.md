---
title: Seedream 5.5 Layers
summary: Splits an image into a background and up to 99 layers.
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

## What it does

- Splits one image into [layers](/guides/image).

The background counts as a layer. Runway holds credits for `maxImages`, which is 30 unless you change it, and gives back what you don't use.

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
