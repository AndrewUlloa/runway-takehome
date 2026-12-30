# Delivery plan

This file covers what was asked for, who owns it, what order it ships in, and what is still missing. Product owns scope and structure. Delivery owns sequence and coverage. Work is ordered, not dated, because no deadline is known.

The project is an independent concept for Runway's [Sr./Staff Product Designer, Developer Platform](https://jobs.ashbyhq.com/runway-ml/e0fec99f-ae6e-4f92-ac1a-7d227179261f) role. "Release" below means a reviewable set of finished work, not a launch by Runway.

## The through line

The posting describes the job as owning "the moment someone goes from reading a reference page to a working integration". The releases follow that developer: make a first call, run it in production, grow with a team and share, then buy as an enterprise. The order follows product's flow map.

## Releases

| Release | A developer can | Contains | Ready when |
| --- | --- | --- | --- |
| R0 Foundations | (internal) | Scope, information architecture, roles and plans, tokens, icons, competitor findings, accessibility criteria, legal constraints | Product, design system, legal and accessibility have each published a first version that the design threads can use |
| R1 First call | Read a page, get a key, try a model, and run the code | Docs templates, quickstart, code samples, LLM-readable pages, sign-up and project setup, key creation, core playground with terms, release blog template, first card and OG set | The path from docs page to successful task is complete in Paper at three sizes, including its error states |
| R2 Production | See usage, stay within limits, and recover when something breaks | Usage and performance per key and project, key expiry and rotation, limits, billing failure, policy enforcement, all matching emails, webhooks | Every row in the state matrix below has a screen, an email where needed, and approved wording |
| R3 Teams and growth | Compare projects, share work, and use the site in their language | Organization and team views, sharing, gifted credits, import from Runway, localization, localized OG assets, OG video, page analytics | Shared pages have report and takedown states, and each supported language has been checked in the real layouts |
| R4 Enterprise | Buy, secure and govern at scale | Contract states, single sign-on, key rules, audit log | Each role and plan has been walked through every flow it can reach |

Three things start in R0 even though they finish later, because retrofitting them is expensive:

- **Localization.** Templates allow for longer strings from the start. In R1, one long-text and one Japanese or Korean layout test is enough. Reviewed translations of the docs, console and playground come in R3. Andrew read and approved the translations in the emails and social images on December 29, 2026, so that review is done. The emails thread records that Andrew also approved later translation changes in advance.
- **Accessibility, touch and reduced motion.** These are acceptance criteria for every release, not a final pass.
- **Room for new content.** Each release has to add a model, a guide and a blog post without changing navigation.

Every release gets a release blog post. That tests the blog template with real content.

## Finish line

On December 30, 2026 Andrew asked for every page to go up and for all the work to be finished. The first-call path is now only the first part of the demo. The project is done when every line here is true. [pages.md](pages.md) tracks each page, and `request-checklist.md` in the project files tracks each request.

| Done means | State on December 30, 2026 |
| --- | --- |
| Every page and flow in the plan is live at the demo link, with no dead links | Every docs page, the playground, the first release of the console, Project settings, Model Routers and Security are live at `188cf6e`, with no dead links. The contract example, company login and API status followed at `f6038e2`, also with no dead links. Built and waiting to be published: billing, members, policy, retiring models, sending gifts, limits, webhooks, performance, organization settings and member requests. In open pull requests: changed terms, email settings and exports (PR 66) and the Enterprise setup checklist (PR 67), and the ID or age check by location (PR 68). Still to build: key expiry, rotation and caps |
| Every page matches Paper and passes the visual, flow and accessibility reviews | All 63 flows are drawn and pass the flow review. Ask AI was added as a 64th flow, DOC-9, and its drawings are in the docs review. 40 of the 44 console and Enterprise flows pass all three reviews, and the last four are in review. The demo works from sign-up to a finished run at `0d50d9f`, checked in a local build at phone size |
| Every Runway snippet is correct in every language tab | 1,254 samples match Runway's documentation or pass against a stand-in. None has run against the real API, which needs a key. Fixes to the Quickstart's Go sample and install steps are being published |
| All five languages work on phone, tablet and desktop | The first-call path and Ask AI are complete. So are 42 docs pages and the first console pages. The other 37 docs pages are translated in PR 61 and wait to be published. Model Routers, Security and company login are live in all five. Left: the 91 model pages, the newest console pages, the API reference and the releases |
| The live site itself has been tested, not only local copies | `f6038e2` passes on 538 addresses, and 546 of 547 pages fit at five widths. Four small findings are open. Safari, iPhone, Android, screen readers and the other languages' forms aren't tested |
| Paper and the blog post match what shipped | The blog post stays a living draft until the end. Two Paper files stopped responding, so the work moved to copies that open. The Enterprise and the projects, policy and webhooks screens are finished in their own files, and the docs drawings are finished in a working copy and out for a second review |
| Every request in the checklist is checked off | See the counts at the top of the checklist |

