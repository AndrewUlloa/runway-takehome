// One request for every model that each endpoint accepts, built from the fields in Runway's API file.
// Every value here is ours. verify.mjs renders and runs a sample of each in every language.
// To show one on a page, pass it to samplesFor() in render.mjs.
import { groups } from "./operations.mjs";

const bodies = {
  "/v1/image_to_video": [
    {
      model: "gen4.5",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gen4_turbo",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "veo3.1",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 8,
    },
    {
      model: "veo3.1_fast",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 8,
    },
    {
      model: "klingO3_4k",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "3840:2160",
      duration: 5,
    },
    {
      model: "hailuo3",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "kling3.0_4k",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "3840:2160",
      duration: 5,
    },
    {
      model: "happyhorse_1_0",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "kling2.5_turbo_pro",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "kling3.0_pro",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1920:1080",
      duration: 5,
    },
    {
      model: "kling3.0_standard",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "klingO3_pro",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1920:1080",
      duration: 5,
    },
    {
      model: "klingO3_standard",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2_fast",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2_mini",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gemini_omni_flash",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "grok_imagine_1_5",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "wan3",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gemini_omni_flash_1.1",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "wan3_prime",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "h3_max",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "seedance2_5",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "grok_imagine_1_5_lite",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "auto_480p",
      duration: 5,
    },
    {
      model: "kling_4",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "auto_720p",
      duration: 5,
    },
    {
      model: "gemini_omni_flash_1.2",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling_4_flash",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "hailuo3_highspeed",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "hailuo3_lite",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "seedance2_5_flash",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "happywan",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "happywan_prime",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling_4_5",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "auto_480p",
      duration: 5,
    },
    {
      model: "pixverse_v7",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      duration: 5,
    },
    {
      model: "seedance2_6",
      promptImage: "https://example.com/product.jpg",
      promptText: "The camera circles the bottle as light moves across it",
      ratio: "1280:720",
      duration: 5,
    },
  ],
  "/v1/text_to_video": [
    {
      model: "gen4.5",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "veo3.1",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 8,
    },
    {
      model: "veo3.1_fast",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 8,
    },
    {
      model: "klingO3_4k",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "3840:2160",
      duration: 5,
    },
    {
      model: "hailuo3",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "kling3.0_4k",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "3840:2160",
      duration: 5,
    },
    {
      model: "happyhorse_1_0",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling2.5_turbo_pro",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling3.0_pro",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1920:1080",
      duration: 5,
    },
    {
      model: "kling3.0_standard",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "klingO3_pro",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1920:1080",
      duration: 5,
    },
    {
      model: "klingO3_standard",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2_fast",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2_mini",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gemini_omni_flash",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "grok_imagine_1_5",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "wan3",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gemini_omni_flash_1.1",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "wan3_prime",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "h3_max",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      duration: 5,
    },
    {
      model: "seedance2_5",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "grok_imagine_1_5_lite",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling_4",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "gemini_omni_flash_1.2",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling_4_flash",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "hailuo3_highspeed",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "hailuo3_lite",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "seedance2_5_flash",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "happywan",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "happywan_prime",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "kling_4_5",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1920:1080",
      duration: 5,
    },
    {
      model: "pixverse_v7",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "16:9",
      duration: 5,
    },
    {
      model: "muse_video_2",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
    {
      model: "seedance2_6",
      promptText:
        "A slow dolly through a greenhouse at dawn, mist on the glass",
      ratio: "1280:720",
      duration: 5,
    },
  ],
  "/v1/video_to_video": [
    {
      model: "aleph2",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "klingO3_4k",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "hailuo3",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "klingO3_pro",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "klingO3_standard",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2_fast",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2_mini",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "gemini_omni_flash",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "gemini_omni_flash_1.1",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2_5",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "kling_4",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "gemini_omni_flash_1.2",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "kling_4_flash",
      videoUri: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "hailuo3_highspeed",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "hailuo3_lite",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2_5_flash",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "happywan",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "happywan_prime",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "pixverse_v7",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
    {
      model: "seedance2_6",
      promptVideo: "https://example.com/clip.mp4",
      promptText: "Change the season to winter and add falling snow",
    },
  ],
  "/v1/text_to_image": [
    {
      model: "gen4_image_turbo",
      referenceImages: [
        { uri: "https://example.com/product.jpg", tag: "product" },
      ],
      promptText: "@product on wet black stone, soft side light",
      ratio: "1280:720",
    },
    {
      model: "gen4_image",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1280:720",
    },
    {
      model: "gpt_image_2",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "gemini_image3.1_flash",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "muse_image",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2352:1008",
    },
    {
      model: "seedream5_pro",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "seedream5_lite",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2048:2048",
    },
    {
      model: "grok_imagine_image_2",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1280:720",
    },
    {
      model: "gemini_image3.1_flash_lite",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "gemini_image3_pro",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "gpt_image_2_5_flare",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "gpt_image_2_5_sunburst",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "bria_fibo_1_5",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "bria_fibo_edit_1_5",
      promptText: "Replace the background with wet black stone",
      referenceImages: [{ uri: "https://example.com/product.jpg" }],
      ratio: "1024:1024",
    },
    {
      model: "ideogram_4_0",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2048:2048",
    },
    {
      model: "ideogram_4_5",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1280:720",
    },
    {
      model: "seedream5_flash",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "nano_banana_2.1",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "recraft_v4_1_flash",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "recraft_v4_1_vector",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "ideogram_vector",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
    },
    {
      model: "gpt_image_2_6_sunburst",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "gpt_image_2_6_flare",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "seedream5_pro_layers",
      referenceImages: [{ uri: "https://example.com/product.jpg" }],
      promptText: "Separate the bottle, label and background into layers",
    },
    {
      model: "seedream5.5",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "3840:2160",
    },
    {
      model: "seedream5.5_layers",
      referenceImages: [{ uri: "https://example.com/product.jpg" }],
      promptText: "Separate the bottle, label and background into layers",
    },
    {
      model: "minimax_h3_image",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "gemini_2.5_flash",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "ideogram_4_6",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2048:2048",
    },
    {
      model: "nano_banana_3",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "1024:1024",
    },
    {
      model: "nano_banana_3_layers",
      referenceImages: [{ uri: "https://example.com/product.jpg" }],
      promptText: "Separate the bottle, label and background into layers",
    },
    {
      model: "krea_image_3",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2048:2048",
    },
    {
      model: "muse_image_2",
      promptText: "A ceramic mug on a linen tablecloth in soft morning light",
      ratio: "2048:1152",
    },
  ],
  "/v1/image_upscale": [
    {
      model: "magnific_precision_upscaler_v2",
      imageUri: "https://example.com/product.jpg",
    },
    {
      model: "nano_banana_3_upscale",
      imageUri: "https://example.com/product.jpg",
    },
  ],
  "/v1/video_upscale": [
    {
      model: "magnific_video_upscaler_creative",
      videoUri: "https://example.com/clip.mp4",
    },
    {
      model: "enhance_frame_rate",
      videoUri: "https://example.com/clip.mp4",
      targetFramerate: "60",
    },
  ],
  "/v1/sound_effect": [
    {
      model: "seed_audio",
      promptText: "Rain on a tin roof with distant thunder",
    },
    {
      model: "mirelo_sfx_2_0",
      promptText: "Rain on a tin roof with distant thunder",
      duration: 5,
    },
    {
      model: "eleven_text_to_sound_v2",
      promptText: "Rain on a tin roof with distant thunder",
    },
    {
      model: "mirelo_sfx_2_1",
      promptText: "Rain on a tin roof with distant thunder",
      duration: 5,
    },
  ],
  "/v1/video_to_audio": [
    {
      model: "mirelo_sfx_2_0",
      videoUri: "https://example.com/clip.mp4",
      duration: 5,
    },
    {
      model: "seed_audio_1_5",
      videoUri: "https://example.com/clip.mp4",
      targetLanguage: "ja",
    },
    {
      model: "mirelo_sfx_2_1",
      videoUri: "https://example.com/clip.mp4",
      duration: 5,
    },
  ],
  "/v1/text_to_speech": [
    { model: "seed_audio", promptText: "Welcome back. Your render is ready." },
    {
      model: "eleven_v4",
      promptText: "Welcome back. Your render is ready.",
      voice: { type: "runway-preset", presetId: "Maya" },
    },
    {
      model: "gemini_3.8_flash_tts",
      voiceIds: ["Kore"],
      turns: [{ text: "Welcome back. Your render is ready." }],
    },
    {
      model: "gemini_3.8_flash_lite_tts",
      voiceIds: ["Kore"],
      turns: [{ text: "Welcome back. Your render is ready." }],
    },
    {
      model: "eleven_multilingual_v2",
      promptText: "Welcome back. Your render is ready.",
      voice: { type: "runway-preset", presetId: "Maya" },
    },
    {
      model: "eleven_v3",
      promptText: "Welcome back. Your render is ready.",
      voice: { type: "runway-preset", presetId: "Maya" },
    },
    {
      model: "eleven_v4_turbo",
      promptText: "Welcome back. Your render is ready.",
      voice: { type: "runway-preset", presetId: "Maya" },
    },
    {
      model: "seed_audio_1_5",
      promptText: "Welcome back. Your render is ready.",
    },
    {
      model: "fish_drama_3",
      promptText: "Welcome back. Your render is ready.",
    },
    {
      model: "fish_s2_1_pro",
      promptText: "Welcome back. Your render is ready.",
    },
  ],
  "/v1/text_to_music": [
    {
      model: "eleven_music_v2_5",
      promptText: "Warm analog synths, slow tempo, hopeful",
      duration: 30,
    },
    {
      model: "ace_music_v1",
      promptText: "Warm analog synths, slow tempo, hopeful",
      duration: 30,
    },
  ],
  "/v1/text_to_mesh": [
    { model: "tripo3d_h3_1", promptText: "A weathered brass diving helmet" },
    {
      model: "hunyuan_3d_3_1_pro",
      promptText: "A weathered brass diving helmet",
    },
    { model: "tripo3d_h3_5", promptText: "A weathered brass diving helmet" },
  ],
  "/v1/image_to_mesh": [
    {
      model: "tripo3d_h3_1",
      referenceImages: [
        { uri: "https://example.com/product.jpg", type: "front" },
      ],
    },
    {
      model: "hunyuan_3d_3_1_pro",
      referenceImages: [
        { uri: "https://example.com/product.jpg", type: "front" },
      ],
    },
    { model: "trellis_2", imageUri: "https://example.com/product.jpg" },
    {
      model: "seed3d_3_0",
      referenceImages: [
        { uri: "https://example.com/product.jpg", type: "front" },
      ],
    },
    {
      model: "tripo3d_h3_5",
      referenceImages: [
        { uri: "https://example.com/product.jpg", type: "front" },
      ],
    },
  ],
};

const operations = groups.flatMap((group) => group.operations);

export const models = Object.entries(bodies).flatMap(([path, list]) => {
  const { method, kind, sdk, type } = operations.find((op) => op.path === path);
  return list.map((body) => ({
    id: `${path.replace("/v1/", "")}/${body.model}`,
    title: body.model,
    method,
    path,
    kind,
    sdk,
    type,
    body,
  }));
});
