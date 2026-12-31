# Docs content, AI search and localization

Checked 29 December 2026. **Live** means Runway's public site or packages show it today. **Proposed** means it is our recommendation. Page structure is in the product plan, and page design is in the docs site plan.

## Decisions

1. **Launch in five languages:** English, Japanese, Korean, French and Brazilian Portuguese. runway.com is already published in these. The app, Help Center and developer docs are English only.
2. **Every API operation gets samples in ten formats, with one exception.** Transform audio is not in either SDK yet, so it has no SDK samples. Generation and task operations also get Runway's official command line tool. Python, TypeScript and JavaScript use the official SDKs. cURL, JavaScript `fetch()`, Python `httpx`, Go, Java, PHP and Ruby are plain HTTP and say so. Runway has no official SDK for the last four.
3. **Samples are generated and tested, never pasted.** One list of operations produces every sample.
4. **Start from Runway's real text.** All 63 current pages are extracted word for word and mapped to the new groups. See [Current content](#current-content).
5. **Beat the current AI support rather than rebuild it.** Runway already has llms.txt, Markdown pages and a copy button. The gaps are freshness dates, related links, page-address Markdown and measurement.
6. **Treat AI search as good documentation plus access.** Google says llms.txt, chunking and special markup do nothing for its AI results. We publish llms.txt for coding agents, not for ranking.

## What the API covers

Runway's OpenAPI file lists 74 operations. The Python SDK 5.32.0 and Node SDK 4.32.0 (8 December 2026) cover 73 of them.

| Group | Operations | Covers | Samples |
| --- | --- | --- | --- |
| Video | 6 | Text, image and video to video, character performance, upscale, HDR | [video.md](examples/video.md) |
| Image and vector | 3 | Text or image to image, upscale, image to vector | [image.md](examples/image.md) |
| Audio | 8 | Speech, sound effects, music, video to audio, voice change, dubbing, isolation, track extraction | [audio.md](examples/audio.md) |
| 3D | 2 | Text and image to mesh | [3d.md](examples/3d.md) |
| Tasks and models | 3 | Read or cancel a task, list models | [tasks.md](examples/tasks.md) |
| Model Routers | 10 | Manage routers and send routed video, image, audio and mesh requests | [model-routers.md](examples/model-routers.md) |
| Recipes | 7 | Product ad, swap, UGC, multi-shot, ad localization, stock and campaign images | [recipes.md](examples/recipes.md) |
| Workflows | 4 | List, read, run, read a run | [workflows.md](examples/workflows.md) |
| Characters | 18 | Avatars, avatar videos, realtime sessions, conversations, knowledge documents | [characters.md](examples/characters.md) |
| Voices | 6 | Create, preview and manage | [voices.md](examples/voices.md) |
| Organization | 6 | Credits, usage, members, audit logs | [organization.md](examples/organization.md) |
| Uploads | 1 | Temporary files | [core.md](examples/core.md) |

What a developer would trip over, and what the docs should do about it:

| Finding | Docs response |
| --- | --- |
| `POST /v1/audio_to_audio` ("Transform audio") is in neither SDK | Show the command line and HTTP samples, and say the SDKs do not have it yet |
| No page says what the API returns when the credit balance is empty | Ask Runway, then document it. We propose `402`, because both SDKs retry `429` on their own. Use `402` for spending caps too |
| A key is not enough. The first call fails until the project has credits, and the minimum purchase is $10 | Put "Add credits" before the first call in every quickstart, with the $10 stated |
| Models released after 8 December (for example `kling_4_5`, `seedance2_6`, `nano_banana_3`) are in the docs but not in the SDK types | Show the first SDK version that supports each model. Until then, show the HTTP sample first |
| Workflow runs use a different status address from tasks. The SDK wait helper is on reading the run, not on starting it | The workflow samples start the run, then wait with `workflow_invocations.retrieve(id)` |
| Allowed ratios and durations change with the model | Each model page lists its own values. Never share one table |
| A moderated generation returns success first and fails later, and can still use credits | Say so on every generation page. SDK samples print the failure code |
| The SDK page is out of date. It says Python 3.8 (now 3.9), a ten minute wait limit (now 30), and `CANCELED` (the types say `CANCELLED`) | Generate these facts from the packages |

