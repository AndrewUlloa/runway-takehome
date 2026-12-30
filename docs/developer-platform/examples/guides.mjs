// One entry per request that Runway's guides show, beyond the API reference examples.
// `from` names the page and position of each Runway snippet that an entry matches.
import { op } from "./operations.mjs";

const EIFFEL =
  "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg";
const STARRY =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1513px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg";
const ID = "YOUR_ID";
const DRAFT = "11111111-1111-4111-8111-111111111111";

const PATHS = {
  text_to_video: "TextToVideoCreateParams",
  image_to_video: "ImageToVideoCreateParams",
  video_to_video: "VideoToVideoCreateParams",
  text_to_image: "TextToImageCreateParams",
  image_upscale: "ImageUpscaleCreateParams",
  image_to_mesh: "ImageToMeshCreateParams",
  text_to_speech: "TextToSpeechCreateParams",
  speech_to_speech: "SpeechToSpeechCreateParams",
};
const task = (id, title, path, body, from, extra = {}) =>
  op(id, title, "task", `POST /v1/${path}`, `${path}.create`, {
    type: PATHS[path],
    body,
    from,
    ...extra,
  });
const routed = (id, title, medium, input, from, extra = {}) =>
  op(
    id,
    title,
    "task",
    `POST /v1/generate/${medium}`,
    `generate.${medium}.create`,
    {
      type: `Generate.${medium[0].toUpperCase()}${medium.slice(1)}CreateParams`,
      body: { configId: "preview-fast", ...extra, input },
      from,
    },
  );
const refs = (page, ...numbers) => numbers.map((n) => `${page}#${n}`);

const timelapse = {
  model: "seedance2_5",
  promptImage: EIFFEL,
  promptText: "A timelapse on a sunny day with clouds flying by",
  ratio: "1280:720",
  duration: 5,
};
const sunset = {
  model: "gen4_image",
  promptText: "A beautiful sunset over a calm ocean",
  ratio: "1360:768",
};
const eiffelInput = {
  referenceImages: [{ uri: EIFFEL, role: "first" }],
  promptText: "A timelapse on a sunny day with clouds flying by",
  aspectRatio: "16:9",
  duration: 5,
};
const support = "You are a helpful customer support agent...";

