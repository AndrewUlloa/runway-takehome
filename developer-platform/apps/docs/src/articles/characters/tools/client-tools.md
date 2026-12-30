---
title: Client tools
summary: Let a character open a window, go to a page or point at something in the browser.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: When the character needs an answer
  - /characters/tools/best-practices: Write a good description
---

## Describe your tools

Give each tool a name, a description and the values it needs. The description tells the character when to use it.

::sample let-a-character-act-on-the-page--lib-tools-ts

With a schema like this one, a call with the wrong values is ignored, so it can't break your page.

## Send them with the session

::sample let-a-character-act-on-the-page--lib-create-session-ts

This file has four versions. Use the one that fits: your own tools, Runway's page actions, both, or a client tool with a server tool.

## React in the page

Put this inside `AvatarCall`, `AvatarProvider` or `AvatarSession`. `useClientEvent` listens for one tool, and `useClientEvents` listens for all of them.

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

Start a call and ask about something the tool covers. The window opens while the character keeps talking.

## Use the ready-made page actions

You don't have to write tools for the most common actions. Send `pageActionTools` with the session, then add `PageActions` to the call.

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

| | |
| --- | --- |
| `click` | Clicks the part of the page |
| `scroll_to` | Scrolls to it |
| `highlight` | Draws an outline around it for a moment |

The character finds each part by its `id` or its `data-avatar-target`:

::sample let-a-character-act-on-the-page--page-targets-html

> [!WARNING] Choose what it can click
> A character can mishear. Don't give a target to a button that pays, deletes or sends something, unless the page asks the person to confirm.
