---
title: Choose a model
summary: Start from what you want to make, then compare length, sound and price.
type: guide
updated: 2026-12-30
related:
  - /guides/models: Every model, its limits and its price
  - /model-routers: Let Runway pick the model for each request
  - /guides/pricing: What each second, image or word costs
---

## Pick by the job

| You want to | Start with | Why |
| --- | --- | --- |
| Make a video from text or an image | [Gen-4.5](/models/gen4.5) | Runway's own model, from 2 to 10 seconds |
| Try ideas cheaply | [Gen-4 Turbo](/models/gen4_turbo) | $0.05 a second. It needs an image to start from. |
| Change a video you have | [Aleph 2.0](/models/aleph2) | Edits a clip from a prompt |
| Make video with sound | [Seedance 2.5](/models/seedance2_5) | Sound, references and 4K |
| Move a character with your own acting | [Act-Two](/models/act_two) | Copies a recorded performance |
| Make an image | [Gen-4 Image](/models/gen4_image) | Runway's image model, guided by reference images |
| Make speech | [Eleven v4](/models/eleven_v4) | Expressive speech that follows cues such as [laughs] |
| Make a 3D object | [Trellis 2](/models/trellis_2) | A mesh with textures from one image |

## Compare the details

Each model has its own page. Before you choose, check four things:

- **Length and size.** Allowed values change with the model. A length that works on one can fail on another.
- **Inputs.** Some models need an image. Others also take video, sound or several references.
- **Price.** Video costs by the second, and larger sizes cost more. Some models have a minimum.
- **Usage rules.** Some providers add rules of their own. See [Usage rules by model](/policies/usage-rules).

## Test before you decide

1. Try the same prompt on two or three models in the [playground](/playground). You need no key.
2. Copy the request as code and run it with a short length.
3. Check the credits it used before you raise the length or size.

> [!INFO] Would you rather not choose?
> A [Model Router](/model-routers) picks a model for each request from the ones you allow, within a price you set.
