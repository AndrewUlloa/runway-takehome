# Runway developer docs, redesigned

A concept by [Andrew Ulloa](https://andrewulloa.com) for Runway's developer platform. The docs now share the shell of Runway's app, and scripts check the code samples and translations in them.

**[Open the site](https://developer-platform-concept.vercel.app)** · **[Read how it was made](https://developer-platform-concept.vercel.app/blog/rebuilding-the-docs)**

> This is an independent concept. Runway hasn't commissioned, reviewed or approved it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="developer-platform/apps/docs/src/assets/blog/after-dark.jpg">
  <img src="developer-platform/apps/docs/src/assets/blog/after-light.jpg" alt="The Quickstart page. The menu sits on the outer background, and the page is in a rounded panel beside it.">
</picture>

## What's here

**The docs are the finished part.** They include:

- Guides, model pages, release posts, a changelog, and a reference page for each of the API's 74 operations, in English, Japanese, Korean, French and Brazilian Portuguese.
- 3,220 code samples in 11 formats. A script runs them against a stand-in for the API and checks the request each one sends.
- Search, and Ask AI, which answers from the docs and links to the sections it used.
- A Markdown copy of each docs page, `llms.txt` and an OpenAPI file, for coding agents.
- Light and dark themes, and layouts for phone, tablet and desktop.

**The console and playground are early sketches.** They show where the same shell could go next. They run on sample data, never call Runway's API, and haven't had the same care as the docs.

## Where to look

| Folder | What it holds |
| --- | --- |
| [`developer-platform/`](developer-platform) | The site. The docs are in Astro, and the console and playground are in Next.js |
| [`docs/developer-platform/`](docs/developer-platform) | The research, plans and specs behind it |
| [`design-system/`](design-system) | Colors in OKLCH, type, spacing and icons, as CSS and JSON |
| [`imagery/`](imagery) | The code that draws the cards, link images and videos |
| [`emails/`](emails) | Designs for account emails. Nothing here sends email |
| [`cutroom/`](cutroom) | An earlier, separate experiment with a video editing timeline |

Colors are written once, in OKLCH, in [`tokens.mjs`](design-system/tokens.mjs). A few places still use hex, because they can't be relied on to read OKLCH: email clients, the WebGL code that draws the artwork, and the design tool's token file. The build makes [that copy](design-system/hex.json) from the same source.

To go straight to the code, start with:

- [`shell.css`](developer-platform/packages/shared/src/styles/shell.css), the frame that stays still while the page scrolls
- [`verify.mjs`](docs/developer-platform/examples/verify.mjs), which runs the code samples and checks what they send
- [`apps/docs/src`](developer-platform/apps/docs/src), the docs pages, components and content

## Run it

You need Node 24 and pnpm 12.10.1.

```sh
cd developer-platform
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). `pnpm verify` runs lint, type checks, tests and a production build. The [site's README](developer-platform/README.md) covers how it's put together.

## How it was made

Andrew directed the project and made the design decisions. Claude agents did the research, drawing, coding and checking under that direction. The [post](https://developer-platform-concept.vercel.app/blog/rebuilding-the-docs) covers what worked and what went wrong.

## What isn't settled

- The samples are checked against a stand-in, not Runway's live API.
- Andrew approved the translations, but a native speaker should read each language before a public launch.
- The site is set in Geist. Runway's own typeface is commercial and isn't included.

## Rights

The Runway name, logo, documentation text and product images belong to Runway and appear here only to show the concept. There is no open source license for the rest. Fonts and icons keep their own licenses, such as the [icon license](design-system/icons/LICENSE.txt).
