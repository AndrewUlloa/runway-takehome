# First-call demo

An independent concept by Andrew Ulloa for Runway's developer platform. Not affiliated with Runway. A person can read the quickstart, create a key, add credits, run a model and copy the matching code.

## Run locally

Requires Node 24 and pnpm 12.9.1. This is a separate project from Cutroom, with its own lockfile.

```sh
cd developer-platform
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). Run `pnpm verify` for lint, types, tests and a production build. The code sample tests also need `bash` and `python3`.

## Pages

| Address | What it does |
| --- | --- |
| `/guides/quickstart` | The first docs page, also served as Markdown at `/guides/quickstart.md` |
| `/sign-up` | A sample account, email code and project |
| `/console/keys` | Create, copy, check and disable sample keys |
| `/console/billing` | Add simulated credits, with one sample card that is declined |
| `/playground` | Run an image or a video edit. **Demo outcome** picks a finished, queued, blocked or failed run |
| `/components` | Shared components, for review |
| `/blog/rebuilding-the-docs` | A draft post about the redesign. Nothing links to it, and `llms.txt` and the sitemap leave it out |

**Start the demo over** in the footer clears everything saved in the browser.

## What is simulated

Everything. The demo never calls Runway, spends credits or asks for a real key.

| File | What it does |
| --- | --- |
| `src/sim/request.ts` | Rules and prices for `gen4_image`, `gen4.5` and `aleph2`, from Runway's public docs and SDK types |
| `src/sim/presets.ts` | The playground's starting points and the quickstart request. Swap a model, prompt or clip here |
| `src/sim/keys.ts` | Sample keys starting with `key_demo_`. The secret is returned once and never saved |
| `src/sim/task.ts` | Task states worked out from the clock: success, throttled, blocked prompt and internal error |
| `src/sim/code.ts` | The same request for the Runway CLI, Node, Python, cURL and Go. Only Node and Python have official SDKs |
| `src/sim/store.ts` | Keys, runs, terms and balance, kept in this browser |

A blocked prompt uses credits, as Runway documents. An internal error returns them. The 100 trial credits are a proposal, not a Runway offer. The image costs 5 and the 3 second edit costs 84. Trial credits work only in the playground, so an API call needs a simulated purchase first, as it would on Runway.

## Ask AI

The button in the docs header opens a panel that answers questions about the Quickstart. No model runs and no question leaves the browser. It picks from prepared answers.

| File | What it does |
| --- | --- |
| `src/docs/ask.ts` | The answers, built from the Quickstart's own texts, with the words that find each one. Published as `/ask.json` |
| `src/docs/ask-match.ts` | Picks an answer in the browser, and lists the subjects it must turn down |
| `src/components/ask/` | The button, the panel and the conversation, which lasts until the tab closes |

From 1200 px the panel sits beside the page and pushes it. From 768 px it is a card over the page, and below that it fills the screen. It is on the English pages only, until its own words are translated.

## On-screen keyboard

`src/lib/keyboard.ts` and `src/styles/keyboard.css` keep fields and buttons above a phone's keyboard. On Android the viewport tag makes the page shrink. Everywhere else the keyboard is measured, because Safari ignored the tag before 27.3 and still [slides the page](https://bugs.webkit.org/show_bug.cgi?id=332686) with it. Pinch zoom stays on.

## Search, link previews and AI assistants

Everything here is built and tested, but the preview stays hidden. `HIDDEN` in `src/docs/site.ts` keeps the `noindex` tag and the `Disallow` rule, and `vercel.json` sends the same rule as a header. A test fails if they disagree.

| What | Where |
| --- | --- |
| List of public pages, their link images and their Markdown | `src/docs/pages.ts`. A test fails if a page is missing |
| Title, canonical address, link preview tags and structured data | `src/components/Head.astro` |
| `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `openapi.json`, API catalog and agent skill | `src/docs/discovery.ts` |
| Markdown when an assistant asks for it | `middleware.ts`, which runs on Vercel but not in `pnpm dev` |
| A page as Markdown | Its address plus `.md`. The copy button on the quickstart uses the same text |

