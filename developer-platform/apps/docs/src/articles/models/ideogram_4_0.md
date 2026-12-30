---
title: Ideogram 4.0
summary: Images with clear lettering at 2K.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `ideogram_4_0`
Price: From $0.04 an image
Made by: Ideogram
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

Quality is `medium` unless you change it.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Reference images | One |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072` |
| Images for each request | 1 to 4 |

## Price

| | |
| --- | --- |
| Low quality | 4 credits an image, or $0.04 |
| Medium | 7 credits an image, or $0.07 |
| High | 11 credits an image, or $0.11 |

## Usage rules

| | |
| --- | --- |
| Provider | Ideogram. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--ideogram_4_0