## Working prototype

Andrew chose on December 29, 2026 to build the first-call path as a working demo, after it is designed in Paper. Since December 30, every other page goes live too (see Finish line), so this section covers only the first part.

| | |
| --- | --- |
| Path | Read the quickstart, create a key, run one model in the playground, see the matching code |
| Flows | DOC-1, KEY-1, PLY-1, PLY-2, PLY-3, PLY-4, and BIL-1 as a simulated step |
| Needs first | Tokens and icons, the Paper screens for those flows after they pass all three reviews, terms wording |
| First run | An image preset, chosen so a new person sees a result quickly and can run more than once on the trial. The Aleph 2.0 video edit is the second preset, with its 84 credit price shown |
| Working assumption | Keys and generations are simulated and labeled as such, so no Runway credentials or credits are used. The demo has no field that accepts a real key, payment, ID or account details |
| Ready when | The path works at mobile, tablet and desktop sizes, by keyboard, and with reduced motion, including one failed run |

One thread should own the build, since the path crosses the docs site, console and playground. Owner: the "Build working first-call demo" thread. Delivery tells it when the tokens and Paper screens are ready.

On December 29, 2026 Andrew split the build in two: the docs stay in Astro, and the console and playground move to a Next.js app with the App Router. The "Move platform to Next.js" thread owns that move, and the demo thread keeps the docs and publishing. Both apps must share one address, or the simulated account stops carrying over between them. The demo thread says commit `d6cc8b0` matches the final KEY-1, KEY-4, key list and BIL-1 drawings, apart from differences it made on purpose because the demo has one project and few keys. PLY-1 to PLY-4 and DOC-1 are not final, so the demo doesn't have to match them yet. The "Build the working playground" thread will match the playground to its drawings after the move, once they pass.

## Flow schedule

Flow IDs come from product's flow map. Every flow in it has one release and one design owner.

| Release | Area | Flows | Design owner |
| --- | --- | --- | --- |
| R1 | Accounts | ACC-1, ACC-2, ACC-9, PRJ-1 | API console |
| R1 | Docs | DOC-1, DOC-2, DOC-3, DOC-4, DOC-6, DOC-7 | Docs site |
| R1 | Playground | PLY-1, PLY-2, PLY-3, PLY-4, PLY-5 | Playground |
| R1 | Keys | KEY-1, KEY-4 | API console |
| R1 | Usage and credits | USE-1, USE-3, BIL-1, BIL-4 | API console |
| R1 | Policy | POL-1 | Playground and API console, with legal |
| R2 | Accounts and projects | ACC-4, ACC-7, PRJ-2, PRJ-3, PRJ-4 | API console |
| R2 | Playground | PLY-10 | Playground |
| R2 | Keys | KEY-2, KEY-3, KEY-5, KEY-7 | API console |
| R2 | Usage | USE-2 | API console |
| R2 | Limits | LIM-1, LIM-2, LIM-3 | API console |
| R2 | Billing | BIL-2, BIL-3, BIL-5 | API console |
| R2 | Policy | POL-2, POL-3 | API console, with legal |
| R2 | Integration | INT-1, INT-2, INT-3 | API console, with content |
| R3 | Accounts | ACC-3, ACC-5, ACC-6, ACC-8 | API console |
| R3 | Docs | DOC-5, DOC-8, DOC-9 (Ask AI, already live in the demo with prepared answers about the Quickstart) | Docs site, with content |
| R3 | Playground | PLY-6, PLY-7, PLY-8, PLY-9, PLY-11 | Playground |
| R3 | Keys and usage | KEY-6, USE-4, USE-5 | API console |
| R4 | Enterprise | ENT-1, ENT-2, ENT-3, ENT-4, ENT-5 | API console, with product |

R1 creates each key inside an environment, because adding that field later would mean redrawing the key screens. Creating and managing environments waits for R2. An empty balance and a refused request are in R1 because both can happen on a person's first run. The Requests page (USE-3) moved from R2 to R1 on December 30, 2026, because refused requests, contacting support and "See failed requests" all lead there. Opening it from Performance stays in R2, and its hidden input state is R3. States for a member who can't act, such as in PLY-2, PLY-5 and BIL-4, move to R3 with ACC-8. Invitations (ACC-3) arrive in R3, so R1 and R2 are designed for a single owner. USE-1 includes a simple CSV export in R1, and USE-5 adds large and scheduled exports in R3. R1 screens don't link to later flows (T18): Rotate (KEY-3), Change cap (KEY-7) and autobilling (BIL-2) are hidden until R2. A person with a leaked key in R1 creates a replacement, then disables the old one. BIL-4's autobilling-on state moves to R2 with BIL-2, and a leak reported by a teammate in KEY-4 moves to R3 with the other member states. Moving to an Enterprise contract is part of ENT-1, so ACC-5 covers only the move from individual to team.

