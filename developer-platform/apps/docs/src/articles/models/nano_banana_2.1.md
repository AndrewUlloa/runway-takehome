---
title: Nano Banana 2.1
summary: Makes and edits images from 1K to 4K.
type: model
makes: image
added: 2026-10-06
updated: 2026-12-30
related:
  - /guides/image: Send a request and get the image
  - /guides/choose-a-model: Compare price, length and inputs
  - /assets/inputs: Accepted formats and sizes
---

```facts
Model ID: `nano_banana_2.1`
Price: From $0.04 an image
Made by: Google
```

::playground

## What it does

- [Images](/guides/image) from a prompt, with or without references.

## Input limits

| | |
| --- | --- |
| Prompt | Up to 45,000 characters |
| Reference images | Up to 14 |
| Image size | 16 MB by link, 200 MB by upload, 5 MB as a data URI |

## Output sizes

| | |
| --- | --- |
| 1K | `1024:1024`, `848:1264`, `1264:848`, `896:1200`, `1200:896`, `928:1152`, `1152:928`, `768:1376`, `1376:768`, `1584:672`, `512:2064`, `2064:512`, `352:2928`, `2928:352` |
| 2K | `2048:2048`, `1696:2528`, `2528:1696`, `1792:2400`, `2400:1792`, `1856:2304`, `2304:1856`, `1536:2752`, `2752:1536`, `3168:1344`, `1024:4128`, `4128:1024`, `704:5856`, `5856:704` |
| 4K | `4096:4096`, `3392:5056`, `5056:3392`, `3584:4800`, `4800:3584`, `3712:4608`, `4608:3712`, `3072:5504`, `5504:3072`, `6336:2688`, `2048:8256`, `8256:2048`, `1408:11712`, `11712:1408` |
| Images for each request | 1 to 4 |

## Price

| | |
| --- | --- |
| 1K | 4 credits an image, or $0.04 |
| 2K | 6 credits an image, or $0.06 |
| 4K | 12 credits an image, or $0.12 |

## Usage rules

| | |
| --- | --- |
| Provider | Google. The [usage policy](/policies/usage-rules) applies. |
| Real people | Get permission before you upload someone's face or voice. |
| Extra terms | Google sets [rules of its own](/policies/usage-rules#rules-from-the-models-maker). Check whether they reach you. |

## Try it in code

::sample text-to-image--nano_banana_2.1
