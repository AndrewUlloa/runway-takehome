# Web servers and Characters apps

These samples depend on a framework or a package that exists for one or two languages, so they have no language menu. The TypeScript and Python files are type-checked against the current packages. They have not run against Runway.

Runs on your server: every route, `server/tools.ts` and the agent workers. Never send your API key to a browser.

## Wait in a web server

<!-- from: /api-details/sdks/#9 /api-details/sdks/#10 /api-details/sdks/#11 -->

Add a rate limit and a sign-in check before you publish a route like these. Each request spends your credits.

#### server-express.ts

```ts
import RunwayML, { TaskFailedError } from "@runwayml/sdk";
import express from "express";

const app = express();
app.use(express.json());
const runway = new RunwayML();

app.post("/generate-image", async (req, res) => {
  // Stop waiting when the visitor leaves. Runway still finishes the task.
  const abortController = new AbortController();
  res.on("close", () => abortController.abort());

  try {
    const imageTask = await runway.textToImage
      .create({
        model: "gen4_image",
        promptText: req.body.prompt,
        ratio: "1360:768",
      })
      .waitForTaskOutput({ abortSignal: abortController.signal });
    res.send(imageTask.output[0]);
  } catch (error) {
    if (abortController.signal.aborted) return;
    if (!(error instanceof TaskFailedError)) throw error;
    res.status(500).send("Task failed");
  }
});

app.listen(3000);
```

#### server-koa.ts

```ts
import Router from "@koa/router";
import RunwayML, { TaskFailedError } from "@runwayml/sdk";
import Koa from "koa";
import bodyParser from "koa-bodyparser";

const app = new Koa();
const router = new Router();
const runway = new RunwayML();

router.post("/generate-image", async (ctx) => {
  // Stop waiting when the visitor leaves. Runway still finishes the task.
  const abortController = new AbortController();
  ctx.res.on("close", () => abortController.abort());

  const { prompt } = ctx.request.body as { prompt: string };
  try {
    const imageTask = await runway.textToImage
      .create({ model: "gen4_image", promptText: prompt, ratio: "1360:768" })
      .waitForTaskOutput({ abortSignal: abortController.signal });
    ctx.body = imageTask.output[0];
  } catch (error) {
    if (abortController.signal.aborted) return;
    if (!(error instanceof TaskFailedError)) throw error;
    ctx.status = 500;
    ctx.body = "Task failed";
  }
});

app.use(bodyParser());
app.use(router.routes());
app.listen(3000);
```

#### server-socketio.ts

```ts
import RunwayML, { TaskFailedError } from "@runwayml/sdk";
import { Server } from "socket.io";

const io = new Server(3000);
const runway = new RunwayML();

io.on("connection", (socket) => {
  // Stop waiting when the visitor leaves. Runway still finishes the task.
  const abortController = new AbortController();
  socket.on("disconnect", () => abortController.abort());

  socket.on("generate-image", async (prompt: string) => {
    try {
      const imageTask = await runway.textToImage
        .create({ model: "gen4_image", promptText: prompt, ratio: "1360:768" })
        .waitForTaskOutput({ abortSignal: abortController.signal });
      socket.emit("image", imageTask.output[0]);
    } catch (error) {
      if (abortController.signal.aborted) return;
      if (error instanceof TaskFailedError) {
        socket.emit("generate-error", "Task failed");
      } else {
        socket.emit("generate-error", "Something went wrong");
        console.error(error);
      }
    }
  });
});
```

## Check the promptImage type

<!-- from: /api-details/versions/2024-11-06/#0 /api-details/versions/2024-11-06/#1 -->

The SDKs include this type. Use these only if you call the API without one.

#### prompt-image.ts

```ts
export type PromptImage =
  | string
  | Array<{ uri: string; position: "first" | "last" }>;
```

#### prompt_image.py

```python
from typing import List, Literal, TypedDict, Union


class ImagePosition(TypedDict):
    uri: str
    position: Literal["first", "last"]


PromptImage = Union[str, List[ImagePosition]]
```

