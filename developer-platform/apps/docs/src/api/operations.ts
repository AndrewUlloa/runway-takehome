// The operations, in reading order, and what each page says about them. The
// fields come from spec.json.

import type { Text } from "./text";

export interface Operation {
  /** The page's address, /api/<id>. */
  id: string;
  /** The method and path, as in spec.json. */
  at: string;
  title: string;
  /** One sentence under the title, and in search results. */
  summary: string;
  /** Things to know before calling it. `code` and [links](/address) work. */
  notes?: readonly string[];
  /** What the result is for: a task or a run to wait for, or one page of a list. */
  returns?: "task" | "run" | "page";
}

export interface OperationGroup {
  title: string;
  /** One line on the front page. */
  text: string;
  operations: readonly Operation[];
}

const task = (
  id: string,
  path: string,
  title: string,
  summary: string,
  notes?: readonly string[],
): Operation => ({
  id,
  at: `POST ${path}`,
  title,
  summary,
  notes,
  returns: "task",
});
const op = (
  id: string,
  at: string,
  title: string,
  summary: string,
  notes?: readonly string[],
): Operation => ({ id, at, title, summary, notes });
const list = (
  id: string,
  path: string,
  title: string,
  summary: string,
  notes?: readonly string[],
): Operation => ({
  id,
  at: `GET ${path}`,
  title,
  summary,
  notes,
  returns: "page",
});

const DRY_RUN =
  "Set `dryRun` to `true` to see the model and the price without making anything.";
const SHAPE = "Send only the fields you want to change.";

