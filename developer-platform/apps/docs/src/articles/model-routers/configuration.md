---
title: Configure a router
summary: Give the router an ID, choose its models, pick one goal and set the most a generation can cost.
type: guide
updated: 2026-12-30
related:
  - /model-routers/generating: Use the router
  - /guides/pricing: What each model costs
  - /usage/organizations-and-roles: Who can build routers
---

## Create it

1. In the developer portal, open **Model Routers** and choose **New config**.
2. Enter a config ID, such as `preview-fast`. Your code uses it, and you can't change it later.
3. Enter a name for people to read. A description is optional.
4. Save it. The settings below all have a default, so you can change them later.

## Choose the models

A new router can use every model, including ones that come out later.

| Compare | Allow list | Deny list |
| --- | --- | --- |
| What can run | Only the models on the list | Everything except the models on the list |
| New models | Stay out until you add them | Join by themselves |
| Good for | A fixed set that you have tested | Keeping out one or two models |

One list can hold video, image and audio models. The router only looks at the kind you asked for.

## Pick one goal

| | |
| --- | --- |
| Cost | The cheapest model that fits |
| Latency | The fastest model that fits |
| Quality | The best model that fits |

## Set a price limit

Set the most credits one generation can use. Video, images and audio each have their own limit, and an empty one means no limit.

A model that would go over is left out before the router picks. If none is left, the request fails with [no eligible model](/model-routers/generating#no-eligible-model), and nothing is charged.

> [!NOTE] A limit isn't a goal
> The limit is a firm stop. The Cost goal only decides which model wins among those under it.

## Change or delete it

- **An edit** applies to requests you send afterward. Requests already sent keep the old settings.
- **Deleting** is permanent, and every app that sends the ID starts to fail at once. If you aren't sure who uses a router, stop using it first and delete it later.

You can also manage routers from code, with `/v1/routers`.
