---
title: Product UGC
summary: Make a vertical video of a person showing your product, in the style of a social post.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare photos of a person
  - /policies/usage-rules: Rules on using someone's face
  - /recipes/product-ad: A video without a presenter
---

```facts
Cost: From $1.92
Makes: One vertical video
You send: Two photos
Version: `2026-06`
```

::playground

## What you get

A handheld-style clip in which the person in your photo talks about the product. UGC stands for user-generated content.

> [!WARNING] Get permission first
> Only use a photo of someone who has agreed to appear in your ad.

## Choose your inputs

```fields
characterImage | object | required | A photo of the person. Its width divided by its height must be between 0.4 and 4.
productImage | object | required | A photo of the product, within the same limits.
version | string | required | `2026-06` or `unsafe-latest`.
productInfo | string | optional | What the product does and what to mention, in up to 2,500 characters.
userConcept | string | optional | The tone, or the whole script, in up to 3,500 characters.
duration | integer | optional | 4 to 15 seconds. It is 15 if you leave it out.
ratio | string | optional | `720:1280` or `1080:1920`.
audio | boolean | optional | Adds sound. It is on if you leave it out.
```

## Run it

::sample product-ugc

## Get a better result

- Use a well-lit photo with the whole face in view.
- When the words matter, write the full script in `userConcept`.

## What it costs

| Size | First 4 seconds | Each second after | 15 seconds |
| --- | --- | --- | --- |
| 720p | 192 credits | 36 credits | 588 credits, or $5.88 |
| 1080p | 208 credits | 40 credits | 648 credits, or $6.48 |
