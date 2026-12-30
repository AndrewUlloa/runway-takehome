---
title: FIBO Edit 1.5
summary: Edits up to 4 images. Trained only on licensed work.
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
Model ID: `bria_fibo_edit_1_5`
Price: $0.05 an image
Made by: Bria
```

::playground

## What it does

- [Edits images](/guides/image) from an instruction.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 10,000 characters |
| Reference images | Up to 4 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| Chosen for you | `auto` |
| Files | PNG, JPEG |

## Price

| | |
| --- | --- |
| Any size | 5 credits an image, or $0.05 |

## Usage rules

| | |
| --- | --- |
| Provider | Bria. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--bria_fibo_edit_1_5
