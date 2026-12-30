---
title: Use the API
summary: Every generation follows the same three steps. Send a request, wait for the task, then download the file.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: What each task status means
  - /assets/inputs: Which files you can send, and how large
  - /api-details/sdks: Wait for a result with one method
---

## How a request works

You send a model name and its inputs. The API answers with a task ID, not a file. You read the task until it ends, then download what it made.

```states
# You send
POST: A model and its inputs
# Runway works
Task ID: Read it every five seconds
# You download
output: Links that last 24 to 48 hours
```

Three things go with every HTTP request. The SDKs add them for you. [Authentication](/guides/authentication) covers the key.

| | |
| --- | --- |
| Address | `https://api.dev.runwayml.com/v1` |
| `Authorization` | `Bearer` and your key, from `RUNWAYML_API_SECRET` |
| `X-Runway-Version` | `2024-11-06` |

## Turn an image into a video

Send a link to the image in `promptImage` and describe the movement in `promptText`. This sample uses Seedance 2.5.

::sample image-link-to-video

## Send a file instead of a link

For an image on your own disk, send the file itself as a data URI. It can be up to 5 MB once encoded. For anything larger, [upload it first](/assets/uploads).

::sample image-file-to-video

## Start from text alone

Without an image, use `POST /v1/text_to_video`. Leave out `promptImage`, which only `POST /v1/image_to_video` accepts and which it requires.

::sample home-text-to-video

## Make an image from references

Give each reference image a `tag`, then name it in the prompt with an `@`. Here one image is the subject and the other sets the style.

::sample image-with-references

A reference can also be a file. An image without a tag still guides the style of the result.

::sample image-with-file-reference

## Say what a request was for

Add an `X-Runway-Tags` header, such as `team:growth,env:prod`, to split your credit use by team or environment later. See [Request tags](/usage/request-tags).
