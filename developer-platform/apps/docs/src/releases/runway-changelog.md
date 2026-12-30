Runway's changelog, word for word, as published on December 30, 2026 at https://docs.dev.runwayml.com/changelog/. The text belongs to Runway. runway.ts reads it.

## Muse Video 2 reference videos and audio

Dec 21, 2026 · Models

Muse Video 2 (`muse_video_2`) now accepts `referenceVideos` and `referenceAudio` on [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), alongside image `references`. Add up to 5 reference videos, each at least 4 seconds long and at most 30 seconds combined. Videos are resized and cropped to the output ratio. Add up to 5 MP3 or WAV audio clips. Mention them in `promptText` as `@Video1`, `@Video2`, `@Audio1`, and `@Audio2`.

Output remains 4 to 30 seconds at 720p with generated audio, billed at 8 credits per output second with no additional reference charges. See [reference fields and limits](/guides/models#muse-video-2-references).

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Pricing](/guides/pricing#price-muse_video_2)

## Tripo H3.5 on Runway Dev

Dec 21, 2026 · Models

Tripo H3.5 (`tripo3d_h3_5`) is now available on Runway Dev. Generate a 3D mesh as a GLB file from a text description of up to 1,024 characters on `POST /v1/text_to_mesh`, or from one to four views of the same object on `POST /v1/image_to_mesh`. Set `textureQuality` to `standard` (the default), `detailed`, or `extreme`, and `geometryQuality` to `standard` or `detailed`. Set `faceLimit` from 1,000 up to 2,000,000 faces with standard geometry or 5,000,000 with detailed geometry, and turn on `autoSize` or `upscale` as needed. On image to mesh, `textureAlignment` (`original_image` or `geometry`) and `orientation` (`default` or `align_image`) control how the mesh follows the reference images. A mesh costs 40 credits ($0.40) by default with standard textures, 30 without textures, 50 with detailed textures, or 60 with extreme textures; detailed geometry adds 15 credits, for up to 75 credits ($0.75). See [the model guide](/guides/models#3d-mesh-generation), [pricing](/guides/pricing#3d-generation-pricing), and [image inputs](/assets/inputs#3d-mesh-inputs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_5) · [Pricing](/guides/pricing#price-tripo3d_h3_5)

## Seedance 2.6 on Runway Dev

Dec 18, 2026 · Models

Seedance 2.6 (`seedance2_6`) is now available on Runway Dev. ByteDance's newest Seedance model generates 4–30 seconds of video at 720p, 1080p, or 4K from text, a first frame with an optional last frame, or video, with optional generated audio. Set `ratio` to one of 22 pixel sizes, such as `1280:720` (the default), `1920:1080`, or `3840:2160`; there is no 480p output. Set `duration` to 4–30 seconds or `auto`. Prompts can be up to 15,000 characters. Reference limits: up to 30 images, 10 videos, and 10 audio clips; video-to-video reserves one video slot for `promptVideo` and supports `reference`, `extend`, and `edit` modes. Set `outputFormat: "mov"` for a `.mov` instead of the default `.mp4`. Draft mode is not supported — use `seedance2_5` for that. Billed at 32 credits per second of output at 720p, 72 at 1080p, and 117 at 4K, plus 16 (720p), 36 (1080p), or 61 (4K) credits per second of input and reference video; reference images and audio are free. Minimum 128 credits per generation. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_6) · [Pricing](/guides/pricing#price-seedance2_6)

## HappyWan Prime 4K SDR and HDR output

Dec 18, 2026 · Models

HappyWan Prime (`happywan_prime`) supports native 4K SDR and HDR on text to video, image to video, and video to video. Set `ratio` to `auto_4k` or a supported pixel size and `dynamicRange` to `sdr` (default) or `hdr`. Text and references accept UHD (`3840:2160`) and DCI (`4096:2160`); keyframes exclude both. Edits and extensions use `auto_4k`. Both ranges return a 10-bit HEVC MP4. Durations remain 2–45 seconds. Each output second costs 51 credits for SDR or 59 for HDR, plus 31 credits per second of input video. See [4K ratios and examples](/guides/models#happywan-prime-4k-output).

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Pricing](/guides/pricing#price-happywan_prime-4k-sdr)

## Krea Image 3 on Runway Dev

Dec 17, 2026 · Models

Krea Image 3 (`krea_image_3`) is now available on Runway Dev. Generate and edit 2K images from prompts up to 5,000 characters, with up to 7 reference images that you refer to by their order in the prompt (the first image, the second image, and so on). `ratio` is one of 10 pixel sizes from `3136:1344` (21:9) to `1536:2736` (9:16), or `auto`, which follows the shape of the first reference image and is `2048:2048` without one. Set `thinkingMode` to `high` to plan complex scenes and layouts in more detail (the default is `fast`), and `variant` to `jam` to favour speed over quality (the default is `berry`). `negativePromptText` is a hint of up to 1,024 characters, and `seed` makes results repeatable. Billed at 6 credits per image, whatever the ratio, thinking mode, variant, or number of references. See [image inputs](/assets/inputs#krea-image-3-inputs) and the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=krea_image_3) · [Pricing](/guides/pricing#price-krea_image_3)

## Fish Audio S2.1 Pro on Runway Dev

Dec 17, 2026 · Models

Fish Audio S2.1 Pro (`fish_s2_1_pro`) is now available on Runway Dev. Generate expressive speech from scripts up to 5,000 characters, and shape the delivery with bracketed cues like `[curious]` or `[confident]`. Pick one of seven preset voices with `voice: { "type": "fish-preset", "presetId": "<voice>" }`: `sarah` (the default), `adrian`, `selene`, `ethan`, `hannah`, `jordan`, or `laura`. Set `format` to `mp3` (the default) or `wav`. Billed at 4 credits per 1,000 characters (1 credit per 250), rounded up to a whole credit per request, with a 1 credit minimum. Use the [text to speech endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_s2_1_pro) · [Pricing](/guides/pricing#price-fish_s2_1_pro)

## Fish Audio Drama 3 on Runway Dev

Dec 17, 2026 · Models

Fish Audio Drama 3 (`fish_drama_3`) is now available on Runway Dev. Direct expressive speech line by line in scripts up to 5,000 characters, with bracketed cues like `[barely holding it together]` or `[small laugh]`, or by wrapping words in `<whisper>...</whisper>`. Pick one of seven preset voices with `voice: { "type": "preset", "presetId": "<voice>" }`: `sarah` (the default), `adrian`, `selene`, `ethan`, `hannah`, `jordan`, or `laura`. Set `outputFormat` to `mp3` (the default) or `wav`. Billed at 4 credits per 1,000 characters (1 credit per 250), rounded up to a whole credit per request, with a 1 credit minimum. Use the [text to speech endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_drama_3) · [Pricing](/guides/pricing#price-fish_drama_3)

## Muse Image 2 on Runway Dev

Dec 16, 2026 · Models

Muse Image 2 (`muse_image_2`) is now available on Runway Dev. Meta's image model generates images from text or edits and combines up to 10 reference images. Prompts accept up to 32,000 characters. Set `outputCount` to 1 to 10, default 1, and `outputFormat` to `png`, the default, `jpeg`, or `webp`.

The required `ratio` accepts `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464`, or `auto` for framing chosen from the prompt. Billed at 1 credit per image, with no additional reference-image charge. Use [text to image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) and see [input requirements](/assets/inputs#muse-image-2-inputs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image_2) · [Pricing](/guides/pricing#price-muse_image_2)

## Muse Video 2 on Runway Dev

Dec 16, 2026 · Models

Muse Video 2 (`muse_video_2`) is now available on Runway Dev. Meta's video model generates 4 to 30 seconds of 720p video with generated audio from a text prompt and up to 20 image references. Prompts accept up to 32,000 characters. `duration` defaults to 10 seconds. Set `ratio` to `1680:720`, `1280:720`, the default, `960:720`, `720:720`, `720:960`, or `720:1280`.

Billed at 8 credits per second of output. Use [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and see [Muse Video 2](/guides/models#muse-video-2-references) for the current reference fields and input limits.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Pricing](/guides/pricing#price-muse_video_2)

## ACE Music v1 on Runway Dev

Dec 16, 2026 · Models

ACE Music v1 (`ace_music_v1`) is now available on Runway Dev. Generate complete songs up to 6 minutes long from a description of up to 2,000 characters covering genre, mood, instruments, tempo, and vocal style. Pass your own `lyrics` of up to 5,000 characters, with section tags such as `[Verse]` and `[Chorus]` to shape the song, or leave them out and the model writes its own. Set `instrumental` to `true` for a track with no vocals; it cannot be combined with `lyrics`. `duration` takes whole seconds from 30 to 360; when omitted, the model picks a length that fits the prompt and lyrics. Set `format` to `mp3` (the default), `wav`, or `flac`. Billed at 12 credits per song. Use the [text to music](/api#tag/Start-generating/paths/~1v1~1text_to_music/post) endpoint to get started. For prompt-only requests, you can also route with `input.type: "music"` on the [audio Model Router](/model-routers/generating#generate-audio); call the text to music endpoint directly to pass `lyrics`, `instrumental`, or `format`.

[Try in Playground](https://dev.runway.com/endpoints/text_to_music?modelId=ace_music_v1) · [Pricing](/guides/pricing#price-ace_music_v1)

## Mirelo SFX 2.1 on Runway Dev

Dec 15, 2026 · Models

Mirelo SFX 2.1 (`mirelo_sfx_2_1`) is now available on Runway Dev. Mirelo's newest sound effects model generates fast, high-quality stereo sound from a description of up to 2,000 characters, or sound synchronized to a video up to 600 seconds long with the video to audio endpoint, which returns audio only. `duration` is required: 0.1–600 seconds from text, or 1–600 seconds from a video and no longer than the video. Request up to 4 variants with `numVariants`, list sounds to avoid in `negativePrompt`, set `format` to `mp3` (the default) or `wav`, and set `seed` for reproducible results. From a video, `promptText` is optional and `preserveSpeech` keeps the video's dialogue. Billed at 2 credits per second of audio per variant, rounded up to the next credit, with a 1 credit minimum. Use the [sound effect](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) or [video to audio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_1) · [Pricing](/guides/pricing#price-mirelo_sfx_2_1)

## PixVerse V7 on Runway Dev

Dec 15, 2026 · Models

PixVerse V7 (`pixverse_v7`) is now available on Runway Dev. Generate 3 to 60 seconds of video at `480p`, `720p` (default), `1080p`, or `2k` with toggleable native audio (`audio` defaults to `true`, at no extra charge). Use [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) from a prompt alone or with up to 30 image, 5 video, and 5 audio references; [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) from a first frame; or [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) with a primary MP4 or MOV clip plus up to 4 additional reference videos, 30 images, and 5 audio clips. Address references in `promptText` with `@Image1`, `@<tag>`, `@Video1`, and `@Audio1`. Billed at 3.552 credits per second at 480p, 7.104 at 720p, 14.208 at 1080p, and 26.64 at 2k for output seconds and reference video seconds combined, rounded up to a whole credit; image and audio references add no charge. See [PixVerse V7 references and endpoints](/guides/models#pixverse-v7-references-and-endpoints).

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7) · [Pricing](/guides/pricing#price-pixverse_v7) · [Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7)

## Kling 4.5 on Runway Dev

Dec 14, 2026 · Models

Kling 4.5 (`kling_4_5`) is now available on Runway Dev. Generate 3 to 45 seconds of 1080p video (or `duration: "auto"` to recognize duration from the prompt, defaulting to 30 seconds) with native audio from text or from first and last frames. Prompts accept up to 52,000 English or 22,000 non-English characters (mixed prompts share the limit). Text to video accepts 12 pixel `ratio` values across 480p and 1080p (default `1920:1080`), plus `auto_480p` and `auto_1080p` for prompt-driven framing. Image to video accepts `auto_1080p` (default) or `auto_480p` and keeps the input frame aspect ratio. Set `draft: true` or a 480p ratio for a preview. Enhance it to 1080p within 14 days via `draftTaskId` on text to video. Billed at 6.6 credits per second at 480p (draft) and 24.6 credits per second at 1080p (direct or enhanced), rounded up to the next credit. See [Kling 4.5 draft mode](/guides/models#kling-45-draft-mode) and use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_5) · [Pricing](/guides/pricing#price-kling_4_5)

## Nano Banana 3 mask edits, backgrounds, and SVG designs

Dec 11, 2026 · Models

Nano Banana 3 (`nano_banana_3`) now returns PNG images, and takes `maskUri` to edit part of one reference image, `background` (`transparent` or `opaque`), and `outputFormat: "svg"` for an editable design with text and shapes as SVG elements. Mask edits render at 1K and are billed at the 1K price; SVG designs are 1K or 2K and billed at 24 credits each. See [mask edits, backgrounds and SVG designs](/guides/models#nano-banana-3-mask-edits-backgrounds-and-svg-designs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Pricing](/guides/pricing#price-nano_banana_3)

## Nano Banana 3 Layers on Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 Layers (`nano_banana_3_layers`) is now available on Runway Dev. Google's layer model splits one source image into editable transparent PNG layers, with an optional prompt describing which elements to separate. The completed task's `layers` field gives each layer's position on the source image. Billed at 24 credits per decomposition, however many layers it returns. See [layer outputs](/guides/models#nano-banana-3-layers) and use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

## Nano Banana 3 Upscale on Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 Upscale (`nano_banana_3_upscale`) is now available on Runway Dev. Google's upscaler takes one image and a `resolution` of `2k` (the default), `4k`, or `8k`, and keeps the image's aspect ratio. The image must be smaller than the size you pick: a request for a size it already meets returns a 400. Billed at 6 credits per 2K image, 12 per 4K, and 35 per 8K. Use the [image upscale endpoint](/api#tag/Start-generating/paths/~1v1~1image_upscale/post) to get started.

## Nano Banana 3 on Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 (`nano_banana_3`) is now available on Runway Dev. Google's image model generates images from a prompt of up to 45,000 characters, and edits or combines up to 14 reference images, each with an optional `tag` you can mention in the prompt. Output at 1K, 2K, 4K, or 8K: `ratio` is the exact output size in pixels, such as `1344:756` for 16:9 at 1K or `8192:8192` for a square 8K image. Nano Banana 3's sizes differ slightly from Nano Banana 2.1's. `thinkingLevel` is `minimal`, `medium` (the default), or `high`, and `outputCount` is 1 to 4. Billed at 4 credits per 1K image, 6 per 2K, 12 per 4K, and 35 per 8K, multiplied by `outputCount`. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Pricing](/guides/pricing#price-nano_banana_3)

## HappyWan on Runway Dev

Dec 7, 2026 · Models

HappyWan (`happywan`) is now available on Runway Dev. Alibaba's successor to WAN 3.0 generates 2 to 45 seconds of video with native audio from a text prompt, a start frame, or first and last keyframes. Pass up to 50 image, 10 video, and 10 audio references to keep characters and style consistent, or edit and extend an input video. Output at 480p, 720p, or 1080p. Billed at 5 credits per second at 480p, 10 at 720p, and 20 at 1080p, for each second of output and of input video. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan) · [Pricing](/guides/pricing#price-happywan)

## HappyWan Prime on Runway Dev

Dec 7, 2026 · Models

HappyWan Prime (`happywan_prime`) is now available on Runway Dev. It is an accelerated HappyWan for faster generation, with the same inputs: 2 to 45 seconds of video with native audio, keyframes, image, video, and audio references, and video edit and extend. Output at 480p, 720p, or 1080p. Billed at 6.8 credits per second of output at 480p, 14 at 720p, and 28 at 1080p, plus 4.08, 8.4, and 16.8 credits per second of input video. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Pricing](/guides/pricing#price-happywan_prime)

## API key last used

Dec 3, 2026 · Features

The API keys page in the [Developer Portal](https://dev.runway.com) has a new **Last used** column that shows when each key last made a request in the past 30 days.

## Kling 4.0 4K and HDR

Dec 1, 2026 · Models

Kling 4.0 (`kling_4`) now generates native 4K and 10-bit HDR video. For 4K, set `ratio` to `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884`, or `auto_4k`. Set `hdr` to `true` for HDR output at 1080p or 4K. 4K is billed at 54.9 credits per second without an input video and 32.9 with one. HDR adds 4.7 credits per output second at 1080p and 7.8 at 4K. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Pricing](/guides/pricing#price-kling_4)

## Credit balance in the Developer Portal top bar

Dec 1, 2026 · Features

The [Developer Portal](https://dev.runway.com) shows your project's credit balance in the top bar on every page. Select it to add credits or open Billing.

## New Developer Portal navigation

Nov 25, 2026 · Features

The [Developer Portal](https://dev.runway.com) has a sidebar in place of the top navigation bar. API keys and Usage are at the top level, Characters, Model Routers, and Workflows are under Build, and Billing, Members, Request history, and Connections are under Settings. Page URLs are unchanged.

## Hunyuan 3D 3.1 Pro on Runway Dev

Nov 23, 2026 · Models

Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) is now available on Runway Dev. Generate a 3D mesh as a GLB file from a text description on `POST /v1/text_to_mesh`, or from one to eight views of the same object on `POST /v1/image_to_mesh`. Options cover untextured geometry, PBR materials, and a face count of 40,000–1,500,000. Billed at 38–83 credits per mesh. See [the model guide](/guides/models#3d-mesh-generation), [pricing](/guides/pricing#3d-generation-pricing), and [image inputs](/assets/inputs#3d-mesh-inputs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=hunyuan_3d_3_1_pro) · [Pricing](/guides/pricing#price-hunyuan_3d_3_1_pro)

## Trellis 2 on Runway Dev

Nov 23, 2026 · Models

Trellis 2 (`trellis_2`) is now available on Runway Dev. Generate a 3D mesh as a GLB file from one image on `POST /v1/image_to_mesh`. Set `resolution` to 512, 1024 (the default), or 1536 for the geometry and `textureSize` to 1024, 2048 (the default), or 4096 for the textures. Billed at 25, 30, or 35 credits per mesh, by `resolution`. See [the model guide](/guides/models#3d-mesh-generation), [pricing](/guides/pricing#3d-generation-pricing), and [image inputs](/assets/inputs#3d-mesh-inputs).

[Try in Playground](https://dev.runway.com/endpoints/image_to_mesh?modelId=trellis_2) · [Pricing](/guides/pricing#price-trellis_2)

## Tripo H3.1 on Runway Dev

Nov 20, 2026 · Models

Tripo H3.1 (`tripo3d_h3_1`) is now available on Runway Dev. Generate a 3D mesh as a GLB file from a text description on `POST /v1/text_to_mesh`, or from one to four views of the same object on `POST /v1/image_to_mesh`. Set `textureQuality` and `geometryQuality` to `standard` or `detailed`. Billed at 10–60 credits per mesh: 20 by default from text and 30 from images. See [the model guide](/guides/models#3d-mesh-generation), [pricing](/guides/pricing#3d-generation-pricing), and [image inputs](/assets/inputs#3d-mesh-inputs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_1) · [Pricing](/guides/pricing#price-tripo3d_h3_1)

## MiniMax H3 Image on Runway Dev

Nov 20, 2026 · Models

MiniMax H3 Image (`minimax_h3_image`) is now available on Runway Dev. Generate images from prompts up to 32,000 characters, with up to 16 reference images and `outputCount` from 1–10. `ratio` is a `width:height` size across 1K, 2K, and 4K covering `1:1`, `5:4`, `4:5`, `4:3`, `3:4`, `3:2`, `2:3`, `16:9`, `9:16`, `2:1`, `1:2`, `21:9`, `9:21`, `3:1`, and `1:3`, or `auto_1k`, `auto_2k`, or `auto_4k` to let the model choose the framing. Refer to reference images in the prompt by upload order (image 1, image 2, and so on). Set `highspeed` to `true` for the faster Highspeed model. Billed at 3–18 credits per image, or 4–27 with Highspeed, depending on resolution and how many reference images you send. A text-only 1K or 2K image is 3 credits. See [pricing](/guides/pricing#minimax-h3-image), [image inputs](/assets/inputs#minimax-h3-image-inputs), and the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=minimax_h3_image) · [Pricing](/guides/pricing#price-minimax_h3_image)

## Workspace members

Nov 20, 2026 · Features

`GET /v1/organization/webapp/members` lists the members of the Runway web app workspaces your organization administers: current members, pending invites, and members who were removed. Each row has the person's role, status, and when they were added, removed, and last active. See [Take a snapshot of workspace members](/usage/workspace-reporting#take-a-snapshot-of-workspace-members) to get started.

## Request tags

Nov 18, 2026 · Features

Generation requests can now carry tags in the `X-Runway-Tags` header, and `POST /v1/organization/usage` can filter and break credit usage down by those tags. A tag is a label such as `campaign-q4` or a `key:value` pair such as `team:growth`. A Workflow run copies its tags onto every generation it starts. The same breakdown is on the [Usage page](https://dev.runway.com/usage) in the Developer Portal. See [Request tags](/usage/request-tags) and the [Organization API reference](/api#tag/Organization) to get started.

## Seedance 2.5 Flash on Runway Dev

Nov 16, 2026 · Models

Seedance 2.5 Flash (`seedance2_5_flash`) is now available on Runway Dev. A faster, lower-cost version of Seedance 2.5 for generating 4–30 seconds of video at 480p or 720p from text, a first frame with an optional last frame, or video, with optional generated audio. Prompts can be up to 15,000 characters. Reference limits: up to 10 images, 5 videos, and 5 audio clips; video-to-video reserves one video slot for `promptVideo`. Set `outputFormat: "mov"` for a `.mov` instead of the default `.mp4`. 1080p and 4K are not supported — use `seedance2_5` for those. Billed at 20 credits per second of output at 720p and 13 at 480p, plus 10 (720p) or 7 (480p) credits per second of input and reference video; reference images and audio are free. Minimum 52 credits per generation. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5_flash)

## Seedream 5.5 and Seedream 5.5 Layers on Runway Dev

Nov 12, 2026 · Models

Seedream 5.5 (`seedream5.5`) and Seedream 5.5 Layers (`seedream5.5_layers`) are now available on Runway Dev, both on the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

Seedream 5.5 generates and edits images from a prompt of up to 4,000 characters, with up to 10 reference images and `outputCount` from 1–4. `ratio` is a `width:height` size across 1K, 1.5K, and 2K covering eight aspect ratios (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), or `auto_1k`, `auto_1.5k`, or `auto_2k` to let the model choose the aspect ratio. `outputFormat` is `png` (the default) or `jpeg`, and `background` can be `transparent` (PNG only) or `opaque`. Billed at 2 credits per image at 1K or 1.5K and 4 credits at 2K, plus 0.8 credits per reference image. See [image input requirements](/assets/inputs#seedream-55-inputs).

Seedream 5.5 Layers splits one PNG or JPEG source image into a base image and editable transparent PNG layers, with an optional prompt, a resolution of `auto`, `1k`, `1.5k`, or `2k`, and `maxImages` from 2–100 (default 30) to cap the images returned. Billed per returned image at the same rates, with auto at the 2K rate: a decomposition reserves credits for `maxImages`, then settles to the images returned. See [layer outputs](/guides/models#seedream-55-layers) and [pricing](/guides/pricing#image-generation-pricing).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5.5) · [Pricing](/guides/pricing#price-seedream5.5)

## Custom voices for text to speech

Nov 11, 2026 · Models

Custom voices now work with text to speech on Eleven v4 (`eleven_v4`), Eleven v3 (`eleven_v3`), and Eleven Multilingual v2 (`eleven_multilingual_v2`). Design a voice from a text prompt or clone one from an audio sample with the Voices API. Once the voice is `READY`, pass its ID to `POST /v1/text_to_speech` as `voice: { "type": "custom", "id": "<voice-id>" }`. The voice must belong to the same API project as the request. Speech to speech still accepts preset voices only. See [Custom voices](/characters/custom-voice) and the [text to speech endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Pricing](/guides/pricing#price-eleven_v4)

## Seedance 2.5 4K

Nov 11, 2026 · Models

Seedance 2.5 (`seedance2_5`) now supports 4K output on text to video, image to video, and video to video in reference mode. Set `ratio` to a 4K pixel size such as `3840:2160` (16:9) or `2160:3840` (9:16). Billed at 110 credits per second of output, plus 57 credits per second of input and reference video, with the same 80 credit minimum. Draft previews remain 480p and enhanced drafts remain 1080p. See [pricing](/guides/pricing#video-generation-pricing), [input requirements](/assets/inputs), and the [text to video endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_video/post).

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Pricing](/guides/pricing#price-seedance2_5-4k)

## Seedream 5 Pro Layers billed per returned image

Nov 11, 2026 · Models

Seedream 5 Pro Layers (`seedream5_pro_layers`) is now billed per returned image instead of 18 credits per decomposition: 3 credits per image at 1K or 1.5K, and 5 credits per image at 2K or auto, counting the base image and each layer. A decomposition reserves credits for the most images it can return (17), then settles to the images returned. See [pricing](/guides/pricing#image-generation-pricing).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Pricing](/guides/pricing#price-seedream5_pro_layers)

## Eleven v4 Turbo on Runway Dev

Nov 10, 2026 · Models

Eleven v4 Turbo (`eleven_v4_turbo`) is now available on Runway Dev. A faster, lower-cost version of Eleven v4 for expressive speech, with audio tags like `[laughs]`, `[whispers]`, and `[pause]` in the script. Scripts can be up to 2,500 characters, using Runway preset voices or a custom voice from the Voices API. Billed at 3 credits per 1,000 characters, with a 1 credit minimum. Use the [text to speech](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4_turbo) · [Pricing](/guides/pricing#price-eleven_v4_turbo)

## Seedream 5 Pro Layers on Runway Dev

Nov 10, 2026 · Models

Seedream 5 Pro Layers (`seedream5_pro_layers`) is now available on Runway Dev. Split an image into editable layers for image-editing workflows. Send one PNG or JPEG source image to the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post), with an optional prompt and a resolution of `auto`, `1k`, `1.5k`, or `2k`. Successful tasks return a base image and editable transparent PNG layers, with layer names, stacking order, and bounds when provided. Billed at 18 credits per decomposition at any resolution; see [pricing](/guides/pricing#image-generation-pricing) and [image input requirements](/assets/inputs#seedream-layers-inputs).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Pricing](/guides/pricing#price-seedream5_pro_layers)

## Kling 4.0 Flash on Runway Dev

Nov 5, 2026 · Models

Kling 4.0 Flash (`kling_4_flash`) is now available on Runway Dev. Generate 3–20 seconds of 720p video (default 5 seconds) from text, a first frame, or image and video references, or edit a source video. Outputs include audio. Use up to 10 images including the first frame, and up to 5 videos totaling at most 20 seconds including the source video. Billed at 9.4 credits per output second without input video, or 6.3 credits per second of output plus the greater of total input-video duration and output duration, rounded up to the next credit. See [pricing](/guides/pricing#video-generation-pricing) and [input requirements](/assets/inputs). Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), or [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_flash) · [Pricing](/guides/pricing#price-kling_4_flash)

## GPT Image 2.6 Flare on Runway Dev

Nov 5, 2026 · Models

GPT Image 2.6 Flare (`gpt_image_2_6_flare`) is now available on Runway Dev. Generate PNG images from prompts up to 32,000 characters, with up to 16 reference images and `outputCount` from 1–10. Choose among 30 pixel `width:height` sizes across 1K, 2K, and 4K, or `auto`. Both `quality` and `reasoningEffort` support `low`, `medium`, and `high` (the default). Transparent backgrounds are supported. Billed at 1–19 credits per image, plus 1 credit per reference image per generated image. See [pricing](/guides/pricing#image-generation-pricing) and the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_flare) · [Pricing](/guides/pricing#price-gpt_image_2_6_flare)

## GPT Image 2.6 Sunburst on Runway Dev

Nov 5, 2026 · Models

GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`) is now available on Runway Dev. Generate PNG images from prompts up to 32,000 characters, with up to 16 reference images and `outputCount` from 1–10. Choose among 30 pixel `width:height` sizes across 1K, 2K, and 4K, or `auto`. Both `quality` and `reasoningEffort` support `low`, `medium`, and `high` (the default). Transparent backgrounds are supported. Billed at 1–19 credits per image, plus 1 credit per reference image per generated image. See [pricing](/guides/pricing#image-generation-pricing) and the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_sunburst) · [Pricing](/guides/pricing#price-gpt_image_2_6_sunburst)

## Gemini Omni 1.2 Flash on Runway Dev

Nov 5, 2026 · Models

Gemini Omni 1.2 Flash (`gemini_omni_flash_1.2`) is now available on Runway Dev. Generate 3–15 seconds of video at 360p, 720p, 1080p, or 4K, with a prompt up to 4,000 characters. Generate from text with up to 5 image references and 3 video references, animate a first frame with an optional last frame, or use video-to-video reference, extend, and edit modes. Billed at 2, 7, 10, or 21 credits per second by resolution, plus image and input-video charges; see [pricing](/guides/pricing#video-generation-pricing) and [input requirements](/assets/inputs). Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), or [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash_1.2) · [Pricing](/guides/pricing#price-gemini_omni_flash_1.2)

## Runway Dev plugin

Oct 28, 2026 · Features

The Runway Dev plugin is now available for Codex, Cursor, Grok Bot, and Claude Code. One install sets up your coding agent to build with Runway Dev. It bundles the Runway Dev MCP, which connects the agent to your account so it can check which models your project can use, with their limits and prices, set up Model Routers, manage Characters, and look into failed tasks, and seven skills that show the agent how to integrate the API with the official SDKs. The plugin does not generate media: generations run in your app through the API. See [Install the Runway Dev plugin](/guides/plugin) to get started.

## Ideogram Vector on Runway Dev

Oct 28, 2026 · Models

Ideogram Vector (`ideogram_vector`) is now available on Runway Dev. Generate one scalable SVG illustration from a prompt of up to 9,500 characters, guided by up to 5 reference images, with an optional `seed`. `quality` is `low`, `medium` (the default), or `high`, billed at 14, 17, and 22 credits per SVG, or 35 credits at `high` with reference images. To convert a source image into vector artwork, send one `imageUri` to `POST /v1/image_to_vector`, with `vectorizationMode` set to `default` (the default) or `simple` for fewer shapes; conversion is billed at 11 credits per SVG. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_vector) · [Pricing](/guides/pricing#price-ideogram_vector)

## Seedance 2.0 bitrate

Oct 27, 2026 · Models

Seedance 2.0 (`seedance2`), Seedance 2.0 Fast (`seedance2_fast`), and Seedance 2.0 Mini (`seedance2_mini`) now accept `bitrate` on text to video, image to video, and video to video. `bitrate` defaults to `standard`, which is the previous output. Set `bitrate` to `high` to keep more detail with fewer compression artifacts, at a larger file size. Both settings are billed at the same rates. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Pricing](/guides/pricing#price-seedance2)

## Eleven Music v2.5 on Runway Dev

Oct 26, 2026 · Models

Eleven Music v2.5 (`eleven_music_v2_5`) is now available on Runway Dev. Generate songs and instrumental tracks from a description of up to 4,100 characters covering genre, mood, instruments, and vocals. Durations are whole seconds from 3 to 600 (default 30); set `instrumental` to `true` for a track with no vocals. Prompts that name specific artists or songs are rejected. Billed at 196 credits per 10 minutes of requested length, rounded up to the next credit, with a 1 credit minimum. Use the [text to music](/api#tag/Start-generating/paths/~1v1~1text_to_music/post) endpoint to get started, or route with `input.type: "music"` on the [audio Model Router](/model-routers/generating#generate-audio).

[Try in Playground](https://dev.runway.com/endpoints/text_to_music?modelId=eleven_music_v2_5) · [Pricing](/guides/pricing#price-eleven_music_v2_5)

## Workflows guides

Oct 26, 2026 · Features

Workflows now have guides on Runway Dev. Build a multi-step pipeline as a node graph in the Runway app, publish it as a versioned endpoint, and run every step with one request to `POST /v1/workflows/{id}`. See [Workflows](/workflows) to get started.

## Mirelo SFX 2.0 on Runway Dev

Oct 23, 2026 · Models

Mirelo SFX 2.0 (`mirelo_sfx_2_0`) is now available on Runway Dev. Generate sound effects from a description of up to 2,000 characters, or generate sound synchronized to a video with the new video to audio endpoint, which returns audio only. `duration` is required: 0.1–600 seconds from text, or 1–600 seconds from a video and no longer than the video. Request up to 4 variants with `numVariants`, list sounds to avoid in `negativePrompt`, set `format` to `mp3` (the default), `wav`, or `flac`, and set `seed` for reproducible results. From a video, `promptText` is optional and `preserveSpeech` keeps the video's dialogue. Billed at 2 credits per second of audio per variant, rounded up to the next credit, with a 1 credit minimum. Use the [sound effect](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) or [video to audio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_0) · [Pricing](/guides/pricing#price-mirelo_sfx_2_0)

## Kling 4.0 on Runway Dev

Oct 23, 2026 · Models

Kling 4.0 (`kling_4`) is now available on Runway Dev. Generate video from text, from a first frame with optional middle and last frames, or from image and video references, or edit a source video. Durations are 3–30 seconds (default 5) at `720p` (the default) or `1080p`. Select the text-to-video output size with a pixel-based `ratio` (for example `1280:720`, `940:940`, or `1920:1080`), or use `auto_720p` / `auto_1080p` for model-chosen framing. Image-to-video and video-to-video accept the auto tokens to select quality while following the input framing. Frames and reference images together are at most 10. Up to 5 reference videos, together at most 30 seconds, can guide style, motion, or camera. Video-to-video follows the source video's length and framing. Generations include audio. Billed at 15.7 credits per second at 720p and 23.5 at 1080p without an input video. With an input video, billed at 9.4 and 14.1 credits per second on the output duration plus the greater of the total input-video duration and the output duration, rounded up to the next credit. Kling 4.0 is 20% off through November 30, 2026 UTC: 12.56 and 18.8 credits per second without an input video, and 7.52 and 11.28 with one. See [pricing](/guides/pricing). Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Pricing](/guides/pricing#price-kling_4)

## Nano Banana 2 Lite on Runway Dev

Oct 21, 2026 · Models

Nano Banana 2 Lite (`gemini_image3.1_flash_lite`) is now available on Runway Dev. Generate images from prompts up to 5,500 characters or edit with up to 14 reference images (up to five human and nine object references). `outputCount` is 1 or 4. Supports ten 1K output sizes. Billed at 4 credits per image, multiplied by `outputCount`. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3.1_flash_lite) · [Pricing](/guides/pricing#price-gemini_image3.1_flash_lite)

## Seedance 2.5 MOV output

Oct 21, 2026 · Models

Seedance 2.5 (`seedance2_5`) can now return a `.mov` instead of the default `.mp4`: set `outputFormat: "mov"` on text to video, image to video, or video to video. MOV keeps higher color precision for grading and compositing, and is billed at the same rates as MP4. Draft previews and enhanced drafts stay `.mp4`. See [professional outputs](/guides/professional-outputs#editorial-containers) and use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) endpoint to get started.

## Seedream 5.0 Flash on Runway Dev

Oct 15, 2026 · Models

Seedream 5.0 Flash (`seedream5_flash`) is now available on Runway Dev. Generate and edit images from a prompt of up to 4,000 characters, with up to 10 reference images and `outputCount` from 1–4. `ratio` is a `width:height` size across 1K and 2K covering eight aspect ratios (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), or `auto_1k` / `auto_2k` to let the model choose the aspect ratio. `outputFormat` is `png` (the default) or `jpeg`. Billed at 2 credits per image at either resolution, multiplied by `outputCount`. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_flash) · [Pricing](/guides/pricing#price-seedream5_flash)

## Kling on Runway Dev

Oct 13, 2026 · Models

Kling is now available on Runway Dev. Kling 2.5 Turbo Pro (`kling2.5_turbo_pro`) generates from text or a start frame, with an optional last frame, at 5 or 10 seconds (default 5). Text-to-video `ratio` is `1920:1080` (the default), `1440:1440`, or `1080:1920` (`1280:720`, `720:720`, and `720:1280` are still accepted). Image-to-video follows the input image. Billed at 12 credits per second. Kling 3.0 Standard (`kling3.0_standard`), Kling 3.0 Pro (`kling3.0_pro`), and Kling 3.0 4K (`kling3.0_4k`) generate from text or first and last frames for 3–15 seconds (default 5), with optional audio (`audio` defaults to true) and multishot prompts via `providerSettings.multiPrompt` (up to 6 segments, 3–15 seconds total). Text-to-video `ratio` is `1280:720`, `720:1280`, or `960:960` (Standard), `1920:1080`, `1080:1920`, or `1440:1440` (Pro), and `3840:2160`, `2160:3840`, or `2880:2880` (4K). Billed at 9 credits per second without audio and 13 with audio (Standard), 12 and 17 (Pro), and 43 either way (4K). Kling O3 Standard (`klingO3_standard`), Kling O3 Pro (`klingO3_pro`), and Kling O3 4K (`klingO3_4k`) use those same ratios and durations, and also accept up to 7 reference images on image-to-video (keyframes count toward that total) and video-to-video edits of a clip up to 10 seconds. O3 is billed at 13, 17, and 43 credits per second, including when `audio` is `false`. Kling O3 video-to-video is billed per second of the input video. `cfgScale` (0–1, default 0.5) is available on Kling 2.5 Turbo Pro and Kling 3.0. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling2.5_turbo_pro) · [Pricing](/guides/pricing#price-kling2.5_turbo_pro)

## Ideogram 4.5 on Runway Dev

Oct 12, 2026 · Models

Ideogram 4.5 (`ideogram_4_5`) is now available on Runway Dev. Generate images with legible typography and layout from a prompt of up to 10,000 characters, with up to 5 reference images and `outputCount` from 1–8. `ratio` is a `width:height` size across 1K and 2K (for example `1024:1024`, `2560:1440`, `1440:2880`), or `auto` (the default) to let the model choose. Set `preciseEdit: true` to edit the first reference image while preserving its composition and dimensions, or pass a black-and-white `maskUri` to edit only the black areas. `quality` is `very_low`, `low`, `medium`, or `high`, billed at 1, 4, 8, and 25 credits per image, multiplied by `outputCount`; it defaults to `medium` with reference images and `high` otherwise. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_5) · [Pricing](/guides/pricing#price-ideogram_4_5)

## Ideogram 4.0 on Runway Dev

Oct 12, 2026 · Models

Ideogram 4.0 (`ideogram_4_0`) is now available on Runway Dev. Generate images with legible typography from a prompt of up to 4,000 characters, or remix a single reference image, with `outputCount` from 1–4. `ratio` is one of nine 2K `width:height` sizes (`2048:2048` by default, plus `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072`). `quality` is `low`, `medium` (the default), or `high`, billed at 4, 7, and 11 credits per image, multiplied by `outputCount`. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_0) · [Pricing](/guides/pricing#price-ideogram_4_0)

## FIBO 1.5 on Runway Dev

Oct 8, 2026 · Models

Bria's FIBO 1.5 (`bria_fibo_1_5`) and FIBO Edit 1.5 (`bria_fibo_edit_1_5`) are now available on Runway Dev. Both are trained only on licensed data. FIBO 1.5 generates an image from a prompt of up to 10,000 characters, with one optional reference image. `ratio` is one of 18 `width:height` sizes covering nine aspect ratios at 1MP (for example `1024:1024`, `1024:576`) or 4MP (for example `2048:2048`, `2048:1152`). FIBO Edit 1.5 edits 1–4 reference images from an instruction of up to 10,000 characters and renders at 1MP. Omit `ratio` (or pass `auto`) to keep the first image's framing; choosing a size requires at least 2 images. Both accept an optional `seed`, and `outputFormat` is `png` (the default) or `jpeg`. FIBO 1.5 is billed at 5 credits per 1MP image and 10 per 4MP image; FIBO Edit 1.5 is billed at 5 credits per image. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=bria_fibo_1_5) · [Pricing](/guides/pricing#price-bria_fibo_1_5)

## Nano Banana 2.1 on Runway Dev

Oct 6, 2026 · Models

Nano Banana 2.1 (`nano_banana_2.1`) is now available on Runway Dev. Generate images from a prompt of up to 45,000 characters, with up to 14 reference images (optional prompt-referenceable tags) and `outputCount` from 1–4. `ratio` is a `width:height` size across 1K, 2K, and 4K — 42 sizes covering 14 aspect ratios (`1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`). `thinkingLevel` is `minimal`, `medium` (the default), or `high`. Billed at 4 credits per 1K image, 6 per 2K, and 12 per 4K, multiplied by `outputCount`. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_2.1) · [Pricing](/guides/pricing#price-nano_banana_2.1)

## Grok Imagine Video 1.5 Lite on Runway Dev

Oct 1, 2026 · Models

Grok Imagine Video 1.5 Lite (`grok_imagine_1_5_lite`) is now available on Runway Dev. A faster, lower-cost version of Grok Imagine Video 1.5 for generating videos from text or a start-frame image. Text-to-video takes `ratio` as `width:height` sizes across 480p, 720p, and 1080p (for example `848:480`, `1280:720`, `1904:1072`). Image-to-video uses a single `first` frame (`promptImage`) with `ratio` of `auto_480p`, `auto_720p`, or `auto_1080p`; output aspect ratio follows the input image. 1080p is rendered at 720p and upscaled. Durations are 1–15 seconds. Image and audio references are not supported — use `grok_imagine_1_5` for those. Billed at 2 credits per second at 480p, 3 at 720p, and 14 at 1080p, plus 1 credit for an image-to-video start frame. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5_lite) · [Pricing](/guides/pricing#price-grok_imagine_1_5_lite)

## Eleven v4 on Runway Dev

Sep 30, 2026 · Models

Eleven v4 (`eleven_v4`) is now available on Runway Dev. Generate expressive speech with audio tags like `[laughs]`, `[whispers]`, and `[pause]` in the script. Scripts can be up to 2,500 characters, using the same Runway preset voices as Eleven v3. Billed at 2.2 credits per 1,000 characters until October 12, 2026 PT, then 5 credits per 1,000 characters, with a 1 credit minimum. Use the [text to speech](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Pricing](/guides/pricing#price-eleven_v4)

## Seedance 2.5 draft mode

Sep 28, 2026 · Models

Seedance 2.5 (`seedance2_5`) now supports draft mode. Pass `draft: true` on [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), or [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) for a 480p preview, billed at the 480p rate. When that task succeeds, enhance it to 1080p by sending `draftTaskId` alone to text to video. The enhancement reuses the preview's prompt, references, duration, seed, and audio setting, and is billed at the 1080p rate. Previews can be enhanced within 7 days of creation. See [Seedance 2.5 draft mode](/guides/models#seedance-25-draft-mode).

## Enhance Frame Rate on Runway Dev

Sep 17, 2026 · Models

Enhance Frame Rate (`enhance_frame_rate`) is now available on Runway Dev. Convert a video to a target frame rate of `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98` (23.98 fps), `29_97` (29.97 fps), or `59_94` (59.94 fps). Inputs can be at most 300 seconds. Billed at 1 credit per 2 seconds. Use the [video upscale endpoint](/api#tag/Start-generating/paths/~1v1~1video_upscale/post) with `model: "enhance_frame_rate"` to get started.

[Try in Playground](https://dev.runway.com/endpoints/video_upscale?modelId=enhance_frame_rate) · [Pricing](/guides/pricing#price-enhance_frame_rate)

## Ruby ACEScg sequences are now referenced to the source

Sep 12, 2026 · Models

The `hdr_exr_acescg_sequence_1_3` and `hdr_exr_acescg_sequence_2_0` outputs of [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) are now built from the source plate: the plate brought into ACEScg through the inverse ACES SDR (Rec.709) Output Transform, with the highlight detail Ruby recovers added on top. Read with the stock `ACES - ACEScg` input transform, the ACES SDR view reproduces the source and the ACES HDR views render the same scene with the recovered highlights. Previously these sequences were the HDR10 picture inverted through the ACES 1000-nit Output Transform, which matched `hdr10` in an HDR view but lifted midtones and desaturated the image in any SDR view. The `colorimetry.json` sidecar now records `construction: plate-referenced`. Gen-4.5 ACEScg outputs are unchanged.

## Alpha channel support on `/v1/video_to_hdr`

Sep 11, 2026 · Models

Ruby now preserves the alpha channel of a source video on [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). Sources with alpha (ProRes 4444, WebM with alpha, RGBA codecs) are detected automatically; no request parameter is needed. The EXR deliveries (`hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) write the alpha as the `A` channel, and `hdr_prores` is delivered as ProRes `4444` regardless of `proresProfile`, the only tier with an alpha plane. The alpha is passed through unchanged and is not premultiplied. `hdr10` and `hlg` cannot carry alpha and deliver the video without it. Pricing is unchanged.

## GPT Image 2.5 on Runway Dev

Sep 8, 2026 · Models

OpenAI's GPT Image 2.5 Flare (`gpt_image_2_5_flare`) and GPT Image 2.5 Sunburst (`gpt_image_2_5_sunburst`) are now available on Runway Dev. Both generate images from a prompt of up to 32,000 characters, accept up to 16 reference images (with optional prompt-referenceable tags), support 30 `width:height` ratios across 1K, 2K, and 4K tiers plus an `auto` resolution, and take `outputCount` from 1–10. `quality` is `low`, `medium`, `high` (the default), `xhigh`, or `max`. Sunburst can return transparent backgrounds with `background: "transparent"`; Flare supports `opaque` and `auto` only. Billed at 1–76 credits per image by quality and resolution, plus 1 credit per reference image per generated image. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_5_flare) · [Pricing](/guides/pricing#price-gpt_image_2_5_flare)

## MiniMax H3 Max on Runway Dev

Sep 3, 2026 · Models

MiniMax H3 Max (`h3_max`) is now available on Runway Dev. Generate videos from a text prompt or a start-frame image, with an optional last-frame keyframe. Durations are 5–15 seconds at `480p` or `768p`. Use `promptExpansionMode` to keep the prompt as written (`disabled`), apply a short rewrite (`balanced`, the default), or spend extra time rewriting (`quality`). Billed at 5 credits per second at `480p` and 8 credits per second at `768p`. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=h3_max) · [Pricing](/guides/pricing#price-h3_max)

## Seedance 2.5 edit mode

Sep 1, 2026 · Models

Seedance 2.5 (`seedance2_5`) now supports `mode: "edit"` on video to video, which changes the input video in place. Edit mode requires `promptText` and `duration: "auto"`, does not accept `ratio`, and keeps the input video's aspect ratio. See [Seedance 2.5 video to video modes](/guides/models#seedance-25-video-to-video-modes) and use the [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoint to get started.

## ACEScg EXR delivery

Aug 31, 2026 · Models

HDR outputs can now be delivered as scene-referred ACEScg OpenEXR sequences — in both ACES 1.3 and ACES 2.0 variants, with `outputFormat: "hdr_exr_acescg_sequence_1_3"` or `"hdr_exr_acescg_sequence_2_0"` matching your pipeline's config version — on [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) and on Gen-4.5 HDR generations. The delivered picture is inverted through the matching ACES Output Transform (Rec.2100 PQ, 1000-nit) into the ACEScg working space, so the frames drop straight into ACES-configured comps: read them with the stock `ACES - ACEScg` input transform and your ACES viewing pipeline reproduces the delivered picture, with the same zip contract as `hdr_exr_sequence` (colorimetry and provenance sidecars, `audio.wav` when the source has audio) and the same 20 / 40 credits-per-second rate as the other HDR profiles.

## WAN 3.0 on Runway Dev

Aug 26, 2026 · Models

WAN 3.0 (`wan3`) is now available on Runway Dev. Generate up to 30 seconds of video with native audio from a text prompt or a start-frame image. WAN 3.0 is built for reference-driven shots — pass images, video, or audio to keep characters and style consistent, or use first and last keyframes to lock the edit. Output at 480p, 720p, or 1080p. Billed at 5 credits per second at 480p, 10 at 720p, and 20 at 1080p. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=wan3) · [Pricing](/guides/pricing#price-wan3)

## Muse Image on Runway Dev

Aug 26, 2026 · Models

Meta Muse Image (`muse_image`) is now available on Runway Dev. Generate images from text with optional reference images — when references are provided, the model edits and combines them as the prompt describes. Supports prompts up to 4,000 characters, up to 10 reference images, `outputCount` from 1–10, and eight `width:height` ratios plus `auto`. Billed at 1 credit per image, multiplied by `outputCount`. Use the [text to image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image) · [Pricing](/guides/pricing#price-muse_image)

## SDR to HDR in Runway API

Aug 20, 2026 · Models

Ruby (`ruby`) is now available via the Runway API. Convert any SDR video — uploads or generations from any model — into true HDR, delivered as 10-bit HEVC in HDR10 (`outputFormat: "hdr10"`, the default) or HLG (`"hlg"`) with BT.2020 signaling and measured HDR10 metadata, as a BT.2020 + PQ ProRes `.mov` editorial mezzanine (`"hdr_prores"`; tier selectable with `proresProfile` — `422`, `422 HQ`, or `4444`, defaulting to `422 HQ`), or as a `.zip` of half-float OpenEXR frames carrying the upconverted signal as linear BT.2020 light for compositing (`"hdr_exr_sequence"`; the zip includes colorimetry and provenance sidecars, plus `audio.wav` when the source has audio). The conversion preserves the source's own pixels and audio: brightness is extended into HDR headroom with a bounded, color-preserving grade, and nothing is re-rendered. Inputs must be SDR (HDR-tagged videos are rejected), at most 30 seconds, and under 4096 pixels per side. Billed at 20 credits per second, or 40 credits per second when the source is larger than 4 megapixels (roughly 4K). Use the [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) endpoint to get started.

## HDR output formats for Gen-4.5 and Aleph 2.0

Aug 20, 2026 · Models

Gen-4.5 text to video and image to video can now deliver directly in HDR and post-production formats via `outputFormat`: `hdr10` and `hlg` streaming HDR, `sdr_rec709_10bit` for 10-bit SDR grading, and mastering-grade `hdr_pq_12bit_master` (12-bit lossless), `hdr_prores` (ProRes 422 HQ), `hdr_png_sequence` (bit-exact 16-bit frames), and `hdr_exr_sequence` (half-float OpenEXR frames as linear BT.2020 light, compositor-native). HDR outputs are true HDR renders — graded into BT.2020 with measured HDR10 metadata — not tone-mapped afterward. Aleph 2.0 adds `sdr_rec709_10bit` for 10-bit SDR delivery; to deliver an Aleph edit in HDR, chain it through [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). These formats are being enabled progressively per account. Non-mp4 formats add 5 credits per second for `prores` and `png_sequence`, or 20 credits per second for 10-bit and deeper profiles (including EXR), rising to 40 credits per second when the output is larger than 4 megapixels (roughly 4K). See [Generate HDR video](/guides/professional-outputs#generate-hdr-video) to get started.

## Seedance 2.5 1080p

Aug 15, 2026 · Models

Seedance 2.5 (`seedance2_5`) now supports 1080p output on text-to-video, image-to-video, and video-to-video. Pass a 1080p `ratio` such as `1920:1080` (16:9) or `1080:1920` (9:16). 4K stays on Seedance 2.0. Billed at 68 credits per second of output and 34 credits per second of input and reference video. The 80 credit minimum is unchanged. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Pricing](/guides/pricing#price-seedance2_5-1080p)

## Grok Imagine Image 2 on Runway Dev

Aug 11, 2026 · Models

Grok Imagine Image 2 (`grok_imagine_image_2`) is now available on Runway Dev. Generate images from text with optional reference images, an `edit` mode for direct image editing or combining references, `quality` of `low` or `medium` (default `medium`), `outputCount` from 1–4, and fixed `width:height` ratios across 1K and 2K plus `auto_1k` and `auto_2k`. Up to 3 reference images. Billed at 4–8 credits per image by quality and resolution, plus 1 credit per reference image charged once per request (not per output). Use the [text to image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=grok_imagine_image_2) · [Pricing](/guides/pricing#price-grok_imagine_image_2)

## Grok Imagine Video 1.5 on Runway Dev

Aug 7, 2026 · Models

Grok Imagine Video 1.5 (`grok_imagine_1_5`) is now available on Runway Dev. Generate videos from text or a start-frame image with optional native audio, prompt-addressable image references, and audio references. Text-to-video supports `ratio` values `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, and `2:3`, with `resolution` of `480p`, `720p`, or `1080p` (default `480p`). Durations are 1–15 seconds. Up to 7 image references and 3 audio references (each 3–15 seconds); audio references require at least one image reference, and requests with image references are capped at 720p. Image-to-video uses a single `first` frame (`promptImage`); output aspect ratio follows the input image. Billed at 10 credits per second at 480p, 16 at 720p, and 29 at 1080p, plus 1 credit per image or audio reference (including an image-to-video start frame). Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5) · [Pricing](/guides/pricing#price-grok_imagine_1_5)

## Seedance 2.5 on Runway Dev

Aug 7, 2026 · Models

Seedance 2.5 (`seedance2_5`) is now available on Runway Dev. Generate cinematic videos from text, images, or video with optional generated audio, larger reference budgets, and durations from 4–30 seconds at 480p or 720p. Text-to-video can run from references alone (omit `promptText` when at least one image, video, or audio reference is provided). Video-to-video accepts `mode: "reference"` (default) or `mode: "extend"` — extend requires `promptText` and matches the input aspect ratio, so `ratio` may not be provided. Reference limits: up to 30 images, 10 videos, and 10 audio clips (combined reference video and audio duration must stay under 30 seconds; video-to-video reserves one video slot for `promptVideo`). Input videos must be at least 480p. At 480p, ratios `864:496` and `496:864` deliver standard 854×480 / 480×854 output rather than the literal pixel counts. Billed at 30 credits per second of output at 720p and 20 at 480p, plus 15 (720p) or 10 (480p) credits per second of input and reference video; reference images and audio are free. Minimum 80 credits per generation. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Pricing](/guides/pricing#price-seedance2_5)

## Hailuo 3.0 on Runway Dev

Aug 5, 2026 · Models

Hailuo 3.0 (`hailuo3`) is now available on Runway Dev. Generate videos from text, images, or video with support for keyframe control, reference images, reference videos, and reference audio. Hailuo 3.0 supports text-to-video, image-to-video, and video-to-video generation modes, with durations from 5–15 seconds and output at `768P` or `2K`. Billed at 10 credits per second at `768P` and 15 credits per second at `2K`, plus 2 credits per reference image; reference video is billed at the same per-second rate as output (capped at 15 seconds). Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=hailuo3) · [Pricing](/guides/pricing#price-hailuo3)

## Gen-3 Alpha Turbo and Gen-4 Aleph sunset

Jul 30, 2026 · Models

Gen-3 Alpha Turbo (`gen3a_turbo`) and Gen-4 Aleph (`gen4_aleph`) are no longer available on Runway Dev. Requests that use these model identifiers will fail. Upgrade from Gen-3 Alpha Turbo to Gen-4.5 (best quality) or Gen-4 Turbo (fastest), and from Gen-4 Aleph to Aleph 2.0 (`aleph2`). See [available models](/guides/models) and [pricing](/guides/pricing) for current options.

## Eleven v3 on Runway Dev

Jul 30, 2026 · Models

Eleven v3 (`eleven_v3`) is now available on Runway Dev. Generate expressive speech with audio tags like `[laughs]` and `[whispers]` in the script. Same Runway preset voices as Multilingual v2. Billed at 1 credit per 50 characters, with a 1 credit minimum. Use the [text to speech](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v3) · [Pricing](/guides/pricing#price-eleven_v3)

## Organization workspace reporting

Jul 28, 2026 · Features

Organizations on an enterprise plan can now export per-generation credit usage and audit log history for the Runway web app workspaces linked to their API project. `/v1/organization/webapp/usage` returns one row per generation with the credits it cost, and `/v1/organization/webapp/audit_logs` returns audit entries that can be filtered by `actions`, `actorEmails`, and `workspaceIds`, with a companion endpoint for the full detail of a single event. See the [workspace reporting guide](/usage/workspace-reporting) and the [Organization API reference](/api#tag/Organization) to get started.

## Model Router

Jul 23, 2026 · Features

Model Router is now available on Runway Dev. Create a saved routing configuration once and reference it by `configId` to route video, image, and audio generations to the best model for your use case — the router filters to eligible models and selects one based on your optimization preference (cost, latency, or quality), so you never have to name a model. Configure model allow and deny lists and optional per-modality credit ceilings (`video`, `image`, `audio`), and preview routing decisions with `dryRun` before generating. See [Model Routers](/model-routers) and the [Model Router API reference](/api#tag/Model-Router) to get started.

## Veo negative prompt

Jul 10, 2026 · Models

Optional `negativePrompt` is now available on `veo3`, `veo3.1`, and `veo3.1_fast` text-to-video and image-to-video requests. Pass text describing what should not appear in the output (up to 1,000 characters). Omit the field to use Runway's default negative prompt. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

## Seedream 5.0 Lite on Runway Dev

Jul 10, 2026 · Models

Seedream 5.0 Lite (`seedream5_lite`) is now available on Runway Dev. Generate images from text with optional reference images for multi-image fusion and interactive editing. Supports prompts up to 4,000 characters, up to 14 reference images, `outputCount` from 1–4, optional `outputFormat` (`png` or `jpeg`, default `png`), and 16 `ratio` values across 2K and 3K at eight aspect ratios (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`). Billed at 4 credits per image at any resolution, multiplied by `outputCount`. Use the [text to image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_lite) · [Pricing](/guides/pricing#price-seedream5_lite)

## Seedream 5.0 Pro on Runway Dev

Jul 8, 2026 · Models

Seedream 5.0 Pro (`seedream5_pro`) is now available on Runway Dev. Generate images from text with optional reference images for multi-image fusion and interactive editing. Supports prompts up to 4,000 characters, up to 10 reference images, `outputCount` from 1–4, optional `outputFormat` (`png` or `jpeg`, default `png`), and 14 fixed `ratio` values across 1K and 2K at seven aspect ratios (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`), plus `auto_1k` and `auto_2k` to let the model pick aspect ratio at a fixed resolution tier. Billed at 5 credits per 1K image and 9 credits per 2K image, multiplied by `outputCount`. Use the [text to image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) endpoint to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro) · [Pricing](/guides/pricing#price-seedream5_pro)

## Gemini Omni Flash on Runway Dev

Jul 1, 2026 · Models

Gemini Omni Flash (`gemini_omni_flash`) is now available on Runway Dev. Generate videos from text, a first-frame image, or an existing video, with output at 720p and optional generated audio. Text-to-video and image-to-video support durations from 3–10 seconds (default 5) at landscape `1280:720` or portrait `720:1280`. Video-to-video edits an input video of up to 10 seconds — output matches the input's duration and orientation — and accepts up to 5 reference images to guide the edit. Text-to-video and image-to-video are billed at 10 credits per second (plus 1 credit for the first-frame image on image-to-video), and video-to-video at 11 credits per second of input video plus 1 credit per reference image. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash) · [Pricing](/guides/pricing#price-gemini_omni_flash)

## Seed Audio 1.0 on Runway Dev

Jun 30, 2026 · Models

Seed Audio 1.0 (`seed_audio`) is now available on Runway Dev. Generate speech and sound effects from text, with optional audio references of up to 30 seconds to guide the output. Seed Audio 1.0 supports up to 120 seconds of generated audio and can output in WAV, MP3, and Ogg Opus formats. It is billed at 0.25 credits per second, with a 5 credit minimum per generation. Use the [text to speech](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) and [sound effect](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=seed_audio) · [Pricing](/guides/pricing#price-seed_audio)

## Seedance 2.0 Mini on Runway Dev

Jun 26, 2026 · Models

Seedance 2.0 Mini (`seedance2_mini`) is now available on Runway Dev. Generate videos from text, images, or video with support for keyframe control, reference images, reference videos, and generated audio. Seedance 2.0 Mini supports image-to-video, text-to-video, and video-to-video generation modes, with durations from 4–15 seconds and output at 480p or 720p. Seedance 2.0 Mini is billed at 16 credits per second, with a 64 credit minimum per generation. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_mini) · [Pricing](/guides/pricing#price-seedance2_mini)

## Ad Localization Recipe

Jun 25, 2026 · Features

The Ad Localization Recipe (`ad_localization`) is now available on Runway Dev. Localize an existing ad image for a target language while preserving visual creative and layout. Billed at 21 credits per localized image. Use the [Ad Localization Recipe](/recipes/ad-localization) guide and [API reference](/api#tag/Recipes/paths/~1v1~1recipes~1ad_localization/post) to get started.

## 4K support for Seedance 2.0

Jun 24, 2026 · Models

Seedance 2.0 (`seedance2`) now supports 4K output. Six new 4K `ratio` values are available across the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints: `3840:1646` (21:9), `3840:2160` (16:9), `3840:2880` (4:3), `3840:3840` (1:1), `2880:3840` (3:4), and `2160:3840` (9:16). These are in addition to the existing 480p, 720p, and 1080p options, and the default `ratio` remains `1280:720`. 4K generations are billed at 150 credits per second.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Pricing](/guides/pricing#price-seedance2-4k)

## Magnific Video Upscaler

Jun 11, 2026 · Models

Magnific Video Upscaler (`magnific_video_upscaler_creative`) is now available on Runway Dev. Upscale input videos up to 30 seconds to `720p`, `1k`, `2k` (default), or `4k` output resolution, with optional controls for creativity, sharpen, smart grain, flavor, and fps boost. Always set `model` to `magnific_video_upscaler_creative` on the [video upscale endpoint](/api#tag/Start-generating/paths/~1v1~1video_upscale/post). Billing is per output frame — see [video upscale pricing](/guides/pricing#video-upscale-pricing).

## Seedance 2.0 Fast on Runway Dev

Jun 5, 2026 · Models

Seedance 2.0 Fast (`seedance2_fast`) is now available on Runway Dev. Generate videos faster from text, images, or video with support for keyframe control, reference images, reference videos, and generated audio. Seedance 2.0 Fast supports image-to-video, text-to-video, and video-to-video generation modes, with durations from 4–15 seconds and output at 480p or 720p. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post), and [video to video](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_fast) · [Pricing](/guides/pricing#price-seedance2_fast)

## Aleph 2.0 on Runway Dev

Jun 2, 2026 · Models

Aleph 2.0 is now available on Runway Dev. Edit existing videos with text prompts and optional keyframe images placed at specific timestamps. Aleph 2.0 supports input videos from 2–30 seconds, up to 5 keyframe images, and optional content moderation settings. Use the model identifier `aleph2` with the [video to video endpoint](/api#tag/Start-generating/paths/~1v1~1video_to_video/post). The `aleph2_alpha` identifier remains available as a deprecated alias.

[Try in Playground](https://dev.runway.com/endpoints/video_to_video?modelId=aleph2) · [Pricing](/guides/pricing#price-aleph2)

## HappyHorse 1.0

May 29, 2026 · Models

HappyHorse 1.0 (`happyhorse_1_0`) is now available on Runway Dev. Generate videos from text or from a first-frame image with durations from 3–15 seconds. Text-to-video supports 10 output dimensions across 720p and 1080p. Image-to-video preserves your input aspect ratio and accepts an optional motion prompt. Use the [text to video](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) and [image to video](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) endpoints to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happyhorse_1_0) · [Pricing](/guides/pricing#price-happyhorse_1_0)

## Seedance 2.0 on Runway Dev

May 28, 2026 · Models

Seedance 2.0 is now available on Runway Dev. Generate high-quality videos from text, images, or video with support for keyframe control, reference images, reference videos, and generated audio. Seedance 2.0 supports image-to-video, text-to-video, and video-to-video generation modes, with durations from 4–15 seconds.

[Try in Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Pricing](/guides/pricing#price-seedance2)

## Gemini 3 Pro Image (Nano Banana Pro)

Apr 30, 2026 · Models

Gemini 3 Pro Image, also known as Nano Banana Pro (`gemini_image3_pro`), is now available on Runway Dev. Generate images with up to 5,500-character prompts and up to 14 reference images, at 1K, 2K, or 4K resolution across 10 aspect ratios. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3_pro) · [Pricing](/guides/pricing#price-gemini_image3_pro)

## GPT Image 2

Apr 23, 2026 · Models

OpenAI's GPT Image 2 (`gpt_image_2`) is now available on Runway Dev. Supports up to 16 reference images (with optional prompt-referenceable tags), 30 `width:height` ratios across 1K, 2K, and 4K tiers plus an `auto` resolution, and tiered pricing by resolution and quality. Unlike `gpt_image_1`, transparent backgrounds are not supported. Use the [text to image endpoint](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) to get started.

[Try in Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2) · [Pricing](/guides/pricing#price-gpt_image_2)

## Gen-4.5 on Runway Dev

Feb 10, 2026 · Models

Gen-4.5 is now available on Runway Dev. Generate high-quality videos from text alone or from images with improved quality and control. Gen-4.5 supports both text-to-video and image-to-video generation modes, with durations from 2-10 seconds. Learn more at [Gen-4.5 announcement](https://runwayml.com/research/introducing-runway-gen-4.5).

## ElevenLabs Clean Audio

Oct 16, 2025 · Models

ElevenLabs Voice Isolation is available directly on Runway Dev. Strip background noise from any recording and isolate crisp, clear speech—built for film, podcast, and interview workflows.

## ElevenLabs Voice Dubbing

Oct 16, 2025 · Models

ElevenLabs Dubbing is available directly on Runway Dev. Translate your content into 29 languages with AI-generated speech that maintains the speaker's original voice characteristics and emotional tone.

## Google Veo 3.1

Oct 15, 2025 · Models

Google Veo 3.1 text to image and image to video are now available on Runway Dev. Generate with even greater fidelity and control with first and last keyframe support, the new Reference to Video feature and support for full 1080p outputs. Learn more at the link below.

## ElevenLabs text to Sound Effects

Oct 8, 2025 · Models

Flexible generation times for Runway video models are now available on Runway Dev. Choose any duration from 2-10 seconds using Gen-4 Turbo. Pay only for what you generate.

## Flexible Generation Length

Oct 8, 2025 · Models

Flexible generation times for Runway video models are now available on Runway Dev. Choose any duration from 2-10 seconds using Gen-4 Turbo. Pay only for what you generate.

## Text to Speech

Sep 25, 2025 · Models

Starting today, ElevenLabs' Multilingual v2 Text to Speech is available directly on Runway Dev. Generate natural, emotionally-aware speech in 29 languages while maintaining consistent voice quality and personality.

## API Playground

Sep 24, 2025 · Features

Today we're launching the Runway Dev Playground—a new interactive environment that lets developers test and refine their integrations before going to production. Build with confidence and ship faster. The Runway Dev Playground provides a full sandbox environment with all our latest models.

## Third Party Models

Sep 23, 2025 · Models

Select third party models are now available on Runway Dev. All designed to make your creative workflows even more robust and controllable within Runway. Starting with Google Veo3 and Nano Banana (gemini_2.5_flash).

## Launch Gen-4 Image Turbo on Runway Dev

Aug 19, 2025 · Models

Introducing our fastest image model. Generate with reference images in 10 seconds or less. Gen-4 Image Turbo costs 2.5-4x less than non-turbo and achieves a 93.3% quality Dreambench++ Score compared to standard Gen-4 Image generations.

## Aleph on Runway Dev

Aug 1, 2025 · Models

[Aleph](https://runwayml.com/research/introducing-runway-aleph) is now available on Runway Dev, allowing you to bring an entirely new to way to edit, transform and generate videos directly into your apps, products, platforms and websites.

## Act-Two on Runway Dev

Jul 21, 2025 · Models

Act-Two is now available on Runway Dev, allowing you to bring our most advanced motion capture directly into your apps, products, platforms and websites.

## Runway MCP Server

Jun 13, 2025 · Features

Our [MCP server](https://github.com/runwayml/runway-api-mcp-server) is now available on GitHub. Now you can connect Claude, or any MCP-compatible assistant, directly to Runway's generation capabilities, allowing you to build AI agents that can generate videos, images and more as part of automated workflows.

## Launch Gen-4 Image on Runway Dev

May 16, 2025 · Models

Gen-4 Image is now available on Runway Dev, allowing anyone to integrate its powerful multimodal generation capabilities directly into their apps, products, platforms and websites.