### Who offers which SDKs

| Company | Official SDKs |
| --- | --- |
| Runway | Python, Node.js, and a command line tool |
| OpenAI | Python, TypeScript, .NET, Java, Go, Ruby |
| fal | Python, JavaScript, Swift, Kotlin and Java, Dart |

**Recommendation:** Go should be Runway's next official SDK. OpenAI has one, fal does not, and it is the language Andrew's brief names that Runway lacks. Label HTTP samples "No official SDK" in the language menu so nobody searches for a package that does not exist.

## Current content

Runway's docs were copied from the live site on 29 December 2026: 63 pages, about 146,000 words, plus the OpenAPI file and the files for AI assistants. The text is Runway's, so it stays in the private project folder and is not in this repository. Anything public needs a rewrite or Runway's permission.

| New group | Current pages | Main change |
| --- | --- | --- |
| Docs home | 1 | Keep the model cards and quickstart |
| Get started | 5 | Split Using the API, so waiting for a task gets its own page |
| Generate | 5 | Split Models into one page per model, and move each model's input limits there |
| Build | 33 | Keep Model Routers, Workflows, Recipes and Characters. Rename four Characters pages whose titles are too vague alone |
| Run in production | 9 | Fix the SDKs page. Give each error its own heading |
| Manage | 6 | Keep. Take prices from one source |
| Policies | 1 | Attribution stays. The other policy pages are new |
| Releases | 2 | Both hold the same changelog, so redirect one |
| API reference | 1 | Generate from the OpenAPI file |

Every current address keeps working. Ten pages have no link from any other page's text, which the link rules below fix.

## Code samples

Every snippet on Runway's docs site has a matching sample here, in every language that applies. Where Runway shows a request in one or two languages, the others are ours and are tested the same way.

| File | Holds |
| --- | --- |
| [operations.mjs](examples/operations.mjs) | The request for each API operation, with the parameters that Runway's reference shows |
| [guides.mjs](examples/guides.mjs) | 69 requests, almost all from Runway's guides. Each names the Runway snippets it covers |
| [models.mjs](examples/models.mjs) | A request for each of the 155 endpoint and model pairs |
| [render.mjs](examples/render.mjs) | `samplesFor(operation)`, which writes a request in every language. It also runs in a browser |
| [core.md](examples/core.md) | Written by hand: wait, upload, start a character session, total usage, errors |
| [apps.md](examples/apps.md) | Web servers and Characters apps, which exist in one or two languages only |
| [setup.md](examples/setup.md) | Install, key, MCP server and plugin commands |
| [responses.mjs](examples/responses.mjs) | An example response for every operation |
| [export.mjs](examples/export.mjs) | Writes all of it to one JSON file for a site to load |

[generate.mjs](examples/generate.mjs) writes the other Markdown pages. [verify.mjs](examples/verify.mjs) runs each sample against a local stand-in for the API and compares the method, address, headers and body with the source. It also type-checks the Python and TypeScript samples against the official SDKs. [verify-apps.mjs](examples/verify-apps.mjs) type-checks the app files, and [verify-responses.mjs](examples/verify-responses.mjs) checks the responses against Runway's API file.

All 3,220 samples pass. Those that wait for a result also run against a task that fails, and they exit with an error and the reason. The model requests share one template, so they skip that second run. Every request body was also checked against Runway's OpenAPI file. The only differences are the `YOUR_ID` placeholders, where the API expects a real ID.

What has not been tested:

- **No sample has run against the live API**, which needs a key and spends credits. That is the check to do before publishing.
- The 25 app files are type-checked, but not run.
- The Windows commands are Runway's own and have not run. The other setup commands are checked for syntax only.
- Sixteen models and three 4K requests are newer than the SDK types. The SDKs send them, but the type checks skip them in Python and need a cast in TypeScript.

