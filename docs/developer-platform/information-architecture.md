# Information architecture

Owner: product. This file decides where things live. Flow IDs (such as `KEY-2`) refer to [flow-map.md](flow-map.md). Customers, tiers and permissions are in [product-plan.md](product-plan.md).

Labels: **Live** means Runway's public docs describe it as of 29 December 2026. **Proposed** means it is our design and Runway has not said it plans it.

## The four surfaces

| Surface | Job | Who can open it | Host (assumption) |
| --- | --- | --- | --- |
| Docs | Learn and look up | Everyone | `docs.dev.runwayml.com` (Live), rebuilt in Astro |
| Releases | See what changed and why it matters | Everyone | Same Astro site, `/releases` and `/changelog` |
| Playground | Try a model, get working code | Anyone can look. Running needs an account | `dev.runway.com` (Live) |
| Console | Manage keys, usage, money and people | Signed-in members | `dev.runway.com` (Live) |

All four share one header: Docs, Models, API reference, Releases, then Playground, Console or Log in, search and language.

Ask AI (DOC-9, R3) sits beside search in the docs. It answers only from published docs pages, links to the pages it used, and says so when it has no answer. It never sees account data. In the demo its answers are prepared in advance, and it says that.

## Object model

```
Organization            pays, holds the contract, tier and members
└── Project             one product or integration
    ├── Environment     Development, Staging, Production
    │   ├── API key     belongs to one environment
    │   └── Webhook     belongs to one environment (Proposed)
    ├── Model Routers   shared by the project's environments
    └── Creations       playground output saved to the project
```

Today (Live) a project holds its own members, credits, keys and billing. There is no organization layer or environment in the public docs. Both are Proposed.

- An individual gets an organization too, but the console never uses the word until they invite someone or add a second project.
- On migration, each existing project becomes one organization containing one project, with every existing key in Production. No key, balance or limit changes. Merging organizations is optional.
- Balance, tier and limits belong to the organization. A project can be given a monthly spend cap. Otherwise extra projects would multiply limits.
- Archiving a project disables its keys for good and keeps its usage history and saved creations. It can be restored at any time, but needs new keys. There is no deadline, because one would add a state without protecting anything (Proposed).

## Docs

Keep every existing URL and change only the navigation. The one exception is `/api-details/api_changelog/`, which repeats the changelog and should redirect to `/changelog/`. Stable URLs protect search and AI citations. New pages follow the same pattern.

| Group | Pages today that move here | New pages (Proposed) |
| --- | --- | --- |
| **Get started** | Quickstart, Create your account, Using the API, Install the plugin, Connect the MCP | Authentication, Choose a model, Build with AI tools |
| **Generate** | Models, Inputs, Uploads, Outputs, Professional outputs | One guide each for Video, Image, Audio, 3D, Upscale and HDR |
| **Build** | Model Routers, Workflows, Recipes (with Reference media guidelines), Characters (keeps its own subtree), Sample apps | none |
| **Run in production** | Go-live checklist, SDKs, HTTP errors, Task failures, Troubleshooting, Content moderation, Usage tiers, API versions | Task lifecycle, Webhooks, Handling limits and empty balance |
| **Manage** | Projects and roles, Request tags, Workspace reporting, Pricing, Autobilling, AWS Marketplace | Projects and environments, API keys, Usage and performance, Enterprise |
| **Policies** | Attribution | Usage rules by model, Data and retention, Warnings and appeals |

The docs home page sits above the groups at `/`. It offers three ways in: get a first result, choose a model, and see what changed.

Models also gets its own header tab: a filterable catalog with one page per model. Each model's input limits move from Inputs to its own page, and Inputs keeps the rules that all models share. API reference stays at `/api` and is generated from the OpenAPI file.

### Page types

Every page is one of these. The type sets its template, card art and Open Graph image.

| Type | Answers | Required parts |
| --- | --- | --- |
| Quickstart | How do I get a first result? | Prerequisites, code, expected output, next step |
| Guide | How do I do this task? | Outcome, steps, code, failure cases |
| Concept | How does this work? | Definition first, diagram, related guides |
| Model | Is this the right model, and what does it take? | Capabilities, inputs, price, limits, usage rules, open in playground |
| Recipe | Can I copy a working solution? | Result, cost, code, open in playground |
| Reference | What exactly is this field? | Parameters, responses, errors, code |
| Policy | What am I allowed to do? | Plain summary, rule, consequence, appeal route |
| Release | What changed for me? | Change, who it affects, action needed, links |

Every page also carries copy for LLMs, view as Markdown, last updated, related pages and page feedback (DOC-7). Copy for LLMs and Markdown pages are Live today, so they are a baseline to keep.