export const GROUPS: readonly OperationGroup[] = [
  {
    title: "Video",
    text: "Make a video, change one, or raise its quality.",
    operations: [
      task(
        "text-to-video",
        "/v1/text_to_video",
        "Text to video",
        "Starts a task that turns a written prompt into a video.",
      ),
      task(
        "image-to-video",
        "/v1/image_to_video",
        "Image to video",
        "Starts a task that turns an image into a video.",
      ),
      task(
        "video-to-video",
        "/v1/video_to_video",
        "Video to video",
        "Starts a task that changes a video you already have.",
      ),
      task(
        "character-performance",
        "/v1/character_performance",
        "Character performance",
        "Starts a task that makes a character move and speak like the person in your clip.",
      ),
      task(
        "video-upscale",
        "/v1/video_upscale",
        "Upscale video",
        "Starts a task that makes a video sharper or smoother.",
      ),
      task(
        "video-to-hdr",
        "/v1/video_to_hdr",
        "Video to HDR",
        "Starts a task that turns a standard video into HDR.",
      ),
    ],
  },
  {
    title: "Image",
    text: "Make and edit images, enlarge them, or turn them into vectors.",
    operations: [
      task(
        "text-to-image",
        "/v1/text_to_image",
        "Text or image to image",
        "Starts a task that makes an image from a prompt, with or without reference images.",
      ),
      task(
        "image-upscale",
        "/v1/image_upscale",
        "Upscale image",
        "Starts a task that makes an image larger and sharper.",
        [
          "Each side of the image must be from 300 to 8,000 pixels. The result can have up to 25,300,000 pixels in all.",
        ],
      ),
      task(
        "image-to-vector",
        "/v1/image_to_vector",
        "Image to vector",
        "Starts a task that turns an image into an SVG file.",
      ),
    ],
  },
  {
    title: "Audio",
    text: "Make speech, music and sound effects, or change a recording.",
    operations: [
      task(
        "text-to-speech",
        "/v1/text_to_speech",
        "Text to speech",
        "Starts a task that reads your text aloud.",
      ),
      task(
        "sound-effect",
        "/v1/sound_effect",
        "Sound effect",
        "Starts a task that makes a sound effect from a description.",
      ),
      task(
        "text-to-music",
        "/v1/text_to_music",
        "Text to music",
        "Starts a task that writes and plays music from a description.",
      ),
      task(
        "video-to-audio",
        "/v1/video_to_audio",
        "Video to audio",
        "Starts a task that makes sound to match a video. You get the sound, not a new video.",
      ),
      task(
        "speech-to-speech",
        "/v1/speech_to_speech",
        "Speech to speech",
        "Starts a task that gives a recording or a video another voice.",
      ),
      task(
        "voice-dubbing",
        "/v1/voice_dubbing",
        "Voice dubbing",
        "Starts a task that dubs a recording into another language.",
      ),
      task(
        "voice-isolation",
        "/v1/voice_isolation",
        "Voice isolation",
        "Starts a task that removes everything but the voice from a recording.",
        ["The recording must be from 4.6 seconds to one hour long."],
      ),
      task(
        "audio-to-audio",
        "/v1/audio_to_audio",
        "Transform audio",
        "Starts a task that pulls the sounds you describe out of a recording, each as its own file.",
        [
          "Neither official SDK has this endpoint yet, so the Python and Node.js samples use plain HTTP.",
        ],
      ),
    ],
  },
  {
    title: "3D",
    text: "Make a 3D mesh from words or pictures.",
    operations: [
      task(
        "text-to-mesh",
        "/v1/text_to_mesh",
        "Text to 3D mesh",
        "Starts a task that makes a 3D mesh from a description, as a GLB file.",
      ),
      task(
        "image-to-mesh",
        "/v1/image_to_mesh",
        "Image to 3D mesh",
        "Starts a task that makes a 3D mesh from one or more pictures of an object, as a GLB file.",
      ),
    ],
  },
  {
    title: "Model Routers",
    text: "Let Runway pick the model for each request, by your rules.",
    operations: [
      op(
        "create-router",
        "POST /v1/routers",
        "Create a Model Router",
        "Saves a set of rules for picking a model.",
      ),
      list(
        "list-routers",
        "/v1/routers",
        "List Model Routers",
        "Lists your Model Routers.",
      ),
      op(
        "get-router",
        "GET /v1/routers/{id}",
        "Get a Model Router",
        "Reads one Model Router and its rules.",
      ),
      op(
        "update-router",
        "PATCH /v1/routers/{id}",
        "Update a Model Router",
        "Changes a Model Router's name or rules.",
        [SHAPE],
      ),
      op(
        "delete-router",
        "DELETE /v1/routers/{id}",
        "Delete a Model Router",
        "Deletes a Model Router. Requests that name it then fail.",
      ),
      list(
        "list-router-requests",
        "/v1/routers/{id}/requests",
        "List Model Router requests",
        "Lists the requests a Model Router handled, with the ones that failed. Dry runs aren't listed.",
      ),
      task(
        "routed-video",
        "/v1/generate/video",
        "Routed video",
        "Starts a video task on the model your Model Router picks.",
        [DRY_RUN],
      ),
      task(
        "routed-image",
        "/v1/generate/image",
        "Routed image",
        "Starts an image task on the model your Model Router picks.",
        [DRY_RUN],
      ),
      task(
        "routed-audio",
        "/v1/generate/audio",
        "Routed audio",
        "Starts an audio task on the model your Model Router picks.",
        [DRY_RUN],
      ),
      task(
        "routed-mesh",
        "/v1/generate/mesh",
        "Routed 3D mesh",
        "Starts a 3D task on the model your Model Router picks.",
        [DRY_RUN],
      ),
    ],
  },
  {
    title: "Recipes",
    text: "Finished kinds of work, such as an ad, in one request.",
    operations: [
      task(
        "product-ad",
        "/v1/recipes/product_ad",
        "Product ad",
        "Starts a task that makes a video ad from pictures of your product.",
      ),
      task(
        "product-swap",
        "/v1/recipes/product_swap",
        "Product swap",
        "Starts a task that replaces the product in a video with yours.",
      ),
      task(
        "product-ugc",
        "/v1/recipes/product_ugc",
        "Product UGC",
        "Starts a task that makes an upright video of a person presenting your product.",
      ),
      task(
        "multi-shot-video",
        "/v1/recipes/multi_shot_video",
        "Multi-shot video",
        "Starts a task that makes one video from several shots.",
      ),
      task(
        "ad-localization",
        "/v1/recipes/ad_localization",
        "Ad localization",
        "Starts a task that remakes an image ad in another language.",
      ),
      task(
        "marketing-stock-image",
        "/v1/recipes/marketing_stock_image",
        "Marketing stock image",
        "Starts a task that makes stock images for marketing from a short brief.",
      ),
      task(
        "product-campaign-image",
        "/v1/recipes/product_campaign_image",
        "Product campaign image",
        "Starts a task that makes four fashion campaign images from a picture of your product.",
      ),
    ],
  },
  {
    title: "Tasks",
    text: "Follow a generation until it is done, or stop it.",
    operations: [
      op(
        "get-task",
        "GET /v1/tasks/{id}",
        "Get a task",
        "Reads a task's status, and its result once it is done.",
        [
          "Read a task at most once every five seconds, and add a little random time to each wait.",
        ],
      ),
      op(
        "delete-task",
        "DELETE /v1/tasks/{id}",
        "Cancel or delete a task",
        "Stops a task that isn't finished, or deletes one that is.",
        [
          "A task that is already running isn't refunded when you cancel it. Deleting a finished task doesn't refund it either.",
          "A task that is already gone returns `404`. You can ignore it.",
        ],
      ),
      op(
        "list-models",
        "GET /v1/model_catalog",
        "List models",
        "Lists the models you can use, with their prices and inputs on request.",
        [
          "Send the `ETag` from the last response as `If-None-Match`. If nothing changed, you get `304` and no body.",
        ],
      ),
    ],
  },
  {
    title: "Uploads",
    text: "Send a file that has no public link.",
    operations: [
      op(
        "create-upload",
        "POST /v1/uploads",
        "Upload a file",
        "Gets an address to send a file to, and a link to use in later requests.",
        [
          "With HTTP there are two steps. Ask for the address, then send the file there with every value from `fields` first and `file` last. The SDKs do both.",
          "A file can be from 512 bytes to 200 MB. The `runway://` link works for 24 hours.",
        ],
      ),
    ],
  },
  {
    title: "Workflows",
    text: "Run a workflow you built in Runway.",
    operations: [
      op(
        "list-workflows",
        "GET /v1/workflows",
        "List workflows",
        "Lists your published workflows and their versions.",
      ),
      op(
        "get-workflow",
        "GET /v1/workflows/{id}",
        "Get a workflow",
        "Reads a published workflow, with the inputs you can change.",
      ),
      {
        ...op(
          "run-workflow",
          "POST /v1/workflows/{id}",
          "Run a workflow",
          "Starts a run of a published workflow, with your own inputs.",
        ),
        returns: "run",
      },
      op(
        "get-workflow-invocation",
        "GET /v1/workflow_invocations/{id}",
        "Get a workflow run",
        "Reads a run's status, and its results once it is done.",
        [
          "A run can succeed even when some of its nodes failed, so check `nodeErrors` too.",
        ],
      ),
    ],
  },
  {
    title: "Characters",
    text: "Make an avatar that talks, live or in a video.",
    operations: [
      op(
        "create-avatar",
        "POST /v1/avatars",
        "Create an avatar",
        "Makes an avatar from a picture, a personality and a voice.",
        [
          "The avatar starts as `PROCESSING`. Read it again until it is `READY`.",
        ],
      ),
      list(
        "list-avatars",
        "/v1/avatars",
        "List avatars",
        "Lists the avatars you made.",
      ),
      op(
        "get-avatar",
        "GET /v1/avatars/{id}",
        "Get an avatar",
        "Reads one avatar and its status.",
      ),
      op(
        "update-avatar",
        "PATCH /v1/avatars/{id}",
        "Update an avatar",
        "Changes an avatar's name, looks, voice or knowledge.",
        [SHAPE],
      ),
      op(
        "delete-avatar",
        "DELETE /v1/avatars/{id}",
        "Delete an avatar",
        "Deletes an avatar you made.",
      ),
      task(
        "avatar-video",
        "/v1/avatar_videos",
        "Avatar video",
        "Starts a task that makes a video of an avatar speaking.",
      ),
      op(
        "create-realtime-session",
        "POST /v1/realtime_sessions",
        "Create a live session",
        "Opens a live conversation with an avatar.",
        [
          "The session starts as `NOT_READY`. Read it again until it is `READY`, then connect.",
        ],
      ),
      op(
        "get-realtime-session",
        "GET /v1/realtime_sessions/{id}",
        "Get a live session",
        "Reads a live session's status, and its key once it is ready.",
      ),
      op(
        "cancel-realtime-session",
        "DELETE /v1/realtime_sessions/{id}",
        "Cancel a live session",
        "Ends a live session.",
      ),
      list(
        "list-conversations",
        "/v1/avatar_conversations",
        "List conversations",
        "Lists past and current conversations with your avatars.",
      ),
      op(
        "get-conversation",
        "GET /v1/avatar_conversations/{id}",
        "Get a conversation",
        "Reads one conversation, with its transcript and recording.",
      ),
      op(
        "delete-conversation",
        "DELETE /v1/avatar_conversations/{id}",
        "Delete a conversation",
        "Deletes a conversation for good, with its transcript and recording.",
      ),
      op(
        "avatar-usage",
        "GET /v1/avatar_usage",
        "Get avatar usage",
        "Counts sessions and their length over a period, in all and by day.",
        ["The period can be up to 90 days long."],
      ),
      op(
        "create-document",
        "POST /v1/documents",
        "Create a document",
        "Adds a text that avatars can use to answer questions.",
      ),
      list(
        "list-documents",
        "/v1/documents",
        "List documents",
        "Lists the documents your avatars can use.",
      ),
      op(
        "get-document",
        "GET /v1/documents/{id}",
        "Get a document",
        "Reads one document and its text.",
      ),
      op(
        "update-document",
        "PATCH /v1/documents/{id}",
        "Update a document",
        "Changes a document's name or text.",
        [SHAPE],
      ),
      op(
        "delete-document",
        "DELETE /v1/documents/{id}",
        "Delete a document",
        "Deletes a document, and takes it away from every avatar that used it.",
      ),
    ],
  },
  {
    title: "Voices",
    text: "Make a voice from a recording or a description.",
    operations: [
      op(
        "create-voice",
        "POST /v1/voices",
        "Create a voice",
        "Makes a voice from a recording or a description.",
        [
          "The voice starts as `PROCESSING`. Read it again until it is `READY`.",
        ],
      ),
      op(
        "preview-voice",
        "POST /v1/voices/preview",
        "Preview a voice",
        "Makes a short sample of a voice from a description, before you create it.",
      ),
      list(
        "list-voices",
        "/v1/voices",
        "List voices",
        "Lists the voices you made.",
      ),
      op(
        "get-voice",
        "GET /v1/voices/{id}",
        "Get a voice",
        "Reads one voice and its status.",
      ),
      op(
        "update-voice",
        "PATCH /v1/voices/{id}",
        "Update a voice",
        "Changes a voice's name or description.",
        [SHAPE],
      ),
      op(
        "delete-voice",
        "DELETE /v1/voices/{id}",
        "Delete a voice",
        "Deletes a voice you made.",
      ),
    ],
  },
  {
    title: "Organization",
    text: "Read your limits, credit use, members and audit log.",
    operations: [
      op(
        "get-organization",
        "GET /v1/organization",
        "Get organization",
        "Reads your credit balance, usage tier and limits.",
      ),
      op(
        "query-usage",
        "POST /v1/organization/usage",
        "Query credit usage",
        "Reads the credits your organization used, by day and model.",
        [
          "You can read up to 90 days at a time. The numbers are updated about once an hour.",
        ],
      ),
      list(
        "list-workspace-members",
        "/v1/organization/webapp/members",
        "List workspace members",
        "Lists the people in the workspaces linked to your organization.",
      ),
      list(
        "list-workspace-usage",
        "/v1/organization/webapp/usage",
        "List workspace usage",
        "Lists credit use in the workspaces linked to your organization.",
      ),
      list(
        "list-audit-logs",
        "/v1/organization/webapp/audit_logs",
        "List audit log entries",
        "Lists what people did in the workspaces linked to your organization.",
      ),
      op(
        "get-audit-log",
        "GET /v1/organization/webapp/audit_logs/{eventId}",
        "Get an audit log entry",
        "Reads one entry of the audit log.",
      ),
    ],
  },
];

/** The groups in one language. A group's English title is its name in code. */
export const groupsIn = (t: Text) =>
  GROUPS.map((group) => ({
    ...group,
    id: group.title,
    title: t(group.title),
    text: t(group.text),
    operations: group.operations.map((operation) => ({
      ...operation,
      title: t(operation.title),
      summary: t(operation.summary),
      notes: operation.notes?.map((note) => t(note)),
    })),
  }));

export const OPERATIONS = GROUPS.flatMap(({ title: group, operations }) =>
  operations.map((operation) => ({ ...operation, group })),
);
