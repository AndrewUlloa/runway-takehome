---
title: LiveKit Agents
summary: Use Runway Characters as the visual layer for your own LiveKit Agent. You own the conversational pipeline (STT, LLM, TTS) and Runway provides the lip-synced avatar video.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Use an ElevenLabs agent instead
  - /characters/integration: Let Runway run the conversation
---

Use Runway Characters with [LiveKit Agents](https://docs.livekit.io/agents/) to build fully custom conversational experiences where you control the entire pipeline. Your agent handles speech-to-text, language model, and text-to-speech. Runway provides the visual layer: audio in, avatar video out.

## Before you start

You'll need:

* A [Runway API key](/console/keys)
* A [LiveKit Cloud](https://cloud.livekit.io) project (or self-hosted LiveKit server)
* A [Google Gemini API key](https://ai.google.dev/gemini-api/docs/api-key) (or another LLM/TTS provider)
* A preset ID (e.g. `cat-character`) or custom Avatar ID from the [Developer Portal](/console/keys)

## Guide

### 1. Install the plugin

::sample install-the-characters-packages--livekit-python

::sample install-the-characters-packages--livekit-node-js

Set the following in your `.env` file:

::sample settings-for-the-characters-integrations--livekit-env

### 2. Add AvatarSession to your agent

::sample use-a-character-in-a-livekit-agent--agent-worker-py

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

Use `avatar_id` / `avatarId` instead of `preset_id` / `presetId` to use a custom Character from the [Developer Portal](/console/keys).

> [!NOTE] Note
> The agent's TTS drives what the Avatar says, so any voice or personality configured on the Runway Character is bypassed. Runway receives the already-synthesized audio and lip-syncs it to the Character.

See the [LiveKit Runway plugin guide](https://docs.livekit.io/agents/models/avatar/plugins/runway/) for the full list of `AvatarSession` parameters.

### 3. Test it

Open the [LiveKit Agents Playground](https://docs.livekit.io/agents/start/playground/) to preview your agent without building a frontend. Start a conversation and verify the avatar video track appears alongside your agent's audio.

## End sessions promptly

Runway bills realtime Character sessions while the Runway avatar worker is active. The plugin cancels the Runway realtime session during normal LiveKit job shutdown, so make sure your agent shutdown path runs when the user leaves, your agent disconnects, or your app ends the conversation.

Set `max_duration` / `maxDuration` (seconds) in the `AvatarSession` constructor to cap session length. If the job is force-killed before cleanup runs, the Runway session can continue until this limit.

## Handle startup errors

`AvatarSession.start()` can fail before the Character joins the LiveKit room, for example if the Runway project has insufficient credits or the session request is invalid. Catch startup errors in your agent and send an application-level message to your frontend so the user does not wait indefinitely for the avatar video track.

```python Python
try:
    await avatar.start(session, room=ctx.room)
except Exception as exc:
    print(f"failed to start Runway avatar: {exc}")
    raise
```

```ts Node
try {
  await avatar.start(session, ctx.room);
} catch (error) {
  console.error('failed to start Runway avatar', error);
  throw error;
}
```

## Learn more

- [LiveKit Runway plugin guide](https://docs.livekit.io/agents/models/avatar/plugins/runway/): LiveKit's integration guide for the Runway Characters plugin.
- [LiveKit Agents documentation](https://docs.livekit.io/agents/): Full reference for the LiveKit Agents framework: models, plugins, room management, and deployment.
- [Agents Playground](https://docs.livekit.io/agents/start/playground/): Test your agent in the browser without building a frontend.
- [Python plugin source](https://github.com/livekit/agents/tree/main/livekit-plugins/livekit-plugins-runway): livekit-plugins-runway in the livekit/agents monorepo.
- [Node plugin source](https://github.com/livekit/agents-js/tree/main/plugins/runway): @livekit/agents-plugin-runway in the livekit/agents-js monorepo.
- [ElevenLabs Agents](/characters/elevenlabs): Bring your own ElevenLabs agent instead of a LiveKit agent.
