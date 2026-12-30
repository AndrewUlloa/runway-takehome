---
title: Grok Imagine Image 2
summary: Makes and edits images in many shapes.
type: model
makes: image
added: 2026-08-11
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `grok_imagine_image_2`
Price: From $0.04 an image
Made by: xAI
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

Quality is `medium` unless you change it.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,500 characters |
| Reference images | Up to 3 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1248:576`, `576:1248`, `1280:576`, `576:1280`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2816:1584`, `1584:2816`, `2368:1776`, `1776:2368`, `2496:1664`, `1664:2496`, `2912:1344`, `1344:2912`, `3200:1440`, `1440:3200`, `2912:1456`, `1456:2912` |
| Chosen for you | `auto_1k`, `auto_2k` |
| Images for each request | 1 to 4 |

## Price

| | |
| --- | --- |
| Low quality | 4 credits an image, or 6 at 2K |
| Medium | 6 credits an image, or 8 at 2K |
| Each reference | 1 credit |

## Usage rules

| | |
| --- | --- |
| Provider | xAI. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--grok_imagine_image_2
