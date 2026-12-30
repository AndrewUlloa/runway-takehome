---
title: ElevenLabs Agents
summary: Keep your ElevenLabs agent. Runway adds a face that speaks its words.
type: guide
updated: 2026-12-30
related:
  - /characters/livekit: Use a LiveKit agent instead
  - /characters/create-your-own: Make the character first
---

## Who does what

ElevenLabs listens, decides what to say and makes the sound. Runway draws your character in time with it. The browser only talks to Runway.

## Before you start

- [A Runway API key](/console/keys)
- [Your own character](/characters/create-your-own), in the same project as the key
- An ElevenLabs API key that can read your agents
- An ElevenLabs agent, with its input audio set to **PCM 16000Hz** under **Advanced**

Put these on your server:

::sample settings-for-the-characters-integrations--elevenlabs-env

> [!WARNING] Keep both keys on the server
> The browser needs neither of them.

## Install the packages

::sample install-the-characters-packages--elevenlabs

## Add the server route

`createElevenLabsSession` asks ElevenLabs for a signed link, creates the Runway session and waits until it's ready.

::sample use-an-elevenlabs-agent-as-the-voice--app-api-avatar-connect-route-ts

Don't send `personality`, `startScript` or `tools`. Your ElevenLabs agent decides all of that, and the request fails if you do.

## Show the call

Pass what the route returned to `AvatarCall`:

::sample use-an-elevenlabs-agent-as-the-voice--components-conversation-tsx

Start a call and speak. Your agent answers, and the character's lips follow it.

You pay for as long as the character is on the call, so end it when the person leaves.

## If it doesn't work

| | |
| --- | --- |
| `404`, the avatar isn't found | The character and the key belong to different projects |
| `401` | Check your key in [API keys](/console/keys) |
| The session stays `NOT_READY` | End it and try again |
| The character is silent | Set the agent's input audio to PCM 16000Hz |
| `personality` can't be used | Take `personality`, `startScript` and `tools` out of the request |
| ElevenLabs refuses the link | Check the ElevenLabs key, the agent's ID and the key's permission |
