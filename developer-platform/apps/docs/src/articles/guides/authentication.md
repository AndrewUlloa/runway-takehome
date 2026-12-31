---
title: Authentication
summary: Every request carries an API key. Keep it on your server, and the SDKs send it for you.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Create, replace or turn off a key
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Fix a key that's refused
  - /guides/mcp: Sign in with your browser instead
---

## Save your key

[Create a key](/console/keys), then save it as `RUNWAYML_API_SECRET`. The SDKs and the command line look for that name.

On macOS or Linux:

::sample set-the-key-as-a-variable--macos-and-linux

On Windows:

::sample set-the-key-as-a-variable--windows

## Send a request with it

This request reads your organization. It costs nothing, so it's a good way to test a key.

::sample get-organization

With an SDK, you never write the key in your code. If you call the API yourself, send these two headers with every request:

| | |
| --- | --- |
| `Authorization` | `Bearer`, a space, then your key |
| `X-Runway-Version` | `2024-11-06` |

## Keep it on your server

Your app calls your server, and your server calls Runway.

```states
# Your app
Ask: Someone wants a video
# Your server
Check: Is this person allowed?
Send: Add the key and call Runway
# Runway
Work: Make the video
```

> [!WARNING] A key in a browser is public
> Anyone can read it there, spend your credits and make things in your name. The same is true of mobile apps and public repositories.

## Which key to use

A key belongs to one project. It can only see that project's tasks, files and characters. Use a separate project for tests, so a mistake there can't touch your live app. [Projects and environments](/guides/projects-and-environments) shows how to set that up.

## If the key is refused

You get `401`. It means the key is missing, incomplete or turned off. Check that the variable is set where your code runs, then follow [these steps](/errors/troubleshooting#youre-receiving-a-401-unauthorized-response).
