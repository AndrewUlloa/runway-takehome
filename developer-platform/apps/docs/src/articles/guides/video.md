---
title: Animate an image
summary: Send a still and describe the movement. You get a clip of a few seconds back.
type: guide
updated: 2026-12-30
related:
  - /guides/choose-a-model: Compare length, price and inputs
  - /assets/inputs: Image formats and sizes that work
  - /errors/task-failures: What to do when a clip fails
---

## What you need

- A key in `RUNWAYML_API_SECRET`. If you don't have one, [create your account](/guides/setup).
- A JPEG, PNG or WebP image, at a public HTTPS address or as a [file you upload](/assets/uploads).

## Provide the image

The image becomes the first frame. Pick one that is already close to the shape of your video, because the API crops from the center when the shapes differ. Avoid logos, watermarks and text over the picture.

## Send the request

Describe what moves, not what the picture shows. This sample uses a small, fast model.

::sample quickstart-video

::sample image-to-video

::playground

## Get the clip

The API answers with a task ID. When the [task](/guides/task-lifecycle) succeeds, its `output` holds a link to the video.

::result

> [!INFO] Output links expire
> Links stop working after 24 to 48 hours. [Save the file](/assets/outputs) to your own storage.

## Guide the video with references

Some models take images, clips and sound as references. You name each one in the prompt with an `@`, such as `@hero` or `@Video1`. This request uses [PixVerse V7](/models/pixverse_v7).

::sample reference-everything

## Write several shots in one prompt

List each shot with its times, and say what stays the same. This request uses [Kling 4.0](/models/kling_4).

::sample multi-shot-prompt

## Try it cheaply first

[Seedance 2.5](/models/seedance2_5) and [Kling 4.5](/models/kling_4_5) can make a small draft for less. When you like one, finish it at 1080p with the ID of its task.

::sample seedance-draft

::sample seedance-finish-draft

You pay for both the draft and the finished video. Finish a Seedance draft within 7 days, or a Kling draft within 14 days.

## Edit a video you have

[Aleph 2.0](/models/aleph2) changes a clip from a prompt. It keeps the length and the size of the original, up to 1080p. The clip can be 2 to 30 seconds long, at 30 frames per second or fewer.

::sample video-to-video

[Seedance 2.5](/models/seedance2_5) can edit a clip too, or carry it on from its last frame. Set `mode` to `edit` or `extend`.

::sample seedance-edit

## Move a character with your own acting

[Act-Two](/models/act_two) copies the movement from a video of a person onto your character.

::sample character-performance

## If it fails

Read `failureCode` on the task. `ASSET.INVALID` means that the image doesn't suit the model. A code that starts with `SAFETY` means that the prompt or image was blocked. See [Fix a failed task](/errors/task-failures) for the rest.

In the terminal, the command prints this after `Code:`.

If no task starts and you get a `402`, your organization is out of credits. [Add credits](/console/billing), then send it again. This status is [proposed](/errors/errors#when-credits-run-out).
