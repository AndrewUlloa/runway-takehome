---
title: Marketing Stock Image
summary: Describe a campaign and get up to four images for it, with your logo as a guide if you have one.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: Keep a real product in the image
  - /guides/image: Choose the model yourself
  - /guides/pricing: Compare the price of single images
---

```facts
Cost: From $0.09
Makes: 1 to 4 images
You send: A brief
Version: `2026-06`
```

::playground

## What you get

Finished images for a page, ad or post. You get four at high quality unless you ask for something else.

## Choose your inputs

```fields
prompt | string | required | Who and what to show, where the image will run, and the mood, in up to 3,500 characters.
version | string | required | `2026-06` or `unsafe-latest`.
referenceImage | object | optional | Your logo, to guide the look.
outputCount | integer | optional | 1 to 4 images. It is 4 if you leave it out.
quality | string | optional | `low`, `medium` or `high`. It is `high` if you leave it out.
```

## Run it

::sample marketing-stock-image

## Try ideas for less

Ask for one image at a lower quality until you like the brief. Then run it again at `high`.

::sample stock-image-single

## Get a better result

- Say where text will go, such as "empty space on the left".
- Name the audience and the channel, not only the subject.

## What it costs

Each call costs 8 credits, plus a price for each image.

| Quality | Each image | One image | Four images | Time for one |
| --- | --- | --- | --- | --- |
| `low` | 1 credit | $0.09 | $0.12 | About 45 seconds |
| `medium` | 5 credits | $0.13 | $0.28 | About 75 seconds |
| `high` | 20 credits | $0.28 | $0.88 | About 3 minutes |

More images take longer, because the recipe makes each one separately.
