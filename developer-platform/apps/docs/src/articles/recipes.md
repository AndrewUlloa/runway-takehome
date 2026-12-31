---
title: Recipes
summary: Recipes are Runway-built endpoints with our prompting and workflow expertise packaged in — polished results like product ads and product swaps, without building or maintaining the workflow yourself. At scale.
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare photos and videos that work well
  - /guides/pricing#recipe-pricing: What each recipe costs
  - /workflows: Build your own steps instead
---

Recipes are Runway-built endpoints with our prompting and workflow expertise packaged in. You get polished results without building or maintaining the workflow yourself.

Create product ads from a single image, swap a product into an existing video, generate on-brand campaign imagery, and more. Send a few reference inputs and a Recipe returns a finished, production-ready asset — at scale.

## When to use a Recipe

Use a **Recipe** when you want a polished result for a known use case and prefer a single call over building and maintaining the workflow yourself. Recipes package Runway's prompting and workflow expertise — model selection, prompt engineering, and post-processing — into one endpoint, so you can generate consistent assets at scale.

Use a **base model** (see [Models](/guides/models)) when you need full control over each generation call, or your use case isn't covered by an existing Recipe.

Use a **[Workflow](/workflows)** when you want to build your own multi-step pipeline in the Runway app and call it as one endpoint.

## What you can build

| | |
| --- | --- |
| Product advertising | Turn a single product photo into polished product shot videos and ad-style campaign images, ready for paid and organic channels. |
| Brand-consistent imagery | Generate on-brand stock images and campaign visuals from a handful of style reference photos — no studio shoot required. |
| Social and UGC content | Produce UGC-style promo videos featuring an influencer reference and your product, at the scale and pace social channels demand. |
| Multi-shot storytelling | Generate multi-shot videos that cut between scenes for richer product narratives and brand spots. |

## Available Recipes

- [Product Ad](/recipes/product-ad): Generate product shot videos from reference images.
- [Product Swap](/recipes/product-swap): Swap the product in a reference video for the one in a reference image.
- [Product UGC](/recipes/product-ugc): Generate UGC-style promo videos from an influencer reference and a product reference.
- [Multi-Shot Video](/recipes/multi-shot-video): Generate multi-shot videos that cut between scenes.
- [Ad Localization](/recipes/ad-localization): Localize an ad image for a target language while preserving visual creative.
- [Marketing Stock Image](/recipes/marketing-stock-image): Generate on-brand stock images from style reference photos.
- [Product Campaign Image](/recipes/product-campaign-image): Generate product ad-style campaign images.

## Get started

- [Using the API](/guides/using-the-api): How tasks work across the API — submit a request, poll for status, and retrieve your output. Recipes follow the same workflow.
- [Reference media guidelines](/recipes/reference-media): Prepare reference images and videos that produce the best results.
- [API Reference](/api): Browse every Recipe endpoint in the interactive API explorer.
