# Developer platform competitor research

Researched December 29, 2026, for the Runway developer platform concept.

## Summary

1. **Runway's current platform is further along than the brief assumes.** Project keys, a last-used date, roles, request tags, usage by key, a playground, Copy for LLM and `llms.txt` already exist. The concept should extend them.
2. **The clearest openings in Runway's public material** are key expiry, named environments, spend limits per key, performance per key, free playground use, shareable playground runs, a translated site, and SDKs beyond Node and Python.
3. **fal.ai has the strongest documented playground of the group.** It compares models, estimates cost before a run, and shares runs that others can view without an account and remix.
4. **OpenAI and Vercel set the bar for key controls.** Both document expiry and spend limits per key.
5. **Vercel sets the bar for linking pages and serving AI agents.**
6. **Runway's interface is only in American English today.** There is no existing set of interface languages to match.

## How to read this

- Only public pages were read. No accounts were created and no signed-in screens were seen.
- Pages were read through a tool that extracts and summarizes text, often from a stored copy. Most copies date from October to December 2026. Check a page before quoting it or copying a number into a design.
- **"Not found"** means the pages read did not mention it. It does not prove the feature is missing.
- Visual design, motion and mobile layouts were not assessed, because the pages were read as text.

## Runway today

### Docs

| Area | What exists |
|---|---|
| Structure | Build with the Runway API, Model Routers, Characters, Recipes, Workflows, API details, Usage & Billing, Sample Apps, Errors, API versions [R1] |
| Page tools | Search, table of contents, themes, Copy page, Copy for LLM, View as Markdown, Open in ChatGPT, Open in Claude, Connect to Cursor [R1] |
| AI files | `llms.txt`, `llms-full.txt`, `llms-small.txt`, topic bundles, `ai-context.md`, `openapi.json`, and a `.md` version of each page [R2] |
| Agent tools | An MCP server and a plugin for coding agents [R2][R3] |
| Code | Node, Python and cURL in guides [R4]. Official SDKs for Node and Python only [R5] |
| Languages | No selector seen. The help center says Runway is "only available in American English" and suggests Chrome's translation [R6] |
| API reference | Copy and AI tools seen. No interactive request form or webhook endpoints found [R7] |

### Portal, billing and limits

| Area | What exists |
|---|---|
| Navigation | A sidebar with API keys and Usage at the top level, and Billing and Members under Settings (November 25, 2026) [R3] |
| Keys | Owned by a project and shown once. They survive the removal of the person who made them [R8][R9] |
| Last used | A column covering the past 30 days (December 3, 2026) [R3] |
| Roles | Admin, Billing admin, Developer. All three can use the Playground and read usage [R9] |
| Usage | Filter by key, model and tag. Group by model, tag or tag key. CSV export. The API updates hourly and covers windows of up to 90 days [R10] |
| Enterprise reporting | Web app usage, members and audit logs, on Enterprise plans only [R11] |
| Credits | $0.01 each, with a $10 minimum payment [R8] |
| Autobilling | Checked hourly. A failed charge sends an email and is retried after 24 hours, up to three attempts. Autobilling then stops until a manual retry succeeds [R12] |
| Moderation | Too many moderated requests lead to suspension, with an appeal route [R13] |
| Offers | 20% off a first credit purchase [R14]. No free API credits found |
| Playground | Exists. The catalog FAQ says sign-in is required [R15]. Its features could not be seen |

Usage tiers apply per project, and limits apply per model [R16]:

| Tier | Qualification | Monthly cap | Video at once | Videos per day |
|---|---|---|---|---|
| 1 | Default | $100 | 1 | 50 |
| 2 | $50 purchased | $500 | 3 | 500 |
| 3 | $100 purchased | $2,000 | 5 | 1,000 |
| 4 | $1,000 purchased | $20,000 | 10 | 5,000 |
| 5 | $5,000 purchased | $100,000 | 20 | 25,000 |

Tasks over the concurrency limit wait as `THROTTLED`. Tasks over the daily limit fail with `429`.

**Points where Runway's own pages differ:**

