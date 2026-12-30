---
title: Tripo H3.1
summary: 3D objects from text, or up to 4 views.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Send a request and get the object
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `tripo3d_h3_1`
Price: From $0.10 an object
Made by: Tripo
```

::playground

## What it does

- [Text to 3D](/guides/3d).
- [Images to 3D](/guides/3d).

Textures are on unless you set both `texture` and `pbr` to `false`. With several images, name each view in `type`.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 1,024 characters |
| Images | Up to 4. It needs at least one. |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Faces | 1,000 to 2,000,000 |
| File | GLB |

## Price

| | |
| --- | --- |
| From text | 10 credits an object, or $0.10 |
| From images | 20 credits an object, or $0.20 |
| Textures | 10 more credits, or 20 for detailed ones |
| Detailed shape | 20 more credits |

## Usage rules

| | |
| --- | --- |
| Provider | Tripo. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-mesh--tripo3d_h3_1

### From images

::sample image-to-mesh--tripo3d_h3_1
