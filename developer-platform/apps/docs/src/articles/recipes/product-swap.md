---
title: Product Swap
summary: Replace the product in a video and keep its camera moves, light and scene.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Choose a video that swaps well
  - /recipes/product-ad: Start from photos instead of a video
  - /assets/inputs: File types and sizes
---

```facts
Cost: From $2.12
Makes: One video
You send: A video and photos
Version: `2026-06`
```

::playground

## What you get

The same video with your product in it. One good ad can then serve a whole catalog.

## Choose your inputs

```fields
referenceVideo | object | required | The video to change, from 1.8 to 15 seconds long.
originalProductImage | object | required | A photo of the product that is in the video now.
newProductImages | array | required | One to ten photos of the new product. Mark each `view` as `front`, `side` or `back`. Leave `view` out for a single sheet with every angle.
version | string | required | `2026-06` or `unsafe-latest`.
duration | integer | optional | 4 to 15 seconds. It is 10 if you leave it out.
resolution | string | optional | `720p` or `1080p`. It is `720p` if you leave it out.
audio | boolean | optional | Adds sound. It is on if you leave it out.
```

## Run it

::sample product-swap

## Get a better result

- Swap like for like. One water bottle can replace another, but a hairbrush can't replace a bottle that someone drinks from.
- Send every side of the new product that the video shows.
- Choose a video where the product stays in clear view.

## What it costs

| Size | First 4 seconds | Each second after | 10 seconds |
| --- | --- | --- | --- |
| 720p | 212 credits | 36 credits | 428 credits, or $4.28 |
| 1080p | 228 credits | 40 credits | 468 credits, or $4.68 |
