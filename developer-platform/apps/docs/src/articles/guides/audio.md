---
title: Make speech, music and sound
summary: Turn a script into speech, a description into music, or a silent clip into one with sound.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Use a voice of your own
  - /guides/pricing: Prices by character, second or song
  - /assets/inputs: Audio formats that work
---

## Read a script aloud

Choose a voice by its `presetId`. With the Eleven v3 and v4 models, you can add cues in brackets, such as `[laughs]` or `[whispers]`.

::sample text-to-speech

You can also use a [voice you designed or cloned](/characters/custom-voice).

## Make music

Describe the track and set its length in seconds. Set `instrumental` to `true` to leave out vocals.

::sample text-to-music

## Make a sound effect

::sample sound-effect

`loop` makes the end run into the start.

## Add sound to a video

Mirelo watches your clip and makes sound to match. You get the audio on its own, not a new video.

::sample video-to-audio

## Change a voice

Keep the words and the emotion, and swap the voice.

::sample speech-to-speech

It works on the sound of a video too.

::sample speech-to-speech-video

## Translate speech

Set the language in `targetLang`.

::sample voice-dubbing

## Remove background noise

::sample voice-isolation

## Pull a recording apart

Describe what to change or extract. The official SDKs have no method for this yet, so the samples send the request directly.

::sample audio-to-audio
