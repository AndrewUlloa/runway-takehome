---
title: Nano Banana 3
summary: Image generation and editing with adjustable thinking and up to 14 references, from 1K up to 8K.
type: model
makes: image
added: 2026-12-08
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `nano_banana_3`
Price: From $0.04 an image
Made by: Google
```

::playground

## Nano Banana 3 mask edits, backgrounds and SVG designs

Nano Banana 3 (`nano_banana_3`) returns PNG images. On `POST /v1/text_to_image` it also takes:

- **`maskUri`** to edit part of one image. Send exactly one reference image and a mask the same size as it: white areas (or painted areas, on a transparent mask) are edited and black areas are kept. The mask must contain both. Leave out `ratio`: a mask edit keeps the shape of the image and renders at 1K.
- **`background`**: `transparent` returns a PNG with an alpha channel and `opaque` a solid background. Leave it out to let the model decide.
- **`outputFormat: "svg"`** for an editable design. Text and shapes come back as SVG elements and illustrated parts are embedded images, so the design can be changed in a vector editor. It makes one design per request at a 1K or 2K `ratio`, picks its own background, and can't be combined with `maskUri`.

::sample nano-banana-mask

::sample nano-banana-svg

See [pricing](/guides/pricing#image-generation-pricing).

## Input limits

| | |
| --- | --- |
| Prompt | Up to 45,000 characters |
| Reference images | Up to 14 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `832:1248`, `1248:832`, `864:1152`, `1152:864`, `895:1120`, `1120:895`, `756:1344`, `1344:756`, `1493:640`, `512:2048`, `2048:512`, `352:2816`, `2816:352` |
| 2K | `2048:2048`, `1664:2496`, `2496:1664`, `1752:2336`, `2336:1752`, `1817:2272`, `2272:1817`, `1530:2720`, `2720:1530`, `3061:1312`, `1024:4096`, `4096:1024`, `704:5632`, `5632:704` |
| 4K | `4096:4096`, `3328:4992`, `4992:3328`, `3504:4672`, `4672:3504`, `3634:4544`, `4544:3634`, `3060:5440`, `5440:3060`, `6122:2624`, `2048:8192`, `8192:2048`, `1408:11264`, `11264:1408` |
| 8K | `8192:8192`, `6656:9984`, `9984:6656`, `7008:9344`, `9344:7008`, `7268:9088`, `9088:7268`, `6120:10880`, `10880:6120`, `12244:5248`, `4096:16384`, `16384:4096`, `2816:22528`, `22528:2816` |
| Images for each request | 1 to 4 |
| Files | PNG, SVG |

## Price

| | |
| --- | --- |
| 1K | 4 credits an image, or $0.04 |
| 2K | 6 credits an image, or $0.06 |
| 4K | 12 credits an image, or $0.12 |
| 8K | 35 credits an image, or $0.35 |
| Edit with a mask | 4 credits an image, or $0.04 |
| SVG design | 24 credits a design |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--nano_banana_3
