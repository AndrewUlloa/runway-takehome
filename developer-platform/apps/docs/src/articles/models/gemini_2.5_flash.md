---
title: Nano Banana
summary: Makes and edits images at one price.
type: model
makes: image
added: 2025-09-23
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gemini_2.5_flash`
Price: $0.05 an image
Made by: Google
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 45,000 characters |
| Reference images | Up to 3 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1344:768`, `768:1344`, `1024:1024`, `1184:864`, `864:1184`, `1536:672`, `832:1248`, `1248:832`, `896:1152`, `1152:896` |

## Price

| | |
| --- | --- |
| Any size | 5 credits an image, or $0.05 |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--gemini_2.5_flash
