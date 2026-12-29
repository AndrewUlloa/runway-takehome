# Delivery plan

This file covers what was asked for, who owns it, what order it ships in, and what is still missing. Product owns scope and structure. Delivery owns sequence and coverage. Work is ordered, not dated, because no deadline is known.

The project is an independent concept for Runway's [Sr./Staff Product Designer, Developer Platform](https://jobs.ashbyhq.com/runway-ml/e0fec99f-ae6e-4f92-ac1a-7d227179261f) role. "Release" below means a reviewable set of finished work, not a launch by Runway.

## The through line

The posting describes the job as owning "the moment someone goes from reading a reference page to a working integration". The releases follow that developer: make a first call, run it in production, bring a team, then share and reach more people.

## Releases

| Release | A developer can | Contains | Ready when |
| --- | --- | --- | --- |
| R0 Foundations | (internal) | Scope, information architecture, roles and plans, tokens, icons, competitor findings, accessibility criteria, legal constraints | Product, design system, legal and accessibility have each published a first version that the design threads can use |
| R1 First call | Read a page, get a key, try a model, and run the code | Docs templates, quickstart, code samples, LLM-readable pages, sign-up and project setup, key creation, core playground with terms, release blog template, first card and OG set | The path from docs page to successful task is complete in Paper at three sizes, including its error states |
| R2 Production | See usage, stay within limits, and recover when something breaks | Usage and performance per key and project, key expiry and rotation, limits, billing failure, policy enforcement, all matching emails, webhooks | Every row in the state matrix below has a screen, an email where needed, and approved wording |
| R3 Teams | Manage people, projects and contracts | Individual and team views, permission matrix, enterprise contract states, team reporting | Each role and plan has been walked through every flow it can reach |
| R4 Share and reach | Share work and use the site in their language | Sharing, gifted credits, starting points and project import, localization, localized OG assets, OG video, page analytics | Shared pages have moderation and takedown states, and each supported language has been checked in the real layouts |

Three things start in R0 even though they finish later, because retrofitting them is expensive:

- **Localization.** Templates allow for longer strings from the start.
- **Accessibility, touch and reduced motion.** These are acceptance criteria for every release, not a final pass.
- **Room for new content.** Each release has to add a model, a guide and a blog post without changing navigation.

Every release gets a release blog post. That tests the blog template with real content.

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
| D10 | Analytics for each docs page | Content | Docs site | R4 |
| D11 | Links between related pages, and how OpenAI and Vercel do this | Content | Research | R1 |
| D12 | Answer-engine optimization for ChatGPT, Claude and Gemini | Content | Docs site | R1 |
| D13 | Cloudflare AI readiness | Content | Docs site | R1 |
| D14 | Localization in the languages Runway supports | Content | All design threads | R4 |

### API console

| ID | Item in the brief | Owner | Supporting | Release |
| --- | --- | --- | --- | --- |
| C1 | Paper files for the key management area, with Groq's console as reference | API console | Design system | R1 |
| C2 | Keys per project and per environment, with last used | API console | Product | R1 |
| C3 | Key expiry: set a lifetime, see time remaining, handle expiry | API console | Emails | R2 |
| C4 | Usage analytics per key | API console | Product | R2 |
| C5 | Observability per key, per project | API console | Product | R2 |
| C6 | Performance per key, using Liveline | API console | Accessibility | R2 |
| C7 | Consumer, pro and enterprise customers | Product | API console, legal | R3 |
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
| P3 | License collection, depending on state | Legal | Playground | R1 |
| P4 | Platform experiences as playground starting points | Playground | Product | R4 |
| P5 | Bring a creation into the platform as a new project or into an existing one | Playground | Product, API console | R4 |
| P6 | Daily limit or own credits, so the playground can't replace paid use | Playground | Product, legal | R1 |
| P7 | Free daily credits by usage tier | Product | Playground | R1 |
| P8 | Share a creation | Playground | Legal | R4 |
| P9 | Gift a balance, with credit back on sign-up | Playground | Legal, product | R4 |
| P10 | Metadata and OG image for shared creations and gifts | Card art | Playground | R4 |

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
| A5 | OG videos for the main pages | Card art | Docs site | R4 |
| A6 | Dynamic OG assets | Card art | Docs site | R1 |
| A7 | Localized OG assets | Card art | Content | R4 |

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
  D --> Q[Accessibility check]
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

Each trigger needs a consistent answer everywhere the developer meets it. This is the gap check for R2. Facts about current behavior come from Runway's public docs, linked below the table.