**Link images and videos** go in `public/og/`, named like `guides-quickstart-og-en.jpg`. Rendered files come from `imagery/`. A page gets its `og:video` tags when the matching `.mp4` is there, and the build stops if its image is missing.

### Languages

Every page is in English, Japanese, Korean, French and Brazilian Portuguese, at addresses such as `/ja/guides/quickstart`. The files in `src/pages/` only pick the language. The page itself is one component, such as `src/components/console/BillingPage.astro`.

- `src/docs/translations.json` holds the approved translations, keyed by the English with straight apostrophes. The build stops if a page text has none, so change the English and its translations together.
- An interactive part gets its text from `useText()` in `src/docs/text.tsx`. Its page passes the words in with `wordsFor(lang, "shared", "billing")`, so the browser loads one language and only the groups it needs. A test checks that each part gets every text it uses.
- `src/docs/format.ts` writes numbers, prices and dates the way each language does.
- To add a page, add it to `src/docs/pages.ts` and `middleware.ts`, and add its link images. A page without a translated image uses the English one.
- A native speaker should read each language before a public launch.

### Cloudflare agent readiness

Compared on 29 December 2026 with [Cloudflare's checks](https://blog.cloudflare.com/agent-readiness/) and [its scanner's guide](https://isitagentready.com/llms-full.txt). The scanner itself has not run.

| Check | State |
| --- | --- |
| `robots.txt` and sitemap | Built |
| AI crawler rules and content signals | Built. All say no while hidden, and yes at launch |
| `Link` headers | Built |
| Markdown on request | Built, including the home address |
| API catalog and agent skills | Built |
| MCP server card, WebMCP | Not built. The demo has no MCP server or tools |
| Sign-in discovery, bot identity, commerce | Not needed for docs |

**To launch:** set `HIDDEN` to `false`, remove `X-Robots-Tag` from `vercel.json`, and change `SITE` and `site` in `astro.config.mjs` to the final address. Then run the scanner. Allowing AI training is a choice for Runway's legal team.

## Rules for every page

- Use `src/layouts/Shell.astro`, or `Docs.astro` and `Console.astro` on top of it. They add `noindex`, skip link, header and phone menu.
- Inside any bar, panel or sheet, the space above and below matches the sides, measured from what people see.
- Never use the device's own menus, date picker or checkbox. Use the components in `src/components/ui/`.
- Add every new page to `src/docs/pages.ts`, which feeds its link preview, Markdown and `llms.txt`. A blog draft goes in the test's `unlisted` list until it's finished.
- Never add a field that accepts a real key, payment, ID or account details.
- Short text: `text-wrap: pretty` when it aligns to the start, which is the default, and centered with `text-wrap: balance` for a note under a button. Links to a named document don't wrap.
- Don't publish the demo to another address without Andrew's approval, or use a domain containing "runway".

## Components

Shared components are in `src/components/ui/`, built on Base UI and Tailwind. Looks are `cva` variants. `cn` only joins class names, so add a variant instead of overriding a class.

Use `CopyButton` for every copy action. Its pop layout animation matches the Install button in Side Glance's header:

| Part | Value |
| --- | --- |
| Label and icon swap | `AnimatePresence` with `mode="popLayout"`, from and to opacity 0, scale 0.94, blur 2 px |
| Swap and width | Spring, `visualDuration` 0.22 s, `bounce` 0.12 |
| Time in the copied state | 1.4 s |
| Time in the failed state | 3 s |
| Reduced motion | The label and width change at once |

Screen readers hear "Copied" or "Couldn't copy. Select the text instead."

## Tokens

`src/styles/tokens.css` is a copy of `design-system/tokens.css`. After the design system changes, run `pnpm sync:tokens`.

## Who can open the site

Andrew removed the Vercel login on 29 December 2026, so anyone with the link can open it. Andrew sends the link to people who know it's a concept, so the pages carry no label.

- Keep `noindex` and the crawler rules. Ask Andrew before search engines may list the site, or before the link is posted publicly.
- Keep the email, password, code and card fields filled in with samples that nobody can edit. Nothing typed elsewhere leaves the browser.

## Preview

Vercel builds the `first-call-demo` project from this folder. Deployments are started by hand.
