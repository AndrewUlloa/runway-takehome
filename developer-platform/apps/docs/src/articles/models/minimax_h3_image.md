---
title: MiniMax H3 Image
summary: Images up to 4K, with up to 16 references.
type: model
makes: image
added: 2026-11-20
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `minimax_h3_image`
Price: From $0.03 an image
Made by: MiniMax
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

The price goes up with the number of references. In the prompt, call them image 1, image 2 and so on.

Each reference needs at least 128 pixels on each side. Set `highspeed` to `true` for a faster result.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 32,000 characters |
| Reference images | Up to 16 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:928`, `928:1152`, `1184:896`, `896:1184`, `1248:832`, `832:1248`, `1376:768`, `768:1376`, `1440:736`, `736:1440`, `1568:672`, `672:1568`, `1760:576`, `576:1760` |
| 2K | `2048:2048`, `2304:1824`, `1824:2304`, `2368:1760`, `1760:2368`, `2496:1664`, `1664:2496`, `2720:1536`, `1536:2720`, `2912:1440`, `1440:2912`, `3136:1344`, `1344:3136`, `3552:1184`, `1184:3552` |
| 4K | `4096:4096`, `4576:3648`, `3648:4576`, `4736:3552`, `3552:4736`, `5024:3360`, `3360:5024`, `5472:3072`, `3072:5472`, `5792:2912`, `2912:5792`, `6272:2688`, `2688:6272`, `7104:2368`, `2368:7104` |
| Chosen for you | `auto_1k`, `auto_2k`, `auto_4k` |
| Images for each request | 1 to 10 |

## Price

| | |
| --- | --- |
| 1K | 3 to 14 credits an image |
| 2K | 3 to 15 credits an image |
| 4K | 7 to 18 credits an image |
| With highspeed | 4 to 18 credits an image, or 14 to 27 at 4K |

## Usage rules

| | |
| --- | --- |
| Provider | MiniMax. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | No extra rules published |

## Try it in code

::sample text-to-image--minimax_h3_image
