---
title: Knowledge base
summary: Give a character documents, so that it answers from your facts.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Look up facts that change
  - /characters/concepts#change-it-for-one-call: Tell it about one person
---

## What to put in a document

Use facts that stay the same from one call to the next, such as answers to common questions, product details, a lesson, or the rules of a game. For facts that change, such as the state of an order, use a [server tool](/characters/tools/server-tools).

| | |
| --- | --- |
| Format | Plain text or Markdown |
| One document | Up to 200,000 characters |
| One character | Up to 50,000 tokens across all its documents |

Clear headings and short answers help the character find the right part.

## Create a document

::sample faq-document

Save the ID from the answer. You need it in the next steps.

## Link it to a character

::sample avatar-set-documents

> [!WARNING] This replaces the list
> Send every document the character should keep, up to 50 IDs. Any you leave out are unlinked.

## Start a call

You don't need to send anything extra. The character already knows its documents.

::sample session-with-documents

Ask it something that only the document answers, to check that it works.

## Change a document

Send a new name, new text, or both. What you leave out stays the same.

::sample faq-document-update

You can also do all of this in the developer portal, on the character's page.
