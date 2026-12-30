---
title: Seedream 5.0 Lite
summary: Images from text or up to 14 references.
type: model
makes: image
added: 2026-07-10
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seedream5_lite`
Price: $0.04 an image
Made by: ByteDance
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Reference images | Up to 14 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| 4K | `3072:3072`, `3456:2592`, `2592:3456`, `4096:2304`, `2304:4096`, `3744:2496`, `2496:3744`, `4704:2016` |
| Images for each request | 1 to 4 |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| Any size | 4 credits an image, or $0.04 |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--seedream5_lite
