---
title: Tripo H3.5
summary: 3D objects with finer textures, from text or up to 4 views.
type: model
makes: 3d
added: 2026-12-21
updated: 2026-12-30
related:
  - /guides/3d: Send a request and get the object
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `tripo3d_h3_5`
Price: From $0.30 an object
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
| Faces | 1,000 to 5,000,000 |
| File | GLB |

## Price

| | |
| --- | --- |
| Without textures | 30 credits an object, or $0.30 |
| Standard textures | 40 credits an object, or $0.40 |
| Detailed textures | 50 credits an object, or $0.50 |
| Extreme textures | 60 credits an object, or $0.60 |
| Detailed shape | 15 more credits |

## Usage rules

| | |
| --- | --- |
| Provider | Tripo. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### From text

::sample text-to-mesh--tripo3d_h3_5

### From images

::sample image-to-mesh--tripo3d_h3_5
