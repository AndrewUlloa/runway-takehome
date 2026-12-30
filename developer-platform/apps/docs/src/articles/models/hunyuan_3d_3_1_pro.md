---
title: Hunyuan 3D 3.1 Pro
summary: 3D objects from text, or up to 8 views.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Send a request and get the object
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `hunyuan_3d_3_1_pro`
Price: From $0.38 an object
Made by: Tencent
```

::playground

## What it does

- [Text to 3D](/guides/3d).
- [Images to 3D](/guides/3d).

Light-ready materials are `enablePbr`. Include a front view. Images are 128 to 5,000 pixels on each side, and 8 MB at most.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,024 characters |
| Images | Up to 8. It needs at least one. |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Faces | 40,000 to 1,500,000 |
| File | GLB |

## Price

| | |
| --- | --- |
| Any object | 38 credits an object, or $0.38 |
| Light-ready materials | 15 more credits |
| More than one image | 15 more credits |
| Your own face count | 15 more credits |

## Usage rules

| | |
| --- | --- |
| Provider | Tencent. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-mesh--hunyuan_3d_3_1_pro

### From images

::sample image-to-mesh--hunyuan_3d_3_1_pro

## Send two views

::sample mesh-from-two-views
