---
title: Custom avatars
summary: Make a character from one picture, then call it from the sample app.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Give it a voice of its own
  - /characters/documents: Teach it about your product
  - /characters/concepts#create-an-avatar: Do the same in code
---

## Create the character

In the developer portal, open **Characters** and choose **Create a Character**. Then fill in the form:

1. **Picture.** Use a clear photo or drawing of one face, looking forward, in good light. A wide picture works best.
2. **Voice.** Play a few and choose one.
3. **Instructions.** Say who the character is, what it helps with, and what it shouldn't do.
4. **Starting script.** Write its first words, if you want it to speak first.
5. **Knowledge.** Add a `.txt` file with facts it should know. This is optional too.

Choose **Create Character**. The character's page shows its **Avatar ID**. Copy it.

> [!WARNING] Real people
> Get permission before you use someone's face or voice.

### Instructions you can start from

```text Instructions
You are Ada, the help desk assistant for a bike shop.
Answer questions about orders, repairs and opening hours.
Keep each answer to two sentences, and ask one question at a time.
If you don't know something, say so and offer to pass it to a person.
```

## Use it in the sample app

Run the app from the [Characters quickstart](/characters/quickstart) first. Then change two things:

1. In `app/page.tsx`, put your avatar's ID, name and picture where the sample's are.
2. In `app/api/avatar/connect/route.ts`, set the avatar's `type` to `custom`.

Here are both together:

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

Run the app again. Your character is on the page, ready for a call.

## Change it later

Open the character in the developer portal, or [update it in code](/api/avatars). New calls use the changes. To change only one call, [send the change with the session](/characters/concepts#change-it-for-one-call).
