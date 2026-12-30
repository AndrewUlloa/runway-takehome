---
title: Tool calling
summary: Let a character look something up or change the page while it talks.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Write tools that work every time
  - /characters/tools/reference: Every limit in one place
---

## What happens when a tool is called

```states
# The person
Asks: Where is my order 12345?
# The character
Chooses: It picks the tool that fits
# Your code
Runs: It shows something or finds the answer
# The character
Replies: It says what it found
```

The character sends the tool's name and what it heard:

::sample tool-call

## Choose the kind of tool

| | Client tool | Server tool |
| --- | --- | --- |
| Runs in | The person's browser | Your server |
| Good for | Opening a window, going to a page, pointing at something | Orders, accounts, prices, anything private |
| The character learns the result | No | Yes |
| Type in the API | `client_event` | `backend_rpc` |

One session can use both, with up to 20 tools together.

```cards
[Client tools](/characters/tools/client-tools): Let the character change the page.
[Server tools](/characters/tools/server-tools): Let the character look up an answer.
```
