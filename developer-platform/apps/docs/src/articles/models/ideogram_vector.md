---
title: Ideogram Vector
summary: SVG drawings from text, or from an image.
type: model
makes: image
added: 2026-10-28
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `ideogram_vector`
Price: From $0.11 an SVG
Made by: Ideogram
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.
- Turns an image into an SVG.

Each request makes one SVG.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 9,500 characters |
| Reference images | Up to 5 |
| Image | One |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Chosen for you | `auto` |

## Price

| | |
| --- | --- |
| Low quality | 14 credits |
| Medium | 17 credits |
| High | 22 credits, or 35 with references |
| From an image | 11 credits |

## Usage rules

| | |
| --- | --- |
| Provider | Ideogram. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### With a prompt

::sample text-to-image--ideogram_vector

### From an image

::sample image-to-vector
