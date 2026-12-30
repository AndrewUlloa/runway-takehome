---
title: Seedream 5.0 Flash
summary: Low-cost images at 1K and 2K.
type: model
makes: image
added: 2026-10-15
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedream5_flash`
Price: $0.02 an image
Made by: ByteDance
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
| 1K | `1024:1024`, `1184:896`, `896:1184`, `1376:768`, `768:1376`, `1248:832`, `832:1248`, `1568:672` |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| Chosen for you | `auto_1k`, `auto_2k` |
| Images for each request | 1 to 4 |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| Any size | 2 credits an image, or $0.02 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--seedream5_flash
