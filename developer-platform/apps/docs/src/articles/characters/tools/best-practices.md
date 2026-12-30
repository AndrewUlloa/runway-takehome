---
title: Tool best practices
summary: Write names, descriptions and values that a character understands every time.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference: Every limit
  - /characters/tools: Choose the kind of tool
---

## Say when to use it

The character only knows what the description says. Name the moment, not just the action.

| Instead of | Write |
| --- | --- |
| Gets order info | Look up an order when someone asks about delivery or tracking. Returns its status and arrival date. |
| The ID | The order ID the person says, such as ORD-12345 |

## Use the personality too

With several tools, tell the character how to work with them. For example: look up an order before you answer, and read the order ID back first.

## Describe each value

| | |
| --- | --- |
| `string` | Words, such as `"ORD-12345"`. Add `enum` to allow only certain ones. |
| `integer` | A whole number, such as `42` |
| `number` | Any number, such as `3.14` |
| `boolean` | `true` or `false` |
| `array` | A list. Say what kind of item it holds. |
| `object` | A group of named values, each described the same way |

Each value needs a `type`, a `name` and a `description`. It's required unless you set `required` to `false`.

This session uses all of them, with a personality that says when to use each tool:

::sample session-with-ticket-tool

## Test it by talking

1. Ask in three different ways, and check that the tool runs each time.
2. Ask for something close to it, and check that the tool doesn't run.
3. Leave out a value, and check that the character asks for it.

Then [read the call](/characters/tools/reference#read-past-calls) to see what the character sent.
