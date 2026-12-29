// One entry per public API operation. Every language sample is generated from this list.
// Request bodies use the API's own field names. Each body is checked against the official SDK types.

const IMAGE = "https://example.com/product.jpg";
const PORTRAIT = "https://example.com/portrait.jpg";
const VIDEO = "https://example.com/clip.mp4";
const AUDIO = "https://example.com/voice.mp3";
const ID = "YOUR_ID";

// kind: task (poll /v1/tasks), workflow (poll /v1/workflow_invocations), json, list (paginated), empty
const op = (id, title, kind, http, sdk, extra = {}) => {
  const [method, path] = http.split(" ");
  return { id, title, kind, method, path, sdk, ...extra };
};

export const groups = [
  {
    slug: "video",
    title: "Video",
    operations: [
      op(
        "text-to-video",
        "Text to video",
        "task",
        "POST /v1/text_to_video",
        "text_to_video.create",
        {
          type: "TextToVideoCreateParams",
          body: {
            model: "gen4.5",
            promptText:
              "A slow dolly through a greenhouse at dawn, mist on the glass",
            ratio: "1280:720",
            duration: 5,
          },
        },
      ),
      op(
        "image-to-video",
        "Image to video",
        "task",
        "POST /v1/image_to_video",
        "image_to_video.create",
        {
          type: "ImageToVideoCreateParams",
          body: {
            model: "gen4.5",
            promptImage: IMAGE,
            promptText:
              "The camera circles the bottle as light moves across it",
            ratio: "1280:720",
            duration: 5,
          },
        },
      ),
      op(
        "video-to-video",
        "Video to video",
        "task",
        "POST /v1/video_to_video",
        "video_to_video.create",
        {
          type: "VideoToVideoCreateParams",
          body: {
            model: "aleph2",
            videoUri: VIDEO,
            promptText: "Change the season to winter and add falling snow",
          },
        },
      ),
      op(
        "character-performance",
        "Character performance",
        "task",
        "POST /v1/character_performance",
        "character_performance.create",
        {
          type: "CharacterPerformanceCreateParams",
          body: {
            model: "act_two",
            character: { type: "image", uri: PORTRAIT },
            reference: { type: "video", uri: VIDEO },
            ratio: "1280:720",
          },
        },
      ),
      op(
        "video-upscale",
        "Video upscale",
        "task",
        "POST /v1/video_upscale",
        "video_upscale.create",
        {
          type: "VideoUpscaleCreateParams",
          body: { model: "magnific_video_upscaler_creative", videoUri: VIDEO },
        },
      ),
      op(
        "video-to-hdr",
        "Video to HDR",
        "task",
        "POST /v1/video_to_hdr",
        "video_to_hdr.create",
        {
          type: "VideoToHdrCreateParams",
          body: { model: "ruby", videoUri: VIDEO },
        },
      ),
    ],
  },
  {
    slug: "image",
    title: "Image and vector",
    operations: [
      op(
        "text-to-image",
        "Text or image to image",
        "task",
        "POST /v1/text_to_image",
        "text_to_image.create",
        {
          type: "TextToImageCreateParams",
          body: {
            model: "gen4_image",
            promptText: "@bottle on wet black stone, soft side light",
            ratio: "1920:1080",
            referenceImages: [{ uri: IMAGE, tag: "bottle" }],
          },
        },
      ),
      op(
        "image-upscale",
        "Image upscale",
        "task",
        "POST /v1/image_upscale",
        "image_upscale.create",
        {
          type: "ImageUpscaleCreateParams",
          body: {
            model: "magnific_precision_upscaler_v2",
            imageUri: IMAGE,
            scaleFactor: 2,
          },
        },
      ),
      op(
        "image-to-vector",
        "Image to vector",
        "task",
        "POST /v1/image_to_vector",
        "image_to_vector.create",
        {
          type: "ImageToVectorCreateParams",
          body: { model: "ideogram_vector", imageUri: IMAGE },
        },
      ),
    ],
  },
  {
    slug: "audio",
    title: "Audio, speech and music",
    operations: [
      op(
        "text-to-speech",
        "Text to speech",
        "task",
        "POST /v1/text_to_speech",
        "text_to_speech.create",
        {
          type: "TextToSpeechCreateParams",
          body: {
            model: "eleven_v4",
            promptText: "Welcome back. Your render is ready.",
            voice: { type: "runway-preset", presetId: "Maya" },
          },
        },
      ),
      op(
        "sound-effect",
        "Sound effect",
        "task",
        "POST /v1/sound_effect",
        "sound_effect.create",
        {
          type: "SoundEffectCreateParams",
          body: {
            model: "eleven_text_to_sound_v2",
            promptText: "Rain on a tin roof with distant thunder",
            duration: 5,
          },
        },
      ),
      op(
        "text-to-music",
        "Text to music",
        "task",
        "POST /v1/text_to_music",
        "text_to_music.create",
        {
          type: "TextToMusicCreateParams",
          body: {
            model: "eleven_music_v2_5",
            promptText: "Warm analog synths, slow tempo, hopeful",
            duration: 30,
            instrumental: true,
          },
        },
      ),
      op(
        "video-to-audio",
        "Video to audio",
        "task",
        "POST /v1/video_to_audio",
        "video_to_audio.create",
        {
          type: "VideoToAudioCreateParams",
          body: { model: "mirelo_sfx_2_0", videoUri: VIDEO, duration: 5 },
        },
      ),
      op(
        "speech-to-speech",
        "Speech to speech",
        "task",
        "POST /v1/speech_to_speech",
        "speech_to_speech.create",
        {
          type: "SpeechToSpeechCreateParams",
          body: {
            model: "eleven_multilingual_sts_v2",
            media: { type: "audio", uri: AUDIO },
            voice: { type: "runway-preset", presetId: "Bernard" },
          },
        },
      ),
      op(
        "voice-dubbing",
        "Voice dubbing",
        "task",
        "POST /v1/voice_dubbing",
        "voice_dubbing.create",
        {
          type: "VoiceDubbingCreateParams",
          body: {
            model: "eleven_voice_dubbing",
            audioUri: AUDIO,
            targetLang: "ja",
          },
        },
      ),
      op(
        "voice-isolation",
        "Voice isolation",
        "task",
        "POST /v1/voice_isolation",
        "voice_isolation.create",
        {
          type: "VoiceIsolationCreateParams",
          body: { model: "eleven_voice_isolation", audioUri: AUDIO },
        },
      ),
      // In neither SDK as of Python 5.32.0 and Node 4.32.0, so it gets HTTP and command line samples only.
      op(
        "audio-to-audio",
        "Transform audio",
        "task",
        "POST /v1/audio_to_audio",
        null,
        {
          body: {
            model: "seed_audio_1_5",
            audioUri: AUDIO,
            promptText: "Extract the lead vocal as its own track",
          },
        },
      ),
    ],
  },
  {
    slug: "3d",
    title: "3D",
    operations: [
      op(
        "text-to-mesh",
        "Text to 3D mesh",
        "task",
        "POST /v1/text_to_mesh",
        "text_to_mesh.create",
        {
          type: "TextToMeshCreateParams",
          body: {
            model: "tripo3d_h3_1",
            promptText: "A weathered brass diving helmet",
          },
        },
      ),
      op(
        "image-to-mesh",
        "Image to 3D mesh",
        "task",
        "POST /v1/image_to_mesh",
        "image_to_mesh.create",
        {
          type: "ImageToMeshCreateParams",
          body: { model: "trellis_2", imageUri: IMAGE },
        },
      ),
    ],
  },
  {
    slug: "tasks",
    title: "Tasks and model catalog",
    operations: [
      op(
        "get-task",
        "Get a task",
        "json",
        "GET /v1/tasks/{id}",
        "tasks.retrieve",
        { pathId: ID },
      ),
      op(
        "delete-task",
        "Cancel or delete a task",
        "empty",
        "DELETE /v1/tasks/{id}",
        "tasks.delete",
        { pathId: ID },
      ),
      op(
        "list-models",
        "List available models",
        "json",
        "GET /v1/model_catalog",
        "model_catalog.list",
        {
          type: "ModelCatalogListParams",
          query: { endpoint: "/v1/text_to_video", includePrice: "true" },
        },
      ),
    ],
  },
  {
    slug: "model-routers",
    title: "Model Routers",
    operations: [
      op(
        "create-router",
        "Create a Model Router",
        "json",
        "POST /v1/routers",
        "routers.create",
        {
          type: "RouterCreateParams",
          body: {
            slug: "production-video",
            settings: {
              optimizeFor: "quality",
              maxCreditsPerGeneration: { video: 100 },
            },
          },
        },
      ),
      op(
        "list-routers",
        "List Model Routers",
        "list",
        "GET /v1/routers",
        "routers.list",
      ),
      op(
        "get-router",
        "Get a Model Router",
        "json",
        "GET /v1/routers/{id}",
        "routers.retrieve",
        { pathId: ID },
      ),
      op(
        "update-router",
        "Update a Model Router",
        "json",
        "PATCH /v1/routers/{id}",
        "routers.update",
        {
          type: "RouterUpdateParams",
          pathId: ID,
          body: { settings: { optimizeFor: "cost" } },
        },
      ),
      op(
        "delete-router",
        "Delete a Model Router",
        "empty",
        "DELETE /v1/routers/{id}",
        "routers.delete",
        { pathId: ID },
      ),
      op(
        "list-router-requests",
        "List requests made through a Model Router",
        "list",
        "GET /v1/routers/{id}/requests",
        "routers.list_requests",
        { pathId: ID },
      ),
      op(
        "routed-video",
        "Routed video generation",
        "task",
        "POST /v1/generate/video",
        "generate.video.create",
        {
          type: "Generate.VideoCreateParams",
          body: {
            configId: "production-video",
            input: {
              promptText: "A paper boat drifting down a rainy street",
              aspectRatio: "16:9",
              duration: 5,
            },
          },
        },
      ),
      op(
        "routed-image",
        "Routed image generation",
        "task",
        "POST /v1/generate/image",
        "generate.image.create",
        {
          type: "Generate.ImageCreateParams",
          body: {
            configId: "production-image",
            input: {
              promptText: "A ceramic mug on a linen tablecloth",
              aspectRatio: "4:5",
            },
          },
        },
      ),
      op(
        "routed-audio",
        "Routed audio generation",
        "task",
        "POST /v1/generate/audio",
        "generate.audio.create",
        {
          type: "Generate.AudioCreateParams",
          body: {
            configId: "production-audio",
            input: {
              type: "music",
              promptText: "Gentle solo piano, evening mood",
            },
          },
        },
      ),
      op(
        "routed-mesh",
        "Routed 3D mesh generation",
        "task",
        "POST /v1/generate/mesh",
        "generate.mesh.create",
        {
          type: "Generate.MeshCreateParams",
          body: {
            configId: "production-mesh",
            input: { promptText: "A carved wooden chess knight" },
          },
        },
      ),
    ],
  },
  {
    slug: "recipes",
    title: "Recipes",
    operations: [
      op(
        "product-ad",
        "Product ad",
        "task",
        "POST /v1/recipes/product_ad",
        "recipes.product_ad",
        {
          type: "RecipeProductAdParams",
          body: {
            version: "2026-07",
            productImages: [{ uri: IMAGE }],
            productInfo: "A refillable glass water bottle",
            ratio: "1280:720",
            duration: 10,
          },
        },
      ),
      op(
        "product-swap",
        "Product swap",
        "task",
        "POST /v1/recipes/product_swap",
        "recipes.product_swap",
        {
          type: "RecipeProductSwapParams",
          body: {
            version: "2026-06",
            referenceVideo: { uri: VIDEO },
            originalProductImage: { uri: "https://example.com/original.jpg" },
            newProductImages: [{ uri: IMAGE, view: "front" }],
          },
        },
      ),
      op(
        "product-ugc",
        "Product UGC",
        "task",
        "POST /v1/recipes/product_ugc",
        "recipes.product_ugc",
        {
          type: "RecipeProductUgcParams",
          body: {
            version: "2026-06",
            characterImage: { uri: PORTRAIT },
            productImage: { uri: IMAGE },
            productInfo: "A refillable glass water bottle",
          },
        },
      ),
      op(
        "multi-shot-video",
        "Multi-shot video",
        "task",
        "POST /v1/recipes/multi_shot_video",
        "recipes.multi_shot_video",
        {
          type: "RecipeMultiShotVideoParams",
          body: {
            version: "2026-06",
            mode: "auto",
            prompt:
              "A baker opens the shop before sunrise and sells the first loaf",
            duration: 10,
          },
        },
      ),
      op(
        "ad-localization",
        "Ad localization",
        "task",
        "POST /v1/recipes/ad_localization",
        "recipes.ad_localization",
        {
          type: "RecipeAdLocalizationParams",
          body: {
            version: "2026-06",
            referenceImage: { uri: "https://example.com/ad.jpg" },
            targetLanguage: "ja",
          },
        },
      ),
      op(
        "marketing-stock-image",
        "Marketing stock image",
        "task",
        "POST /v1/recipes/marketing_stock_image",
        "recipes.marketing_stock_image",
        {
          type: "RecipeMarketingStockImageParams",
          body: {
            version: "2026-06",
            prompt: "Two colleagues reviewing a storyboard in a bright studio",
            outputCount: 1,
          },
        },
      ),
      op(
        "product-campaign-image",
        "Product campaign image",
        "task",
        "POST /v1/recipes/product_campaign_image",
        "recipes.product_campaign_image",
        {
          type: "RecipeProductCampaignImageParams",
          body: {
            version: "2026-06",
            image: { uri: IMAGE },
            prompt: "High-key editorial with hard shadows and a coral backdrop",
          },
        },
      ),
    ],
  },
  {
    slug: "workflows",
    title: "Workflows",
    operations: [
      op(
        "list-workflows",
        "List published workflows",
        "json",
        "GET /v1/workflows",
        "workflows.list",
      ),
      op(
        "get-workflow",
        "Get a workflow",
        "json",
        "GET /v1/workflows/{id}",
        "workflows.retrieve",
        { pathId: ID },
      ),
      op(
        "run-workflow",
        "Run a published workflow",
        "workflow",
        "POST /v1/workflows/{id}",
        "workflows.run",
        {
          type: "WorkflowRunParams",
          pathId: ID,
          body: {
            nodeOutputs: {
              YOUR_NODE_ID: {
                prompt: { type: "primitive", value: "A lighthouse in fog" },
              },
            },
          },
        },
      ),
      op(
        "get-workflow-invocation",
        "Get a workflow invocation",
        "json",
        "GET /v1/workflow_invocations/{id}",
        "workflow_invocations.retrieve",
        { pathId: ID },
      ),
    ],
  },
  {
    slug: "characters",
    title: "Characters",
    operations: [
      op(
        "create-avatar",
        "Create an avatar",
        "json",
        "POST /v1/avatars",
        "avatars.create",
        {
          type: "AvatarCreateParams",
          body: {
            name: "Museum guide",
            personality:
              "You are a friendly museum guide. Keep answers under three sentences.",
            referenceImage: PORTRAIT,
            voice: { type: "runway-live-preset", presetId: "clara" },
          },
        },
      ),
      op(
        "list-avatars",
        "List avatars",
        "list",
        "GET /v1/avatars",
        "avatars.list",
      ),
      op(
        "get-avatar",
        "Get an avatar",
        "json",
        "GET /v1/avatars/{id}",
        "avatars.retrieve",
        { pathId: ID },
      ),
      op(
        "update-avatar",
        "Update an avatar",
        "json",
        "PATCH /v1/avatars/{id}",
        "avatars.update",
        {
          type: "AvatarUpdateParams",
          pathId: ID,
          body: { startScript: "Hello, which gallery would you like to see?" },
        },
      ),
      op(
        "delete-avatar",
        "Delete an avatar",
        "empty",
        "DELETE /v1/avatars/{id}",
        "avatars.delete",
        { pathId: ID },
      ),
      op(
        "avatar-video",
        "Generate an avatar video",
        "task",
        "POST /v1/avatar_videos",
        "avatar_videos.create",
        {
          type: "AvatarVideoCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "runway-preset", presetId: "influencer" },
            speech: { type: "text", text: "Here is what shipped this week." },
          },
        },
      ),
      op(
        "create-realtime-session",
        "Create a realtime session",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
            maxDuration: 300,
          },
        },
      ),
      op(
        "get-realtime-session",
        "Get a realtime session",
        "json",
        "GET /v1/realtime_sessions/{id}",
        "realtime_sessions.retrieve",
        { pathId: ID },
      ),
      op(
        "cancel-realtime-session",
        "Cancel a realtime session",
        "empty",
        "DELETE /v1/realtime_sessions/{id}",
        "realtime_sessions.delete",
        { pathId: ID },
      ),
      op(
        "list-conversations",
        "List conversations",
        "list",
        "GET /v1/avatar_conversations",
        "avatar_conversations.list",
      ),
      op(
        "get-conversation",
        "Get a conversation",
        "json",
        "GET /v1/avatar_conversations/{id}",
        "avatar_conversations.retrieve",
        { pathId: ID },
      ),
      op(
        "delete-conversation",
        "Delete a conversation",
        "empty",
        "DELETE /v1/avatar_conversations/{id}",
        "avatar_conversations.delete",
        { pathId: ID },
      ),
      op(
        "avatar-usage",
        "Get avatar usage",
        "json",
        "GET /v1/avatar_usage",
        "avatars.get_usage",
        {
          type: "AvatarGetUsageParams",
          query: {
            startDate: "2026-12-01T00:00:00Z",
            endDate: "2027-01-01T00:00:00Z",
          },
        },
      ),
      op(
        "create-document",
        "Create a knowledge document",
        "json",
        "POST /v1/documents",
        "documents.create",
        {
          type: "DocumentCreateParams",
          body: {
            name: "Opening hours",
            content:
              "The museum is open from 10:00 to 18:00, Tuesday to Sunday.",
          },
        },
      ),
      op(
        "list-documents",
        "List knowledge documents",
        "list",
        "GET /v1/documents",
        "documents.list",
      ),
      op(
        "get-document",
        "Get a knowledge document",
        "json",
        "GET /v1/documents/{id}",
        "documents.retrieve",
        { pathId: ID },
      ),
      op(
        "update-document",
        "Update a knowledge document",
        "json",
        "PATCH /v1/documents/{id}",
        "documents.update",
        {
          type: "DocumentUpdateParams",
          pathId: ID,
          body: { name: "Holiday opening hours" },
        },
      ),
      op(
        "delete-document",
        "Delete a knowledge document",
        "empty",
        "DELETE /v1/documents/{id}",
        "documents.delete",
        { pathId: ID },
      ),
    ],
  },
  {
    slug: "voices",
    title: "Voices",
    operations: [
      op(
        "create-voice",
        "Create a voice",
        "json",
        "POST /v1/voices",
        "voices.create",
        {
          type: "VoiceCreateParams",
          body: {
            name: "Narrator",
            from: {
              type: "text",
              model: "eleven_ttv_v3",
              prompt:
                "A calm, low voice with a slight rasp and an unhurried pace",
            },
          },
        },
      ),
      op(
        "preview-voice",
        "Preview a voice",
        "json",
        "POST /v1/voices/preview",
        "voices.preview",
        {
          type: "VoicePreviewParams",
          body: {
            model: "eleven_ttv_v3",
            prompt:
              "A calm, low voice with a slight rasp and an unhurried pace",
          },
        },
      ),
      op("list-voices", "List voices", "list", "GET /v1/voices", "voices.list"),
      op(
        "get-voice",
        "Get a voice",
        "json",
        "GET /v1/voices/{id}",
        "voices.retrieve",
        { pathId: ID },
      ),
      op(
        "update-voice",
        "Update a voice",
        "json",
        "PATCH /v1/voices/{id}",
        "voices.update",
        {
          type: "VoiceUpdateParams",
          pathId: ID,
          body: { name: "Documentary narrator" },
        },
      ),
      op(
        "delete-voice",
        "Delete a voice",
        "empty",
        "DELETE /v1/voices/{id}",
        "voices.delete",
        { pathId: ID },
      ),
    ],
  },
  {
    slug: "organization",
    title: "Organization, usage and audit",
    operations: [
      op(
        "get-organization",
        "Get organization information",
        "json",
        "GET /v1/organization",
        "organization.retrieve",
      ),
      op(
        "query-usage",
        "Query credit usage",
        "json",
        "POST /v1/organization/usage",
        "organization.retrieve_usage",
        {
          type: "OrganizationRetrieveUsageParams",
          body: {
            startDate: "2026-12-01",
            beforeDate: "2026-12-31",
            groupBy: "tag:team",
          },
        },
      ),
      op(
        "list-workspace-members",
        "List linked workspace members",
        "list",
        "GET /v1/organization/webapp/members",
        "organization.webapp.list_members",
      ),
      op(
        "list-workspace-usage",
        "List linked workspace usage",
        "list",
        "GET /v1/organization/webapp/usage",
        "organization.webapp.list_usage",
        {
          type: "Organization.WebappListUsageParams",
          query: { from: "2026-12-01", to: "2027-01-01" },
        },
      ),
      op(
        "list-audit-logs",
        "List linked workspace audit logs",
        "list",
        "GET /v1/organization/webapp/audit_logs",
        "organization.webapp.audit_logs.list",
      ),
      op(
        "get-audit-log",
        "Get an audit log entry",
        "json",
        "GET /v1/organization/webapp/audit_logs/{eventId}",
        "organization.webapp.audit_logs.retrieve",
        { pathId: ID },
      ),
    ],
  },
];
