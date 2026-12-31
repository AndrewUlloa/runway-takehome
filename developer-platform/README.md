# Developer platform concept

The site behind [developer-platform-concept.vercel.app](https://developer-platform-concept.vercel.app), an independent concept by Andrew Ulloa. Not affiliated with Runway. The docs are the finished part. The console and playground are early sketches on sample data.

## Run locally

Requires Node 24 and pnpm 12.10.1. Run these from the top of the repository.

```sh
cd developer-platform
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321). It shows both apps at one address. Run `pnpm verify` for lint ([its rules](config/README.md)), types, tests and a production build, then `pnpm preview` to open that build the way Vercel serves it. The code sample tests also need `bash` and `python3`.

## Two apps, one address

| Folder | What it holds |
| --- | --- |
| `apps/docs` | The docs, in Astro, because they are mostly text and load with little JavaScript |
| `apps/platform` | The playground, console and sign-up, in Next.js with the App Router |
| `packages/shared` | One copy of what both use: components, styles, texts, translations and the simulated account |

`vercel.json` lists both apps as [Vercel Services](https://vercel.com/docs/services). One project and one deployment serve them, and its `rewrites` decide which app gets an address. Both apps share the browser's storage, so the theme, the account and the keys carry over.

- Put a file in `packages/shared` only when both apps need it.
- A link from one app to the other is a plain `<a>`, which loads the page. Use `next/link` only between pages of the platform.
- A new docs page goes in `apps/docs/src/content/pages.ts`, and a new platform page in `packages/shared/src/content/platform-pages.ts`. A platform page outside `/console/` also needs a line in `vercel.json`. Tests compare them.

## Pages

| Address | What it does |
| --- | --- |
| `/guides/quickstart` | The first docs page, also served as Markdown at `/guides/quickstart.md` |
| `/releases` | Release posts, with one page each at `/releases/<name>` and a feed at `/releases/rss.xml` |
| `/changelog` | Every API change by date, with a feed at `/changelog/rss.xml`. Both feeds are in every language, such as `/ja/changelog/rss.xml` |
| `/sign-up` | A sample account, email code and project |
| `/console/keys` | Create, copy, check and disable sample keys |
| `/console/keys?key=` | One key: its requests, expiry, rotation and monthly cap. `?example=` shows a key that needs something |
| `/console/billing` | Add simulated credits, set up autobilling, and see receipts. One sample card is declined. Add `?example=failed` to see a failed payment, and pick other examples there |
| `/console/overview` | Every project of an organization side by side. Needs a second person and a second project. `?example=late` and `?example=error` show those states |
| `/console/members` | Invite people, change roles and projects, remove someone or leave. Add `?example=ended` for an invitation nobody answered, or `?example=error` |
| `/console/approvals` | Ask for credits or a role, and answer as someone who can. **Use this demo as** in the account menu switches between them |
| `/console/organization` | Rename, transfer, leave, close and reopen the organization. Add `?example=error` for the page when it can't load, or `?example=contract` for an organization that pays by contract |
| `/console/enterprise` | Ask about a contract. **Choose an example** goes on to a pilot, the signatures and the setup list, such as `?example=active` |
| `/console/keys?review` | Decide about the keys of someone who left. Opens after you remove a person with working keys |
| `/organization/join?invitation=noor` | An invitation, once the example organization is loaded. Add `&example=` with `new`, `wrong-account`, `ended` or `withdrawn` to see the other answers |
| `/console/limits` | See what the tier allows, set caps, and ask for higher limits. Add `?example=near` to see a limit that is close, and pick other examples there |
| `/console/performance` | See how long requests take, and why. Add `?example=queue` when requests wait because of your limit, or `?example=incident` when Runway is slow |
| `/playground` | Start from an example, a blank draft or your own files. **Demo outcome** picks how a run ends: finished, queued, blocked, not released, failed, or stopped by a limit |
| `/playground/{model}` | The playground with `gen4_image`, `gen4.5` or `aleph2` chosen |
| `/playground/compare` | Run one prompt on two to four video models. Aleph 2.0 needs a sample input video. **Demo outcome** makes one fail |
| `/playground/history` | Find earlier runs. Add `?demo=loading` or `?demo=error` to see those states |
| `/playground/shared` | Manage the links you shared. Add `?demo=error` to see it fail |
| `/playground/shared/decision` | What Runway decided about a shared page, and how to answer. Pick other decisions there. With the Northlight example loaded, Shared also lists two pages that were taken down and two links from someone who left |
| `/playground/import` | Copy sample files from the Runway app |
| `/share/k7p2m` | A sample shared result. Links you make open only in your browser |
| `/share/r4d8w` | A sample shared comparison of two models |
| `/gift/k3f9a` | A sample gift of 500 credits |
| `/playground/gifts` | Gifts you've sent. Choose Gift credits to make one from bought credits |
| `/playground/id-check` | An example of an ID check. No model here needs one, and nothing is collected. Pick other answers there, or add `?example=` with `none`, `failed`, `unfinished`, `unavailable`, `verified` or `down` |
| `/components` | Shared components, for review |
| `/api` and `/api/image-to-video` | The API reference: a front page and one page for each of the 74 operations, in five languages |
| `/docs-analytics` | Which pages work, the links in and out of each page, and searches. For the docs team, so the menu and page lists leave it out. Visits, copies, votes and searches are made up. The real page views are in Vercel Web Analytics. The pages and links are real. Anyone with the address can open it, so a real site would need a sign-in |
| `/blog/rebuilding-the-docs` | The post about the redesign, in English only. The Releases page links to it, and `llms.txt` and the sitemap leave it out |

**Search** opens from the header of every docs page, in the page's language, or with ⌘K or Ctrl+K. It runs in the browser over `/search.json`, which the build makes from the page list, so a new page is found without more work. Nothing typed leaves the page.

To add a release, put its line in `apps/docs/src/releases/changes.ts`. A longer post goes in `posts.ts`, with a card in `apps/docs/src/assets/releases/` and a link image in `apps/docs/public/og/`. Only list what Runway has announced, in our own words. **Get updates** uses the same sample address as sign-up and sends nothing.

**Use this demo as** in the console's account menu opens the console as someone else in the organization, to see what each role sees. In code, `viewerOf(state)` is that person and `may(person, "credits")` says what their role allows.

**Start the demo over** in the footer clears everything saved in the browser.

## What is simulated

Everything in the console and playground. The site never calls Runway, spends credits or asks for a real key. Ask AI is the exception: it can call a real model, as described below.

| File | What it does |
| --- | --- |
| `packages/shared/src/sim/request.ts` | Rules and prices for `gen4_image`, `gen4.5` and `aleph2`, from Runway's public docs and SDK types |
| `packages/shared/src/sim/presets.ts` | The playground's starting points and the quickstart request. Swap a model, prompt or clip here |
| `packages/shared/src/sim/keys.ts` | Sample keys starting with `key_demo_`. The secret is returned once and never saved |
| `packages/shared/src/sim/rotation.ts` | Rotating a key. Its ID, settings and usage stay, and the old key works for a while |
| `packages/shared/src/sim/task.ts` | Task states worked out from the clock: success, throttled, blocked prompt, result not released and internal error |
| `packages/shared/src/sim/code.ts` | The same request for the Runway CLI, Node, Python, cURL and Go. Only Node and Python have official SDKs |
| `packages/shared/src/sim/store.ts` | Keys, runs, terms and balance, kept in this browser |

A blocked prompt uses credits, as Runway documents. An internal error or a result that isn't released returns them. The 100 trial credits are a proposal, not a Runway offer. The image costs 5 and the 3 second edit costs 84. Trial credits work only in the playground, so an API call needs a simulated purchase first, as it would on Runway.

## Ask AI

The button in the docs header opens a panel that answers questions about these docs. A question goes to `/ask-ai`, which finds the sections that fit and sends them to a model through [Vercel AI Gateway](https://vercel.com/docs/ai-gateway). The answer arrives as it is written, with links to the sections it used. The search is a keyword search (BM25), not embeddings, so there is no database to run.

| File | What it does |
| --- | --- |
| `apps/docs/src/content/ask-index.ts` | Splits every page at its headings, for each language. Published as `/ask-index.json` and `/ja/ask-index.json` |
| `apps/platform/src/ask/retrieve.ts` | Finds the sections for a question, starting with the page being read |
| `apps/platform/src/ask/answer.ts` | The instructions for the model, its own search, and the answer |
| `apps/platform/app/ask-ai/route.ts` | Checks each question and sends the answer |
| `apps/docs/src/content/ask-questions.json` | Three suggested questions for each page, in every language. Models, endpoints, recipes and releases share a set for each kind |
| `apps/docs/src/content/ask.ts` | Prepared answers from the Quickstart, for when no model can answer. `ask-words.ts` and `ask-match.ts` pick one |
| `apps/docs/src/components/ask/` | The button, the panel and the conversation, which lasts until the tab closes |

**Cost.** The Vercel project `first-call-demo` may spend $10 a month on AI Gateway. After that, the panel says that live answers are off and uses the prepared ones. One visitor can ask 10 questions a minute and 100 a day, counted on each server separately. Set `ASK_AI=off` on Vercel and redeploy to turn the model off.

**Privacy.** The route stores no questions and only logs the kind of an error. It asks the gateway for providers that keep nothing and don't train on what they get. A question with an API key in it is never sent or saved. `packages/shared/src/lib/secrets.ts` finds and hides the key, and `key-guard.ts` beside it does so as soon as the key is in a field. The page feedback form uses it too. Use it for any other field where people can write freely.

**On your computer.** Without a sign-in to the gateway, the panel uses the prepared answers. `ASK_AI=mock pnpm preview` uses a stand-in for the model, which repeats the sections it gets. Ask it "test error", "test off", "test search", "test search late" or "test long" to see those states.

From 1200 px the panel sits beside the page and pushes it. From 768 px it is a card over the page, and below that it fills the screen. It works in all five languages.

## On-screen keyboard

`packages/shared/src/lib/keyboard.ts` and `styles/keyboard.css` beside it keep fields and buttons above a phone's keyboard. On Android the viewport tag makes the page shrink. Everywhere else the keyboard is measured, because Safari ignored the tag before 27.3 and still [slides the page](https://bugs.webkit.org/show_bug.cgi?id=332686) with it. Pinch zoom stays on.

## Search, link previews and AI assistants

Everything here is built and tested, but the preview stays hidden. `HIDDEN` in `packages/shared/src/content/site.ts` keeps the `noindex` tag and the `Disallow` rule, and `vercel.json` sends the same rule as a header. A test fails if they disagree.

| What | Where |
| --- | --- |
| List of public pages, their link images and their Markdown | `apps/docs/src/content/pages.ts`. A test fails if a page is missing |
| Title, canonical address, link preview tags and structured data | `packages/shared/src/components/Head.tsx` |
| `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `openapi.json`, API catalog and agent skill | `apps/docs/src/content/discovery.ts` |
| Markdown when an assistant asks for it | The rules in `vercel.json` with a `has` condition, which also run in `pnpm preview`, but not in `pnpm dev`. A page without Markdown needs its name in them, as `components` and `docs-analytics` have |
| A page as Markdown | Its address plus `.md`. The copy button on the quickstart uses the same text |

**The API reference** comes from `apps/docs/src/api/`. One template makes every page from `spec.json`, the samples and the example responses. When Runway's API changes, download its OpenAPI file and run `node apps/docs/scripts/api/build.mjs path/to/openapi.json`. The titles and descriptions are Runway's own. `src/api/translations.json` holds the four translations, keyed by the English. A description of Runway's without a translation stays in English, and the build stops when one of the site's own labels has none. Types, code and example responses stay in English. Tests fail if an operation, a model or a language is missing.

**Link images and videos** go in `apps/docs/public/og/`, named like `guides-quickstart-og-en.jpg`. Rendered files come from `imagery/`. A page gets its `og:video` tags when the matching `.mp4` is there, and the build stops if its image is missing. The words on the translated images are in `packages/shared/src/content/art-alt.json`, which is also their alt text. When a title changes, a test asks for a new image.

### Wording

A page that Runway's docs also have uses Runway's own text. Don't rewrite it. Only its links, layout and samples are ours, plus a few facts that Runway's page has out of date. Pages that Runway doesn't have, such as Limits, and the post about this site are in our words. When the English of a page changes, add `outdated: true` to the top of its translations. Readers then get the English page until the translation is updated.

### Languages

Every page is in English, Japanese, Korean, French and Brazilian Portuguese, at addresses such as `/ja/guides/quickstart`. In the docs, the files in `src/pages/` only pick the language, and the page itself is one component. In the platform, every page is under `app/[lang]`, and `next.config.ts` serves English without `/en`.

- `packages/shared/src/content/translations.json` holds the approved translations, keyed by the English with straight apostrophes. The build stops if a page text has none, so change the English and its translations together.
- A part that runs in the browser gets its text from `useText()` in `packages/shared/src/content/text.tsx`. Its page passes the words in with `wordsFor(lang, "shared", "billing")`, so the browser loads one language and only the groups it needs. A test checks that each part gets every text it uses.
- `packages/shared/src/content/format.ts` writes numbers, prices and dates the way each language does.
- To add a page, follow the steps in [Two apps, one address](#two-apps-one-address), and add its link images. A page without a translated image uses the English one.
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

**To launch:** set `HIDDEN` to `false`, remove `X-Robots-Tag` from `vercel.json`, and change `SITE`, `site` in `apps/docs/astro.config.mjs` and the redirect in `vercel.json` to the final address. Then run the scanner. Allowing AI training is a choice for Runway's legal team.

## Rules for every page

- Use the shared `Shell`: through `Docs.astro` in the docs, and `PlatformShell` or `ConsoleShell` in the platform. Render the shared `Head` on each page, which adds `noindex`.
- Inside any bar, panel or sheet, the space above and below matches the sides, measured from what people see.
- Never use the device's own menus, date picker or checkbox. Use the components in `packages/shared/src/components/ui/`.
- Add every new page to its page list, which feeds its link preview, Markdown and `llms.txt`. A blog draft goes in the test's `unlisted` list until it's finished.
- Never add a field that accepts a real key, payment, ID or account details.
- Short text: `text-wrap: pretty` when it aligns to the start, which is the default, and centered with `text-wrap: balance` for a note under a button. Links to a named document don't wrap.
- Don't publish the demo to another address without Andrew's approval, or use a domain containing "runway".

## Components

Shared components are in `packages/shared/src/components/ui/`, built on Base UI and Tailwind. Looks are `cva` variants. `cn` only joins class names, so add a variant instead of overriding a class.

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

`packages/shared/src/styles/tokens.css` is a copy of `design-system/tokens.css`. After the design system changes, run `pnpm sync:tokens`.

## Page views

Vercel Web Analytics counts page views on both apps, without cookies. `Base.astro` and the platform's root layout load its script, in builds on Vercel only. Vercel charges $0.03 for 1,000 views, and the figures are in the project's Analytics tab. To keep a browser's visits out of them, run `localStorage.setItem("va-disable", "1")` in its console on the site.

## Before a public launch

- Keep `noindex` and the crawler rules while this is a concept.
- Keep the email, password, code and card fields filled in with samples that nobody can edit, so nobody enters real details.

## Preview

Vercel builds the `first-call-demo` project from this folder. Deployments are started by hand. The site is at `developer-platform-concept.vercel.app`. The project keeps its first name, and `first-call-demo.vercel.app` redirects to the same page on the new address.
