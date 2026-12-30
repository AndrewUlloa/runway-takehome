---
title: Trellis 2
summary: Turns one image into a textured 3D object.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Send a request and get the object
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `trellis_2`
Price: From $0.25 an object
Made by: Microsoft
```

::playground

## What it does

- [Images to 3D](/guides/3d).

Detail is `resolution`, which is 1024 unless you change it. The image has 4,096 pixels at most on each side.

## Input limits

| | |
| --- | --- |
| Image | One |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Resolution | `512`, `1024`, `1536` |
| Texture size | `1024`, `2048`, `4096` |
| Faces | 5,000 to 2,000,000 |
| File | GLB |

## Price

| | |
| --- | --- |
| Detail 512 | 25 credits an object, or $0.25 |
| Detail 1024 | 30 credits an object, or $0.30 |
| Detail 1536 | 35 credits an object, or $0.35 |

## Usage rules

| | |
| --- | --- |
| Provider | Microsoft. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample image-to-mesh--trellis_2

## Choose the detail

::sample trellis-mesh
