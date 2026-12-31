---
title: Client tools
summary: Fire-and-forget tool calls that drive your UI — modals, overlays, navigation, and pre-built Page Actions.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: When the character needs an answer
  - /characters/tools/best-practices: Write a good description
---

Enable your Character to trigger actions and control your application's user interface — opening modals, updating state, navigating pages, and more. Great for info panels, trivia boards, highlights, game state, or any on-device effect that doesn't need a server round trip.

Unlike [server tools](/characters/tools/server-tools), client tools run entirely in the browser and don't return results to the conversation. If you need the Character to speak from data your server provides, use [server tools](/characters/tools/server-tools) instead.

## Guide

### 1. Define your tools

Use `clientTool` from `@runwayml/avatars-react/api` to define tools. Each tool needs a name, description, and a [Standard Schema](https://standardschema.dev/) (like Zod) for its arguments.

::sample let-a-character-act-on-the-page--lib-tools-ts

When you pass a schema, `useClientEvent` validates incoming args at runtime — malformed events are dropped instead of crashing your UI.

### 2. Pass tools at session creation

On your server, pass the tools array when creating the Session:

```ts app/api/avatar/session/route.ts
// app/api/avatar/session/route.ts
import RunwayML from '@runwayml/sdk';
import { tools } from '@/lib/tools';

const client = new RunwayML();

export async function POST(request: Request) {
  const { avatarId } = await request.json();

  const { id: sessionId } = await client.realtimeSessions.create({
    model: 'gwm1_avatars',
    avatar: { type: 'custom', avatarId },
    tools,
  });

  // Poll and return credentials (see Building your integration)
  // ...
}
```

### 3. Handle events on the client

Inside an `AvatarCall`, `AvatarProvider`, or `AvatarSession`, use hooks to handle incoming tool calls.

**Single tool** — `useClientEvent` takes a tool definition and a callback:

**All tools** — `useClientEvents` fires a callback for every tool call:

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

### 4. Test it

Start a conversation and say something like "Tell me more about the premium plan." You should see a modal appear with the plan details while the Character continues speaking.

## Page Actions

The SDK ships with pre-built tools that let the Character interact with your page — clicking buttons, scrolling to sections, and highlighting elements. No custom tool definitions needed.

### Server setup

Import `pageActionTools` and pass them when creating the Session:

::sample let-a-character-act-on-the-page--lib-create-session-ts

Combine with your own tools by spreading both arrays:

```ts TypeScript
import { pageActionTools } from '@runwayml/avatars-react/api';
import { tools as clientEventTools } from '@/lib/tools';

tools: [...pageActionTools, ...clientEventTools],
```

### Client setup

Drop in the `PageActions` component inside your `AvatarCall`:

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

The Character can now reference elements by `id` or by a `data-avatar-target` attribute:

::sample let-a-character-act-on-the-page--page-targets-html

### Available actions

| Action | What it does |
| - | - |
| `click` | Calls `.click()` on the target element |
| `scroll_to` | Scrolls the target into view with smooth scrolling |
| `highlight` | Pulses an outline around the target, then removes it |

For styling, configuration, and advanced usage, see the [`PageActions` documentation](https://github.com/runwayml/avatars-sdk-react#pageactions) in the SDK repo.

## Next steps

- [Server tools](/characters/tools/server-tools): Tools executed on your server whose results feed back into the conversation.
- [Best practices](/characters/tools/best-practices): Parameter schemas, limits, and prompting tips for reliable tool calls.
- [Example: Client events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events): Build a trivia game with client event tools.
- [SDK reference](https://github.com/runwayml/avatars-sdk-react): Complete SDK documentation for tool events and hooks.
