---
title: Recipes
summary: One call for a finished ad, product image or multi-shot video. Runway has already done the steps in between.
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare photos and videos that work well
  - /guides/pricing#recipes: What each recipe costs
  - /workflows: Build your own steps instead
---

## Choose a recipe

```cards
[Product Ad](/recipes/product-ad): Photos of a product become a short video ad.
[Product Swap](/recipes/product-swap): Put a new product into a video you already have.
[Product UGC](/recipes/product-ugc): A person presents your product, as in a social post.
[Product Campaign Image](/recipes/product-campaign-image): One product photo becomes four campaign images.
[Multi-Shot Video](/recipes/multi-shot-video): One story, cut into several shots.
[Marketing Stock Image](/recipes/marketing-stock-image): A brief becomes images for a campaign.
[Ad Localization](/recipes/ad-localization): The same ad, with its text in another language.
```

## How a recipe works

You send photos or a prompt. Runway chooses the models, writes their prompts and joins the results. You get [one task](/guides/task-lifecycle), like any other generation, and you collect the output the same way.

## Is a recipe the right choice?

| You want | Use |
| --- | --- |
| A result that one of these recipes makes | A recipe |
| Control over the model and every setting | A [model](/guides/models) |
| Steps of your own, in one call | A [workflow](/workflows) |
| One generation, with the model chosen for you | A [Model Router](/model-routers) |

## Pick a version

Every request names a `version`. A date, such as `2026-06`, keeps the recipe the same until you change it. `unsafe-latest` moves to each new version by itself, so results can change without warning. Use a date in production.
