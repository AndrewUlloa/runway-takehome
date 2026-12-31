// An example response for every operation, keyed by the operation's ID in operations.mjs.
// Runway's reference generates most of its examples from types, so they hold values such as
// "string" and a status that the API never returns. These hold realistic values instead.
// verify-responses.mjs checks each one against Runway's API file.
const ID = "17f20503-6c24-4c16-946b-35dbbce2af2f";
const AVATAR = "3f1c9a52-8a3e-4c5b-9d1e-2b7a6c3e9f10";
const VOICE = "550e8400-e29b-41d4-a716-446655440000";
const DOCUMENT = "8f3b2c1e-5d4a-4c7b-9e2f-6a1b0c9d8e7f";
const ROUTER = "6c1f0d9e-2b7a-4e58-9c34-1f5d7a8b9c01";
const KEY = "0b5e7c1a-94d2-4f3b-8a6e-3d2c1b0a9f8e";
const NODE = "a1b2c3d4-e5f6-4890-abcd-ef1234567890";
const NODE_2 = "b2c3d4e5-f6a7-4901-bcde-f12345678901";
const MADE = "2026-12-01T09:30:00.000Z";
const CHANGED = "2026-12-02T14:05:00.000Z";

const ok = (body, title) => ({ status: 200, ...(title && { title }), body });
const page = (item, cursor = null) =>
  ok({ data: [item], hasMore: Boolean(cursor), nextCursor: cursor });
const task = [ok({ id: ID, estimatedCost: { credits: 25 } })];
const deleted = [{ status: 204 }];

const avatar = {
  id: AVATAR,
  name: "Support guide",
  personality: "You help customers with their orders. You are calm and brief.",
  startScript: "Hi! How can I help with your order?",
  voice: {
    type: "custom",
    id: VOICE,
    deleted: false,
    name: "Warm narrator",
    description: "A calm voice for support calls",
  },
  referenceImageUri: "https://example.com/avatar.png",
  processedImageUri: "https://example.com/avatar-processed.png",
  documentIds: [DOCUMENT],
  createdAt: MADE,
  updatedAt: CHANGED,
};
const avatars = [
  ok(
    { ...avatar, processedImageUri: null, status: "PROCESSING" },
    "Processing",
  ),
  ok({ ...avatar, status: "READY" }, "Ready"),
  ok(
    {
      ...avatar,
      processedImageUri: null,
      status: "FAILED",
      failureReason: "No face was found in the image.",
    },
    "Failed",
  ),
];
const voice = {
  id: VOICE,
  name: "Warm narrator",
  description: "A calm voice for support calls",
  createdAt: MADE,
};
const voices = [
  ok({ ...voice, status: "PROCESSING" }, "Processing"),
  ok(
    { ...voice, status: "READY", previewUrl: "https://example.com/voice.mp3" },
    "Ready",
  ),
  ok(
    {
      ...voice,
      status: "FAILED",
      failureReason: "The recording is too short.",
    },
    "Failed",
  ),
];
const listedDocument = {
  id: DOCUMENT,
  name: "Returns FAQ",
  type: "text",
  usedBy: [
    {
      id: AVATAR,
      name: "Support guide",
      imageUrl: "https://example.com/avatar-processed.png",
    },
  ],
  createdAt: MADE,
  updatedAt: CHANGED,
};
const document = {
  ...listedDocument,
  content: "You can return an item within 30 days.",
};
const router = {
  id: ROUTER,
  slug: "preview-fast",
  name: "Fast previews",
  description: "The cheapest model that fits each request",
  version: 1,
  settings: {
    schemaVersion: 1,
    models: { mode: "allow_new_except", ids: ["gen4_turbo"] },
    maxCreditsPerGeneration: { video: 100, image: 10 },
    optimizeFor: "cost",
    fallback: { onCapacity: true },
  },
  createdAt: MADE,
  updatedAt: CHANGED,
};
const routed = (model, provider, credits, resolvedInput) => {
  const routing = {
    model,
    provider,
    configId: "preview-fast",
    resolvedSettings: { optimizeFor: "cost", priceCeiling: 100 },
    resolvedInput,
    estimatedCost: { credits },
  };
  return [
    ok({ dryRun: false, id: ID, routing }, "Started"),
    ok({ dryRun: true, routing }, "Dry run"),
  ];
};
const conversation = {
  id: ID,
  name: "Order question",
  avatar: {
    type: "custom",
    id: AVATAR,
    name: "Support guide",
    imageUrl: "https://example.com/avatar-processed.png",
  },
  createdAt: MADE,
};
const usageRow = {
  transactionId: "48213377",
  taskId: "5b0c1a52-7d3e-4f6a-8c21-9e4d7a6b3f10",
  status: "SUCCEEDED",
  outputType: "video",
  outputCount: 1,
  timestamp: MADE,
  userId: 12345,
  email: "member@example.com",
  workspaceId: 6789,
  workspaceName: "Example Video Team",
  projectId: "8f3b2c1e-5d4a-4c7b-9e2f-6a1b0c9d8e7f",
  projectName: "Spring campaign",
  tool: "Gen-4 Video",
  credits: 50,
  unit: "credits",
  type: "charge",
};
const auditEvent = {
  eventId: "0195a3f2-1e5f-7abc-8def-0123456789ab",
  timestamp: MADE,
  action: "MemberInvited",
  actorUsername: "jane",
  actorEmail: "jane@example.com",
  actorDeleted: false,
  workspaceId: 6789,
  workspaceName: "Example Video Team",
  metadata: { "Invited member": "new.member@example.com", Role: "member" },
};
const invocation = { id: ID, createdAt: MADE };