export const guides = [
  {
    slug: "guides-first-calls",
    title: "First calls",
    operations: [
      task(
        "home-text-to-video",
        "Make a video from text",
        "text_to_video",
        {
          model: "seedance2_5",
          promptText:
            "A serene mountain landscape at sunrise with mist rolling through the valleys",
          ratio: "1280:720",
          duration: 5,
        },
        [...refs("/", 0, 1), ...refs("/guides/using-the-api/", 7, 8)],
      ),
      task(
        "quickstart-image",
        "Quickstart: make an image",
        "text_to_image",
        {
          model: "seedream5_flash",
          promptText:
            "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography",
          ratio: "1024:1024",
        },
        refs("/guides/quickstart/", 13, 14, 16, 18, 19),
      ),
      task(
        "quickstart-video",
        "Quickstart: turn the image into a video",
        "image_to_video",
        {
          model: "seedance2_5_flash",
          promptImage: "https://example.com/penguin.png",
          promptText:
            "The penguin waddles to the edge of the ice and dives into the ocean with a splash",
          ratio: "960:960",
          duration: 5,
        },
        refs("/guides/quickstart/", 20, 21, 23, 25),
      ),
      task(
        "image-link-to-video",
        "Make a video from an image link",
        "image_to_video",
        timelapse,
        refs("/guides/using-the-api/", 1, 3, 4),
      ),
      task(
        "image-file-to-video",
        "Make a video from an image file",
        "image_to_video",
        { ...timelapse, promptImage: { file: "example.png" } },
        refs("/guides/using-the-api/", 5, 6),
      ),
      task(
        "image-with-references",
        "Make an image from two reference images",
        "text_to_image",
        {
          model: "gen4_image",
          promptText: "@EiffelTower painted in the style of @StarryNight",
          ratio: "1920:1080",
          referenceImages: [
            { uri: EIFFEL, tag: "EiffelTower" },
            { uri: STARRY, tag: "StarryNight" },
          ],
        },
        refs("/guides/using-the-api/", 9, 10, 11),
      ),
      task(
        "image-with-file-reference",
        "Make an image from a reference file",
        "text_to_image",
        {
          model: "gen4_image",
          promptText: "@bunny facing the camera",
          ratio: "1920:1080",
          referenceImages: [{ uri: { file: "example.png" }, tag: "bunny" }],
        },
        refs("/guides/using-the-api/", 12, 13),
      ),
      task(
        "tag-a-request",
        "Tag a request",
        "image_to_video",
        timelapse,
        [
          ...refs("/usage/request-tags/", 0, 1, 2),
          ...refs("/guides/using-the-api/", 14),
        ],
        { headers: { "X-Runway-Tags": "team:growth,env:prod,campaign-q4" } },
      ),
    ],
  },
  {
    slug: "guides-waiting",
    title: "Waiting for a result",
    operations: [
      task(
        "wait-for-output",
        "Create a task and wait",
        "text_to_image",
        sunset,
        refs("/api-details/sdks/", 4, 6, 7, 13, 14),
      ),
      task(
        "store-the-id",
        "Store the task ID, then wait",
        "text_to_image",
        sunset,
        refs("/api-details/sdks/", 5),
        { showId: true },
      ),
      task(
        "limit-the-wait",
        "Stop waiting after five minutes",
        "text_to_image",
        sunset,
        refs("/api-details/sdks/", 8, 15),
        { timeout: 300 },
      ),
      op(
        "wait-from-id",
        "Wait for a task you stored",
        "wait",
        "GET /v1/tasks/{id}",
        "tasks.retrieve",
        { pathId: ID, from: refs("/api-details/sdks/", 12, 16) },
      ),
      op(
        "read-task",
        "Read a task once",
        "json",
        "GET /v1/tasks/{id}",
        "tasks.retrieve",
        { pathId: ID, from: refs("/api-details/sdks/", 1, 2) },
      ),
      op(
        "wait-from-run-id",
        "Wait for a workflow run you stored",
        "wait",
        "GET /v1/workflow_invocations/{id}",
        "workflow_invocations.retrieve",
        { pathId: ID, from: [] },
      ),
    ],
  },
  {
    slug: "guides-models",
    title: "Model features",
    operations: [
      task(
        "reference-everything",
        "Guide a video with image, video and audio references",
        "text_to_video",
        {
          model: "pixverse_v7",
          promptText:
            "@hero walks through the neon alley from @Image2 matching the camera motion in @Video1 with the rain ambience from @Audio1",
          references: [
            { uri: "https://example.com/hero.png", tag: "hero" },
            { uri: "https://example.com/alley.png" },
          ],
          referenceVideos: [
            { type: "video", uri: "https://example.com/motion.mp4" },
          ],
          referenceAudio: [
            { type: "audio", uri: "https://example.com/rain.mp3" },
          ],
          resolution: "720p",
          ratio: "auto",
          duration: 8,
          audio: true,
        },
        refs("/guides/models/", 0),
      ),
      task(
        "multi-shot-prompt",
        "Write several shots in one prompt",
        "text_to_video",
        {
          model: "kling_4",
          promptText: [
            "An 8-second film with exactly three distinct camera shots and hard cuts at 2 seconds and 6 seconds. Keep the same objects and kitchen throughout. No dissolves, no text, no extra shots.",
            "SHOT 1 — 0–2 seconds: SHOT 1. Wide frontal view of a glossy red ceramic teapot and a white cup on a pale wooden table in a sunlit kitchen. A hand reaches for the teapot. Locked camera. Photorealistic.",
            "SHOT 2 — 2–6 seconds: SHOT 2. Hard cut to a tight side close-up of the same glossy red ceramic teapot pouring amber tea into the same white cup on the pale wooden table. Only the spout, tea stream and cup are visible. Photorealistic.",
            "SHOT 3 — 6–8 seconds: SHOT 3. Hard cut to a directly overhead view of the same white cup full of amber tea beside the same red ceramic teapot on the pale wooden table. The hand exits. Locked camera. Photorealistic.",
          ].join("\n"),
          ratio: "1280:720",
          duration: 8,
        },
        refs("/guides/models/", 1),
      ),
      task(
        "kling-draft",
        "Make a cheaper draft with Kling 4.5",
        "text_to_video",
        {
          model: "kling_4_5",
          promptText:
            "A wide tracking shot of a commuter train crossing a snowy iron bridge at dusk",
          ratio: "1920:1080",
          duration: 5,
          draft: true,
        },
        refs("/guides/models/", 2),
      ),
      task(
        "kling-finish-draft",
        "Finish a Kling 4.5 draft",
        "text_to_video",
        { model: "kling_4_5", draftTaskId: DRAFT },
        refs("/guides/models/", 3),
      ),
      task(
        "seedance-draft",
        "Make a cheaper draft with Seedance 2.5",
        "text_to_video",
        {
          model: "seedance2_5",
          promptText: "A red panda walks through a lantern-lit alley",
          ratio: "1280:720",
          duration: 5,
          draft: true,
        },
        refs("/guides/models/", 16),
      ),
      task(
        "seedance-finish-draft",
        "Finish a Seedance 2.5 draft",
        "text_to_video",
        { model: "seedance2_5", draftTaskId: DRAFT },
        refs("/guides/models/", 17),
      ),
      task(
        "seedance-4k",
        "Make a 4K video with Seedance 2.5",
        "text_to_video",
        {
          model: "seedance2_5",
          promptText: "A red panda walks through a lantern-lit alley",
          ratio: "3840:2160",
          duration: 5,
        },
        refs("/guides/models/", 15),
      ),
      task(
        "seedance-edit",
        "Edit a video with Seedance 2.5",
        "video_to_video",
        {
          model: "seedance2_5",
          promptVideo: "https://example.com/input.mp4",
          promptText: "Change the jacket to red leather",
          mode: "edit",
          duration: "auto",
        },
        refs("/guides/models/", 18),
      ),
      task(
        "happywan-hdr",
        "Make a 4K HDR video with HappyWan Prime",
        "text_to_video",
        {
          model: "happywan_prime",
          promptText:
            "The camera follows a surfer through a breaking wave into bright sunlight.",
          ratio: "3840:2160",
          dynamicRange: "hdr",
          duration: 5,
        },
        refs("/guides/models/", 12),
        { untyped: true, extra: ["dynamicRange"] },
      ),
      task(
        "happywan-image",
        "Animate an image in 4K with HappyWan Prime",
        "image_to_video",
        {
          model: "happywan_prime",
          promptImage: [{ uri: "https://example.com/coast.jpg" }],
          promptText:
            "A fishing boat crosses the bay in the soft light of dawn.",
          ratio: "4096:2160",
        },
        refs("/guides/models/", 13),
        { untyped: true },
      ),
      task(
        "happywan-edit",
        "Edit a video in 4K HDR with HappyWan Prime",
        "video_to_video",
        {
          model: "happywan_prime",
          mode: "edit",
          promptVideo: "https://example.com/bay.mp4",
          promptText: "Add a bank of low mist drifting across the water.",
          ratio: "auto_4k",
          dynamicRange: "hdr",
        },
        refs("/guides/models/", 14),
        { untyped: true, extra: ["dynamicRange"] },
      ),
      task(
        "trellis-mesh",
        "Set the detail of a 3D mesh",
        "image_to_mesh",
        {
          model: "trellis_2",
          imageUri: "https://example.com/object.png",
          resolution: 1024,
          textureSize: 2048,
        },
        refs("/guides/models/", 4),
      ),
      task(
        "mesh-from-two-views",
        "Make a 3D mesh from two views",
        "image_to_mesh",
        {
          model: "hunyuan_3d_3_1_pro",
          referenceImages: [
            { uri: "https://example.com/front.png", type: "front" },
            { uri: "https://example.com/left.png", type: "left" },
          ],
        },
        refs("/guides/models/", 5),
      ),
      task(
        "seedream-pro-layers",
        "Split an image into layers with Seedream 5 Pro",
        "text_to_image",
        {
          model: "seedream5_pro_layers",
          referenceImages: [{ uri: "https://example.com/source.png" }],
          promptText: "Separate the title, plant, cup, and sun into layers",
          resolution: "2k",
          optimizePromptMode: "standard",
          outputFormat: "png",
        },
        refs("/guides/models/", 6),
      ),
      task(
        "seedream-layers",
        "Split an image into layers with Seedream 5.5",
        "text_to_image",
        {
          model: "seedream5.5_layers",
          referenceImages: [{ uri: "https://example.com/source.png" }],
          promptText: "Separate the title, plant, cup, and sun into layers",
          resolution: "2k",
          outputFormat: "png",
          maxImages: 12,
        },
        refs("/guides/models/", 7),
      ),
      task(
        "nano-banana-mask",
        "Edit part of an image with a mask",
        "text_to_image",
        {
          model: "nano_banana_3",
          promptText: "Replace the sky with a sunset",
          referenceImages: [{ uri: "https://example.com/photo.png" }],
          maskUri: "https://example.com/sky-mask.png",
        },
        refs("/guides/models/", 8),
      ),
      task(
        "nano-banana-svg",
        "Make an SVG design",
        "text_to_image",
        {
          model: "nano_banana_3",
          promptText:
            "A poster titled SLOW MORNINGS with a coffee cup illustration",
          ratio: "1530:2720",
          outputFormat: "svg",
        },
        refs("/guides/models/", 9),
      ),
      task(
        "nano-banana-layers",
        "Split an image into layers with Nano Banana 3",
        "text_to_image",
        {
          model: "nano_banana_3_layers",
          referenceImages: [{ uri: "https://example.com/source.png" }],
          promptText: "Separate the title, plant, cup, and sun into layers",
        },
        refs("/guides/models/", 10),
      ),
      task(
        "nano-banana-upscale",
        "Upscale an image to 4K with Nano Banana 3",
        "image_upscale",
        {
          model: "nano_banana_3_upscale",
          imageUri: "https://example.com/photo.png",
          resolution: "4k",
        },
        refs("/guides/models/", 11),
      ),
      ...[
        ["first-frame", "Start from an image", [["image", "first"]], 3],
        ["last-frame", "End on an image", [["image", "last"]], 4],
        [
          "first-and-last-frame",
          "Set the first and last frame",
          [
            ["image1", "first"],
            ["image2", "last"],
          ],
          5,
        ],
      ].map(([id, title, frames, n]) =>
        task(
          id,
          title,
          "image_to_video",
          {
            model: "veo3.1",
            promptImage: frames.map(([name, position]) => ({
              uri: `https://example.com/${name}.jpg`,
              position,
            })),
            promptText: "The light slowly changes from morning to evening",
            ratio: "1280:720",
            duration: 8,
          },
          refs(
            "/api-details/versions/2024-11-06/",
            ...(n === 3 ? [2, 3] : [n]),
          ),
        ),
      ),
      task(
        "speech-to-speech-video",
        "Change the voice in a video",
        "speech_to_speech",
        {
          model: "eleven_multilingual_sts_v2",
          media: { type: "video", uri: "https://example.com/video.mp4" },
          voice: { type: "runway-preset", presetId: "Noah" },
        },
        [],
      ),
    ],
  },
  {
    slug: "guides-routers-recipes-workflows",
    title: "Model Routers, Recipes and Workflows",
    operations: [
      routed(
        "router-video",
        "Route a video",
        "video",
        eiffelInput,
        refs("/model-routers/generating/", 0, 1, 2),
      ),
      routed(
        "router-image",
        "Route an image",
        "image",
        {
          promptText:
            "A product photo of a ceramic mug on a marble counter, soft daylight",
          aspectRatio: "1:1",
          resolution: "2k",
        },
        refs("/model-routers/generating/", 3, 4, 5),
      ),
      routed(
        "router-audio",
        "Route audio",
        "audio",
        {
          type: "speech",
          promptText:
            "Welcome to the studio. Today we are testing routed audio.",
        },
        refs("/model-routers/generating/", 6, 7, 8),
      ),
      op(
        "router-dry-run",
        "Check a routed request without running it",
        "json",
        "POST /v1/generate/video",
        "generate.video.create",
        {
          type: "Generate.VideoCreateParams",
          body: { configId: "preview-fast", dryRun: true, input: eiffelInput },
          untyped: true,
          extra: ["dryRun"],
          from: refs("/model-routers/generating/", 9),
        },
      ),
      op(
        "stock-image-single",
        "Make one marketing image at medium quality",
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
            outputCount: 1,
            quality: "medium",
          },
          from: refs("/recipes/marketing-stock-image/", 3, 4, 5),
        },
      ),
      op(
        "multi-shot-custom",
        "Plan each shot of a multi-shot video",
        "task",
        "POST /v1/recipes/multi_shot_video",
        "recipes.multi_shot_video",
        {
          type: "RecipeMultiShotVideoParams",
          body: {
            version: "2026-06",
            mode: "custom",
            duration: 10,
            ratio: "1280:720",
            shots: [
              {
                prompt:
                  "Wide establishing shot of the product on a kitchen counter at sunrise",
                duration: 3,
              },
              {
                prompt: "Close-up of a hand picking up the product",
                duration: 3,
              },
              {
                prompt: "Product hero shot rotating against a clean background",
                duration: 4,
              },
            ],
          },
          from: refs("/recipes/multi-shot-video/", 3, 4, 5),
        },
      ),
      op(
        "run-workflow-guide",
        "Run a workflow with your own inputs",
        "workflow",
        "POST /v1/workflows/{id}",
        "workflows.run",
        {
          type: "WorkflowRunParams",
          pathId: "YOUR_WORKFLOW_ID",
          timeout: 1800,
          body: {
            nodeOutputs: {
              TEXT_NODE_ID: {
                prompt: {
                  type: "primitive",
                  value: "A timelapse on a sunny day with clouds flying by",
                },
              },
              IMAGE_NODE_ID: { image: { type: "image", uri: EIFFEL } },
            },
          },
          from: refs("/workflows/running/", 1, 2, 3),
        },
      ),
    ],
  },
  {
    slug: "guides-characters",
    title: "Characters guides",
    operations: [
      op(
        "support-avatar",
        "Create a support character",
        "json",
        "POST /v1/avatars",
        "avatars.create",
        {
          type: "AvatarCreateParams",
          body: {
            name: "Support Agent",
            referenceImage: "https://example.com/avatar.png",
            voice: { type: "runway-live-preset", presetId: "clara" },
            personality: support,
          },
          from: refs("/characters/concepts/", 1, 2, 5, 6),
        },
      ),
      op(
        "session-with-overrides",
        "Change the personality for one session",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
            personality:
              "You are a helpful support agent for Acme Corp.\nThe customer's name is Sam and they are on the Pro plan.\nAddress them by name. Be aware of their plan limits when answering billing questions.",
            startScript:
              "Hi Sam! I'm your Acme support assistant. How can I help you today?",
          },
          from: refs("/characters/concepts/", 3, 4),
        },
      ),
      op(
        "session-with-tools",
        "Give a character a server tool",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
            tools: [
              {
                type: "backend_rpc",
                name: "check_order_status",
                description:
                  "Look up a customer order by ID and return the current shipping status",
                timeoutSeconds: 6,
                parameters: [
                  {
                    type: "string",
                    name: "order_id",
                    description: "The order ID, e.g. ORD-12345",
                  },
                ],
              },
            ],
          },
          from: refs("/characters/tools/server-tools/", 0),
        },
      ),
      op(
        "session-with-weather-tool",
        "Change a tool's time limit",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
            tools: [
              {
                type: "backend_rpc",
                name: "fetch_weather",
                description: "Get current weather for a city",
                timeoutSeconds: 8,
                parameters: [
                  { type: "string", name: "city", description: "City name" },
                ],
              },
            ],
          },
          from: refs("/characters/tools/server-tools/", 3),
        },
      ),
      op(
        "session-with-ticket-tool",
        "Use every kind of tool parameter",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
            personality:
              "You are a helpful shopping assistant.\nWhen the user asks about an order, use check_order_status to look up the details before answering.\nAlways confirm the order ID before looking it up.",
            tools: [
              {
                type: "backend_rpc",
                name: "check_order_status",
                description:
                  "Look up a customer order by ID when the user asks about delivery, tracking, or order updates. Returns the current status and estimated arrival date.",
                parameters: [
                  {
                    type: "string",
                    name: "order_id",
                    description:
                      "The order ID mentioned by the user, typically in the format ORD-12345",
                  },
                ],
              },
              {
                type: "backend_rpc",
                name: "create_support_ticket",
                description:
                  "Create a support ticket when the user reports a problem. Collect the issue details and priority before calling.",
                timeoutSeconds: 6,
                parameters: [
                  {
                    type: "string",
                    name: "subject",
                    description: "A short summary of the issue",
                  },
                  {
                    type: "string",
                    name: "priority",
                    description: "Urgency level for the support ticket",
                    enum: ["low", "medium", "high", "critical"],
                  },
                  {
                    type: "array",
                    name: "tags",
                    description: "Keywords to tag the support ticket with",
                    items: { type: "string" },
                  },
                  {
                    type: "object",
                    name: "address",
                    description: "Shipping address for the order",
                    properties: [
                      {
                        type: "string",
                        name: "street",
                        description: "Street address",
                      },
                      {
                        type: "string",
                        name: "city",
                        description: "City name",
                      },
                      {
                        type: "string",
                        name: "zip",
                        description: "ZIP or postal code",
                      },
                    ],
                  },
                  {
                    type: "boolean",
                    name: "notify_customer",
                    description:
                      "Whether to send a confirmation email to the user",
                    required: false,
                  },
                ],
              },
            ],
          },
          from: refs("/characters/tools/best-practices/", 0, 1, 2, 3, 4, 5, 6),
        },
      ),
      op(
        "conversation-transcript",
        "Read the transcript and recording",
        "json",
        "GET /v1/avatar_conversations/{id}",
        "avatar_conversations.retrieve",
        {
          pathId: "YOUR_SESSION_ID",
          from: [
            ...refs("/characters/concepts/", 7, 8, 9),
            ...refs("/characters/tools/reference/", 1),
          ],
        },
      ),
      op(
        "conversation-list",
        "List a character's conversations",
        "list",
        "GET /v1/avatar_conversations",
        "avatar_conversations.list",
        { from: refs("/characters/tools/reference/", 0) },
      ),
      op(
        "design-voice",
        "Design a voice from a description",
        "json",
        "POST /v1/voices",
        "voices.create",
        {
          type: "VoiceCreateParams",
          body: {
            name: "Brand Ambassador",
            from: {
              type: "text",
              prompt:
                "A warm, friendly voice with a slight British accent. Speaks at a measured pace with a professional yet approachable tone.",
              model: "eleven_ttv_v3",
            },
          },
          from: refs("/characters/custom-voice/", 0, 1),
        },
      ),
      op(
        "clone-voice",
        "Clone a voice from a recording",
        "json",
        "POST /v1/voices",
        "voices.create",
        {
          type: "VoiceCreateParams",
          body: {
            name: "Cloned Narrator",
            from: {
              type: "audio",
              audio: "https://example.com/voice-sample.mp3",
            },
          },
          from: refs("/characters/custom-voice/", 2, 3),
        },
      ),
      op(
        "voice-status",
        "Check if a voice is ready",
        "json",
        "GET /v1/voices/{id}",
        "voices.retrieve",
        {
          pathId: "YOUR_VOICE_ID",
          from: refs("/characters/custom-voice/", 4, 5),
        },
      ),
      op(
        "voice-list",
        "List your voices",
        "list",
        "GET /v1/voices",
        "voices.list",
        { from: refs("/characters/custom-voice/", 11, 12) },
      ),
      task(
        "speech-with-custom-voice",
        "Make speech with your own voice",
        "text_to_speech",
        {
          model: "eleven_v4",
          promptText: "Welcome! Let me walk you through what is new.",
          voice: { type: "custom", id: "YOUR_VOICE_ID" },
        },
        refs("/characters/custom-voice/", 6),
      ),
      op(
        "avatar-set-voice",
        "Give a character your own voice",
        "json",
        "PATCH /v1/avatars/{id}",
        "avatars.update",
        {
          type: "AvatarUpdateParams",
          pathId: ID,
          body: { voice: { type: "custom", id: "YOUR_VOICE_ID" } },
          from: refs("/characters/custom-voice/", 7, 8),
        },
      ),
      op(
        "avatar-with-custom-voice",
        "Create a character with your own voice",
        "json",
        "POST /v1/avatars",
        "avatars.create",
        {
          type: "AvatarCreateParams",
          body: {
            name: "Support Agent",
            referenceImage: "https://example.com/avatar.png",
            voice: { type: "custom", id: "YOUR_VOICE_ID" },
            personality: support,
          },
          from: refs("/characters/custom-voice/", 9, 10),
        },
      ),
      op(
        "faq-document",
        "Create a knowledge document",
        "json",
        "POST /v1/documents",
        "documents.create",
        {
          type: "DocumentCreateParams",
          body: {
            name: "Product FAQ",
            content:
              "# Product FAQ\n\n## What is your return policy?\n\nWe offer a 30-day return policy...",
          },
          from: refs("/characters/documents/", 0, 1),
        },
      ),
      op(
        "faq-document-update",
        "Replace a document's text",
        "json",
        "PATCH /v1/documents/{id}",
        "documents.update",
        {
          type: "DocumentUpdateParams",
          pathId: "YOUR_DOCUMENT_ID",
          body: {
            name: "Updated Product FAQ",
            content:
              "# Product FAQ\n\n## What is your return policy?\n\nWe now offer a 60-day return policy...",
          },
          from: refs("/characters/documents/", 2, 3),
        },
      ),
      op(
        "avatar-set-documents",
        "Link documents to a character",
        "json",
        "PATCH /v1/avatars/{id}",
        "avatars.update",
        {
          type: "AvatarUpdateParams",
          pathId: ID,
          body: { documentIds: ["YOUR_DOCUMENT_ID"] },
          from: refs("/characters/documents/", 4, 5),
        },
      ),
      op(
        "session-with-documents",
        "Start a session",
        "json",
        "POST /v1/realtime_sessions",
        "realtime_sessions.create",
        {
          type: "RealtimeSessionCreateParams",
          body: {
            model: "gwm1_avatars",
            avatar: { type: "custom", avatarId: ID },
          },
          from: refs("/characters/documents/", 6, 7),
        },
      ),
    ],
  },
  {
    slug: "guides-usage",
    title: "Usage and workspace reports",
    operations: [
      op(
        "usage-by-tag",
        "Filter and group usage by tag",
        "json",
        "POST /v1/organization/usage",
        "organization.retrieve_usage",
        {
          type: "OrganizationRetrieveUsageParams",
          body: {
            startDate: "2026-11-01",
            beforeDate: "2026-12-01",
            tags: ["env:prod"],
            groupBy: "tag:team",
          },
          from: refs("/usage/request-tags/", 3, 4, 5),
        },
      ),
      op(
        "month-of-usage",
        "Export a month of workspace usage",
        "list",
        "GET /v1/organization/webapp/usage",
        "organization.webapp.list_usage",
        {
          type: "Organization.WebappListUsageParams",
          query: { from: "2026-01-01T00:00:00Z", to: "2026-02-01T00:00:00Z" },
          from: refs("/usage/workspace-reporting/", 0, 1, 2, 4),
        },
      ),
      op(
        "usage-for-workspaces",
        "Report on chosen workspaces",
        "list",
        "GET /v1/organization/webapp/usage",
        "organization.webapp.list_usage",
        {
          type: "Organization.WebappListUsageParams",
          query: {
            from: "2026-01-01T00:00:00Z",
            to: "2026-02-01T00:00:00Z",
            organizationId: "0195a3f2-1e5f-7abc-8def-0123456789ab",
            workspaceIds: "6789,6790",
          },
          from: refs("/usage/workspace-reporting/", 5),
        },
      ),
      op(
        "usage-for-one-day",
        "Export one day on a schedule",
        "list",
        "GET /v1/organization/webapp/usage",
        "organization.webapp.list_usage",
        {
          type: "Organization.WebappListUsageParams",
          query: { from: "2026-01-20T00:00:00Z", to: "2026-01-21T00:00:00Z" },
          from: refs("/usage/workspace-reporting/", 15),
        },
      ),
      op(
        "member-snapshot",
        "List workspace members",
        "list",
        "GET /v1/organization/webapp/members",
        "organization.webapp.list_members",
        {
          type: "Organization.WebappListMembersParams",
          query: { limit: 100 },
          from: refs("/usage/workspace-reporting/", 8, 9),
        },
      ),
      op(
        "audit-log-filter",
        "Read member changes in the audit log",
        "list",
        "GET /v1/organization/webapp/audit_logs",
        "organization.webapp.audit_logs.list",
        {
          type: "Organization.Webapp.AuditLogListParams",
          query: {
            actions: "MemberInvited,MemberRemoved",
            from: "2026-01-01T00:00:00Z",
            to: "2026-02-01T00:00:00Z",
          },
          from: refs("/usage/workspace-reporting/", 11),
        },
      ),
      op(
        "audit-log-event",
        "Read one audit log event",
        "json",
        "GET /v1/organization/webapp/audit_logs/{eventId}",
        "organization.webapp.audit_logs.retrieve",
        { pathId: ID, from: refs("/usage/workspace-reporting/", 13) },
      ),
    ],
  },
];