- **Moderation charges.** One page says moderated generations cost the same as successful ones [R13]. Another says only `SAFETY.INPUT.*` failures are not refunded [R17]. Billing copy needs a confirmed rule.
- **Tier upgrades.** The tiers page says upgrades have no waiting period [R16]. The go-live checklist mentions waiting set intervals [R18].

## Comparison

### Docs structure and links between pages

| Platform | Structure | How pages connect | Code languages seen |
|---|---|---|---|
| Runway | By product, then billing and errors | Links in text, previous and next, table of contents | Node, Python, cURL |
| OpenAI [O1] | By task and capability, with separate Models and Production tabs | Cards for build paths, models and support | TypeScript, curl, Python, Go, Java, C#, Ruby, CLI |
| Groq [G1] | Core features, guides, production readiness, account | Sidebar groups. Offers Suggest Edits and a helpfulness vote | JavaScript, Python, curl |
| fal.ai [F1][F2] | Model APIs, Serverless and Platform APIs | Links in text and an index file | Python, JavaScript, cURL |
| Black Forest Labs [B1] | Quick start, models, account management. Hosted on Mintlify | "Next Steps" links at the end of a page | Python, TypeScript, cURL |
| Google | Navigation could not be read | Not assessed | "Get code" offers a choice of language [A1] |
| Vercel [V1] | By product, plus knowledge base, prompts and architecture guides | Up to five related pages in each Markdown file, plus a nightly link graph | Not assessed |
| Next.js [V2] | Getting Started, Guides, API Reference, with an App or Pages Router switch | Related pages in metadata, "Next Steps" at the end | Not assessed |
| Mintlify [M1] | A product for building docs | Suggests related pages on a 404 | Can generate about 20 languages from an API spec [M2] |

Vercel's graph records which pages link in, which link out, prerequisites and the closest related pages. It covers several Vercel sites [V1].

### Playground

| Platform | What it does | Cost before running | Sharing | Free use |
|---|---|---|---|---|
| Runway | Exists, features not seen | Not seen. The pricing page has a calculator | Not found | Not found |
| OpenAI [O2] | Separate playgrounds for responses, images, decisions and voice, with code | Not found | Not found on this page | API has a Free tier [O3]. Playground terms not found |
| Groq [G1] | Linked from the docs. Not seen | Not found | Not found | API has a free plan [G2] |
| fal.ai [F1][F3] | Runs one input across several models, with saved model sets and "Fastest" and "Cheapest" labels | Yes, coloured by amount | Public link with preview, outputs and inputs. Viewers need no account and can remix | Free credits work in Sandbox and Playground only, not the API |
| Black Forest Labs [B2][B3] | Generate, edit with references, download, then get code | Prices match the API | Not found | Not found |
| Google AI Studio [A1][A2] | Prompt, save, share and get code | Not found | Saved prompts can be shared | Image models are not on the Free tier |
| Vercel AI Gateway [V3] | Sample prompts and chat on each model page, beside live uptime and speed | Price table | Not found | $5 of credits every 30 days until a first payment |
| Mintlify [M3] | Sends real API requests from a reference page | Not applicable | Not found | Not applicable |

fal's history can also be searched by text, similar image or dominant colour [F1]. Black Forest Labs is moving its playground from `playground.bfl.ai` into its developer dashboard [B4].

### Key management

| Platform | Scope | Expiry | Last used | Permissions | Spend limit per key |
|---|---|---|---|---|---|
| Runway | Project | Not found | Yes, 30 days | By member role. Per-key permissions not found | Not found |
| OpenAI [O4][O5][O6] | Project, with service accounts | Yes. Admins can set a maximum lifetime | Not found | All, restricted by endpoint, or read-only | Yes, monthly |
| Groq [G3][G4][G5] | Project | Not found | Yes, plus 24-hour usage | By member role | No. Organization only |
| fal.ai [F4] | Personal or team account | 1 hour to 1 year, or never. Shows "Expiring soon" and "Expired" | Not found | Seven presets, custom policies, allowed models | Not found |
| Black Forest Labs [B1][B5] | Project | Not found | Not found | Five member roles | Not found |
| Google [A3] | Cloud project | Not found | Not found | Restrict by API, address or app type | Not found. Caps are per project |
| Vercel AI Gateway [V4][V5] | Team, optionally a project | Yes | Yes | Not assessed | Yes: daily, weekly, monthly or one-off |

