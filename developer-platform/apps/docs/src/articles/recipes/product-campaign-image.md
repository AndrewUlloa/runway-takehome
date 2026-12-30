---
title: Product Campaign Image
summary: Turn one product photo and a short brief into four campaign images.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare your photo
  - /recipes/product-ad: Make a video of the product
  - /recipes/marketing-stock-image: Make images without a product
---

```facts
Cost: $1.44
Makes: Four images
You send: One photo and a brief
Version: `2026-06`
```

::playground

## What you get

Four 1080p images in the style you describe. Your product stays the same in each, so you can pick the best one.

## Choose your inputs

```fields
image | object | required | A photo of the product to keep in every image.
prompt | string | required | The look, styling and mood, in up to 3,500 characters.
version | string | required | `2026-06` or `unsafe-latest`.
```

## Run it

::sample product-campaign-image

## Get a better result

- Use a sharp photo with a plain background.
- Name a style, the clothes or props, and a mood. "Nice and modern" gives the recipe little to work with.

## What it costs

Each image is 36 credits, and a call always makes four. That is 144 credits, or $1.44.