export const responses = {
  ...Object.fromEntries(
    [
      "text-to-video",
      "image-to-video",
      "video-to-video",
      "character-performance",
      "video-upscale",
      "video-to-hdr",
      "text-to-image",
      "image-upscale",
      "image-to-vector",
      "text-to-speech",
      "sound-effect",
      "text-to-music",
      "video-to-audio",
      "speech-to-speech",
      "voice-dubbing",
      "voice-isolation",
      "audio-to-audio",
      "text-to-mesh",
      "image-to-mesh",
      "product-ad",
      "product-swap",
      "product-ugc",
      "multi-shot-video",
      "ad-localization",
      "marketing-stock-image",
      "product-campaign-image",
    ].map((id) => [id, task]),
  ),
  "get-task": [
    ok(
      { ...invocation, status: "PENDING", estimatedCost: { credits: 25 } },
      "Pending",
    ),
    ok(
      { ...invocation, status: "THROTTLED", estimatedCost: { credits: 25 } },
      "Throttled",
    ),
    ok(
      {
        ...invocation,
        status: "RUNNING",
        progress: 0.2,
        estimatedCost: { credits: 25 },
      },
      "Running",
    ),
    ok(
      {
        ...invocation,
        status: "SUCCEEDED",
        output: ["https://example.com/output.mp4"],
        cost: { credits: 25 },
      },
      "Succeeded",
    ),
    ok(
      {
        ...invocation,
        status: "FAILED",
        failure: "The provided image was flagged by content moderation.",
        failureCode: "SAFETY.INPUT.IMAGE",
        cost: { credits: 0 },
      },
      "Failed",
    ),
    ok(
      { ...invocation, status: "CANCELLED", cost: { credits: 0 } },
      "Cancelled",
    ),
  ],
  "delete-task": deleted,
  upload: [
    ok({
      uploadUrl: "https://uploads.example.com/",
      fields: { key: "uploads/product.jpg", policy: "eyJleHBpcmF0aW9uIjoi..." },
      runwayUri: "runway://eyJhbGciOiJIUzI1NiJ9...",
    }),
  ],
  "list-models": [
    ok({
      schemaVersion: 1,
      models: [
        {
          id: "gen4.5",
          name: "Gen-4.5",
          medium: "video",
          entries: [
            {
              path: "/v1/text_to_video",
              requestName: "gen4.5",
              state: "available",
              inputSchema: {
                type: "object",
                properties: { promptText: { type: "string", maxLength: 1000 } },
                required: ["promptText"],
              },
            },
          ],
        },
      ],
      ungroupedEntries: [],
    }),
  ],
  "create-router": [ok(router)],
  "list-routers": [page(router)],
  "get-router": [ok(router)],
  "update-router": [ok({ ...router, version: 2 })],
  "delete-router": deleted,
  "list-router-requests": [
    page({
      id: "9d2e4b61-0c7f-4a85-b3d9-5e6f7a8b9c02",
      requestId: "req_01HZX3",
      status: "routed",
      model: "gen4.5",
      provider: "runway",
      reason: "The cheapest model that fits the request",
      reasonCode: "lowest_cost",
      estimatedCredits: 25,
      taskId: ID,
      createdAt: MADE,
      pipeline: [
        { type: "filter", filter: "capability", models: ["gen4.5", "veo3.1"] },
      ],
      emptiedBy: [],
    }),
  ],
  "routed-video": routed("gen4.5", "runway", 25, {
    duration: 5,
    ratio: "1280:720",
    resolution: "720p",
  }),
  "routed-image": routed("gen4_image", "runway", 5, {
    ratio: "1024:1024",
    aspectRatio: "1:1",
    resolution: "1k",
  }),
  "routed-audio": routed("eleven_v3", "elevenlabs", 2, {
    type: "speech",
    voice: "preset",
  }),
  "routed-mesh": routed("trellis_2", "microsoft", 30, { outputFormat: "glb" }),
  "list-workflows": [
    ok({
      data: [
        {
          name: "Product video",
          versions: [{ id: NODE, version: 2, createdAt: CHANGED }],
        },
      ],
    }),
  ],
  "get-workflow": [
    ok({
      id: NODE,
      name: "Product video",
      description: "Makes a video from a product photo",
      version: 2,
      createdAt: MADE,
      updatedAt: CHANGED,
      graph: { version: 1, nodes: [], edges: [] },
    }),
  ],
  "run-workflow": [ok({ id: ID })],
  "get-workflow-invocation": [
    ok({ ...invocation, status: "PENDING" }, "Pending"),
    ok(
      {
        ...invocation,
        status: "RUNNING",
        progress: 0.5,
        output: { [NODE]: ["https://example.com/image.jpg"] },
      },
      "Running",
    ),
    ok(
      {
        ...invocation,
        status: "SUCCEEDED",
        output: {
          [NODE]: ["https://example.com/image.jpg"],
          [NODE_2]: ["https://example.com/video.mp4"],
        },
        cost: { credits: 45 },
      },
      "Succeeded",
    ),
    ok(
      {
        ...invocation,
        status: "SUCCEEDED",
        output: { [NODE]: ["https://example.com/image.jpg"] },
        nodeErrors: {
          [NODE_2]: {
            nodeName: "Generate video",
            message: "Video generation failed. Please try again later.",
            failureCode: "THIRD_PARTY.UNAVAILABLE",
          },
        },
        cost: { credits: 20 },
      },
      "Succeeded, but one node failed",
    ),
    ok(
      {
        ...invocation,
        status: "FAILED",
        failure: "The provided image was flagged by content moderation.",
        failureCode: "SAFETY.INPUT.IMAGE",
        cost: { credits: 0 },
      },
      "Failed",
    ),
  ],
  "create-avatar": avatars,
  "list-avatars": [page({ ...avatar, status: "READY" }, "MjAyNi0xMi0wMQ")],
  "get-avatar": avatars,
  "update-avatar": avatars,
  "delete-avatar": deleted,
  "avatar-video": [ok({ id: ID })],
  "create-realtime-session": [ok({ id: ID })],
  "get-realtime-session": [
    ok({ ...invocation, status: "NOT_READY", queued: false }, "Not ready"),
    ok(
      {
        ...invocation,
        status: "READY",
        expiresAt: "2026-12-01T09:35:00.000Z",
        sessionKey: "YOUR_SESSION_KEY",
      },
      "Ready",
    ),
    ok({ ...invocation, status: "RUNNING" }, "Running"),
    ok({ ...invocation, status: "COMPLETED", duration: 184 }, "Completed"),
    ok(
      {
        ...invocation,
        status: "FAILED",
        failure: "The session could not start.",
        failureCode: "INTERNAL",
      },
      "Failed",
    ),
    ok({ ...invocation, status: "CANCELLED" }, "Cancelled"),
  ],
  "cancel-realtime-session": deleted,
  "list-conversations": [
    page({
      ...conversation,
      avatar: { type: "custom", id: AVATAR, name: "Support guide" },
      status: "ended",
      duration: 184,
      hasTools: true,
    }),
  ],
  "get-conversation": [
    ok({
      ...conversation,
      status: "ended",
      maxDuration: 300,
      startedAt: MADE,
      endedAt: "2026-12-01T09:33:04.000Z",
      duration: 184,
      transcript: [
        { role: "user", content: "Where is order 12345?", timestamp: MADE },
        {
          role: "assistant",
          content: null,
          timestamp: "2026-12-01T09:30:04.000Z",
          toolCalls: [
            {
              id: "call_abc123",
              name: "check_order_status",
              arguments: { order_id: "12345" },
            },
          ],
          toolResults: [
            {
              id: "call_abc123",
              name: "check_order_status",
              result: { status: "shipped", eta: "2026-12-04" },
              error: null,
              durationMs: 230,
            },
          ],
        },
        {
          role: "assistant",
          content: "It shipped, and it should arrive on December 4.",
          timestamp: "2026-12-01T09:30:06.000Z",
        },
      ],
      recordingUrl: "https://example.com/recording.mp4",
      tools: [
        {
          type: "backend_rpc",
          name: "check_order_status",
          description: "Look up a customer order",
        },
      ],
    }),
  ],
  "delete-conversation": deleted,
  "avatar-usage": [
    ok({
      totalSeconds: 5520,
      totalSessions: 30,
      avgDurationSeconds: 184,
      byDay: [{ date: "2026-12-01", sessions: 30, seconds: 5520 }],
    }),
  ],
  "create-document": [ok({ ...document, usedBy: [], updatedAt: MADE })],
  "list-documents": [page(listedDocument)],
  "get-document": [ok(document)],
  "update-document": deleted,
  "delete-document": deleted,
  "create-voice": [ok({ id: VOICE })],
  "preview-voice": [
    ok({ url: "https://example.com/voice.mp3", durationSecs: 6.2 }),
  ],
  "list-voices": [
    page({
      ...voice,
      status: "READY",
      previewUrl: "https://example.com/voice.mp3",
    }),
  ],
  "get-voice": voices,
  "update-voice": voices,
  "delete-voice": deleted,
  "get-organization": [
    ok({
      tier: {
        maxMonthlyCreditSpend: 50_000,
        models: {
          "gen4.5": { maxConcurrentGenerations: 3, maxDailyGenerations: 200 },
        },
      },
      creditBalance: 1240,
      usage: { models: { "gen4.5": { dailyGenerations: 12 } } },
    }),
  ],
  "query-usage": [
    ok({
      results: [
        { date: "2026-12-01", usedCredits: [{ model: "gen4.5", amount: 125 }] },
      ],
      models: ["gen4.5"],
      apiKeys: [KEY],
      resultsByApiKey: [
        { date: "2026-12-01", usedCredits: [{ apiKeyId: KEY, amount: 125 }] },
      ],
      resultsByTag: [
        {
          date: "2026-12-01",
          usedCredits: [
            { tag: "team:growth", amount: 100 },
            { tag: null, amount: 25 },
          ],
        },
      ],
      tags: ["env:prod", "team:growth"],
    }),
  ],
  "list-workspace-members": [
    page(
      {
        membershipId: 4821,
        userId: 12345,
        email: "member@example.com",
        role: "editor",
        status: "active",
        deactivationReason: null,
        provisionedAt: MADE,
        deprovisionedAt: null,
        lastActiveDate: "2026-12-18",
        workspaceId: 6789,
        workspaceName: "Example Video Team",
      },
      "4821",
    ),
  ],
  "list-workspace-usage": [page(usageRow, "MjAyNi0xMi0wMVQwOTozMDowMC4wMDBa")],
  "list-audit-logs": [page(auditEvent)],
  "get-audit-log": [
    ok({
      ...auditEvent,
      resourceType: "membership",
      resourceId: "123",
      clientIpAddress: "203.0.113.10",
      userAgent: "Mozilla/5.0",
      requestId: "req-abc",
    }),
  ],
};

