---
title: Tool reference
summary: The limits for tools, how to read past calls, and what to do when a tool doesn't run.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Write tools that work every time
  - /characters/troubleshooting: Fix the call itself
---

## Limits

| | |
| --- | --- |
| Tools in a session | 20, each with a different name |
| Values in a tool | 20 |
| Name | 1 to 64 letters, numbers or underscores. It can't start with a number. |
| Description | 1 to 1,024 characters |
| Choices in an `enum` | 20, of up to 64 characters |
| Values inside an `object` | 20 |
| Time to answer | 1 to 8 seconds, and 4 unless you change it |
| Servers in a session | 1 |

## Read past calls

After a call, the conversation keeps every tool that ran. In the list, `hasTools` shows which calls had any.

::sample conversation-list

Then [get one conversation](/characters/concepts#read-a-call-afterwards) to read it all. A turn where the character used a tool looks like this:

::sample tool-call-history

```fields
toolCalls | array | optional | Each tool the character used, with the values it sent.
toolResults | array | optional | What came back, any error, and how long it took.
content | string or null | optional | What the character said. It's null when it only used a tool.
```

## When a tool doesn't work

| | |
| --- | --- |
| It never runs | Say in the description when to use it. Add a line to the personality too. |
| It runs out of time | Raise `timeoutSeconds`, up to 8, or fetch the data before the call |
| Your server can't join | Check `RUNWAYML_API_SECRET`. The session must be `READY` or `RUNNING`, with no other server in it. |
| The page doesn't react | Put your listener inside `AvatarCall`, `AvatarProvider` or `AvatarSession` |
| The values are wrong | Check them with a schema in the browser, and in your function on the server |
