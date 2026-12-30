---
title: Available AI Models
summary: Explore available AI models in Runway Dev. Learn about Gen-4.5 and models from other leading labs for video and image creation in your applications.
type: reference
updated: 2026-12-30
related:
  - /guides/choose-a-model: Start from what you want to make
  - /guides/pricing: Every price in one place
  - /model-routers: Let Runway choose for each request
---

The API supports the models below. See [pricing](/guides/pricing) for per-model costs. [Create an account](/sign-up) to start building on Runway Dev.

HDR, pipeline formats, and upscaling an existing video are covered in [Professional outputs](/guides/professional-outputs).

> [!NOTE] Prefer not to decide the right model yourself?
> Use a [Model Router](/model-routers) to automatically route each request to the best available model based on your cost, latency, or quality preferences. No additional cost.

::models

## 3D mesh generation

Trellis 2 (`trellis_2`), Tripo H3.1 (`tripo3d_h3_1`), Tripo H3.5 (`tripo3d_h3_5`), and Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) generate GLB meshes. Submit a request, then poll `GET /v1/tasks/:id` until it succeeds and download the mesh from `output`. See [3D input requirements](/assets/inputs#3d-mesh-inputs), [output handling](/assets/outputs#3d-meshes), and [pricing](/guides/pricing#3d-generation-pricing).

| Model | Text to mesh | Image to mesh |
| - | - | - |
| Trellis 2 | Not supported | One `imageUri` |
| Tripo H3.1 | `promptText`, up to 1,024 characters | 1–4 `referenceImages` |
| Tripo H3.5 | `promptText`, up to 1,024 characters | 1–4 `referenceImages` |
| Hunyuan 3D 3.1 Pro | `promptText`, up to 1,024 characters | 1–8 `referenceImages` |

Use `POST /v1/text_to_mesh` for text or `POST /v1/image_to_mesh` for images. Do not combine a text prompt with reference images.

For example, send this body to `POST /v1/image_to_mesh` for Trellis 2:

::sample trellis-mesh

Trellis 2 accepts `resolution` of 512, 1024 (default), or 1536, and `textureSize` of 1024, 2048 (default), or 4096. These control geometry and textures, not an output image's dimensions. `decimationTarget` is 5,000–2,000,000 (default 500,000), and `remesh` defaults to `true`.

For Tripo or Hunyuan, use `referenceImages` instead:

::sample mesh-from-two-views

Tripo H3.1 supports optional textures and PBR materials (both enabled by default), `standard` or `detailed` texture and geometry quality (both default to `standard`), and an optional `faceLimit` from 1,000 to 1,500,000 for standard geometry or 2,000,000 for detailed geometry. To generate geometry without textures, set both `texture` and `pbr` to `false`.

Tripo H3.5 supports the same options, with three differences. `textureQuality` also accepts `extreme`. `faceLimit` goes up to 2,000,000 for standard geometry or 5,000,000 for detailed geometry. `upscale` (default `false`) upscales the reference images, or the intermediate image generated from a text prompt, before generation. Both versions accept `autoSize`, and on image to mesh, `textureAlignment` (`original_image` or `geometry`) and `orientation` (`default` or `align_image`).

Hunyuan supports `generateType: "Normal"` (textured, the default) or `"Geometry"` (untextured). `enablePbr` defaults to `false` and requires `Normal`. `faceCount` is 40,000–1,500,000 (default 500,000).
