---
title: Seedream 5.5
summary: Makes and edits images, with clear backgrounds.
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
Model ID: `seedream5.5`
Price: From $0.02 an image
Made by: ByteDance
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.
- A clear background, with `background` set to `transparent`. It needs PNG.

In the prompt, call references Figure 1, Figure 2 and so on. The API lists 4K sizes too, but no price for them is published.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 4,000 characters |
| Reference images | Up to 10 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:864`, `864:1152`, `1424:800`, `800:1424`, `1248:832`, `832:1248`, `1568:672` |
| 1.5K | `1536:1536`, `1792:1344`, `1344:1792`, `2048:1152`, `1152:2048`, `1872:1248`, `1248:1872`, `2352:1008` |
| 2K | `2048:2048`, `2368:1776`, `1776:2368`, `2816:1584`, `1584:2816`, `2496:1664`, `1664:2496`, `3136:1344`, `3264:2448`, `2448:3264`, `3504:2336`, `2336:3504`, `4368:1872` |
| 4K | `2880:2880`, `3840:2160`, `2160:3840` |
| Chosen for you | `auto_1k`, `auto_1.5k`, `auto_2k`, `auto_4k` |
| Images for each request | 1 to 4 |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| 1K and 1.5K | 2 credits an image, or $0.02 |
| 2K | 4 credits an image, or $0.04 |
| Each reference | 0.8 credits for each image you make |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--seedream5.5
