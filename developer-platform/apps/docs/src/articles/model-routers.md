---
title: Model Routers
summary: Set your rules once, then let Runway pick the model for each request.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Every model a router can pick
  - /guides/choose-a-model: Pick one yourself
  - /recipes: Get a finished ad from one call
---

## What a router does

A router is a set of saved rules with an ID. You send the ID in place of a model name. For each request, the router:

1. Leaves out the models you don't allow, the ones that can't do what you asked, and the ones over your price limit.
2. Picks from the rest, for the lowest cost, shortest wait or best quality.
3. Runs the request, then tells you which model it used and what it cost.

One router works for video, images and audio. It adds no charge of its own.

## When to use one

| Use a router when | Use a model when |
| --- | --- |
| Price, speed or quality matters more than which model runs | Every result must come from the same model |
| You want new models without changing your code | You need a setting that only one model has |
| No request may cost more than a set amount | You have tested one model and it suits you |

Many apps have two: one that favors speed for previews, and one that favors quality for the final file.

## Get started

```cards
[Configure a router](/model-routers/configuration): Choose the models, the goal and a price limit.
[Generate with a router](/model-routers/generating): Send a request and see which model it picked.
```