| Trigger | API behavior today | Console | Email | Playground | Legal wording |
| --- | --- | --- | --- | --- | --- |
| Concurrency limit reached | Task is queued as `THROTTLED`, not rejected | Yes | No | Yes | No |
| Close to daily generation limit | None documented | Yes | Yes | Yes | No |
| Daily generation limit reached | `429`, on a rolling 24-hour window | Yes | Yes | Yes | No |
| Monthly spend cap reached | Purchases above the cap are blocked | Yes | Yes | Yes | No |
| Credits low or empty | To confirm | Yes | Yes | Yes | No |
| Payment or autobilling fails | To confirm | Yes | Yes | No | Review |
| Request moderated | Task is `FAILED` and still costs credits | Yes | On repeat | Yes | Yes |
| Account suspended, and appeal | Suspended after too many moderated requests | Yes | Yes | Yes | Yes |
| Key close to expiry | Expiry is not documented | Yes | Yes | No | No |
| Key expired, disabled or leaked | Disabling is documented | Yes | Yes | No | No |
| Person removed from a team | Their keys keep working | Yes | Yes | No | Review |
| Model retired | Retired models have named replacements | Yes | Yes | Yes | No |

Sources: [usage tiers](https://docs.dev.runwayml.com/usage/tiers/), [moderation](https://docs.dev.runwayml.com/api-details/moderation/), [setup](https://docs.dev.runwayml.com/guides/setup/), [agent context](https://docs.dev.runwayml.com/ai-context.md). Read December 29, 2026.

## Gaps found

These are not in the brief, but the job posting asks for them or Runway's current behavior requires them. Each has a proposed owner.

| ID | Gap | Why it matters | Owner | Release |
| --- | --- | --- | --- | --- |
| G1 | Webhooks: setup, signing, delivery log, retry | The posting names webhooks. Runway's docs index lists no webhooks page, so this is proposed functionality and should be labeled that way | API console, with content | R2 |
| G2 | Account setup and first run | The posting starts from account setup. The brief starts from keys | API console | R1 |
| G3 | Authentication explained in developer terms | Named in the posting. Runway also requires a version header on each request | Content | R1 |
| G4 | Official SDKs exist for Node and Python only | Go and other samples must be plain HTTP or labeled as unofficial, not shown as an SDK that doesn't exist | Content | R1 |
| G5 | Moderated requests cost credits | The playground has to say so before a person runs one | Playground, with legal | R1 |
| G6 | Key secret is shown once, and keys outlive the person who made them | Needs lost key, rotation and offboarding flows | API console | R1 |
| G7 | Output links are temporary | A shared creation needs its own stored copy, plus expiry, report and takedown states | Playground, with legal | R4 |
| G8 | Runway already publishes llms.txt and Markdown pages | The work is to improve on that baseline, not to introduce it | Content | R1 |
| G9 | Model retirement | Affects docs, console, blog and email together | Product | R2 |
| G10 | Gift abuse, expiry and refunds | Gifted credit has value and will be gamed | Legal, with playground | R4 |
| G11 | Empty, loading, error and outage states | Easy to miss when each thread draws its main flow first | Each design thread | Every release |
| G12 | Localized emails | The brief localizes the site and OG assets, and doesn't mention email | Emails, with content | R4 |
| G13 | A public Runway lookalike conflicts with search optimization | A site that looks like Runway's docs shouldn't be indexed as if it were. Keep the preview unindexed and labeled as an independent concept, and check optimization against the built pages | Legal, with docs site | R1 |

## Release gate

A release is ready when all of these are true:

1. Every coverage row in the release links to a finished Paper artboard, file or page.
2. Each screen exists at mobile, tablet and desktop sizes, with its empty, loading and error states.
3. Accessibility has reviewed it and blocking findings are fixed.
4. Legal has reviewed anything about terms, enforcement, money, sharing or brand use. This is a review by Claude and does not replace a lawyer.
5. Proposed functionality is labeled where Runway doesn't offer it today.
6. The thread's documentation is in `docs/developer-platform/` in its own file.
7. The release blog post is drafted.

## Open questions

| Question | Who decides | Working assumption |
| --- | --- | --- |
| Is there a deadline or interview date? | Andrew | None, so work is planned in order |
| Is any part built as a working prototype, or is it all Paper? The posting asks for functional prototypes | Andrew | Paper first, then build the R1 path from quickstart to first call |
| Who tells the story to Runway: a case study, a deck, or the site itself? No thread owns this | Andrew | The site plus a short case study after R1 |
| Does the Astro site live in this repository or a new one? | Andrew, on advice from the docs site thread | Undecided. Cutroom stays as it is either way |
| Does "license collection depending on state" mean a person's location, or the state of the interface? | Andrew, on advice from legal | Location |
