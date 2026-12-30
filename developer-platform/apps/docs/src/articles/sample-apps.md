---
title: Sample apps
summary: Working apps from Runway that you can copy, run and change.
type: guide
updated: 2026-12-30
related:
  - /characters/quickstart: Run the first one step by step
  - /guides/quickstart: Make a video without an app
  - /api-details/sdks: Install an SDK in your own project
---

## Start with a call

This app puts a video call with a character on a web page.

::sample start-from-a-characters-template--next-js

::sample start-from-a-characters-template--without-react

To copy a different app from the same collection, change `nextjs-simple` to its name below.

## Characters

| App | What it shows | Made with |
| --- | --- | --- |
| [nextjs-simple](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) | A call, with as little code as possible | Next.js |
| [nextjs-client-events](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events) | A quiz, where the character [changes the page](/characters/tools/client-tools) | Next.js |
| [nextjs-rpc-weather](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather) | A weather guide that [asks your server](/characters/tools/server-tools) | Next.js |
| [nextjs-elevenlabs](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-elevenlabs) | A face for an [ElevenLabs agent](/characters/elevenlabs) | Next.js |
| [vanilla-js](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/vanilla-js) | A call without a framework | HTML and Express |
| [sveltekit](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/sveltekit) | A call in a Svelte app | SvelteKit |
| [runway-characters-meet](https://github.com/runwayml/runway-characters-meet) | A character that [joins a meeting](/characters/video-meeting) | Its own repository |

## Other apps

These apps make images and video.

- [Web app: Hair makeover](https://github.com/runwayml/hair-makeover-api-demo)
- [Chrome extension: Generate video from any image](https://github.com/runwayml/chrome-extension-tutorial)
- [Chrome extension: Virtual try on](https://github.com/runwayml/try-on-chrome-extension)
- [Figma plugin: Image and Video Generator](https://github.com/runwayml/figma-plugin)

## Before you run one

1. Save your [API key](/console/keys) in the app's `.env` file, and keep that file out of Git.
2. Add [credits](/console/billing). Every call you make while testing is charged.
3. Before you put an app online, add a check for who can start a call.

## Run a sample

Save a sample from any page as `image` with the ending of your language, in the same folder as `.env`. Then run it.

::sample run-a-sample--python

::sample run-a-sample--typescript

::sample run-a-sample--javascript

::sample run-a-sample--go

::sample run-a-sample--java

::sample run-a-sample--php

::sample run-a-sample--ruby

::sample run-a-sample--curl

For plain HTTP in Python, install `httpx`.

::sample install--python-httpx

## Build your own

- [Wait for a result in a web server](/api-details/sdks) with Express, Koa or Socket.IO.
- [Add a call to an app you already have](/characters/integration).
- [Ask a coding assistant](/guides/ai-tools) to write the first version.
