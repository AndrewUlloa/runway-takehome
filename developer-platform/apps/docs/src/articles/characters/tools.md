---
title: Tool calling overview
summary: Let your Character invoke tools during a session — triggering client-side UI, fetching server-side data, or interacting with your page.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Write tools that work every time
  - /characters/tools/reference: Every limit in one place
---

Tool calling lets the model decide when to invoke a named function during a realtime session. Your Character can trigger UI changes, look up live data, or click elements on the page — making it capable of taking actions, not just speaking.

## How it works

### 1. User speaks

"What's the status of my order 12345?"

### 2. Model analyzes intent

The LLM analyzes the request and determines it needs external information to respond accurately.

### 3. Tool invocation

The model selects the appropriate tool and generates a structured function call:

::sample tool-call

### 4. Tool execution

The system executes the tool based on its type:

* **Client tools:** your frontend handler runs (e.g. showing a UI overlay)
* **Server tools:** an HTTP-style request hits your server, which returns a result

### 5. Response integration

The tool result is returned to the model, which incorporates it into a natural response.

## Tool types

Runway Characters support two types of tools, each designed for different use cases. You can combine both in the same session.

- [Client tools](/characters/tools/client-tools): Tools executed in the browser to drive your UI — overlays, navigation, and page interactions.
- [Server tools](/characters/tools/server-tools): Tools executed on your server whose results feed back into the conversation.