OpenAI, Groq and Black Forest Labs all advise a separate project for each environment [O6][G3][B1]. None of the pages read shows a named environment as a property of a key.

### Usage and observability

| Platform | Breakdown | Performance | Logs |
|---|---|---|---|
| Runway | Key, model, tag, day | Not found | Request history is mentioned, not seen |
| OpenAI [O6] | Usage page tracks keys. Its detailed help page could not be read | Health alerts guide exists, not read | Not assessed |
| Groq [G3] | Project. Cost and activity views, up to 15 minutes late | Metrics page exists, not seen | Per project |
| fal.ai [F5][F6] | Model, key, team member, tag, down to the minute | Queue and run time percentiles, error types and cold starts by model. No key filter found | Request pages |
| Black Forest Labs [B6] | Organization and project, cost by model | Not found | Activity log for billing |
| Google [A4][A5] | Project | Not assessed | Prompts and responses kept 7 to 55 days. Veo and video inputs are not logged |
| Vercel AI Gateway [V6] | Model, user, tag, provider | Time to first token and latency | Search, export and trace drains |

**No page read documents performance for an individual key.** This is the clearest open space for the console.

### Billing, limits and free credits

| Platform | Ways to pay | Free use | When a limit is reached |
|---|---|---|---|
| Runway | Prepaid, with autobilling | Not found | Daily limit returns `429`. Concurrency queues |
| OpenAI [O3][O7] | Credits, with four usage tiers | A Free tier in allowed regions | `429` with a separate code for organization, project or key |
| Groq [G2][G5] | Free and paid plans | Free plan | `400` with `blocked_api_access` at the spend limit |
| fal.ai [F7] | Prepaid. Credits expire after 365 days | Grants last from 1 week to 1 year | Extra requests queue |
| Black Forest Labs [B2][B6] | Prepaid, with top-up to a target balance | Not found | A failed top-up turns itself off and warns on the Credits page |
| Google [A4][A2] | Prepaid from $5, or postpaid | Free tier, not for image models | `402` at a zero balance |
| Vercel AI Gateway [V3][V5] | Credits | $5 every 30 days before a first payment | `402` that names the scope, spend, limit and where to fix it |

Vercel offers alert emails at 50%, 75% and 100% of a budget, and asks for a reason when a budget changes [V5].

### AI-readable docs

| Platform | Copy or view as Markdown | Index files | Other |
|---|---|---|---|
| Runway | Yes, with Open in ChatGPT, Claude and Cursor | Yes, including topic bundles | MCP server and plugin |
| OpenAI [O1][O8] | `.md` pages. A Copy Page button was announced | `llms-full.txt` found | Plugin |
| Groq [G1] | Not found | Not found | Not found |
| fal.ai [F2][F8] | `.md` pages | `llms.txt` | Two MCP servers |
| Black Forest Labs [B1][B7] | Not assessed | `llms.txt` | MCP server and agent skills |
| Google [A6] | Serves Markdown to agents automatically | Both files | MCP server |
| Vercel [V1] | Copy page, View as Markdown, Open in v0, Ask AI | Both files and a Markdown sitemap | Link graph, terminal search, topic catalogs |
| Mintlify [M4] | A configurable menu with more than 15 options, including custom ones | `llms.txt` and `skill.md` | MCP server |

Two figures explain why this matters, both reported by companies about their own sites:

- Google says 39% of coding agent page fetches in one week went to five pages: pricing, models, rate limits, changelog and deprecations [A6].
- Mintlify says agents made 66% of measured traffic to the docs it hosts in July 2026 [M5]. Mintlify sells docs hosting.

### Mintlify as an option

