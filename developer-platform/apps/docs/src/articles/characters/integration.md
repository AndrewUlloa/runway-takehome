---
title: Build an integration
summary: Put a character in your own app. Your server starts the call and the browser joins it.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Let the character see a camera or screen
  - /characters/tools: Let the character do things
  - /characters/troubleshooting: Fix a call that doesn't work
---

## How the parts fit

```states
# The browser
Ask: The person starts a call
# Your server
Create: Make a session with your key
Wait: Check it until it's ready
Connect: Collect the call's details once
# The call
Join: The browser connects and they talk
```

Your key stays on your server. The browser only gets details that work for one call.

> [!WARNING] Keep the key on the server
> If a key ever reaches a browser or a public repository, [replace it](/guides/api-keys) right away.

## Install the packages

::sample install-the-characters-packages--react

Set `RUNWAYML_API_SECRET` on your server to your [API key](/console/keys).

## Add the server route

This route creates a session, waits for it, and returns what the browser needs. It's for Next.js, but the same steps work on any server.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

Before you go live, check who is asking. Without that, anyone who finds the route can start calls that you pay for.

Save the session's ID with your own records. You need it later to [read the call](/characters/concepts#read-a-call-afterwards).

## Show the call

`AvatarCall` connects and draws the whole call for you.

::sample add-a-character-to-a-next-js-app--app-page-tsx

Replace `customer-service` with the ID of [your own character](/characters/create-your-own).

### Let people share their screen

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

[Camera and screen](/characters/screens) has more ways to do this.

### Design it yourself

Use `AvatarSession` when you want your own buttons and layout. `useAvatarSession` tells you the state of the call, and `useLocalMedia` turns the microphone and camera on and off.

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

## Without React

Install the core package instead. It works with Svelte, Vue or a plain page.

::sample install-the-characters-packages--without-react

Keep the same server route. In the browser, `streamTo` joins the call and shows the character in a video element.

::sample add-a-character-without-react--main-ts

To connect first and choose the video element later, call `connect` with the credentials, then `streamTo` on the session.

## Browsers

| | |
| --- | --- |
| Chrome | 74 or later |
| Edge | 79 or later |
| Firefox | 78 or later |
| Safari | 14.1 or later |

People need to allow the microphone. They need to allow the camera only if you use it.
