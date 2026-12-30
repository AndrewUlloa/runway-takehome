---
title: API Output Formats
summary: Understand Runway Dev output formats and responses. Learn how to handle generated videos, images and metadata from AI generation requests.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Know when a task is finished
  - /guides/professional-outputs: Get ProRes, image sequences and HDR
---

After a task succeeds, the `GET /v1/tasks/:id` endpoint will return a response like this:

::sample finished-task

The `output` member will contain one or more URLs that link to the result of your generation.

It's important to note that these URLs are ephemeral: they will expire within 24-48 hours of accessing the API. We expect you to download the data at this endpoint and save it to your own storage. Since these URLs will expire, do not expose them directly in your product.

## HappyWan Prime 4K video

[HappyWan Prime 4K](/models/happywan_prime#happywan-prime-4k-output) returns the original 10-bit HEVC (H.265) MP4 for both SDR and HDR. Download the file from `output` to preserve its color metadata. No conversion task is needed. There is no MOV option at 4K.

Bit depth alone does not identify HDR. Check the file's color metadata and use an HEVC-compatible player and HDR display to review HDR output. A browser preview may not reproduce the full range. With `auto_4k`, read the dimensions from the returned file rather than assuming `3840:2160`.

## 3D meshes

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`), and Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) return one GLB mesh in the successful task's `output` array. Download the GLB to your own storage using the same expiration guidance above.

Trellis generates textured meshes. Tripo and Hunyuan can generate textured meshes or geometry without textures, depending on the request settings. These endpoints do not offer OBJ, FBX, or an `outputFormat` selector. See [3D mesh generation](/guides/models#3d-mesh-generation).