## Add a character to a Next.js app

<!-- from: /characters/integration/#2 /characters/integration/#4 /characters/integration/#5 /characters/integration/#6 /characters/create-your-own/#0 /characters/create-your-own/#1 -->

The route keeps your API key on the server. The browser gets one-time credentials.

#### app/api/avatar/session/route.ts

```ts
import RunwayML from "@runwayml/sdk";

const client = new RunwayML();

export async function POST(request: Request) {
  const { avatarId, personality, startScript } = await request.json();

  const { id: sessionId } = await client.realtimeSessions.create({
    model: "gwm1_avatars",
    avatar: { type: "custom", avatarId },
    personality,
    startScript,
  });

  let sessionKey: string | undefined;
  for (let i = 0; i < 60; i++) {
    const session = await client.realtimeSessions.retrieve(sessionId);
    if (session.status === "READY") {
      sessionKey = session.sessionKey;
      break;
    }
    if (session.status === "FAILED") {
      return Response.json({ error: session.failure }, { status: 500 });
    }
    await new Promise((done) => setTimeout(done, 1000));
  }
  if (!sessionKey) {
    return Response.json({ error: "Session timed out" }, { status: 504 });
  }

  // This request uses the session key, not your API key. It works once.
  const response = await fetch(
    `${client.baseURL}/v1/realtime_sessions/${sessionId}/consume`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${sessionKey}`,
        "X-Runway-Version": "2024-11-06",
      },
    },
  );
  if (!response.ok) {
    return Response.json({ error: await response.text() }, { status: 502 });
  }
  const credentials = await response.json();

  return Response.json({
    sessionId,
    serverUrl: credentials.url,
    token: credentials.token,
    roomName: credentials.roomName,
  });
}
```

#### app/page.tsx

```tsx
"use client";

import { AvatarCall } from "@runwayml/avatars-react";
import "@runwayml/avatars-react/styles.css";

export default function Home() {
  return (
    <AvatarCall
      avatarId="customer-service"
      connectUrl="/api/avatar/session"
      onEnd={() => console.log("Call ended")}
      onError={(error) => console.error("Error:", error)}
    />
  );
}
```

#### app/screen-share/page.tsx

```tsx
"use client";

import {
  AvatarCall,
  AvatarVideo,
  ControlBar,
  ScreenShareVideo,
} from "@runwayml/avatars-react";
import "@runwayml/avatars-react/styles.css";

export default function Home() {
  return (
    <AvatarCall avatarId="customer-service" connectUrl="/api/avatar/session">
      <AvatarVideo />
      <ScreenShareVideo />
      <ControlBar showScreenShare />
    </AvatarCall>
  );
}
```

#### components/CustomAvatarUI.tsx

```tsx
"use client";

import type { SessionCredentials } from "@runwayml/avatars-react";
import {
  AvatarSession,
  AvatarVideo,
  UserVideo,
  useAvatarSession,
  useLocalMedia,
} from "@runwayml/avatars-react";

function CallUI() {
  const { state, end } = useAvatarSession();
  const { isMicEnabled, toggleMic } = useLocalMedia();

  return (
    <div className="relative w-full h-screen">
      <AvatarVideo className="w-full h-full object-cover" />
      <UserVideo className="absolute bottom-4 right-4 w-48 rounded-lg" />
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button type="button" onClick={toggleMic}>
          {isMicEnabled ? "Mute" : "Unmute"}
        </button>
        <button type="button" onClick={end}>
          End
        </button>
      </div>
      {state === "connecting" && <div>Connecting...</div>}
    </div>
  );
}

export function CustomAvatar({
  credentials,
}: {
  credentials: SessionCredentials;
}) {
  return (
    <AvatarSession credentials={credentials} audio video>
      <CallUI />
    </AvatarSession>
  );
}
```

#### lib/my-avatar.ts

```ts
export const MY_AVATAR = {
  id: "YOUR_ID",
  name: "Yining",
  imageUrl: "https://example.com/avatar.png",
};

