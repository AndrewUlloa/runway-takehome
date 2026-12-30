---
title: Make an image
summary: Send a prompt and a size to text_to_image. Add reference images to edit or combine them.
type: guide
updated: 2026-12-30
related:
  - /guides/video: Turn the image into a clip
  - /guides/pricing: What each image costs
  - /errors/task-failures: What to do when an image fails
---

## Send a prompt

`POST /v1/text_to_image` takes a model, a prompt and a `ratio`, which is the size in pixels. This is one of the cheapest ways to start.

::sample quickstart-image

Each model has its own list of sizes. Some also accept `auto`, which lets the model pick.

::playground

## Get more detail

Some models take more settings, such as how much effort to put into a picture.

::sample text-to-image

## Use reference images

Add pictures of a person, product or style in `referenceImages`. Give each one a `tag` and use it in the prompt with an `@`. See [Make an image from references](/guides/using-the-api#make-an-image-from-references).

Not every model reads tags. GPT Image 2.6, Seedream 5.5, Krea Image 3 and MiniMax H3 Image go by the order of the pictures instead.

## Edit one part of an image

[Nano Banana 3](/models/nano_banana_3) takes a mask of the same size as your image. White areas change and black areas stay.

::sample nano-banana-mask

## Split an image into layers

A layers model separates one picture into a base and transparent PNG files. You can then move or replace each part.

::sample seedream-layers

::sample seedream-pro-layers

::sample nano-banana-layers

`output` holds the files. `layers` says what each one is and where it goes. The Seedream models charge for each image they return.

## Make a design you can edit

[Nano Banana 3](/models/nano_banana_3) can return an SVG, with real text and shapes.

::sample nano-banana-svg

[Ideogram Vector](/models/ideogram_vector) turns a picture you have into an SVG.

::sample image-to-vector

## If it fails

Read `failureCode` on the task, then look it up in [Fix a failed task](/errors/task-failures).
