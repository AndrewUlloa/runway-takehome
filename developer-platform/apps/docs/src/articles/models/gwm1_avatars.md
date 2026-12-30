---
title: Characters
summary: A character that talks, live or in a video.
type: model
makes: realtime
added: 2026-08-06
updated: 2026-12-30
related:
  - /characters/quickstart: Talk to a character in a few minutes
  - /guides/pricing#characters: What a session costs
---

```facts
Model ID: `gwm1_avatars`
Price: $0.02 to start, then $0.02 for every 6 seconds
Made by: Runway
```

::playground

## What it does

- [A live conversation](/characters) with a person on your site.
- A video of the character reading your script or following your recording.

A live session lasts 10 seconds to 30 minutes. The person can hear and see the character, and it answers.

## Input limits

| | |
| --- | --- |
| Script | Up to 5,000 characters |
| Live session | 10 seconds to 30 minutes |
| Personality | Up to 10,000 characters |
| Tools | Up to 20 |

## Price

| | |
| --- | --- |
| Live session | 2 credits to start, then 2 for every 6 seconds |
| Video | 1 credit for 3 seconds, and at least 2 |
| Written script | 1 more credit for 50 characters |

## Usage rules

| | |
| --- | --- |
| Provider | Runway. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

### Make a video

::sample avatar-video

### Start a live session

::sample create-realtime-session
