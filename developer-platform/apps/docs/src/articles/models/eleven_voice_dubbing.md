---
title: ElevenLabs Voice Dubbing
summary: Puts speech into one of 29 languages.
type: model
makes: audio
added: 2025-10-16
updated: 2026-12-30
related:
  - /guides/audio: Send a request and get the sound
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `eleven_voice_dubbing`
Price: $0.01 for 2 seconds
Made by: ElevenLabs
```

::playground

## What it does

- [Dubs a recording](/guides/audio).
- Keeps each speaker's own voice, unless you set `disableVoiceCloning` to `true`.

## Input limits

| | |
| --- | --- |
| Audio | One file |
| Audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Price

| | |
| --- | --- |
| Audio | 1 credit for 2 seconds |

## Usage rules

| | |
| --- | --- |
| Provider | ElevenLabs. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ElevenLabs sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample voice-dubbing