## Coverage

Each item in the brief has one accountable thread. Supporting threads contribute or review. Status is tracked in the threads, and this table is checked against their files before a release is called ready.

### Docs site and blog

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| D1 | Astro site, in the manner of the Fair Case design site | Docs site | Product | R1 |
| D2 | Paper files for the docs site | Docs site | Design system | R1 |
| D3 | Docs quality in line with OpenAI's | Docs site | Research, content | R1 |
| D4 | Structure that leaves room for newer content | Product | Docs site, content | R0 |
| D5 | Release blog for company and product updates | Docs site | Content, card art | R1 |
| D6 | Code samples across the API's languages: Python, JavaScript, TypeScript, Go and others | Content | Docs site | R1 |
| D7 | llms.txt and LLM-friendly pages | Content | Docs site | R1 |
| D8 | "Copy for LLMs" button on each page | Docs site | Content | R1 |
| D9 | Comparison with Mintlify | Research | Docs site, content | R0 |
| D10 | Analytics for each docs page | Content | Docs site | R3 |
| D11 | Links between related pages, and how OpenAI and Vercel do this | Content | Research | R1 |
| D12 | Answer-engine optimization for ChatGPT, Claude and Gemini | Content | Docs site | R1 |
| D13 | Cloudflare AI readiness | Content | Docs site | R1 |
| D14 | Localization in the languages Runway supports | Content | All design threads | R3 |

### API console

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| C1 | Paper files for the key management area, with Groq's console as reference | API console | Design system | R1 |
| C2 | Keys per project and per environment, with last used | API console | Product | R1, with environment management in R2 |
| C3 | Key expiry: set a lifetime, see time remaining, handle expiry | API console | Emails | R2 |
| C4 | Usage analytics per key | API console | Product | R2 |
| C5 | Observability per key, per project | API console | Product | R2 |
| C6 | Performance per key, using Liveline | API console | Accessibility | R2 |
| C7 | Consumer, pro and enterprise customers | Product | API console, legal | R4 |
| C8 | Separate individual and team views of usage and analytics | API console | Product | R3 |
| C9 | API management across permissions and tiers | API console | Product | R3 |
| C10 | Console states for failing billing | API console | Emails | R2 |
| C11 | Console states for approaching and exceeding limits | API console | Emails | R2 |
| C12 | Console states for requests that break a model's terms | API console | Legal, emails | R2 |

C6 reads "lifeline" in the brief as [Liveline](https://github.com/benjitaylor/liveline), a real-time chart library for React. It is MIT licensed and at version 0.0.7, so pin the version. Charts also need a text or table equivalent and a reduced-motion state.

### Playground

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| P1 | Playground better than OpenAI, Google Nano Banana, fal and Black Forest Labs | Playground | Research | R1 |
| P2 | Terms modal before first use, with its states in Paper | Playground | Legal | R1 |
| P3 | ID or age check by the person's location, off unless a rule requires it (the brief's "license collection depending on state") | Legal | Playground | R1 |
| P4 | Platform experiences as playground starting points | Playground | Product | R3 |
| P5 | Bring a creation into the platform as a new project or into an existing one | Playground | Product, API console | R3 |
| P6 | Daily limit or own credits, so the playground can't replace paid use | Playground | Product, legal | R1 |
| P7 | Free daily credits by usage tier | Product | Playground | R1 |
| P8 | Share a creation | Playground | Legal | R3 |
| P9 | Gift a balance, with credit back on sign-up | Playground | Legal, product | R3 |
| P10 | Metadata and OG image for shared creations and gifts | Card art | Playground | R3 |

### Emails

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| E1 | Inspect Runway's existing emails | Emails | Design system | R0 |
| E2 | Design the new emails | Emails | Legal, content | R2 |
| E3 | Billing failure | Emails | API console | R2 |
| E4 | Approaching and exceeding limits | Emails | API console | R2 |
| E5 | Requests that break a model's terms | Emails | Legal | R2 |

### Cards and OG assets

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| A1 | Custom OG image for each content type | Card art | Docs site | R1 |
| A2 | Card image for each docs page | Card art | Docs site | R1 |
| A3 | A theme that new articles and cards can reuse | Card art | Design system | R1 |
| A4 | A skill that produces new on-brand cards | Card art | None | R1 |
| A5 | OG videos for the main pages | Card art | Docs site | R3 |
| A6 | Dynamic OG assets | Card art | Docs site | R1 |
| A7 | Localized OG assets | Card art | Content | R3 |

