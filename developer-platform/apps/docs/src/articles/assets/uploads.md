---
title: Upload a file
summary: Send files up to 200 MB. You get a temporary address that works in any request for 24 hours.
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formats and limits for each kind of file
  - /errors/troubleshooting: Fix a file that was rejected
---

## When to upload

Upload a file when it is over the limit for a link or a data URI, or when you want to use it more than once.

| | |
| --- | --- |
| HTTPS link | Up to 16 MB for images, 32 MB for video and sound |
| Data URI | Up to 5 MB, once encoded. That is about 3.3 MB on disk. |
| Upload | From 512 bytes to 200 MB |

## Upload with an SDK

::sample upload

The answer holds a `runway://` address. Use it anywhere a request takes a link, such as `promptImage`.

If the file is in memory, give it a name with the right ending, because the API reads the type from it.

::sample upload-from-memory

In Python you can pass a path, or a pair of name and content. In Node you can pass a file stream or a `File`. Wrap a `Buffer`, a `Blob` or a `Response` in `toFile`.

## Upload over HTTP

First ask for a slot with `POST /v1/uploads`.

::sample upload-request

The answer says where to send the file.

::sample upload-slot

Then send a form to `uploadUrl` with every item in `fields`, and the file last, in a field named `file`. When that succeeds, use `runwayUri` in your requests.

If the upload fails, ask for a new slot instead of sending the file to the old one again.

## Limits to know

- The address works for 24 hours. After that, upload the file again.
- You need paid credits before you can upload.
- There is a limit on how often you can upload, so reuse an address while it works.
