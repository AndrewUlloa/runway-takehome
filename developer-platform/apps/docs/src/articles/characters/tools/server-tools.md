---
title: Server tools
summary: Let a character look something up on your server, then talk about the answer.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: When only the page has to change
  - /characters/tools/reference: Limits and fixes
---

## Send the tool with the session

::sample session-with-tools

## Answer on your server

Install `@runwayml/avatars-node-rpc`. It joins the call and runs your function each time the character uses the tool.

```sh Terminal
npm install @runwayml/avatars-node-rpc
```

::sample answer-a-character-s-server-tools--server-tools-ts

Start it when the session is `READY` or `RUNNING`. Then start a call and ask where an order is. The character says what your function returned.

> [!WARNING] Check what you're asked for
> The values come from a conversation, so treat them like any input from outside. Check that this person may see the order before you return it.

## Set the time limit

The character waits 4 seconds for an answer. You can set `timeoutSeconds` from 1 to 8.

::sample session-with-weather-tool

If your function takes longer, the call goes on without the answer. For slow lookups, fetch the data before the call or keep a copy.

## When something goes wrong

| | |
| --- | --- |
| Your function throws an error | The character hears the message, so write one it can repeat to a person |
| Your server leaves the call | Tools stop answering and run out of time. `onDisconnected` tells you. |
| A second server tries to join | It's refused. Each session takes one. |

## Use client tools too

Put both kinds in the same `tools` list. Listen for the client tools in the browser and answer the server tools here. The last version in [this file](/characters/tools/client-tools#send-them-with-the-session) shows how.