/** Pass this as `avatar` when you create a session. */
export const avatar = { type: "custom" as const, avatarId: MY_AVATAR.id };
```

## Add a character without React

<!-- from: /characters/integration/#8 -->

#### main.ts

```ts
import { AvatarEvent, streamTo } from "@runwayml/avatars";

const credentials = await fetch("/api/avatar/session", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ avatarId: "music-superstar" }),
}).then((response) => response.json());

const target = document.querySelector<HTMLVideoElement>("video#avatar");
if (!target) throw new Error("Add a video element with the ID avatar.");

const session = await streamTo({ credentials, target });

session.on(AvatarEvent.Transcript, (entry) => {
  console.log(entry.participantIdentity, entry.text);
});

document
  .getElementById("mute")
  ?.addEventListener("click", () => session.mic.toggle());
document.getElementById("end")?.addEventListener("click", () => session.end());
```

## Choose what the call shows

<!-- from: /characters/screens/#0 /characters/screens/#1 /characters/screens/#2 /characters/screens/#3 /characters/troubleshooting/#0 /characters/troubleshooting/#1 -->

#### components/Calls.tsx

```tsx
import {
  AvatarCall,
  AvatarVideo,
  ControlBar,
  ScreenShareVideo,
  UserVideo,
} from "@runwayml/avatars-react";

export const WithWebcam = () => (
  <AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
    <AvatarVideo />
    <UserVideo />
    <ControlBar />
  </AvatarCall>
);

export const WithoutWebcam = () => (
  <AvatarCall
    avatarId="music-superstar"
    connectUrl="/api/avatar/connect"
    video={false}
  />
);

export const WithScreenShare = () => (
  <AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
    <AvatarVideo />
    <ScreenShareVideo />
    <ControlBar showScreenShare />
  </AvatarCall>
);

export const WithErrorLog = () => (
  <AvatarCall
    avatarId="customer-service"
    connectUrl="/api/avatar/session"
    onError={(error) => {
      console.error("Error name:", error.name);
      console.error("Error message:", error.message);
      if (error.cause) console.error("Cause:", error.cause);
    }}
  />
);
```

#### components/ScreenShareCall.tsx

```tsx
import {
  AvatarCall,
  AvatarVideo,
  ControlBar,
  ScreenShareVideo,
} from "@runwayml/avatars-react";
import { useState } from "react";

export function ScreenShareCall() {
  const [stream, setStream] = useState<MediaStream | null>(null);

  async function startWithScreenShare() {
    setStream(await navigator.mediaDevices.getDisplayMedia({ video: true }));
  }

  if (!stream) {
    return (
      <button type="button" onClick={startWithScreenShare}>
        Share screen and start call
      </button>
    );
  }

  return (
    <AvatarCall
      avatarId="music-superstar"
      connectUrl="/api/avatar/connect"
      initialScreenStream={stream}
    >
      <AvatarVideo />
      <ScreenShareVideo />
      <ControlBar showScreenShare />
    </AvatarCall>
  );
}
```

#### components/DebugInfo.tsx

```tsx
import { useAvatarSession } from "@runwayml/avatars-react";

export function DebugInfo() {
  const { state, sessionId, error } = useAvatarSession();

  return (
    <pre>
      {JSON.stringify({ state, sessionId, error: error?.message }, null, 2)}
    </pre>
  );
}
```

## Let a character act on the page

<!-- from: /characters/tools/client-tools/#0 /characters/tools/client-tools/#1 /characters/tools/client-tools/#2 /characters/tools/client-tools/#3 /characters/tools/client-tools/#4 /characters/tools/client-tools/#5 /characters/tools/client-tools/#6 /characters/tools/client-tools/#7 /characters/tools/server-tools/#5 -->

A client tool runs in the browser. Define it once and share it between the server and the page.

#### lib/tools.ts

```ts
import { type ClientEventsFrom, clientTool } from "@runwayml/avatars-react/api";
import { z } from "zod";

export const openModalTool = clientTool("open_modal", {
  description: "Open a modal dialog to display additional information",
  schema: z.object({ title: z.string(), content: z.string() }),
});

