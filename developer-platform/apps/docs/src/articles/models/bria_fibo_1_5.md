---
title: FIBO 1.5
summary: Images from a model trained only on licensed work.
type: model
makes: image
added: 2026-10-08
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `bria_fibo_1_5`
Price: From $0.05 an image
Made by: Bria
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 10,000 characters |
| Reference images | One |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| 1.5K | `1536:2048`, `2048:1536`, `1536:1920`, `1920:1536`, `1152:2048`, `2048:1152` |
| 2K | `2048:2048`, `1536:2304`, `2304:1536` |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| 1 megapixel | 5 credits an image, or $0.05 |
| 4 megapixels | 10 credits an image, or $0.10 |

## Usage rules

| | |
| --- | --- |
| Provider | Bria. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--bria_fibo_1_5
