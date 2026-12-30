---
title: Product Ad
summary: Turn photos of a product into a video ad of 4 to 15 seconds.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare your photos
  - /recipes/product-campaign-image: Still images of the same product
  - /recipes/product-ugc: A person presents the product
---

```facts
Cost: From $2.00
Makes: One video
You send: 1 to 10 photos
Version: `2026-07`
```

::playground

## What you get

A short video with your product as the subject. The recipe studies the photos, plans the shots and films them.

::result Placeholder still, not made with this recipe

## Choose your inputs

```fields
productImages | array | required | One to ten photos of the product. The first one matters most.
version | string | required | `2026-07`, `2026-06` or `unsafe-latest`.
styleImages | array | optional | Up to four images that show the light, colors and mood you want.
productInfo | string | optional | What the product is, in up to 2,500 characters.
userConcept | string | optional | The scene, camera and story, in up to 3,500 characters.
ratio | string | optional | 720p: `1280:720`, `720:1280`, `960:960` or `834:1112`. 1080p: `1920:1080`, `1080:1920`, `1440:1440` or `1248:1664`.
duration | integer | optional | 4 to 15 seconds. It is 10 if you leave it out.
audio | boolean | optional | Adds sound. It is off if you leave it out.
```

## Run it

::sample product-ad

## Get a better result

- Send photos of the front, back and sides, so the product looks right from every angle.
- Let the photos show the product. Use `userConcept` for the scene around it.

## What it costs

| Size | First 4 seconds | Each second after | 10 seconds |
| --- | --- | --- | --- |
| 720p | 200 credits | 36 credits | 416 credits, or $4.16 |
| 1080p | 216 credits | 40 credits | 456 credits, or $4.56 |