### Across everything

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| X1 | Extract the design tokens | Design system | None | R0 |
| X2 | Follow the existing design and component system | Design system | All design threads | Every release |
| X3 | Identify Runway's icon set, or extract it from the site and platform | Design system | Legal | R0 |
| X4 | Mobile, tablet and desktop | Each design thread | Accessibility | Every release |
| X5 | Accessibility review | Accessibility | All design threads | Every release |
| X6 | Reduced motion | Accessibility | Docs site, card art | Every release |
| X7 | Touch states that don't rely on hover | Accessibility | All design threads | Every release |
| X8 | Legal review of the work | Legal | All threads | Every release |
| X9 | Comparison with fal | Research | Playground, API console | R0 |
| X10 | Every flow covered end to end | Product | Delivery | Every release |
| X11 | Release planning with product | Delivery | Product | R0 |
| X12 | Everything documented | Each thread | Delivery | Every release |
| X13 | Pixel-perfect screens | Visual review | All design threads | Every release |
| X14 | Independent check that no flow has a gap | Flow review | Product, delivery | Every release |
| X15 | Organized Paper files with covers | Each design thread | Visual review | Every release |

## Dependencies

```mermaid
flowchart LR
  R[Research] --> P[Product and structure]
  P --> D[Docs site]
  P --> C[API console]
  P --> G[Playground]
  S[Design system] --> D
  S --> C
  S --> G
  S --> E[Emails]
  S --> A[Card and OG art]
  L[Legal] --> G
  L --> E
  C --> E
  D --> A
  N[Docs content] --> D
  D --> Q[Visual, flow and accessibility reviews]
  C --> Q
  G --> Q
  E --> Q
```

| Needed first | From | Blocks | Until it arrives |
| --- | --- | --- | --- |
| Page hierarchy and content types | Product | Docs templates, content plan, card and OG types | Use the current Runway docs sections as placeholders |
| Role, plan and tier matrix | Product | Console permissions, team views, free credit rules | Design as an individual developer with full access |
| Tokens and icons | Design system | Final visuals in every design thread | Draw structure and states, and bind tokens later |
| Terms, license and enforcement wording | Legal | Terms modal, policy states, policy emails | Use wording marked as draft |
| List of console events and thresholds | API console | Email triggers | Work from the state matrix below |
| Free credit and gifting rules | Product and playground | Gift email, gift page, share metadata | Leave amounts as variables |
| Supported language list | Content | Localized layouts, emails and OG assets | Test layouts with a long pseudo-language |

The tightest path is product structure, then docs templates, then card and OG types. The second is the role matrix, then console states, then emails. A delay in product's first version moves both.

## State matrix

Each trigger needs a consistent answer everywhere the developer meets it. This is the gap check for R2. Warning levels and recipients are set in the "Warning levels" and "Who is told" sections of product's `flow-map.md`, which win if this table differs. Facts about current behavior come from Runway's public docs, linked below the table.

| Trigger | API behavior today | Console | Email | Playground | Legal wording |
| --- | --- | --- | --- | --- | --- |
| Concurrency limit reached | Task is queued as `THROTTLED`, not rejected | Yes | No | Yes | No |
| Close to daily generation limit | None documented | Yes | Yes | Yes | No |
| Daily generation limit reached | `429`, on a rolling 24-hour window | Yes | Yes | Yes | No |
| Monthly spend cap reached | Purchases above the cap are blocked | Yes | Yes | Yes | No |
| Credits low or empty | To confirm | Yes | Yes | Yes | No |
| Payment or autobilling fails | Emailed and retried twice, 24 hours apart, then autobilling stops | Yes | Yes | No | Review |
| Request refused by moderation | Task is `FAILED`. Refused inputs aren't refunded. Runway's pages disagree on refused outputs | Yes | On repeat | Yes | Yes |
| Account suspended, and appeal | Suspended after too many moderated requests | Yes | Yes | Yes | Yes |
| Key close to expiry | Expiry is not documented | Yes | Yes | No | No |
| Key expired, disabled or leaked | Disabling is documented | Yes | Yes | No | No |
| Person removed from a team | Their keys keep working | Yes | Yes | No | Review |
| Model retired | Retired models have named replacements | Yes | Yes | Yes | No |
| Project spend cap reached | Proposed | Yes | Yes | Yes | No |
| Key spend cap reached | Proposed | Yes | Yes | No | No |
| Webhook paused after failed deliveries | Proposed | Yes | Yes | No | No |
| API outage | `502`, `503` or `504`, retryable | Yes | Yes, if the person opted in | Yes | No |
| Terms changed | To confirm | Yes | Yes | Yes | Yes |
| Enterprise invoice overdue (ENT-5) | Contract terms | Yes | Yes | No | Review |
| Gift sent, claimed, returned or canceled | Proposed | Yes | Yes | Yes | Review |