/** Error bodies. The message varies, so read it instead of matching it. */
export const errors = {
  400: {
    error: "Validation of body failed",
    issues: [
      {
        code: "custom",
        path: ["promptImage"],
        message:
          'Assets must use an approved Content-Type response header. We received "application/octet-stream", which is not allowed.',
      },
    ],
    docUrl: "https://docs.dev.runwayml.com/api",
  },
  404: { error: "Not found" },
  429: { error: "Too many requests" },
};
/** Only the model router endpoints return these two. */
export const routerErrors = {
  400: {
    error: "No eligible model for this request",
    code: "no_eligible_model",
    pipeline: [{ type: "filter", filter: "capability", models: [] }],
    emptiedBy: ["capability"],
  },
  404: { error: "Router not found", code: "router_config_not_found" },
};

/** JSON that Runway's guides show: a response, part of one, or a tool call. */
const first = (id, title) =>
  responses[id].find((r) => !title || r.title === title).body;
export const guideResponses = [
  ["created-task", "A new task", ["/api-details/sdks/#0"], { id: ID }],
  [
    "pending-task",
    "A task that is waiting",
    ["/api-details/sdks/#3"],
    first("get-task", "Pending"),
  ],
  [
    "finished-task",
    "A finished task",
    ["/assets/outputs/#0"],
    first("get-task", "Succeeded"),
  ],
  [
    "upload-request",
    "Ask for an upload slot",
    ["/assets/uploads/#4"],
    { filename: "product.jpg", type: "ephemeral" },
  ],
  ["upload-slot", "An upload slot", ["/assets/uploads/#5"], first("upload")],
  [
    "tool-call",
    "A tool call",
    ["/characters/tools/#0"],
    { name: "check_order_status", arguments: { order_id: "12345" } },
  ],
  [
    "tool-call-history",
    "A tool call in a transcript",
    ["/characters/tools/reference/#2"],
    first("get-conversation").transcript[1],
  ],
  [
    "asset-error",
    "A rejected input file",
    ["/errors/troubleshooting/#0"],
    errors[400],
  ],
  [
    "usage-by-tag-response",
    "Credits for each tag",
    ["/usage/request-tags/#6"],
    (({ resultsByTag, tags }) => ({ resultsByTag, tags }))(
      first("query-usage"),
    ),
  ],
  [
    "workspace-usage-response",
    "A page of usage",
    ["/usage/workspace-reporting/#3"],
    first("list-workspace-usage"),
  ],
  [
    "usage-totals-response",
    "Credits for each workspace",
    ["/usage/workspace-reporting/#7"],
    {
      "Example Video Team": 12480,
      "Example Stills": 3215,
      "Example Social": 890,
    },
  ],
  [
    "workspace-members-response",
    "A page of members",
    ["/usage/workspace-reporting/#10"],
    first("list-workspace-members"),
  ],
  [
    "audit-log-response",
    "A page of audit events",
    ["/usage/workspace-reporting/#12"],
    first("list-audit-logs"),
  ],
  [
    "audit-event-response",
    "One audit event",
    ["/usage/workspace-reporting/#14"],
    first("get-audit-log"),
  ],
  [
    "workflow-input-node",
    "An input node in a workflow graph",
    ["/workflows/running/#0"],
    {
      id: "4f0c9a52-8a3e-4c5b-9d1e-2b7a6c3e9f10",
      nodeType: "constant-node",
      constantNodeType: "prompt",
      nodeOutputs: {
        prompt: {
          type: "string",
          label: "Scene",
          description: "The scene to show",
          exposedToApp: true,
          value: "A ceramic mug on a marble counter",
        },
      },
    },
  ],
  [
    "workflow-partial-run",
    "A run with one failed node",
    ["/workflows/running/#4"],
    first("get-workflow-invocation", "Succeeded, but one node failed"),
  ],
].map(([id, title, from, body]) => ({ id, title, from, body }));
