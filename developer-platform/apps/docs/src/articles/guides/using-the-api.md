---
title: API Getting Started Guide
summary: Learn how to use Runway Dev for AI video generation. Follow our step-by-step guide to integrate models from Runway and other leading labs, including ByteDance, Kling, OpenAI and Alibaba, into your apps.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: What each task status means
  - /assets/inputs: Which files you can send, and how large
  - /api-details/sdks: Wait for a result with one method
---

Before starting, you will need to create a [Runway Dev account](/guides/setup).

## Talking to the API

You can use the [Playground](/playground) to test your code, or follow the examples below to get started.

**Generating Video**

In this example, we'll use the `seedance2_5` model to generate a video from an image using the text prompt "A timelapse on a sunny day with clouds flying by". When building this into your app, you'll want to replace the `promptImage` with a URL of an image and a `promptText` with your own text prompt.

**Node**

First, you'll want to install the Runway SDK. You can do this with npm:

```sh Terminal
npm install --save @runwayml/sdk
```

In your code, you can now import the SDK and start making requests:

::sample image-link-to-video

**Python**

First, you'll want to install the Runway SDK. You can do this with pip:

```sh Terminal
pip install runwayml
```

In your code, you can now import the SDK and start making requests:

```python Python
from runwayml import RunwayML, TaskFailedError

client = RunwayML()

# Create a new image-to-video task using the "seedance2_5" model
try:
  task = client.image_to_video.create(
    model='seedance2_5',
    # Point this at your own image file
    prompt_image='https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg',
    prompt_text='A timelapse on a sunny day with clouds flying by',
    ratio='1280:720',
    duration=5,
  ).wait_for_task_output()

  print('Task complete:', task)
except TaskFailedError as e:
  print('The video failed to generate.')
  print(e.task_details)
```

**cURL**

If you're not ready to start writing code, you can test the API with cURL.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "promptImage": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "promptText": "A timelapse on a sunny day with clouds flying by",
    "model": "seedance2_5",
    "ratio": "1280:720",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

This command will start an image-to-video task using the "seedance2_5" model. You'll see a JSON response with the task ID printed in your terminal, which you can use to fetch the task status.

### Uploading base64 encoded images as data URIs

You can also upload base64 encoded images (as a data URI) instead of pointing to an external URL. This can be useful if you're working with a local image file and want to avoid an extra network round trip to upload the image.

To do this, simply pass the base64 encoded image string as a data URI in the `promptImage` field instead of a URL. For more information about file types and size limits, see the [Inputs](/assets/inputs) page.

::sample image-file-to-video

### Text-to-video (without an input image)

Seedance 2.5 also generates video from text alone, without an input image. Send text-only requests to `POST /v1/text_to_video` (`client.textToVideo` in Node, `client.text_to_video` in Python). `POST /v1/image_to_video` requires `promptImage`.

::sample home-text-to-video

**Generating Images**

In this example, we'll use the `gen4_image` model to generate an image of the Eiffel Tower rendered in the style of the painting Starry Night. To do this, we'll pass in reference images of the Eiffel Tower and Starry Night, and use the `promptText` to specify that we want the Eiffel Tower rendered in the style of Starry Night. Reference images can be referenced in the text prompt using at-mention syntax referencing the `tag` of the reference image.

::sample image-with-references

**cURL**

If you're not ready to start writing code, you can test the API with cURL.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "promptText": "@EiffelTower painted in the style of @StarryNight",
    "model": "gen4_image",
    "ratio": "1920:1080",
    "referenceImages": [
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
        "tag": "EiffelTower"
      },
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1513px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "tag": "StarryNight"
      }
    ]
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

### Uploading base64 encoded images as data URIs {#uploading-base64-encoded-images-as-data-uris-1}

You can also upload base64 encoded images (as a data URI) instead of pointing to an external URL. This can be useful if you're working with a local image file and want to avoid an extra network round trip to upload the image.

To do this, simply pass the base64 encoded image string as a data URI in the `uri` of a `referenceImage` object instead of a URL. For more information about file types and size limits, see the [Inputs](/assets/inputs) page.

In this example, we'll use the `gen4_image` model to generate an image of a bunny facing the camera. We provide a reference image of a rabbit that we use at-mention syntax to reference in the `promptText`. We also provide an untagged reference image that the model will use to style the output image with.

::sample image-with-file-reference

## Request tags

You can set custom tags via the `X-Runway-Tags` header to attribute a request's credits to things like a team, environment, or project.

```sh Request tags
-H "X-Runway-Tags: team:growth,env:prod"
```

In the SDK, pass that header on the request options (`headers` in Node, `extra_headers` in Python). See [Request tags](/usage/request-tags) for the tag rules and for reading the labels back from credit usage.

## Additional Resources

* **[Runway Skills Repository](https://github.com/runwayml/skills)** - tools, code examples, and agent skills for Runway Dev
