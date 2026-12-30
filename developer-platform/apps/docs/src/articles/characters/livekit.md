---
title: LiveKit Agents
summary: Keep your LiveKit agent. Runway adds a face that speaks its words.
type: guide
updated: 2026-12-30
related:
  - /characters/elevenlabs: Use an ElevenLabs agent instead
  - /characters/integration: Let Runway run the conversation
---

## Who does what

```states
# Your agent
Listens: Turns speech into text
Thinks: Decides what to say
Speaks: Makes the sound
# Runway
Shows: Draws the character, in time with the sound
```

Your agent chooses the words and the voice, so the personality and voice you set on the Runway character aren't used.

## Before you start

You need a [Runway API key](/console/keys), a [LiveKit](https://cloud.livekit.io) project or server, and a key for the model your agent uses. The sample uses Google Gemini.

## Install the plugin

For Python:

::sample install-the-characters-packages--livekit-python

For Node.js:

::sample install-the-characters-packages--livekit-node-js

Then put these in your `.env` file:

::sample settings-for-the-characters-integrations--livekit-env

## Add the character

In Python:

::sample use-a-character-in-a-livekit-agent--agent-worker-py

In Node.js:

::sample use-a-character-in-a-livekit-agent--agent-worker-ts

To use your own character, send `avatar_id` in Python or `avatarId` in Node.js in place of the preset.

Try it in LiveKit's [Agents Playground](https://docs.livekit.io/agents/start/playground/). The character's video should appear next to your agent's sound.

## Tell people when it can't start

The character can fail to join, for example when you're out of credits. Both samples catch that error. Send a message to your page at that point too, so nobody waits for a video that won't come.

## End the session

You pay for as long as the character is in the room. The plugin stops it when your agent shuts down normally, so make sure that happens when a person leaves.

Set `max_duration` in Python or `maxDuration` in Node.js as well. If your agent is stopped suddenly, the session ends at that limit.

LiveKit's [guide to the plugin](https://docs.livekit.io/agents/models/avatar/plugins/runway/) lists every setting.
