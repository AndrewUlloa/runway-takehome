---
title: Video meeting
summary: Bring a character into a Zoom, Google Meet or Microsoft Teams call.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Make a character for your meetings
  - /guides/api-keys: Limit, replace or turn off a key
---

## Before you start

You need [credits](/console/billing), [an API key](/console/keys) and the link to your meeting. Runway has a sample app, [Characters Meet](https://runway-characters-meet-production.up.railway.app/), that does the rest.

> [!WARNING] Use a key made for this
> The app keeps your key in your browser. Create a separate key, and turn it off when you finish.

## Send a character

1. Open [Characters Meet](https://runway-characters-meet-production.up.railway.app/) and paste your key.
2. Paste the link to the meeting.
3. Choose a ready-made character. For your own, choose **Custom** and paste its ID.
4. Choose **Send Character to Meeting**.

The character joins like anyone else, usually in about 5 seconds. It hears the meeting, sees the video and the names on it, and answers out loud.

## Write for a meeting

A meeting has several people in it, so tell the character when to stay quiet.

```text Personality
You are Noor, a guest in a team meeting.
Say hello once, in one sentence, when you join.
After that, speak only when someone says your name or asks you a question.
Use people's names when you can see them. Keep answers under 30 seconds.
If two people talk at once, wait.
```

## Mute or leave

Use the app's controls to mute the character or end its session. Ending the session takes it out of the meeting and stops the charge.

Tell everyone in the meeting that a character is there and that it can see and hear them.

## Build your own

The [code for the sample app](https://github.com/runwayml/runway-characters-meet) is public, so you can start from it.
