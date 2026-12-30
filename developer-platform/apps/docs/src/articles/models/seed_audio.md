---
title: Seed Audio 1.0
summary: Speech, sound effects and whole scenes from text.
type: model
makes: audio
added: 2026-06-30
updated: 2026-12-30
related:
  - /guides/audio: Send a request and get the sound
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `seed_audio`
Price: $0.0025 a second
Made by: ByteDance
```

::playground

## What it does

- [Speech](/guides/audio) from a script.
- [Sound effects](/guides/audio) from a description.
- Speech in a voice from your own recording. [Get permission](/policies/usage-rules) for it first.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 2,048 characters |
| Reference audio | Up to 3 clips |
| Audio size | 32 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output

| | |
| --- | --- |
| Files | WAV, MP3, `ogg_opus` |
| Sample rate | 8,000 to 48,000 Hz |

## Price

| | |
| --- | --- |
| Audio | 0.25 credits a second, or $0.0025 |
| Least you pay | 5 credits |

## Usage rules

| | |
| --- | --- |
| Provider | ByteDance. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | ByteDance sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

### Speech

::sample text-to-speech--seed_audio

### Sound effects

::sample sound-effect--seed_audio
