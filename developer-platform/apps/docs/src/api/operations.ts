// The operations, in reading order. What each page says about them is Runway's
// own, in spec.json.

import spec from "./spec.json";
import type { Text } from "./text";

export interface Operation {
  /** The page's address, /api/<id>. */
  id: string;
  /** The method and path, as in spec.json. */
  at: string;
  title: string;
  /** Under the title, and in search results. */
  summary: string;
  /** What this site adds. `code` and [links](/address) work. */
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

const FACTS = new Map(spec.map((entry) => [entry.at, entry]));

const op = (id: string, at: string, notes?: readonly string[]): Operation => {
  const found = FACTS.get(at);
  if (!found) throw new Error(`Runway's API file has no ${at}`);
  return { id, at, title: found.title, summary: found.text, notes };
};
const task = (id: string, path: string, notes?: readonly string[]) => ({
  ...op(id, `POST ${path}`, notes),
  returns: "task" as const,
});
const list = (id: string, path: string) => ({
  ...op(id, `GET ${path}`),
  returns: "page" as const,
});
const run = (id: string, at: string) => ({
  ...op(id, at),
  returns: "run" as const,
});

const SDK_LACKS_IT =
  "Neither official SDK has this endpoint yet, so the Python and Node.js samples use plain HTTP.";

export const GROUPS: readonly OperationGroup[] = [
  {
    title: "Video",
    text: "These endpoints all kick off tasks to create generations.",
    operations: [
      task("text-to-video", "/v1/text_to_video"),
      task("image-to-video", "/v1/image_to_video"),
      task("video-to-video", "/v1/video_to_video"),
      task("character-performance", "/v1/character_performance"),
      task("video-upscale", "/v1/video_upscale"),
      task("video-to-hdr", "/v1/video_to_hdr"),
    ],
  },
  {
    title: "Image",
    text: "These endpoints all kick off tasks to create generations.",
    operations: [
      task("text-to-image", "/v1/text_to_image"),
      task("image-upscale", "/v1/image_upscale"),
      task("image-to-vector", "/v1/image_to_vector"),
    ],
  },
  {
    title: "Audio",
    text: "These endpoints all kick off tasks to create generations.",
    operations: [
      task("text-to-speech", "/v1/text_to_speech"),
      task("sound-effect", "/v1/sound_effect"),
      task("text-to-music", "/v1/text_to_music"),
      task("video-to-audio", "/v1/video_to_audio"),
      task("speech-to-speech", "/v1/speech_to_speech"),
      task("voice-dubbing", "/v1/voice_dubbing"),
      task("voice-isolation", "/v1/voice_isolation"),
      task("audio-to-audio", "/v1/audio_to_audio", [SDK_LACKS_IT]),
    ],
  },
  {
    title: "3D",
    text: "These endpoints all kick off tasks to create generations.",
    operations: [
      task("text-to-mesh", "/v1/text_to_mesh"),
      task("image-to-mesh", "/v1/image_to_mesh"),
    ],
  },
  {
    title: "Model Routers",
    text: "Route generation requests to the right model automatically across video, image, and audio.",
    operations: [
      op("create-router", "POST /v1/routers"),
      list("list-routers", "/v1/routers"),
      op("get-router", "GET /v1/routers/{id}"),
      op("update-router", "PATCH /v1/routers/{id}"),
      op("delete-router", "DELETE /v1/routers/{id}"),
      list("list-router-requests", "/v1/routers/{id}/requests"),
      task("routed-video", "/v1/generate/video"),
      task("routed-image", "/v1/generate/image"),
      task("routed-audio", "/v1/generate/audio"),
      task("routed-mesh", "/v1/generate/mesh"),
    ],
  },
  {
    title: "Recipes",
    text: "Recipes are Runway-built endpoints with our prompting and workflow expertise packaged in — polished results like product ads and product swaps, without building or maintaining the workflow yourself.",
    operations: [
      task("product-ad", "/v1/recipes/product_ad"),
      task("product-swap", "/v1/recipes/product_swap"),
      task("product-ugc", "/v1/recipes/product_ugc"),
      task("multi-shot-video", "/v1/recipes/multi_shot_video"),
      task("ad-localization", "/v1/recipes/ad_localization"),
      task("marketing-stock-image", "/v1/recipes/marketing_stock_image"),
      task("product-campaign-image", "/v1/recipes/product_campaign_image"),
    ],
  },
  {
    title: "Tasks",
    text: "Endpoints for managing tasks that have been submitted.",
    operations: [
      op("get-task", "GET /v1/tasks/{id}"),
      op("delete-task", "DELETE /v1/tasks/{id}"),
      op("list-models", "GET /v1/model_catalog"),
    ],
  },
  {
    title: "Uploads",
    text: "Endpoints for uploading media files.",
    operations: [op("create-upload", "POST /v1/uploads")],
  },
  {
    title: "Workflows",
    text: "Build a multi-step generation pipeline as a node graph in the Runway app, publish it as a private endpoint, and run every step with one API request.",
    operations: [
      op("list-workflows", "GET /v1/workflows"),
      op("get-workflow", "GET /v1/workflows/{id}"),
      run("run-workflow", "POST /v1/workflows/{id}"),
      op("get-workflow-invocation", "GET /v1/workflow_invocations/{id}"),
    ],
  },
  {
    title: "Characters",
    text: "Build real-time conversational avatars powered by GWM-1, Runway's General World Model.",
    operations: [
      op("create-avatar", "POST /v1/avatars"),
      list("list-avatars", "/v1/avatars"),
      op("get-avatar", "GET /v1/avatars/{id}"),
      op("update-avatar", "PATCH /v1/avatars/{id}"),
      op("delete-avatar", "DELETE /v1/avatars/{id}"),
      task("avatar-video", "/v1/avatar_videos"),
      op("create-realtime-session", "POST /v1/realtime_sessions"),
      op("get-realtime-session", "GET /v1/realtime_sessions/{id}"),
      op("cancel-realtime-session", "DELETE /v1/realtime_sessions/{id}"),
      list("list-conversations", "/v1/avatar_conversations"),
      op("get-conversation", "GET /v1/avatar_conversations/{id}"),
      op("delete-conversation", "DELETE /v1/avatar_conversations/{id}"),
      op("avatar-usage", "GET /v1/avatar_usage"),
      op("create-document", "POST /v1/documents"),
      list("list-documents", "/v1/documents"),
      op("get-document", "GET /v1/documents/{id}"),
      op("update-document", "PATCH /v1/documents/{id}"),
      op("delete-document", "DELETE /v1/documents/{id}"),
    ],
  },
  {
    title: "Voices",
    text: "Create a custom voice from a text description, or clone a voice from an audio sample.",
    operations: [
      op("create-voice", "POST /v1/voices"),
      op("preview-voice", "POST /v1/voices/preview"),
      list("list-voices", "/v1/voices"),
      op("get-voice", "GET /v1/voices/{id}"),
      op("update-voice", "PATCH /v1/voices/{id}"),
      op("delete-voice", "DELETE /v1/voices/{id}"),
    ],
  },
  {
    title: "Organization",
    text: "Get usage tier and credit balance information about the organization associated with the API key used to make the request.",
    operations: [
      op("get-organization", "GET /v1/organization"),
      op("query-usage", "POST /v1/organization/usage"),
      list("list-workspace-members", "/v1/organization/webapp/members"),
      list("list-workspace-usage", "/v1/organization/webapp/usage"),
      list("list-audit-logs", "/v1/organization/webapp/audit_logs"),
      op("get-audit-log", "GET /v1/organization/webapp/audit_logs/{eventId}"),
    ],
  },
];

/** The groups in one language. A group's English title is its name in code. */
export const groupsIn = (t: Text) =>
  GROUPS.map((group) => ({
    ...group,
    id: group.title,
    title: t(group.title),
    text: t.runway(group.text),
    operations: group.operations.map((operation) => ({
      ...operation,
      title: t.runway(operation.title),
      summary: t.runway(operation.summary),
      notes: operation.notes?.map((note) => t(note)),
    })),
  }));

export const OPERATIONS = GROUPS.flatMap(({ title: group, operations }) =>
  operations.map((operation) => ({ ...operation, group })),
);
