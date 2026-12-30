// One entry per public API operation. Every language sample is generated from this list.
// Bodies follow the examples in Runway's API reference, with its mistakes corrected.
// Where Runway shows only placeholder values, the values are ours.

const ID = "YOUR_ID";

// kind: task (poll /v1/tasks), workflow (poll /v1/workflow_invocations), wait (poll from a stored ID),
// json, list (paginated), empty
export const op = (id, title, kind, http, sdk, extra = {}) => {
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
            model: "veo3.1",
            promptText: "A cute bunny hopping in a meadow",
            ratio: "1280:720",
            duration: 8,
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
            model: "gen4_turbo",
            promptImage: "https://example.com/bunny.jpg",
            promptText: "A cute bunny hopping in a meadow",
            ratio: "1280:720",
            duration: 10,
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
            videoUri: "https://example.com/bunny.mp4",
            promptText: "Change the season to winter and add falling snow",
            keyframes: [{ uri: "https://example.com/easter-scene.jpg", at: 0 }],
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
            character: {
              type: "video",
              uri: "https://example.com/posedCharacter.mp4",
            },
            reference: {
              type: "video",
              uri: "https://example.com/actorPerformance.mp4",
            },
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
          body: {
            model: "magnific_video_upscaler_creative",
            videoUri: "https://example.com/bunny.mp4",
            resolution: "2k",
          },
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
          body: {
            model: "ruby",
            videoUri: "https://example.com/bunny.mp4",
            outputFormat: "hdr10",
          },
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
            model: "gpt_image_2_6_sunburst",
            promptText: "A serene landscape with mountains",
            ratio: "1920:1088",
            reasoningEffort: "high",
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
            imageUri: "https://example.com/photo.jpg",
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
          body: {
            model: "ideogram_vector",
            imageUri: "https://example.com/illustration.png",
            vectorizationMode: "default",
          },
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
            model: "eleven_v3",
            promptText: "[laughs] The quick brown fox jumps over the lazy dog",
            voice: { type: "runway-preset", presetId: "Leslie" },
            stability: 0.5,
            languageCode: "en",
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
            promptText: "A thunderstorm with heavy rain",
            duration: 10,
            loop: true,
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
            promptText:
              "An upbeat synthwave track with driving drums and a soaring lead synth",
            duration: 60,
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
          body: {
            model: "mirelo_sfx_2_0",
            videoUri: "https://example.com/video.mp4",
            duration: 5,
            preserveSpeech: false,
          },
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
            media: { type: "audio", uri: "https://example.com/audio.mp3" },
            voice: { type: "runway-preset", presetId: "Maggie" },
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
            audioUri: "https://example.com/audio.mp3",
            targetLang: "es",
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
          body: {
            model: "eleven_voice_isolation",
            audioUri: "https://example.com/audio.mp3",
          },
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
            audioUri: "https://example.com/audio.mp3",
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
          body: {
            model: "trellis_2",
            imageUri: "https://example.com/object.png",
          },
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
            slug: "preview-fast",
            name: "Preview (fast)",
            settings: { optimizeFor: "cost" },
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
            productImages: [
              { uri: "https://example.com/product-front.jpg" },
              { uri: "https://example.com/product-side.jpg" },
            ],
            productInfo: "Organic cold-pressed juice, 12oz glass bottle",
            userConcept:
              "Bright, refreshing summer campaign with slow dolly moves",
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
            referenceVideo: { uri: "https://example.com/reference-ad.mp4" },
            originalProductImage: {
              uri: "https://example.com/original-product.jpg",
            },
            newProductImages: [
              {
                uri: "https://example.com/new-product-front.jpg",
                view: "front",
              },
              { uri: "https://example.com/new-product-side.jpg", view: "side" },
            ],
            duration: 10,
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
            characterImage: { uri: "https://example.com/creator.jpg" },
            productImage: { uri: "https://example.com/product.jpg" },
            productInfo:
              "Wireless game controller with haptic feedback triggers",
            userConcept:
              "Enthusiastic creator tone, demonstrate the product in hand",
            duration: 15,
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
              "A lone astronaut discovers a glowing forest on a distant planet",
            duration: 10,
            ratio: "1280:720",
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
            referenceImage: { uri: "https://example.com/source-ad.jpg" },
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
            prompt:
              "Premium lifestyle photo for a sustainable travel backpack campaign, urban morning commute, natural copy space on the left",
            referenceImage: { uri: "https://example.com/brand-logo.png" },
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
            image: { uri: "https://example.com/product.jpg" },
            prompt:
              "High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K",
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
                prompt: { type: "primitive", value: "A beautiful sunset" },
                image: { type: "image", uri: "https://example.com/image.jpg" },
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
            name: "Customer Support Agent",
            referenceImage: "https://example.com/reference.jpg",
            personality:
              "You are a helpful customer support agent. Be friendly and concise.",
            voice: { type: "runway-live-preset", presetId: "adrian" },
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
          body: { name: "Updated Avatar Name" },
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
            speech: {
              type: "text",
              text: "Welcome to Runway! I can help you create amazing videos.",
              voice: { type: "preset", presetId: "clara" },
            },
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
            avatar: { type: "custom", avatarId: "YOUR_ID" },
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
            name: "Product FAQ",
            content: "# Product FAQ\n\n## What is your return policy?\n...",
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
          body: { name: "Updated Product FAQ" },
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
            name: "My Custom Voice",
            from: {
              type: "text",
              prompt: "A warm, friendly voice with a slight British accent",
              model: "eleven_ttv_v3",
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
            prompt: "A warm, friendly voice with a slight British accent",
            model: "eleven_ttv_v3",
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
          body: { name: "My Updated Voice" },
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