Rules for the site:

- The language menu remembers the choice across pages and visits, and the URL can set it (`?lang=go`).
- Order: command line, Python, TypeScript, JavaScript, cURL, Go, Java, PHP, Ruby.
- Samples read the key from `RUNWAYML_API_SECRET`. Never show a key in code, even a fake one.
- The command line comes first because Runway's own quickstart recommends it. It covers 22 operations, plus waiting for a task. Hide the tab elsewhere instead of showing an empty one.
- Every sample is complete. A reader can paste it into an empty file and run it.
- Prefer Runway's own models in samples. Pin Recipe versions to a date, never `unsafe-latest`.
- Code stays in English in every locale. Translate the prose around it.
- Run the check on every change and every SDK release. A failing sample blocks publishing.

## Content for AI assistants

### Compared with others

| | Runway today | Vercel | Mintlify | Proposed for Runway |
| --- | --- | --- | --- | --- |
| llms.txt and a full-text file | Yes | Yes | llms.txt | Keep, and group by task |
| Markdown at a `.md` address | Yes | Yes | Yes | Keep |
| Markdown from the normal address when an agent asks | Not tested | Yes | Yes | Yes |
| Copy page, open in ChatGPT or Claude | Yes | Copy page and v0 | Yes | Keep, plus code in the chosen language |
| Last updated and related pages in the Markdown | No | Yes | Not checked | Yes |
| Map of links between pages | No | Yes | Not checked | Yes |
| Docs search for agents | Not found | CLI | MCP server | MCP server |

"Not tested" means this environment could not send the request directly. The first check to make is `curl -H "Accept: text/markdown" https://docs.dev.runwayml.com/guides/models/`.

### What every Markdown page contains

```md
---
title: Generate video from text
description: Create a 2 to 10 second video from a prompt with POST /v1/text_to_video.
url: https://docs.dev.runwayml.com/guides/video/text-to-video/
last_updated: 2026-12-29
api_version: 2024-11-06
sdk_versions: { python: 5.32.0, node: 4.32.0 }
prerequisites: [/guides/setup/]
related: [/guides/models/, /assets/outputs/, /errors/task-failures/]
docs_index: /llms.txt
---

One or two sentences that answer the page's question.

(page body, tables and code)
```

- **Code:** the `.md` page includes the command line, Python, TypeScript and cURL. The other languages have their own address, such as `text-to-video.go.md`. On the text to video sample, these four come to about a quarter of the length of all nine.
- **Copy for LLMs** copies the same Markdown, but with only the language the reader picked. It confirms with "Copied" and announces that to screen readers.
- **Leave out** navigation, card art, cookie text and playground controls. Turn diagrams into a sentence or list.
- **Localized pages** have their own `.md` address, for example `/ja/guides/models.md`.

### llms.txt

Keep it short enough to read in one request, and link to a smaller index per section. English only, with one line that names the translated versions. Cloudflare removed about 450 low-value localized pages from its own index for this reason.

```md
# Runway API

> Generate and edit video, images, audio and 3D, and run realtime characters, over HTTP.

Rules: send `X-Runway-Version: 2024-11-06`. Creating a generation returns a task ID, not a file.
Poll `/v1/tasks/{id}`. Official SDKs exist for Python and Node.js only. There is an official CLI. Use only model IDs listed in Models.

## Start
- [Quickstart](/guides/quickstart.md): first image and video with the command line, Python or Node.js
- [Core samples](/guides/core.md): wait for a task, upload a file, handle errors

## Choose
- [Models](/guides/models.md): every model ID, its inputs and its endpoint
- [Pricing](/guides/pricing.md): the only source for credit costs

## Section indexes
- [Generate](/guides/llms.txt), [Characters](/characters/llms.txt), [Recipes](/recipes/llms.txt), [Workflows](/workflows/llms.txt)

## Reference
- [OpenAPI](/openapi.json), [Endpoints](/api.md), [Changelog](/changelog.md)
```

## Answer engine optimization