export const navigateToPageTool = clientTool("navigate_to_page", {
  description: "Navigate the user to a specific page in the application",
  schema: z.object({ page: z.string() }),
});

export const tools = [openModalTool, navigateToPageTool];
export type AppEvents = ClientEventsFrom<typeof tools>;
```

#### lib/create-session.ts

```ts
import { pageActionTools } from "@runwayml/avatars-react/api";
import RunwayML from "@runwayml/sdk";
import { openModalTool, tools } from "@/lib/tools";

const client = new RunwayML();

// The two packages type these tools differently, so TypeScript needs this cast.
const pageTools =
  pageActionTools as unknown as RunwayML.RealtimeSessionCreateParams["tools"] & {};

/** Your own client tools. */
export const withClientTools = (avatarId: string) =>
  client.realtimeSessions.create({
    model: "gwm1_avatars",
    avatar: { type: "custom", avatarId },
    tools,
  });

/** Runway's ready-made tools that click, scroll to and highlight parts of the page. */
export const withPageActions = () =>
  client.realtimeSessions.create({
    model: "gwm1_avatars",
    avatar: { type: "runway-preset", presetId: "music-superstar" },
    tools: pageTools,
  });

/** Both kinds together. */
export const withBoth = (avatarId: string) =>
  client.realtimeSessions.create({
    model: "gwm1_avatars",
    avatar: { type: "custom", avatarId },
    tools: [...pageTools, ...tools],
  });

/** A client tool and a server tool together. */
export const withServerTool = (avatarId: string) =>
  client.realtimeSessions.create({
    model: "gwm1_avatars",
    avatar: { type: "custom", avatarId },
    tools: [
      openModalTool,
      {
        type: "backend_rpc",
        name: "check_order_status",
        description: "Look up a customer order",
        parameters: [
          { type: "string", name: "order_id", description: "The order ID" },
        ],
      },
    ],
  });
```

#### components/ToolHandlers.tsx

```tsx
import { useClientEvent, useClientEvents } from "@runwayml/avatars-react";
import * as React from "react";
import { type AppEvents, openModalTool } from "@/lib/tools";

export function ModalHandler() {
  const [modal, setModal] = React.useState<{
    title: string;
    content: string;
  } | null>(null);

  const handleOpenModal = React.useCallback(
    (args: { title: string; content: string }) => setModal(args),
    [],
  );
  useClientEvent(openModalTool, handleOpenModal);

  if (!modal) return null;
  return (
    <dialog open>
      <h2>{modal.title}</h2>
      <p>{modal.content}</p>
    </dialog>
  );
}

export function EventLogger() {
  useClientEvents<AppEvents>((event) => {
    console.log("Tool called:", event.tool, event.args);
  });
  return null;
}
```

#### components/PageActionsCall.tsx

```tsx
import {
  AvatarCall,
  AvatarVideo,
  ControlBar,
  PageActions,
} from "@runwayml/avatars-react";

export const PageActionsCall = () => (
  <AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
    <AvatarVideo />
    <ControlBar />
    <PageActions />
  </AvatarCall>
);
```

#### page-targets.html

```html
<button id="signup">Sign up</button>
<section data-avatar-target="pricing">Pricing</section>
```

## Answer a character's server tools

<!-- from: /characters/tools/server-tools/#1 /characters/tools/server-tools/#2 /characters/tools/server-tools/#4 -->

Your server joins the session and answers each tool call. Replace `findOrder` with your own lookup.

#### server/tools.ts

```ts
import { createRpcHandler } from "@runwayml/avatars-node-rpc";

type Order = { status: string; eta: string };
declare function findOrder(id: string): Promise<Order | undefined>;

const tools = {
  check_order_status: async (args: Record<string, unknown>) => {
    const order = await findOrder(String(args.order_id));
    // The character hears this message and can tell the person.
    if (!order) throw new Error("Order not found");
    return { status: order.status, eta: order.eta };
  },
};

