---
title: Ad Localization
summary: Put the text of an image ad into another language and keep the design.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare your ad
  - /recipes/marketing-stock-image: Make a new image
  - /guides/image: Edit an image with a prompt
---

```facts
Cost: $0.21
Makes: One image
You send: One image ad
Version: `2026-06`
```

::playground

## What you get

The same ad with its words in the new language. The picture and layout stay as they were.

> [!WARNING] Check the words
> Ask someone who reads the language to check the text before you publish, above all prices and legal lines.

## Choose your inputs

```fields
referenceImage | object | required | The ad to translate.
targetLanguage | string | required | A language code, such as `ja`, `es`, `fr`, `de`, `ko`, `pt`, `ar`, `zh` or `zh-Hant`. Write `ja`, not "Japanese".
version | string | required | `2026-06` or `unsafe-latest`.
```

## Run it

::sample ad-localization

To cover several languages, send one request for each. They can [run at the same time](/guides/limits).

## Get a better result

- Use the largest version of the ad you have, with text that is easy to read.
- Plain type with strong contrast works better than decorated lettering.

## What it costs

Each language is one image, at 21 credits or $0.21.