### How to write a page

1. Name the page after the question or task. "Fix THROTTLED tasks" beats "Task states".
2. Answer in the first two sentences, with the exact endpoint, model ID or number.
3. Make each section stand on its own. An assistant may quote it without the rest.
4. Put limits, prices and model facts in real HTML tables, generated from the model catalog.
5. Show a visible "last updated" date that changes only when the content does.
6. Render everything on the server, including every code tab. Hidden tabs must be in the HTML.
7. Give each error its own heading with the exact error text, because people paste errors.
8. Compare fairly. A "Runway or X" page needs evidence and a date.

Do not mass-produce pages for question variants. Google treats that as spam.

### Who needs access

| Assistant | Allow for answers | Fetches for a user | Training only |
| --- | --- | --- | --- |
| ChatGPT | OAI-SearchBot | ChatGPT-User | GPTBot |
| Claude | Claude-SearchBot | Claude-User | ClaudeBot |
| Gemini and Google AI results | Googlebot, plus the generative AI setting in Search Console | None documented | Google-Extended |

Runway's robots.txt allows every crawler today. Keep it that way for docs, training included, so future models know the API. Training access is a company choice, so Runway's legal team should confirm it.

### Structured data

Use `TechArticle` and `BreadcrumbList` on docs pages, `BlogPosting` on releases and `Organization` on the home page. This helps ordinary search results. Google says it is not needed for AI results.

### Is it working?

Each month, ask ChatGPT, Claude and Gemini the same 40 questions in a fresh session, in English and Japanese. Record three things: is Runway mentioned, is a docs page linked, and is the answer correct. Start with:

- Which video generation APIs support Go?
- How do I turn an image into a video with an API?
- What does THROTTLED mean in the Runway API?
- How do I keep a character consistent across generated images?
- How much does the Runway API cost per second of video?

Track correctness first. A confident answer with a retired model such as `gen4_aleph` costs a developer more than no mention.

## Cloudflare AI readiness

Cloudflare scores sites for agent readiness. This is the target for each check. Whether docs.dev.runwayml.com sits behind Cloudflare was not confirmed. Everything except the last table can be served by the site itself.

| Check | Runway today | Proposed |
| --- | --- | --- |
| robots.txt and sitemap | Live | Add the changelog and localized pages to the sitemap |
| Rules for AI crawlers | Allows all | Name the crawlers above so the choice is explicit |
| Content signals | Not found in robots.txt | `Content-Signal: search=yes, ai-input=yes, ai-train=yes` |
| `Link` response headers | Not tested | Point to the API catalog and the page's Markdown |
| Markdown on request | Not tested | Return Markdown for `Accept: text/markdown`, with `Vary: Accept` |
| API catalog | Not tested | `/.well-known/api-catalog`, linking to `/openapi.json`, docs and status |
| Agent skills | Published on GitHub | Also list them at `/.well-known/agent-skills/index.json` |
| MCP server card | Not tested | Describe the existing Runway MCP server. The format is still a draft |
| Sign-in discovery, bot identity, commerce | Not needed for docs | Skip |

If the site is on Cloudflare:

| Setting | Recommendation |
| --- | --- |
| Markdown for Agents (Pro and up) | Leave off if we serve our own Markdown, which carries the fields above |
| Search, Agent and Training bot controls | Allow all three on docs. Blocking Training also blocks Googlebot, because it serves both purposes. New domains block Agent and Training bots by default only on pages with ads |
| Search for Agents (beta) | Try it on English only. An early tester found that translations crowded out results |
| Share site and page insights | On by default. Legal should confirm |
| Firewall and bot rules | Test that OAI-SearchBot, ChatGPT-User, Claude-User and Claude-SearchBot get a 200 |

Release check: run Cloudflare's scanner on the staging address, then fetch five pages as HTML and as Markdown and confirm both hold the same answer.

## Page analytics

Page views miss most agent traffic, because agents rarely run scripts. Mintlify reports that agents made 66% of requests to the docs it hosts in July 2026. It sells docs hosting, so read that as a vendor figure. We need two sources:

- **Browser events** for people. Runway already loads Google Tag Manager, so send events through it.
- **Server logs** for agents, including requests for `.md`, `llms.txt` and `openapi.json`.

| Event | Sent when | Properties |
| --- | --- | --- |
| `docs_page_viewed` | Page opens | `page_type`, `locale`, `referrer_group` |
| `docs_code_copied` | Code is copied | `operation`, `code_language` |
| `docs_language_changed` | Code language changes | `from`, `to` |
| `docs_llm_action` | Copy, view Markdown, or open in an assistant | `action` |
| `docs_link_followed` | A related or next-step link is used | `target`, `slot` |
| `docs_searched` | Search ends | `results`, `clicked_rank` |
| `docs_feedback` | "Was this helpful?" is answered | `helpful`, `reason` |
| `docs_playground_opened` | A sample opens in the playground | `operation`, `model` |

`referrer_group` is search, ChatGPT, Claude, Gemini, Runway or other. ChatGPT adds `utm_source=chatgpt.com` to its links. Put crawler requests in three groups: search, user-triggered and training. Check them against the published IP lists, because a name can be faked.

**The page scorecard** shows, for each page:

| Question | Measure |
| --- | --- |
| Is it found? | People and agent requests, split by source |
| Does it work? | Share of visits that copy code or open the playground |
| Did it lead to a result? | Share of signed-in readers with a successful API call within 24 hours |
| Is it failing? | Unhelpful votes, repeat searches, related support tickets |
| Is it stale? | Days since review, and sample check status |
| Is it connected? | Links in, links out, use of next-step links |

A page needs work when it is in the top quarter for traffic and the bottom quarter for code copies. Compare only pages of the same type.

**Privacy:** never record code, prompts, search text that looks like a key, or anything typed into a sample. Joining page views to API calls needs consent where the law requires it, so legal should review it. The API usage dashboard is separate and belongs to the console plan.

## Links between pages

**What others do.** Vercel puts prerequisites and up to five related pages in each page's metadata. It also rebuilds a map of links in both directions every night. The Next.js guide checked ends with "Next steps" links that each say why to follow them. OpenAI's libraries page relies on links in the text and "Learn more" cards, with no related section.

**Proposed for Runway.** Four kinds of link, each with one job:

| Link | Limit | Source |
| --- | --- | --- |
| Before you start | 2 | Written by the author as `prerequisites` |
| In the text | First mention only | Model IDs, endpoints and error codes link themselves |
| Next step | 1 to 3, each with a reason | Written by the author |
| Used by | 5 | Built from links pointing here |

Required links by page type:

| Page | Must link to |
| --- | --- |
| Quickstart | API keys, task waiting, one guide per output type |
| Guide | Its endpoint, the models that support it, task failures, playground |
| Model | Endpoints, price, usage rules, a guide, its changelog entry |
| Recipe | The endpoints it uses, price, playground |
| Reference | At least one guide, errors, the changelog |
| Error | The guide that causes it, and limits or billing when relevant |
| Release | Docs, model page, playground |

The build fails on a broken link or a missing required link. It warns when a page has fewer than two links in. Publish the map at `/docs-graph.json` so agents can use it too.

## Localization

| Language | Path | Page locale | Name in the menu |
| --- | --- | --- | --- |
| English (source) | none | `en` | English |
| Japanese | `/ja/` | `ja` | 日本語 |
| Korean | `/ko/` | `ko` | 한국어 |
| French | `/fr/` | `fr` | Français |
| Brazilian Portuguese | `/pt-br/` | `pt-BR` | Português (BR) |

Searches found no German, Spanish, Italian or Chinese pages on runway.com. That does not prove there are none. The 22 languages in the Ad Localization recipe are what the API can produce, not interface languages. Prompts are a third case: Runway accepts any language but says English is the most consistent.

**Order of work**

