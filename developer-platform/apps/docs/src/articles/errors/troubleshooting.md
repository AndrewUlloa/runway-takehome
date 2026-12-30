---
title: Troubleshooting
summary: Find the message you got, then fix the key, the address or the file.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Every status code
  - /errors/task-failures: When the task started and then failed
  - /assets/inputs: Accepted formats and sizes
---

## 401 Unauthorized

Check these in order:

1. `RUNWAYML_API_SECRET` is set where your code runs, not only in your terminal.
2. The key is complete. It starts with `key_`, followed by 128 characters, with no space at the end.
3. The address is `api.dev.runwayml.com`. The address `api.runwayml.com` is a different service.
4. The header reads `Authorization: Bearer`, then the key.
5. The key is still active in [API keys](/console/keys), and the account isn't suspended.

## 400 Bad Request

The answer lists each problem. `path` names the field and `message` says what is wrong with it.

::sample asset-error

Here the server that holds the image sent it with the type `application/octet-stream`, so Runway couldn't tell that it was an image. In a nested field, `path` has more than one part, such as `contentModeration` and `publicFigureThreshold`.

The SDKs raise `BadRequestError` for this. With TypeScript or a Python type checker, you catch most of these before you run the code.

## 402 Payment Required

Your organization is out of credits, so nothing was generated. [Add credits](/console/billing), then send the request again. This status is [proposed](/errors/errors#when-credits-run-out).

## No eligible model

A [Model Router](/model-routers) found no model that fits both its settings and your request. The error names the settings that ruled the models out. Turn on more models or raise the most a generation may cost.

## Messages about files

| Message | Fix |
| --- | --- |
| Invalid data URI | Encode the file with a library rather than by hand |
| Unsupported asset type | Use a [supported format](/assets/inputs), and name it in the data URI |
| Invalid URL | Encode spaces and special characters |
| Only HTTPS URLs are allowed | Serve the file over `https://` |
| URLs must be hosted on a domain | Use a domain name, not an IP address |
| Failed to fetch asset | Check that the server is up and accepts connections from outside |
| Received HTTP response code | Return `200`. Runway doesn't follow redirects. |
| Timeout while fetching asset | Send the file within ten seconds, or [upload it](/assets/uploads) |
| Assets must use an approved Content-Type | Send the real type, such as `image/jpeg` |
| Unsupported Content-Type | Convert the file to a supported format |
| Content-Length not provided | Send the size in the headers. Streams without a size don't work. |
| Asset size exceeds the limit | Make the file smaller or [upload it](/assets/uploads) |
| Invalid asset dimensions | Keep both sides at 8,000 pixels or less |
| Invalid asset aspect ratio | Crop the file. The message gives the shapes that work. |

## See what Runway sees

This asks your server for the file's headers in the way Runway does.

::sample check-an-input-file-s-headers--curl

Look for three things: the status `200`, a `Content-Type` that matches the file, and a `Content-Length` with its real size.
