---
title: Characters quickstart
summary: Run a sample app on your computer and start a video call with a character.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Use your own character
  - /characters/integration: Add a call to an app you already have
---

## Before you start

You need [Node.js](https://nodejs.org) 18 or later, a browser with a microphone, and these two things:

1. [An API key](/console/keys). Copy it when you create it, because you can't see it again.
2. [Credits](/console/billing). A call costs $0.02 to start, then $0.02 for every 6 seconds.

## Run the sample app

::sample start-from-a-characters-template--next-js

Before the last line, copy `.env.example` to `.env` and paste your key into it. Keep that file out of Git.

Not using React? Start from this one instead:

::sample start-from-a-characters-template--without-react

## Start a call

1. Open `http://localhost:3000`.
2. Choose **Mina**.
3. Let the browser use your microphone, then say hello.

Mina answers out loud, on video. End the call when you finish, because a call is charged for as long as it's open.

## If the call doesn't start

| | |
| --- | --- |
| The key is refused | Copy the whole key again, and check that it's still active in [API keys](/console/keys). |
| There are no credits | Add some in [Billing](/console/billing), then try again. |
| There's no sound | Check that the browser can use your microphone. |

More answers are in [Fix Characters problems](/characters/troubleshooting).
