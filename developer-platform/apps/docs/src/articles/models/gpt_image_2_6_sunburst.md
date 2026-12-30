---
title: GPT Image 2.6 Sunburst
summary: Images up to 4K, with GIF and SVG too.
type: model
makes: image
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gpt_image_2_6_sunburst`
Price: From $0.02 an image
Made by: OpenAI
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.
- A clear background, with `background` set to `transparent`.
- A moving GIF of 2 to 16 frames, or an SVG.

Square images cost the most and wide ones the least. GIF and SVG don't take reference images. How hard the model thinks doesn't change the price.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 32,000 characters |
| Reference images | Up to 16 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `2048:880`, `1920:1088`, `1920:1280`, `1920:1440`, `1920:1536`, `1920:1920`, `1536:1920`, `1440:1920`, `1280:1920`, `1088:1920` |
| 2K | `2912:1248`, `2560:1440`, `2560:1712`, `2560:1920`, `2560:2048`, `2560:2560`, `2048:2560`, `1920:2560`, `1712:2560`, `1440:2560` |
| 4K | `3840:1648`, `3840:2160`, `3504:2336`, `3264:2448`, `3200:2560`, `2880:2880`, `2560:3200`, `2448:3264`, `2336:3504`, `2160:3840` |
| Chosen for you | `auto` |
| Images for each request | 1 to 10 |
| Files | PNG, JPEG, WebP, GIF, SVG |

## Price

| | |
| --- | --- |
| Low quality | 2 to 9 credits an image |
| Medium | 3 to 16 credits an image |
| High | 4 to 19 credits an image |
| Each reference | 1 credit |
| GIF | 2 to 12 credits, by quality and frames |
| SVG | 50 more credits |

## Usage rules

| | |
| --- | --- |
| Provider | OpenAI. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | OpenAI sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--gpt_image_2_6_sunburst