| Wave | Content | Review |
| --- | --- | --- |
| 1 | Navigation, buttons, search, errors in the interface, Quickstart, Create your account, API keys | Native speaker who writes code |
| 2 | Guides, model pages, pricing, emails, Open Graph images | Native speaker |
| 3 | Reference text, recipes, releases | Machine translation with spot checks, labeled as such |
| Not translated | Code, model IDs, error codes, changelog | None |

Legal pages need approved translations. Until then, show English and say it is the binding version.

**Rules**

- Keep existing English addresses. Slugs stay in English in every language.
- Suggest a language from the browser setting, but never redirect. Remember the choice.
- Changing language keeps the reader on the same page and section.
- Missing translation: show English with a notice, point the canonical link to English, and leave the page out of that language's sitemap. Starlight, which the docs use today, supports the English fallback.
- Set `lang`, `hreflang` for all five plus `x-default`, and `og:locale` on every page. `hreflang` must link both ways.
- When English changes, mark translations out of date. After 30 days, show a notice.
- Keep one glossary. Do not translate Runway, Characters, Recipes, Workflows, Model Routers, model names or status codes such as `THROTTLED`.
- Prices stay in US dollars unless billing supports another currency. Format dates and numbers for the reader's language.
- Geist has no Japanese or Korean characters, so both need a paired font. Allow about 30% more room for French and Portuguese.
- None of the five reads right to left. Use logical CSS properties so a later language can.

## Still open

| Item | Who can settle it |
| --- | --- |
| Run the samples with a real key | Andrew, or anyone with API credits |
| What the API returns when the balance is empty | Runway |
| Permission to reuse Runway's docs text in public | Runway |
| Send the "Not tested" requests in the tables above | Anyone with normal network access |
| Confirm the language list from inside Runway | Runway's localization owner |
| Allow training crawlers, page insights sharing, joining page views to API calls | Runway legal |

## Sources

- **Runway:** [API reference](https://docs.dev.runwayml.com/api), [SDKs](https://docs.dev.runwayml.com/api-details/sdks/), [models](https://docs.dev.runwayml.com/guides/models/), [changelog](https://docs.dev.runwayml.com/changelog/), [AI context file](https://docs.dev.runwayml.com/ai-context.md), [OpenAPI file](https://docs.dev.runwayml.com/openapi.json), [command line tool](https://github.com/runwayml/cli), [robots.txt](https://docs.dev.runwayml.com/robots.txt), [Node package](https://www.npmjs.com/package/@runwayml/sdk), [Python package](https://pypi.org/project/runwayml/)
- **Languages:** [Japanese](https://runway.com/ja), [Korean](https://runway.com/ko), [French](https://runway.com/fr), [Brazilian Portuguese](https://runway.com/pt-br), [app language](https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language), [prompt languages](https://help.runwayml.com/hc/en-us/articles/24342920074131-What-languages-can-I-prompt-in), [Starlight](https://starlight.astro.build/guides/i18n)
- **AI search:** [Google guide](https://developers.google.cn/search/docs/fundamentals/ai-optimization-guide), [OpenAI crawlers](https://developers.openai.com/api/docs/bots), [ChatGPT referral links](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq), [Anthropic crawlers](https://support.claude.com/en/articles/8896518)
- **Cloudflare:** [readiness score](https://blog.cloudflare.com/agent-readiness/), [Markdown for Agents](https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents), [bot controls](https://blog.cloudflare.com/content-independence-day-ai-options/), [Search for Agents](https://infoq.com/news/2026/12/cloudflare-search-for-agents), [page insights](https://developers.cloudflare.com/agent-readiness/features/page-insights/index.md)
- **Others:** [Vercel](https://vercel.com/docs/agent-resources/markdown-access), [Next.js](https://nextjs.org/docs/app/guides/ai-agents), [Mintlify features](https://www.mintlify.com/docs/ai-native.md), [Mintlify traffic report](https://www.mintlify.com/blog/state-of-docs-traffic.md), [OpenAI SDKs](https://developers.openai.com/api/docs/libraries), [fal clients](https://fal.ai/docs/api-reference/client-libraries)
