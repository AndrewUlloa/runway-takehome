---
title: Core concepts
summary: An avatar is the character. A session is one call with it. Everything else follows from those two.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: Make an avatar
  - /characters/integration: Start a session from your app
  - /characters/documents: Give it something to know
---

## Avatars and sessions

| | |
| --- | --- |
| Avatar | The character itself: its picture, voice, personality, documents. You make it once. |
| Session | One live call between a person and an avatar. You make a new one for every call. |

A session lasts 5 minutes unless you set `maxDuration`. You can choose anything from 10 seconds to 30 minutes.

## What happens in a session

```states
# Getting ready
NOT_READY: Runway is preparing the call
READY: You can connect
# On the call
RUNNING: The person and the avatar are talking
# Finished
COMPLETED: The call ended normally
FAILED: Read the failure code
CANCELLED: You stopped it
```

Check the session about once a second until it's `READY`. If `queued` is true, it's waiting for free capacity.

When it's `READY`, you get a `sessionKey`. Use it to collect the details that connect the browser to the call.

> [!WARNING] You can collect them once
> If the connection fails after that, create a new session. The old one can't be used again.

## Create an avatar

You can do this in the developer portal, under **Characters**, or in code. Both make the same thing.

::sample support-avatar

### The picture

- Use one face, looking at the camera, near the middle.
- Choose good light, with nothing in front of the face.
- 1088 by 704 pixels is a good size.

Photos, drawings and mascots all work. If it shows a real person, get their permission first.

### The voice

There are ready-made voices that you can hear in the developer portal. Here are three:

| | |
| --- | --- |
| `clara` | Soft and friendly |
| `victoria` | Firm and professional |
| `vincent` | Calm and sure |

You can also [design or clone a voice](/characters/custom-voice).

## Change it for one call

The personality and first words you give an avatar are its defaults. Send different ones with a session to greet someone by name, or to tell the avatar about their account. The avatar itself doesn't change.

::sample session-with-overrides

```fields
personality | string | optional | How to behave on this call. Up to 10,000 characters.
startScript | string | optional | What to say first. Up to 2,000 characters.
```

Changing either one can make the session take a little longer to be ready.

## Read a call afterwards

The session's ID is also the conversation's ID, so save it. After the call, use it to get what was said and a link to the recording.

::sample conversation-transcript

The recording's link stops working after 24 to 48 hours. Ask for the conversation again to get a new one. If there's no recording, `recordingUrl` is null.

> [!NOTE] Tell people first
> A transcript and a recording are personal data. Say that you keep them before the call starts, and read [Data and retention](/policies/data-and-retention).