Mintlify covers much of the docs feature list, and Black Forest Labs uses it. Its analytics separate human and agent traffic, and report searches and feedback [M6]. Prices are $0, $150 and $450 a month billed annually, with custom Enterprise pricing. Analytics need Pro or Enterprise [M6][M7].

**Recommendation: stay with Astro, as planned, and use Mintlify as the feature checklist.** Runway already has most of the reader-facing features. A custom site is also the better place to join docs, playground and console, which is the point of this concept. The cost is that analytics, translation workflow and page feedback must be built or bought separately.

## What Runway should do better

These are recommendations, not findings. Priorities are my judgement.

### Playground

**Match fal first**

1. Compare models on one input, with saved sets.
2. Show cost before every run, in credits and dollars.
3. Share a run with its inputs, settings and outputs. Let people view it without an account.
4. Remix a shared run.

**Then go further**

5. **Compare what matters for video.** Play results in sync, scrub them together, and show cost, wait time and length beside each one.
6. **Start from real work.** Bring in a creation from the Runway app with its prompt, settings and references, then save it to a new or existing project. The brief asks for this, and no competitor page read describes it.
7. **Move from a run to production in one step.** Choose a project and environment, create or pick a key, and copy code that reproduces the run.
8. **Explain limits before they stop someone.** Show the tier, places left in the queue, and any moderation risk before credits are spent.
9. **Give a small daily allowance that works only in the playground.** fal's split between free and paid credits is a direct precedent and stops free use replacing paid API calls. Show the allowance and reset time. The amount per tier is a product decision.
10. **Gift credits with a shared run.** No competitor page read describes this. It needs limits against abuse, and legal review, before it goes in a final design.

### Keys and console

1. Add expiry with "Expiring soon" and "Expired" states, reminder emails, and a replace flow that overlaps old and new keys.
2. Make environment a visible property of each key, not only a naming habit.
3. Add spend limits per key, with alerts and an error that names the limit and links to the fix.
4. Show performance per key: queue time, generation time, success rate, and failures split by cause.
5. Add permissions and allowed models to each key.
6. Keep the last-used column, and flag keys that look unused.

### Docs

1. Build related links from page data. Show "Before you start", "Related" and "Linked from" on each page.
2. Put models, pricing, rate limits, changelog and deprecations within one click of anywhere.
3. Offer TypeScript, Python, Go, Java, C#, Ruby and cURL. Label a language without an official SDK as a plain HTTP example.
4. Serve Markdown from the normal page address when an agent asks for it. Whether Runway already does this was not tested.
5. Add an interactive request form to the API reference, linked to the playground.
6. Treat translation as new work. Launch languages need a decision.

## What could not be seen

| Platform | Not seen |
|---|---|
| Runway | The portal, Playground, Usage charts, key creation, billing screens and account emails |
| OpenAI | The dashboard, full playground and usage charts. The usage help page failed to load |
| Groq | Playground, metrics and logs. Public copies of the Keys and Usage pages showed only empty layouts |
| fal.ai | The Sandbox, Playground and dashboard in use |
| Black Forest Labs | The dashboard and new playground. The transition FAQ loaded without its answers |
| Google | AI Studio. Its docs navigation and overview page could not be read |
| Vercel | The AI Gateway dashboard |
| Mintlify | The editor and analytics dashboard |

Andrew's own Runway account would settle the Runway gaps. The most useful screens are Playground, Usage and Create key.

## Sources

**Runway**

- [R1] https://docs.dev.runwayml.com/
- [R2] https://docs.dev.runwayml.com/llms.txt
- [R3] https://docs.dev.runwayml.com/changelog/
- [R4] https://docs.dev.runwayml.com/guides/using-the-api/
- [R5] https://docs.dev.runwayml.com/api-details/sdks.md
- [R6] https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language
- [R7] https://docs.dev.runwayml.com/api
- [R8] https://docs.dev.runwayml.com/guides/setup/
- [R9] https://docs.dev.runwayml.com/usage/organizations-and-roles/
- [R10] https://docs.dev.runwayml.com/usage/request-tags
- [R11] https://docs.dev.runwayml.com/usage/workspace-reporting/
- [R12] https://docs.dev.runwayml.com/usage/autobilling/
- [R13] https://docs.dev.runwayml.com/api-details/moderation.md and [R18]
- [R14] https://dev.runwayml.com/
- [R15] https://dev.runwayml.com/models/catalog
- [R16] https://docs.dev.runwayml.com/usage/tiers.md
- [R17] https://docs.dev.runwayml.com/errors/task-failures.md
- [R18] https://docs.dev.runwayml.com/guides/go-live/

