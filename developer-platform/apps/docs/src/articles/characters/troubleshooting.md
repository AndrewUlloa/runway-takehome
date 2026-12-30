---
title: Fix Characters problems
summary: Find out why a call doesn't start, or why there's no sound or picture.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#when-a-tool-doesnt-work: When a tool doesn't run
  - /errors/errors: What each HTTP status means
  - /errors/task-failures: What each failure code means
---

## Start with what you see

| | |
| --- | --- |
| The call never connects | Check your server route first. Its answer has the reason. |
| `401` | The key is wrong or turned off. Check it in [API keys](/console/keys). |
| It worked once, then not again | Create a new session for every call. A session's details work once. |
| The browser doesn't ask for the camera or screen | Use `https` or `localhost`. Browsers don't offer them anywhere else. |
| The character can't see the camera or screen | Check its voice. It doesn't work with a [custom voice](/characters/custom-voice). |
| The call ends early | It reached `maxDuration`, which is 5 minutes unless you change it. |

## See the error

Add `onError` to the call. The last version in this file shows it:

::sample choose-what-the-call-shows--components-calls-tsx

## Watch the call's state

Put this inside the call while you test, and take it out before you go live.

::sample choose-what-the-call-shows--components-debuginfo-tsx

## Try the smallest call

Run one of the [sample apps](/characters/quickstart#run-the-sample-app) with the same key. If it works, compare it with your code. If it doesn't, check the key, your credits and the browser.

## Ask for help

Send these with your question, and leave out your key:

- The browser and its version
- The version of `@runwayml/avatars-react` or `@runwayml/avatars`
- The error from the browser's console
- The session's ID
- What you did just before it happened

Report a problem with the packages [on GitHub](https://github.com/runwayml/avatars-sdk-react). For your account, use [Runway support](https://help.runwayml.com/hc/en-us/requests/new).
