---
title: ElevenLabs Agents
summary: Use Runway Characters as the visual layer for your ElevenLabs agent. You own STT, LLM, and TTS in ElevenLabs — Runway renders lip-synced Character video.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Use a LiveKit agent instead
  - /characters/create-your-own: Make the character first
---

Use Runway Characters with an [ElevenLabs agent](https://elevenlabs.io/docs/eleven-agents/overview) when you already have one and want a custom Character to deliver it. ElevenLabs handles speech recognition, reasoning, and text-to-speech; Runway lip-syncs that audio to your Character over WebRTC and does not run its own conversation model for the session.

## Before you start

You'll need:

* A [Runway API key](/console/keys)
* A **custom Character** your API key owns and is ready to use
* An [ElevenLabs API key](https://elevenlabs.io/app/settings/api-keys) with ElevenAgents read permission
* An [ElevenLabs agent](https://elevenlabs.io/app/agents/agents) with **Advanced → User input audio format → PCM 16000Hz**

Set these server-side environment variables (see the [Next.js example](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) for a full `.env.example`):

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!NOTE] Server-side only
> Keep your Runway API secret and ElevenLabs API key on the server. The browser uses the Characters SDK for WebRTC only — no ElevenLabs SDK, and the signed WebSocket URL never goes to the client.

## Guide

### 1. Install the Characters SDK

::sample install-the-characters-packages--elevenlabs

Server helpers such as `createElevenLabsSession` live in `@runwayml/avatars/api`. The React package re-exports them for convenience, but your API route should import from the core package.

### 2. Create a server route

`createElevenLabsSession` from `@runwayml/avatars/api` fetches an [ElevenLabs signed URL](https://elevenlabs.io/docs/eleven-agents/customization/authentication), creates a Runway session with `integration: { type: "elevenlabs", signedUrl }`, polls until `READY`, and returns `sessionId`, `sessionKey`, `avatarId`, and `baseUrl` for `AvatarCall`.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Also exported from `@runwayml/avatars-react/api` if you already depend on the React package only.

> [!NOTE] Session create constraints
> Use a custom `avatarId` your key can access. Do not pass `personality`, `startScript`, or `tools` — the ElevenLabs agent owns conversation config.

Without the SDK, run the same three steps manually: fetch the signed URL, create the session, poll until ready. See [Building your integration](/characters/integration) for session lifecycle patterns.

### 3. Connect from the client

Pass the JSON from your connect route to `AvatarCall`:

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

`createElevenLabsSession` echoes `avatarId` and `baseUrl` so you can forward the server response without rebuilding those fields.

### 4. Test it

Trigger your connect route, then confirm Character video appears while your ElevenLabs agent responds. Mic audio goes Runway → worker → ElevenLabs; agent audio drives lip sync on the way back.

Full working app: [Next.js + ElevenLabs example](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs).

## End sessions promptly

Runway bills realtime Character sessions while the Character worker is active. End calls via `AvatarCall` `onEnd` and handle errors on your connect route so sessions are not left running.

## Troubleshooting

| Symptom | Fix |
| - | - |
| `404 Could not find Avatar` | Use a Character ID scoped to the same API key (see [Custom Avatars](/characters/create-your-own)) |
| `401` or inactive API key | Check your Runway API key in the [Developer Portal](/console/keys) |
| Session stuck `NOT_READY` | Retry; confirm your environment has the ElevenLabs integration deployed |
| Silent agent / no audio | Set **PCM 16000Hz** input format on the ElevenLabs agent |
| `personality… cannot be used with integration` | Remove `personality`, `startScript`, and `tools` from the session create request |
| ElevenLabs signed URL fails | Check `xi-api-key`, agent ID, and ElevenAgents read permission |

See [Troubleshooting](/characters/troubleshooting) for general Characters SDK debugging.

## Learn more

- [Next.js + ElevenLabs example](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs): Full working app with createElevenLabsSession and AvatarCall.
- [ElevenLabs agent authentication](https://elevenlabs.io/docs/eleven-agents/customization/authentication): Signed URLs and server-side API key handling for ElevenLabs agents.
- [LiveKit Agents](/characters/livekit): Bring your own agent via LiveKit instead of ElevenLabs.
- [Building your integration](/characters/integration): Default Runway-owned sessions and custom React UI patterns.
