---
title: Muse Image
summary: Low-cost images from text or references.
type: model
makes: image
added: 2026-08-26
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `muse_image`
Price: $0.01 an image
Made by: Meta
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Reference images | Up to 10 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `2352:1008`, `2016:1152`, `1920:1280`, `1792:1344`, `1600:1600`, `1344:1792`, `1280:1920`, `1152:2016` |
| Chosen for you | `auto` |
| Images for each request | 1 to 10 |
| Files | WebP, PNG, JPEG |

## Price

| | |
| --- | --- |
| Any size | 1 credit an image, or $0.01 |

## Usage rules

| | |
| --- | --- |
| Provider | Meta. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--muse_image
