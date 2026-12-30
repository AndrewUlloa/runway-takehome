---
title: Building your integration
summary: Learn how to integrate Runway Avatars into your application with server-side session management and React components.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Let the character see a camera or screen
  - /characters/tools: Let the character do things
  - /characters/troubleshooting: Fix a call that doesn't work
---

This guide walks through building a complete Avatar integration using Next.js App Router. The same patterns apply to other React frameworks.

> [!NOTE] Keep your API key secure
> Your `RUNWAYML_API_SECRET` must never be exposed to the client. Always create Sessions server-side. If your key is compromised, rotate it immediately in the [Developer Portal](/console/keys).

## Architecture overview

Avatar Sessions require a server component to keep your API key secure. The client never sees your Runway API secret.

```text Architecture
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     Client      │         │   Your Server   │         │   Runway API    │
│  (React App)    │         │   (Next.js)     │         │                 │
└────────┬────────┘         └────────┬────────┘         └────────┬────────┘
         │                           │                           │
         │  1. Request Session       │                           │
         │  POST /api/avatar/session │                           │
         │ ─────────────────────────►│                           │
         │                           │                           │
         │                           │  2. Create Session        │
         │                           │  POST /v1/realtime_sessions
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  3. Poll until ready      │
         │                           │  GET /v1/realtime_sessions/:id
         │                           │ ─────────────────────────►│
         │                           │                           │
         │                           │  4. Consume credentials   │
         │                           │  POST /v1/realtime_sessions/:id/consume
         │                           │ ─────────────────────────►│
         │                           │                           │
         │  5. Return credentials    │◄───────────────────────── │
         │◄───────────────────────── │                           │
         │                           │                           │
         │  6. WebRTC connection     │                           │
         │ ─────────────────────────────────────────────────────►│
         │                           │                           │
```

## Installation

Install the Runway server SDK and React client:

::sample install-the-characters-packages--react

`@runwayml/avatars-react` includes the framework-agnostic core (`@runwayml/avatars`) automatically.

## Server setup

Create an API route that handles Session creation. This endpoint receives an Avatar ID from the client, creates a Session with Runway, polls until it's ready, consumes the credentials, and returns them to the client.

The client can also pass optional `personality` and `startScript` fields to [override the Avatar's defaults](/characters/concepts#per-call-overrides) for this session — useful for injecting user-specific context like the caller's name.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

> [!NOTE] Save the session ID
> The `sessionId` returned from `client.realtimeSessions.create()` is also the `conversationId` for that call. Persist it with your own call record if you want to later fetch `transcript` or `recordingUrl` from `GET /v1/avatars/{id}/conversations/{conversationId}`.

Set your API key as an environment variable:

```bash .env.local
# .env.local
RUNWAYML_API_SECRET=your_api_key_here
```

## Client integration

### Simple: AvatarCall

The simplest way to add an Avatar is with the `AvatarCall` component. It handles WebRTC connection and renders a default UI.

::sample add-a-character-to-a-next-js-app--app-page-tsx

To use a custom Avatar created in the Developer Portal, replace `"customer-service"` with your Avatar ID.

### Webcam and screen sharing

During a call, the Avatar can use **your webcam** and/or **your screen** as visual context—for example walkthroughs, slides, or showing something in frame. Enable that with [`@runwayml/avatars-react`](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md); webcam and screen share are part of the **same realtime Session** as audio (the usual WebRTC call).

> [!NOTE] Custom voice
> Custom Avatars that use a **custom voice** do not support webcam or screen sharing.

Minimal example with the default control bar and screen sharing enabled:

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

### Fully custom: hooks

For complete control over the UI, use `AvatarSession` with hooks. This example shows how to build a custom interface with `useAvatarSession` for Session state and `useLocalMedia` for mic and webcam controls:

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

For more components, hooks, and examples—including the full **Webcam & Screen Sharing** section—see the [React SDK README](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md). For **client tools** (UI tool calls) and **server tools** (server-side tools with return values), see [Tool calling](/characters/tools).

## Browser support

The Avatars SDK uses WebRTC for real-time communication:

| Browser | Minimum Version |
| - | - |
| Chrome | 74+ |
| Firefox | 78+ |
| Safari | 14.1+ |
| Edge | 79+ |

Users must grant microphone permissions when prompted. Webcam access is required if the user’s video is enabled.

### Not using React?

Most teams use **`@runwayml/avatars-react`** (above). If you are on Svelte, Vue, or plain HTML, use **`@runwayml/avatars`** — the same Session flow as this guide ([server setup](#server-setup)), without React.

::sample install-the-characters-packages--without-react

#### Quick start

Your server route stays the same. In the browser, `streamTo` runs the consume call, joins the LiveKit room, and attaches avatar video to an element:

::sample add-a-character-without-react--main-ts

Use **`connect({ credentials })`** when you want a headless session first, then **`session.streamTo(element)`** once you have a video target.

#### Examples

* [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) — single HTML page + Express
* [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) — `streamTo` in a Svelte component

Full API detail: [`@runwayml/avatars` README](https://github.com/runwayml/avatars-sdk-react/tree/main/packages/core).
