---
title: Ideogram 4.5
summary: Images with clear lettering, and careful edits.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `ideogram_4_5`
Price: From $0.01 an image
Made by: Ideogram
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.
- Change one part of an image with a mask, or a small detail with `preciseEdit`.

Quality is `medium` when you send references and `high` when you don't. `very_low` needs references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 10,000 characters |
| Reference images | Up to 5 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1120:896`, `896:1120`, `1440:720`, `720:1440`, `1024:576`, `576:1024`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `2240:1792`, `1792:2240`, `2880:1440`, `1440:2880` |
| Chosen for you | `auto` |
| Images for each request | 1 to 8 |

## Price

| | |
| --- | --- |
| Very low quality | 1 credit an image, or $0.01 |
| Low | 4 credits an image, or $0.04 |
| Medium | 8 credits an image, or $0.08 |
| High | 25 credits an image, or $0.25 |

## Usage rules

| | |
| --- | --- |
| Provider | Ideogram. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--ideogram_4_5