**OpenAI**

- [O1] https://developers.openai.com/api/docs
- [O2] https://developers.openai.com/resources/playground
- [O3] https://developers.openai.com/api/docs/guides/rate-limits
- [O4] https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform
- [O5] https://developers.openai.com/api/docs/guides/api-keys
- [O6] https://developers.openai.com/api/docs/guides/production-best-practices
- [O7] https://developers.openai.com/api/docs/guides/spend-limits
- [O8] https://community.openai.com/t/added-a-copy-page-button-for-docs/1043188 and https://developers.openai.com/llms-full.txt (search listings only, neither page opened)

**Groq**

- [G1] https://console.groq.com/docs
- [G2] https://console.groq.com/docs/rate-limits
- [G3] https://console.groq.com/docs/projects and https://console.groq.com/dashboard/usage
- [G4] https://console.groq.com/keys
- [G5] https://console.groq.com/docs/spend-limits

**fal.ai**

- [F1] https://fal.ai/docs/documentation/model-apis/sandbox
- [F2] https://fal.ai/docs/documentation/setting-up/authentication
- [F3] https://fal.ai/docs/documentation/model-apis/playground
- [F4] https://fal.ai/docs/documentation/model-apis/authentication/key-based
- [F5] https://fal.ai/docs/platform-apis/v1/models/usage
- [F6] https://fal.ai/docs/platform-apis/v1/models/analytics
- [F7] https://fal.ai/docs/documentation/model-apis/faq
- [F8] https://fal.ai/docs/changelog

**Black Forest Labs**

- [B1] https://docs.bfl.ml/account_management/organizations_projects and https://docs.bfl.ml/quick_start/get_started
- [B2] https://docs.bfl.ml/quick_start/pricing
- [B3] https://help.bfl.ai/articles/2432613321-bfl-playground
- [B4] https://bfl.ai/playground-transition-faq
- [B5] https://docs.us.bfl.ai/account_management/team_management
- [B6] https://docs.bfl.ml/account_management/credits_billing
- [B7] https://docs.bfl.ml/release-notes

**Google**

- [A1] https://ai.google.dev/gemini-api/docs/ai-studio-quickstart
- [A2] https://aistudio.google.com/docs/rate-limits
- [A3] https://aistudio.google.com/docs/api-key
- [A4] https://aistudio.google.com/docs/billing
- [A5] https://aistudio.google.com/docs/logs-datasets
- [A6] https://aistudio.google.com/learn/rebuilding-the-gemini-api-docs-for-agents

**Vercel and Next.js**

- [V1] https://vercel.com/docs/agent-resources/markdown-access
- [V2] https://nextjs.org/docs
- [V3] https://vercel.com/ai-gateway/models/anthropic/claude-sonnet-5.6
- [V4] https://vercel.com/docs/ai-gateway/authentication-and-byok/api-keys
- [V5] https://vercel.com/docs/ai-gateway/observability-and-spend/budgets
- [V6] https://vercel.com/docs/ai-gateway/observability-and-spend

**Mintlify**

- [M1] https://www.mintlify.com/docs/ai-native
- [M2] https://www.mintlify.com/docs/api-playground/code-examples
- [M3] https://www.mintlify.com/library/what-is-an-api-playground
- [M4] https://www.mintlify.com/docs/ai/contextual-menu
- [M5] https://www.mintlify.com/blog/state-of-docs-traffic
- [M6] https://www.mintlify.com/docs/optimize/analytics.md
- [M7] https://www.mintlify.com/pricing
