---
title: ElevenLabs Sound Effects
summary: Sound effects from text, up to 30 seconds.
type: model
makes: audio
added: 2025-10-09
updated: 2026-12-30
related:
  - /guides/audio: Send a request and get the sound
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `eleven_text_to_sound_v2`
Price: From $0.01 a second
Made by: ElevenLabs
```

::playground

## What it does

- [Sound effects](/guides/audio) from a description.
- A sound that repeats without a gap, with `loop` set to `true`.

Without a `duration`, Runway holds 30 credits and gives back what you don't use.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 3,000 characters |

## Output

| | |
| --- | --- |
| Length | 0.5 to 30 seconds |

## Price

| | |
| --- | --- |
| Sound | 1 credit a second, or $0.01 |

## Usage rules

| | |
| --- | --- |
| Provider | ElevenLabs. The [usage policy](/policies/usage-rules) applies. |
| Extra terms | ElevenLabs sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample sound-effect--eleven_text_to_sound_v2