### Room for new content

- **New model:** add one Model page, one changelog entry and one card. No navigation change.
- **New modality:** add a guide under Generate. It gets its own subtree once it has five pages.
- **New way to combine models:** goes under Build.
- **New product with its own SDK or concepts:** gets a subtree under Build, as Characters does.
- **Depth:** group, page, subpage. Nothing goes deeper.
- **Six groups is the ceiling.** A seventh needs an existing group to merge.
- **Retired content:** keeps its URL, shows a banner linking to the replacement, and leaves the navigation.

## Releases

| Route | Contents |
| --- | --- |
| `/changelog` (Live) | Every change, short, filterable by Models, Features, SDKs, Deprecations and Policy |
| `/releases` (Proposed) | The blog: longer posts for changes worth explaining |
| `/releases/{slug}` | One post, linking to its docs, playground preset and changelog entry |
| `/changelog/rss.xml` and `/releases/rss.xml` | Feeds |

Runway shipped about 19 model entries between 1 and 21 December 2026. A post for each would bury the important ones, so most models get a changelog entry only. A post is for a new capability, a breaking change, a pricing change, or a batch of models worth comparing. Deprecations always get both, plus an email.

## Playground

| Route | Contents |
| --- | --- |
| `/playground` | Start: presets, recent work, import from Runway |
| `/playground/{model}` | Model workspace: inputs, settings, cost before running, result, code |
| `/playground/compare` | Same prompt across models (Proposed) |
| `/playground/history` | Past runs, save to a project |
| `/playground/shared` | Everything I have shared, with stop sharing |
| `/share/{id}` | Public creation page with its own metadata |
| `/gift/{code}` | Claim a gifted balance (Proposed) |

The current playground lives at `/models`, which should redirect to `/playground`.

## Console

The current sidebar (Live since 25 November 2026) has API keys and Usage at the top, with Billing, Members, Request history and Connections under Settings. We extend it.

| Scope | Item | Contents |
| --- | --- | --- |
| Project | Home | Setup steps, then balance, spend, errors and alerts |
| Project | API keys | Keys by environment, last used, expiry, rotation |
| Project | Usage | Credits and requests by key, model, tag and environment. Its Export menu opens Exports (USE-5, R3), which is not in the main menu |
| Project | Performance | Latency, queue time, failures and throttling by key and model |
| Project | Requests | Request history with task detail |
| Project | Webhooks | Endpoints and delivery log (Proposed) |
| Project | Model Routers | Saved routing configurations (PRJ-4, R2) |
| Project | Project settings | Name, spend cap, environments, archive |
| Organization | Overview | All projects compared. Team and Enterprise only, shown from the second project |
| Organization | Members | People, roles, invitations |
| Organization | Billing | Balance, autobilling, invoices, gifts and rewards |
| Organization | Requests | Credits, terms and access that members have asked for (Proposed) |
| Organization | Limits | Tier, progress to the next tier, exception requests |
| Organization | Policy | Accepted terms, warnings, restrictions, appeals |
| Organization | Connections | Link to a Runway app workspace |
| Organization | Security | Single sign-on, key rules, audit log. Enterprise only |
| Account | Profile, Email settings, Language, Appearance | Personal settings |

Each design release shows only the items whose flows it covers, so Model Routers appears in R2. Today's portal also has Characters and Workflows beside Model Routers under Build. We don't redesign those two. A real launch would keep every existing page reachable until its new version ships.

Help is in the header on every surface and opens docs search, system status and contact support. Docs page analytics is for the team that runs the docs, so it is a separate internal page and customers never see it.

The header holds the organization and project switcher, an environment filter, the balance (Live) and one alert slot. The alert slot shows only the most serious problem, in this order: suspended, outage, balance empty, payment failed or invoice overdue, model restricted, limit or cap reached, webhook paused, key expiring, model retiring, terms changing, balance low. It also shows how many other alerts are active and opens the full list, so a lower problem is never hidden.

## Smaller screens

| | Phone (under 768 px) | Tablet (768 to 1023 px) | Desktop (1024 px and up) |
| --- | --- | --- | --- |
| Docs | Menu drawer, page outline collapses under the title | Sidebar, collapsed outline | Sidebar, content, outline |
| Playground | Input, Result and Code as tabs, Run fixed at the bottom | Input and result, code in a sheet | Input, result and code together |
| Console | Tables become lists, charts keep one series with a picker | Icon rail that opens on tap to show labels | Full sidebar |

Anything shown on hover needs a tap or always-visible equivalent. Every console task can be finished on a phone.
