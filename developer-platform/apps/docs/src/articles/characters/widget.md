---
title: Embedded widget
summary: Add a character to any web page with one line of code. You don't need a server.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Build your own call instead
  - /characters/create-your-own: Make the character first
---

## Is the widget right for you?

| | Widget | [Your own integration](/characters/integration) |
| --- | --- | --- |
| What you add | One script tag | A server route and a component |
| Needs a server | No | Yes |
| Design | Settings in the developer portal | Anything you like |
| Good for | Marketing and help pages | Apps |

## Set it up

1. In the developer portal, open your character, then the **Embed** tab.
2. Under **Allowed origins**, add your site's address. Add `http://localhost:3000` too if you test on your computer.
3. Set the limits and the look, and check them in the preview.
4. Copy the script tag. It has your own public key in it.
5. Paste it into your page, just before `</body>`.

::sample add-the-widget-to-a-site--widget-html

Reload the page. A button appears in the corner, and people can choose it to start a call.

> [!WARNING] Anyone who visits can call
> The key in the tag is public. The list of allowed origins is what stops other sites from using it. Only embed a character that you want everyone to reach, and set a daily limit.

## Limits

| | |
| --- | --- |
| Max Duration | How long one call can last, in seconds. It starts at 120. |
| Max Daily | How many calls people can make in a day |

## Look

| | |
| --- | --- |
| Icon and label | Your own picture, and a few words beside it |
| Colors | The button, its text and its background |
| Words | What the main button says |
| Layout | Small or full, and open or closed at first |
| Call shape | A circle or a full video |
| Place | Which corner it sits in |

You can also ask to share the person's screen as soon as a call starts. Their browser still asks them first.

## If it doesn't appear

- Check that the address matches an allowed origin exactly, with `https` and any port number.
- Check that the script tag comes just before `</body>`.
- Check that you have [credits](/console/billing). Without them, calls can't start.
