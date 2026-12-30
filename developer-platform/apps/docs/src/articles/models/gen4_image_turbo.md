---
title: Gen-4 Image Turbo
summary: Runway's quickest image model. It needs a reference image.
type: model
makes: image
added: 2025-08-19
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `gen4_image_turbo`
Price: $0.02 an image
Made by: Runway
```

::playground

## What it does

- [Images](/guides/image) that follow the references you send.

Give an image a `tag`, then write `@tag` in the prompt.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,000 characters |
| Reference images | Up to 3. It needs at least one. |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1080:1080`, `1168:880`, `1360:768`, `1440:1080`, `1080:1440`, `1808:768`, `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1680:720` |
| 1.5K | `1920:1080`, `1080:1920`, `2112:912` |

## Price

| | |
| --- | --- |
| Any size | 2 credits an image, or $0.02 |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--gen4_image_turbo
