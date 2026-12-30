---
title: Multi-Shot Video
summary: Make one video that cuts between shots, from a story or from your own shot list.
type: recipe
updated: 2026-12-30
related:
  - /guides/video: Make a video with one shot
  - /recipes/product-ad: Make an ad from product photos
  - /workflows: Build longer pipelines
---

```facts
Cost: $0.13 or $0.17 a second
Makes: One video
You send: A story or a shot list
Version: `2026-06`
```

::playground

## What you get

A video of 5, 10 or 15 seconds with several shots. `mode` decides who plans them.

| | |
| --- | --- |
| `auto` | You write the story. The recipe splits it into shots. |
| `custom` | You write three to five shots. The recipe refines each one and keeps your order. |

## Choose your inputs

```fields
mode | string | required | `auto` or `custom`.
version | string | required | `2026-06` or `unsafe-latest`.
prompt | string | optional | The story, in up to 2,500 characters. `auto` needs it.
shots | array | optional | Three to five shots, which `custom` needs. Each has a `prompt` of 3 to 512 characters and a `duration`.
firstFrame | object | optional | An image to start the video with.
ratio | string | optional | 720p: `1280:720`, `720:1280` or `960:960`. 1080p: `1920:1080`, `1080:1920` or `1440:1440`. It is `1280:720` if you leave it out.
duration | integer | optional | `5`, `10` or `15` seconds. It is 10 if you leave it out.
audio | boolean | optional | Adds sound. It is on if you leave it out.
```

## Run it from a story

::sample multi-shot-video

## Run it from your own shots

The lengths of the shots must add up to `duration`.

::sample multi-shot-custom

## Get a better result

- Keep each shot to one idea.
- Describe the product or style in the same words in every shot, so they match.

## What it costs

| Size | Each second | 10 seconds |
| --- | --- | --- |
| 720p | 13 credits | 130 credits, or $1.30 |
| 1080p | 17 credits | 170 credits, or $1.70 |