export const joinSession = (sessionId: string) =>
  createRpcHandler({
    apiKey: process.env.RUNWAYML_API_SECRET!,
    sessionId,
    tools,
    onConnected: () => console.log("Connected to session"),
    onDisconnected: () => console.log("Session ended"),
    onError: (error) => console.error("RPC error:", error),
  });

/** If you already have the session's credentials, pass them instead of your key. */
export const joinWithCredentials = (credentials: {
  url: string;
  token: string;
  roomName: string;
}) => createRpcHandler({ credentials, tools });
```

## Use an ElevenLabs agent as the voice

<!-- from: /characters/elevenlabs/#2 /characters/elevenlabs/#3 -->

#### app/api/avatar/connect/route.ts

```ts
import { createElevenLabsSession } from "@runwayml/avatars/api";

export async function POST() {
  const session = await createElevenLabsSession({
    runwayApiSecret: process.env.RUNWAYML_API_SECRET!,
    avatarId: process.env.RUNWAY_AVATAR_ID!,
    elevenLabsApiKey: process.env.ELEVENLABS_API_KEY!,
    elevenLabsAgentId: process.env.ELEVENLABS_AGENT_ID!,
  });

  return Response.json(session);
}
```

#### components/Conversation.tsx

```tsx
"use client";

import { AvatarCall } from "@runwayml/avatars-react";
import "@runwayml/avatars-react/styles.css";

type Session = {
  sessionId: string;
  sessionKey: string;
  avatarId: string;
  baseUrl?: string;
};

export function Conversation({
  sessionId,
  sessionKey,
  avatarId,
  baseUrl,
}: Session) {
  return (
    <AvatarCall
      avatarId={avatarId}
      sessionId={sessionId}
      sessionKey={sessionKey}
      baseUrl={baseUrl}
    />
  );
}
```

## Use a character in a LiveKit agent

<!-- from: /characters/livekit/#3 /characters/livekit/#4 /characters/livekit/#5 /characters/livekit/#6 -->

#### agent_worker.py

```python
from dotenv import load_dotenv
from livekit.agents import Agent, AgentServer, AgentSession, JobContext, cli
from livekit.plugins import google, runway

load_dotenv()

server = AgentServer()


@server.rtc_session()
async def entrypoint(ctx: JobContext):
    session = AgentSession(
        llm=google.realtime.RealtimeModel(voice="kore"),
    )
    avatar = runway.AvatarSession(preset_id="cat-character")

    try:
        await avatar.start(session, room=ctx.room)
    except Exception as exc:
        print(f"failed to start Runway avatar: {exc}")
        raise

    await session.start(
        agent=Agent(instructions="Talk to me!"),
        room=ctx.room,
    )
    session.generate_reply(instructions="Say hello to the user.")


if __name__ == "__main__":
    cli.run_app(server)
```

#### agent_worker.ts

```ts
import { fileURLToPath } from "node:url";
import {
  cli,
  defineAgent,
  type JobContext,
  ServerOptions,
  voice,
} from "@livekit/agents";
import * as google from "@livekit/agents-plugin-google";
import * as runway from "@livekit/agents-plugin-runway";

export default defineAgent({
  entry: async (ctx: JobContext) => {
    await ctx.connect();

    const session = new voice.AgentSession({
      llm: new google.beta.realtime.RealtimeModel({ voice: "Kore" }),
    });
    const avatar = new runway.AvatarSession({ presetId: "cat-character" });

    try {
      await avatar.start(session, ctx.room);
    } catch (error) {
      console.error("failed to start Runway avatar", error);
      throw error;
    }

    await session.start({
      agent: new voice.Agent({ instructions: "Talk to me!" }),
      room: ctx.room,
      outputOptions: { syncTranscription: false },
    });
    session.generateReply({ instructions: "Say hello to the user." });
  },
});

cli.runApp(new ServerOptions({ agent: fileURLToPath(import.meta.url) }));
```

## Add the widget to a site

<!-- from: /characters/widget/#0 -->

#### widget.html

```html
<script
  src="https://cdn.runwayml.com/v1/embeds/widget.js"
  data-pub-key="pub_..."
></script>
```
