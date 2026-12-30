---
title: Camera and screen
summary: Let a character see the person's camera or screen, and talk about what's there.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Set up the call first
  - /characters/troubleshooting: When the browser doesn't ask
---

## What you can use it for

A character can help with an app, comment on a design, go through slides with someone, or play a game with cards on a table.

> [!NOTE] Check the voice first
> This works with ready-made voices. A character with a [custom voice](/characters/custom-voice) can't see a camera or a screen.

## Choose what the call shows

The camera is on when a call starts, once the person allows it. Set `video` to `false` to leave it off. Add `showScreenShare` to give people a button to share their screen.

::sample choose-what-the-call-shows--components-calls-tsx

| | |
| --- | --- |
| `AvatarVideo` | The character |
| `UserVideo` | The person's own camera |
| `ScreenShareVideo` | The screen they share |
| `ControlBar` | The buttons, with a quick way to stop sharing |

## Ask for the screen before the call

Browsers ask before they share a screen. To do that first, get the screen yourself and pass it in as `initialScreenStream`.

::sample choose-what-the-call-shows--components-screensharecall-tsx

If the person says no, the browser throws an error. Catch it, and offer the call without the screen.

## Add your own buttons

`useLocalMedia` turns the microphone, camera and screen on and off from your own buttons. [Build an integration](/characters/integration#design-it-yourself) has an example.
