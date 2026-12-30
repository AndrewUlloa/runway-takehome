---
title: Inputs
summary: Accepted formats, sizes and shapes for the images, videos and sound you send.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: Send a file over these limits
  - /errors/troubleshooting: Fix a file that was rejected
  - /guides/choose-a-model: Find the inputs each model takes
---

## Size limits

| Kind | HTTPS link | Data URI | Upload |
| --- | --- | --- | --- |
| Image | 16 MB | 5 MB | 200 MB |
| Video | 32 MB | 5 MB | 200 MB |
| Audio | 32 MB | 5 MB | 200 MB |

A data URI is about a third larger than its file. To stay under 5 MB, start with a file of 3.3 MB or less. A model can have a lower limit of its own.

## Rules for links

- Use `https://` and a domain name, not an IP address.
- Keep the address at 2,048 characters or fewer.
- Answer `HEAD` requests, and send a true `Content-Type` and `Content-Length`. Runway doesn't accept `application/octet-stream`.
- Don't redirect. Runway doesn't follow it.
- If you block bots, allow the user agent that starts with `RunwayML API/`.

## Rules for data URIs

Start with the file's type, then the base64 text: `data:image/jpeg;base64,`. You can use a data URI anywhere a link works, unless the field says otherwise.

## Which one to use

A link is the fastest, because Runway can start before the file arrives. A data URI saves a step for a small file, but makes the request itself slower. An [upload](/assets/uploads) works for everything else.

## Images

| Format | Content-Type |
| --- | --- |
| JPEG | `image/jpeg` or `image/jpg` |
| PNG | `image/png` |
| WebP | `image/webp` |

GIF doesn't work. For a reference image, stay between 640 by 640 pixels and 4K. No side can be longer than 8,000 pixels.

## Videos

| File | Content-Type | Codecs |
| --- | --- | --- |
| `.mp4` | `video/mp4` | H.264, H.265, AV1 |
| `.mov` | `video/quicktime` | H.264, H.265, ProRes |
| `.mkv` | `video/x-matroska` | H.264, H.265, VP8, VP9, AV1 |
| `.webm` | `video/webm` | VP8, VP9, AV1 |
| `.3gp` | `video/3gpp` | H.264 |
| `.ogv` | `video/ogg` | Theora |

Older formats also work, but look worse for their size: AVI, FLV, MPEG-2, and MJPEG in a `.mov`. Runway reads the type from the header, not from the file's name.

## Audio

| File | Content-Type | Codecs |
| --- | --- | --- |
| `.mp3` | `audio/mpeg` or `audio/mp3` | MP3 |
| `.wav` | `audio/wav`, `audio/wave` or `audio/x-wav` | PCM |
| `.flac` | `audio/flac` or `audio/x-flac` | FLAC |
| `.m4a` | `audio/mp4` or `audio/x-m4a` | AAC, ALAC |
| `.aac` | `audio/aac` or `audio/x-aac` | AAC |

## Shape

When your image or video doesn't match the `ratio` you ask for, the API crops it from the center. Each model also has a range of shapes it accepts. The number is the width divided by the height.

| Model | Narrowest | Widest |
| --- | --- | --- |
| Gen-4.5 | 0.5 | 2 |
| Gen-4 Turbo and Act-Two | 0.5 | 2.358 |
| Seedance and Kling | 0.4 | 2.5 |
| MiniMax H3 and H3 Max | 0.2 | 4 |
| Veo 3.1 and Gemini Omni Flash | 0.5 | 2 |
| HappyHorse 1.0 | 0.55 | 1.8 |
| Nano Banana and MiniMax H3 Image | 0.25 | 4 |
| Ideogram 4.5 | 0.167 | 6 |

Seedance doesn't refuse an image outside its range. It adds black bars instead.

## 3D pictures

Send views of one object. Trellis 2 takes exactly one picture, up to 4,096 pixels on each side. For Tripo and Hunyuan, see [Add more views](/guides/3d#add-more-views).