Sources: [usage tiers](https://docs.dev.runwayml.com/usage/tiers/), [moderation](https://docs.dev.runwayml.com/api-details/moderation/), [task failures](https://docs.dev.runwayml.com/errors/task-failures/), [autobilling](https://docs.dev.runwayml.com/usage/autobilling), [setup](https://docs.dev.runwayml.com/guides/setup/), [agent context](https://docs.dev.runwayml.com/ai-context.md). Read December 29, 2026.

## Gaps found

These are not in the brief, but the job posting asks for them or Runway's current behavior requires them. Each has a proposed owner.

| ID | Gap | Why it matters | Owner | Release |
| --- | --- | --- | --- | --- |
| G1 | Webhooks: setup, signing, delivery log, retry | The posting names webhooks. Runway's docs index lists no webhooks page, so this is proposed functionality and should be labeled that way | API console, with content | R2 |
| G2 | Account setup and first run | The posting starts from account setup. The brief starts from keys | API console | R1 |
| G3 | Authentication explained in developer terms | Named in the posting. Runway also requires a version header on each request | Content | R1 |
| G4 | Official SDKs exist for Node and Python only | Go and other samples must be plain HTTP or labeled as unofficial, not shown as an SDK that doesn't exist | Content | R1 |
| G5 | Moderated requests can cost credits | Certain only for refused inputs, because Runway's pages conflict on the rest. Say "can use credits" before a run, then show the actual charge | Playground, with legal | R1 |
| G6 | Key secret is shown once, and keys outlive the person who made them | Lost key belongs in R1, rotation in R2 and offboarding in R3 | API console | R1 to R3 |
| G7 | Output links are temporary | A shared creation needs its own stored copy, plus expiry, report and takedown states | Playground, with legal | R3 |
| G8 | Runway already publishes llms.txt and Markdown pages | The work is to improve on that baseline, not to introduce it | Content | R1 |
| G9 | Model retirement | Affects docs, console, blog and email together | Product | R2 |
| G10 | Gift abuse, expiry and refunds | Rules set by legal: claimed gifts bought with purchased credits don't expire, and unclaimed ones return to the sender after 30 days. Still to be drawn | Playground, with legal | R3 |
| G11 | Empty, loading, error and outage states | Easy to miss when each thread draws its main flow first | Each design thread | Every release |
| G12 | Localized emails | The brief localizes the site and OG assets, and doesn't mention email | Emails, with content | R3 |
| G13 | A public Runway lookalike conflicts with search optimization | Settled: keep it unindexed, with no working sign-up, payment, ID or key fields. Andrew removed the visible concept label and the login on December 29, 2026, because only people who get the link will see it. Legal has updated its rule to match. The short sample notes on the forms stay, such as "Sample cards. Nothing is charged.", because they are the only sign on the page that it's a demo. Ask Andrew before the link is posted publicly, the site is indexed, or any form accepts real details. Check optimization on the built pages | Docs site and first-call demo | R1 |
| G14 | Closed by PRJ-1 (R1), PRJ-2 (R2). Was: no flow for managing projects: create a second one, switch, set a spend cap, archive | Structure has project settings, but the flow map has nothing that reaches them | Product | R1 and R2 |
| G15 | Closed by PRJ-3. Was: no flow for managing environments | Keys belong to one, so someone has to create and edit them | Product | R2 |
| G16 | Closed by PLY-9. Was: no flow for reporting a shared creation, or having it taken down | Needed before anything is public | Product, with legal | R3 |
| G17 | Closed by DOC-6 (R1), INT-3 (R2). Was: no flow for searching the docs, or for an outage | Both are common ways into and out of a page | Product | R1 and R2 |
| G18 | Closed by ACC-7. Was: no flow for notification preferences | Limit, billing and key emails need a place to manage who receives them | Product | R2 |
| G19 | Wording for appeal outcomes | Drafted by legal for the console and emails. Placeholders remain for when access ends, whether keys resume and who reviews. Still to be drawn | API console and emails | R2 |
| G20 | Importing from an Enterprise workspace may lose its no-training protection | Needs a warning before import and an admin switch | Playground, with legal | R3 |
| G21 | Screens that the emails open but nobody has drawn | Emails lead to an appeal for a restricted model (POL-3), terms for a member (ACC-8, PLY-2), an appeal for a removed creation (a POL-3 state), a second review of a report (PLY-9) and a counter-notice (PLY-7). Product added the missing ones to the flow map at `f4dae8a`, with no new flows. The playground's new export has a sheet of report and appeal states, which the flow review still has to check against this list. The API console's screens are still to be drawn | API console for the restricted model appeal and ACC-8, playground for the rest | R2 for the restricted model appeal, R3 for the others |
| G22 | The playground spec had no account-level states | The state matrix needs a playground answer for a suspended organization, a restricted model, an outage, a retired model, a project spend cap and changed terms. The spec covers all six since PR 14 (`0f4b7e4`). The playground's new export lists a screen for each of the six, and they are waiting for review. Product settled the open rule at `12a3e85`: runs paid from free credits don't count toward a project's spend cap, but do count toward the daily generation limit | Playground | R2 |

### Links to later releases

A screen never links to a flow from a later release (T18, T27). In R1, Rotate, Change cap and autobilling are hidden, and so are Performance, Webhooks, Limits and Project settings in the console's side navigation. Each one appears with its flow in R2. Model Routers (PRJ-4) does the same, and so does Policy (T29), whose flows POL-2 and POL-3 are R2. POL-1 is R1 and lives in Requests.

The docs language menu is the one exception (S23). DOC-5 is R3, but its menu and states are already drawn, so the docs drawings keep the menu and show the finished header. The R1 build leaves it out, except on the Quickstart, which the demo is getting early in Japanese, Korean, French and Brazilian Portuguese. The docs handoff says so. No R1 docs screen fails for showing it. This covers the docs only, so the console's R1 phone and tablet menu hides languages (T32).

In the playground (P17), the R1 build hides Compare (R2), and Shared, Share, gift credits, Bring in from Runway and the Northlight team link (R3). The language menu stays, because the demo already has translated pages. The drawings may keep the hidden items if the playground handoff lists each one with its release. The start and run-complete screens also need one version without them at 1440, 768 and 390, so the build has a reviewed layout to follow. Closed on December 30, 2026: those screens are drawn, and the handoff's rule for hidden links is enough, because a link now appears when its page is live, whatever its release.

The demo no longer hides links by release number. Since December 30, a link or menu item appears when the page it leads to is live.

### Coverage check, December 29, 2026

Checked against each thread's file on its branch, not against the screens.

- **Schedule:** DOC-9, Ask AI, was added on December 30, 2026 and placed in R3 (S28). The other 63 flows are in the same release here and in product's flow map. PRJ-4, Manage Model Routers, was added after the check, at `b297d25`. If R2 is too full, only its main path and delete warning are essential.
- **Console and playground:** every flow has an entry in its owner's spec.
- **Brief:** no item is without an owner. The docs site's handoff file isn't written yet, so D1, D2, D5 and D8 were checked against that thread's checklist only.
- **State matrix:** one real gap, G22, since added to the playground spec.
- **Demo:** the source has `noindex` in both the page and the response header. It also had the independent concept label, which Andrew has since removed (G13). The published preview could not be opened from here, so it was not checked.
- **Single owner in R1:** member states and keys made by teammates move to R3. This includes seven console boards: KEY-1 10, the key list 04, BIL-1 08 and 09, BIL-4 04, KEY-4 05 and PRJ-1 04.

## Review and release gate

Andrew asked for pixel-perfect work with nothing missed, so every design is checked three times by threads that did not draw it.

| Review | Thread | Passes when |
| --- | --- | --- |
| Visual | Check every screen is pixel perfect | Spacing, type, color, icons and components match the tokens and each other, at mobile, tablet and desktop sizes |
| Flow | Check every flow for gaps | Each scheduled flow can be followed from start to finish, including empty, loading, error and limit states |
| Accessibility | Check developer platform accessibility | Its criteria are met, with no blocking findings open |

Andrew requires the rounded page shell on every docs, console and playground screen. It stays in place while the content scrolls inside it. The visual review checks this as V18, at rest and scrolled, at every size and in light and dark. The shape comes from the shared shell in the design system. Two more of Andrew's rules are required checks: gaps and padding that follow the shared spacing tokens (V19), and custom menus, selects and date pickers with drawn open states instead of native ones (V20).

A design is done only when all three have passed the same version. Keyboard, screen reader, zoom and forced colors can't be judged in Paper. Accessibility marks those "not checked", and they must pass in the built demo for the first-call path. Every page now gets built, so each one is checked for these before it goes live.

How a review works:

1. The design thread names the exact artboards or files that are ready.
2. Each reviewer records pass or fail against flow IDs and screen sizes, with evidence for every failure.
3. A failure goes to the owning thread and to delivery. The owner fixes it, and the reviewer who failed it checks it again.
4. A change made after a pass sends the affected screens back through all three.
5. A failure is never waived silently. Anything deferred is listed here with its reason.

A release is ready when all of these are true:

1. Every coverage row and scheduled flow in the release links to finished work that has passed all three reviews.
2. Every Paper file the release uses passes the visual review's file checks (F1 to F4) for covers and organization.
3. Legal has reviewed anything about terms, enforcement, money, sharing or brand use. This is a review by Claude and does not replace a lawyer.
4. Proposed functionality is labeled where Runway doesn't offer it today.
5. Each thread's documentation is in `docs/developer-platform/` in its own file.
6. The release blog post is drafted.

### Results

The flow review has checked every written spec. All 63 pass, with the console plan at `376a4a8`. These are results for the written specs, not the designs. A spec pass only means the flow is ready to draw. The table lists the five blockers from the first round and how each is being settled. KEY-1, KEY-4 and BIL-1 are the first designs to pass all three reviews, on the 23:36 UTC export of December 29, 2026. ACC-1 and USE-1 followed on the 23:54 UTC export, which makes five of the 22 flows in R1. No release has passed.

| Blocker | How it is being settled | Owner |
| --- | --- | --- |
| The first API call fails, because nothing in the main path adds credits | Settled in the flow map: credits are added before the first API call, and the $10 minimum is stated early | Product |
| Free credit amounts differ between product and playground | Settled: product's illustrative amounts, usable only in the playground | Playground |
| Repeated refusals restrict different things | Settled: notice, warning, model restricted, organization suspended | API console |
| Two permission tables disagree | Product's table is the only one | API console |
| The console's screen list omits flows it owns | Draw ACC-1, ACC-2, PRJ-1 and BIL-1 first, then the rest by release | API console |

Every surface uses one sample customer: Northlight, with Maya Chen as the owner. The emails already use it in five languages, so the playground changes from Northbound Studio and Dana Reyes. Jonas Weber is a Developer, Priya Nair is the Enterprise account manager, and the console's extra teammates (Sam Ortiz, Mei Tanaka and Alex Kim) appear only from R3. R1 and R2 screens show Maya as the single owner. The main sample project is Storyboard app, so the emails change from Storefront.

Final drawing waits on the screens these touch.
The R0 design tokens (PR 8) passed accessibility review on December 29, 2026, after five requested changes. Detailed accessibility results are in that thread's `accessibility.md`.

Andrew approved the card art direction, and `console-card.jpg` passes after a fix. The full art set is in PR 13, and its results are below.

KEY-1, BIL-1, ACC-1 and ACC-2 were submitted for review in dark on December 29, 2026, as 38 images in the project's `console/screens` folder. Every submitted state is at 390, and each flow's default is at 390, 768 and 1440. They can't pass until the light set and the remaining tablet and desktop states are supplied. The first accessibility review found no contrast failures in the sampled text. Before the demo, the console needs copied and copy failed states, creating and payment processing states, the date picker, and short-screen behavior. The current sidebar item needs a clearer marker, and ACC-2 has no page for choosing a new password. The API console thread owns these. The first visual review failed all four flows, mostly on shared component values such as corner radius, dialog size and header alignment, so a few component fixes should clear most findings. The design system thread is settling five shared values that the docs and console draw differently.

The flow review failed all four designs too. ACC-1 shows a 6-digit code form but the email has 8 digits, which is a blocker. ACC-2 lacks the new password page. KEY-1 lacks a version for someone who already has credits, and a failed check. BIL-1 lacks card entry on a first purchase and shows the wrong date for the spending cap. All four lacked the independent concept label, which is no longer required (G13). The console thread has since replaced these screens with a newer set, so the first flow and accessibility results above apply only to the first set. The flow review has since checked the redrawn console first release. ACC-1, PRJ-1, KEY-1, BIL-1 and POL-1 pass. KEY-4 passes too, now that unusual use of a key is drawn (T26). ACC-2, ACC-9 and BIL-4 failed at first (T12, T13) and pass after a redraw, as does USE-1 (T15). So all 11 console flows in R1 now pass flow review, including USE-3. T38 to T41 are open, and all are minor. In the first recheck it compared light and most larger sizes as thumbnails, and didn't open light at 768 or the scrolled images. In the latest round it didn't open 768 or light at 1440. The accessibility review viewed 242 of the 644 redrawn images, not including dark desktop or dark tablet. The console still needs notes on names, focus, headings, announcements and reduced motion, and two language tests. The visual recheck of the new 49 dark images cleared ACC-1 and ACC-2 at 390 and 1440, apart from the rounded shell check. ACC-1 fails at 768. KEY-1 fails at all three sizes, and BIL-1 at 390 and 1440. Two findings remain: fields at 768 are 40 px instead of 44, and the console page frame differs from the docs and playground. The console will match the docs frame. ACC-2 and BIL-1 at 768, and all light images, are not supplied. The code samples in PR 10 passed the flow review's recheck at `431dab6`. All 590 send correct requests, and 120 also report a failed task correctly. The checks used a local stand-in, not Runway, so a run with a real key is still needed before the docs are published.

The playground thread finished a new set of drawings on December 29, 2026, with its spec at `c71f26b`. The full-size images are in the project's `playground/screens` folder, and the screen list is `names.md` in `playground/file`. In flow review, PLY-2, PLY-3 and PLY-4 pass. PLY-1 fails because it signs people up with an email link instead of the console's 8-digit code (P14, a blocker). PLY-5 fails because it shows a monthly organization limit that Runway doesn't have, and the daily limit isn't drawn (P15). Both were fixed at `6768b99` on December 30, and all five now pass flow. The main scrolling screens are exported in light and dark at 390, 768 and 1440. Most other screens are exported at one or two sizes, and the thread's list says the rest are in Paper.

The results below are for the first set, PLY-1 to PLY-4 in dark only, which is now out of date. The flow review failed all four. PLY-1 and PLY-3 miss some states, PLY-3 also shows a wrong top-up amount and sends a refund to the wrong place, and all four need the signed-in menu fixed. The concept label it also asked for is no longer required (G13). The terms wording in PLY-2 is right. The visual review failed all four at every size, with 12 mostly small, shared findings. Layout and prices pass. The accessibility review found no contrast failures in sampled text and fields. It still needs light versions, phone and tablet states, stronger selected states on two controls, a fix to the tablet icon strip, and focus and announcement notes. The playground thread owns the fixes.

The flow review passes the wording for all 41 flows that send an email, at `b1db126`. One minor finding affects R1: KEY-4c and KEY-4d still say "rotate", which R1 hides (M23, T18). The emails thread has it. The emails thread records that Andrew approved every translation up to `f717c20`, and approved later translation changes in advance. The accessibility review passes all emails on phone and desktop at `2039cea`, in five languages. Screen readers and real email clients are not checked. The visual review passes all the emails, on a version before the large-text fixes, so the names and values those fixes touched need one more look. Facts that only Runway can supply show an example in braces. In the emails Paper file, the cover, order and spacing pass and the artboard names fail. The emails thread owns the fixes.

In the card and social art, 174 page cards, 239 page images and 13 share samples pass visual review. For the social videos, movement passes in the first ten, and the first frame needs a better export.

The shared Components page and the Brand guidelines file pass visual review, including the Imagery page.

Paper file checks: the design system file passes F1 to F4. The docs, console, playground and emails files are not reviewed yet.

| Release | Visual | Flow | Accessibility |
| --- | --- | --- | --- |
| R1 | The docs pages (325 images) pass apart from three small findings: the code header shifts at 1440, one email error sits in the wrong place, and French prices break before the dollar sign (DOC-5, R3). The console passes the rounded shell check on all 644 images. On the round 6 pictures, all the console's first release flows pass at every size, including BIL-4, USE-3 and POL-1. PLY-1 to PLY-4 failed at all sizes in dark on the first set, 12 findings. The new set is in review. Cards and page images pass, the social videos need a better first frame | DOC-2, DOC-3, DOC-6 and DOC-7 pass. DOC-1 passes in PR 31 and DOC-4 in PR 27. All 11 console flows pass, with minor findings T38 to T41 open. Product settled T39 at `6f597e4`: a refused output shows its credits returned and a refused input keeps its charge, both marked unconfirmed. The playground still has to change one screen. PLY-1 to PLY-5 pass on the corrected drawings (`6768b99`). All 22 specs pass | All 11 console flows and PLY-1 to PLY-4 pass at all sizes. DOC-1 lacks its light tablet screen. All 134 emails pass at `c0fbb88`. The built docs, sign-up, console and playground pages pass in Chromium |
| R2 | Every drawn console flow passes | Specs pass. Every flow passes | PRJ-2 to PRJ-4, BIL-2, BIL-3, BIL-5, USE-2, LIM-1 to LIM-3, KEY-2, KEY-3, KEY-5, KEY-7, INT-1 to INT-3, POL-2 and POL-3 pass. ACC-4 and ACC-7 pass. The built Project settings, Model Routers, API status and retiring model pages pass |
| R3 | ACC-3, ACC-5, ACC-6, ACC-8 and KEY-6 pass | Specs pass. ACC-3, ACC-5, ACC-6, ACC-8, DOC-8, KEY-6, PLY-6 to PLY-9 and PLY-11 pass. USE-4 and USE-5 pass. DOC-5 passes since `a942157` | ACC-3, ACC-5, ACC-6, ACC-8, KEY-6, USE-4 and USE-5 pass |
| R4 | All five pass | Specs pass. All five pass. The pilot warning emails (T61) are in PR 12 at `c0fbb88` | All five pass. The built Security, contract and company login pages pass |

## Open questions

| Question | Who decides | Working assumption |
| --- | --- | --- |
| Is there a deadline or interview date? | Andrew | None, so work is planned in order |
| Will Andrew supply a Runway API key with credits, so the code samples can be run for real? | Andrew | Needed before the docs are published, not for design work. Until then the samples count as checked against a local stand-in only |
| Who tells the story to Runway: a case study, a deck, or the site itself? No thread owns this | Andrew | The site plus a short case study after R1 |
| Does the Astro site stay in this repository? | Andrew can change this | Yes, for the docs, in its own new folder, chosen by the coordinator. The console and playground become a separate Next.js app, as Andrew decided. Cutroom stays as it is |
