---
title: Muse Image 2
summary: Image generation and editing with up to 10 reference images, 11 aspect ratios or automatic framing, and PNG, JPEG, or WebP output.
type: model
makes: image
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `muse_image_2`
Price: $0.01 an image
Made by: Meta
```

::playground

## Muse Image 2

Meta's Muse Image 2 (`muse_image_2`) generates images on [text to image](/api/text-to-image). `promptText` is required and accepts up to 32,000 characters. Include up to 10 `referenceImages` to edit or combine images, with optional unique `tag` values you can mention as `@tag` in the prompt.

`ratio` is required. Set it to `auto` for framing chosen from the prompt, or one of these pixel sizes:

| Aspect ratio | `ratio` |
| - | - |
| 21:9 | `2464:1056` |
| 16:9 | `2048:1152` |
| 3:2 | `1920:1280` |
| 4:3 | `1792:1344` |
| 5:4 | `1760:1408` |
| 1:1 | `1600:1600` |
| 4:5 | `1408:1760` |
| 3:4 | `1344:1792` |
| 2:3 | `1280:1920` |
| 9:16 | `1152:2048` |
| 9:21 | `1056:2464` |

`outputCount` accepts 1 to 10 images and defaults to 1. `outputFormat` accepts `png`, the default, `jpeg`, or `webp`. See [image reference requirements](/assets/inputs#muse-image-2-inputs) and [pricing](/guides/pricing#image-generation-pricing).

## Input limits

| | |
| --- | --- |
| Prompt | Up to 32,000 characters |
| Reference images | Up to 10 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| Sizes | `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` |
| Chosen for you | `auto` |
| Images for each request | 1 to 10 |
| Files | WebP, PNG, JPEG |

## Price

| | |
| --- | --- |
| Any size | 1 credit an image, or $0.01 |
| References | No extra charge |

## Usage rules

| | |
| --- | --- |
| Provider | Meta. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--muse_image_2
