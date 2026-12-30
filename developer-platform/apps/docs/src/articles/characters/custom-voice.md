---
title: Custom voices
summary: Describe a voice or copy one from a recording, then use it for speech or for a character.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Everything else you can do with sound
  - /characters/concepts#the-voice: Ready-made voices
  - /policies/usage-rules: Rules for each model
---

## Describe a voice

Say how the voice should sound: its tone, accent, speed and mood. Use at least 20 characters.

::sample design-voice

```fields
name | string | required | What to call the voice. Up to 100 characters.
from.type | string | required | `text` for a voice you describe.
from.prompt | string | required | How it should sound.
from.model | string | required | `eleven_ttv_v3`, which is the newest, or `eleven_multilingual_ttv_v2`.
```

## Copy a voice

Use a clean recording of one person, with little noise and some variety in how they speak.

::sample clone-voice

| | |
| --- | --- |
| Length | 10 seconds to 5 minutes |
| A web link or an [uploaded file](/assets/uploads) | Up to 10 MB |
| A data URI | Up to 5 MB |

> [!WARNING] Get permission first
> Only copy a voice when the person has agreed to it.

## Wait until it's ready

A new voice takes a moment. Check it until its status is `READY`.

::sample voice-status

| | |
| --- | --- |
| `PROCESSING` | Still being made |
| `READY` | You can use it. Play `previewUrl` to hear it. |
| `FAILED` | Read `failureReason`, then try again |

## Make speech with it

::sample speech-with-custom-voice

Your own voices work with `eleven_v4`, `eleven_v4_turbo`, `eleven_v3` and `eleven_multilingual_v2`. The voice and the request must belong to the same project.

Two things work differently. Speech to speech only takes ready-made voices. Seed Audio copies a voice from a recording you send with each request, so it doesn't use a voice ID.

## Give it to a character

::sample avatar-set-voice

Or set the voice when you create the character:

::sample avatar-with-custom-voice

> [!NOTE] No camera or screen
> A character with a custom voice can't see the person's [camera or screen](/characters/screens).

## See all your voices

::sample voice-list
