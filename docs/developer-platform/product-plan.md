# Product plan

An independent concept for Runway's Sr./Staff Product Designer, Developer Platform role. Nothing here describes Runway's internal plans.

**Live** means Runway's public docs describe it as of 29 December 2026. **Proposed** means it is our design. Numbers marked *illustrative* are placeholders to design with, and Runway would need to set them.

Related files: [information-architecture.md](information-architecture.md) and [flow-map.md](flow-map.md).

## The position

Runway Dev already has quickstarts, a playground, usage by key and tag, five usage tiers, roles, autobilling, copy for LLMs, an MCP server and 89 models. Redrawing those would show little. The opportunity is what happens between them.

> Runway Dev helps a developer get a first result. We make it something a team can trust in production.

Three bets follow:

1. **One path from reading to running.** Docs, playground and keys share a project, so any example can be run and any run becomes working code.
2. **No surprises.** People hear about cost, limits, expiry, failed payments and policy trouble before a request fails, and every warning says what to do.
3. **Grows without a rebuild.** One person, a team and an enterprise use the same structure. More appears as they need it.

## What the role asks for

The public posting, read through two job boards because the original needs a browser to load, asks the designer to:

| The posting asks for | Where the plan answers it |
| --- | --- |
| Console and docs for setup, keys, usage, billing and rate limits | ACC, KEY, USE, BIL and LIM flows |
| Playground, quickstarts and code samples before integration | DOC-1, PLY-1, PLY-4 |
| New models and endpoints turned into clear interfaces | Model page type and growth rules |
| Authentication and webhooks explained in developers' terms | Authentication page, KEY flows, INT-1 |
| Consistency with the rest of Runway | Design system thread. We extend the existing navigation |
| Direction and mentoring for other designers | Page types, growth rules, reusable card system |
| Functional prototypes built with AI tools | The R1 path should be built, not only drawn |

Brief items the posting does not mention, such as gifting, are lower priority. They come after the R1 and R2 essentials.

## Customers

| | Consumer | Pro | Enterprise |
| --- | --- | --- | --- |
| Who | A creator or hobbyist, often arriving from the Runway app | A freelancer, startup or product team shipping a feature | A company with security, legal and procurement reviews |
| Wants | See if it works, cheaply | Ship, then keep it running | Control, evidence and predictable cost |
| First success | A result in the playground | First successful call from their own code | A production key issued under company rules |
| Leaves when | Setup takes longer than the first result | Limits or failures are a surprise | A review question has no answer |
| Account type | Individual | Individual or Team | Enterprise |
| Watches | Balance | Errors, latency, cost by key | Spend by project, access, audit log |

"Consumer" and "pro" are kinds of people, not settings. Nobody is asked to choose one.

## Account type, tier and role are separate

Mixing these three up is the most likely design mistake.

| Question | Answered by | Values |
| --- | --- | --- |
| What features do we have? | Account type | Individual, Team, Enterprise |
| How much can we use? | Tier | 1 to 5 (Live), or limits set by contract |
| What may I do? | Role | See the permission matrix |

### Account types (Proposed)

Individual and Team have no subscription. Both pay as they go. An Individual becomes a Team by inviting someone.

| | Individual | Team | Enterprise |
| --- | --- | --- | --- |
| Projects, environments, key expiry and rotation | Yes | Yes | Yes |
| Usage and performance by key | Yes | Yes | Yes |
| Members and roles | Hidden until first invite | Yes | Yes |
| Compare projects and people | No | Yes | Yes |
| Limit production keys to admins | No | Yes | Yes |
| Single sign-on, key rules, audit log | No | No | Yes |
| Payment | Card, prepaid credits | Card, prepaid credits | Contract, invoice |
| Limits | Tier | Tier | Contract |

Individual and Team views answer different questions. An individual sees "what is my app doing, and what does it cost?" on one project page. A team first sees "which project or key needs attention?", then opens the same project page.

### Tiers (Live)

| Tier | Unlocked by buying | Concurrent tasks | Generations a day | Monthly spend cap |
| --- | --- | --- | --- | --- |
| 1 | Start here | 1 to 2 | 50 to 200 | $100 |
| 2 | $50 | 3 | 500 to 1,000 | $500 |
| 3 | $100 | 5 | 1,000 to 2,000 | $2,000 |
| 4 | $1,000 | 10 | 5,000 to 10,000 | $20,000 |
| 5 | $5,000 | 20 | 25,000 to 30,000 | $100,000 |

Limits apply per model. The daily window is a rolling 24 hours, and going over returns `429`. Going over concurrency queues the task as `THROTTLED`, which is not an error and should never look like one.

## Permission matrix

Runway has Owner, Admin, Billing admin and Developer today, all at project level. We keep those names, add **Viewer**, and let an admin limit a Developer or Viewer to chosen projects.

| Action | Owner | Admin | Billing admin | Developer | Viewer |
| --- | --- | --- | --- | --- | --- |
| View usage, performance and requests | Yes | Yes | Yes | Yes | Yes |
| Run the playground | Yes | Yes | Yes | Yes | No |
| Create, rotate or disable development and staging keys | Yes | Yes | No | Yes | No |
| Create, rotate or disable production keys | Yes | Yes | No | Yes, unless restricted | No |
| Disable any key in an emergency | Yes | Yes | No | Yes | No |
| Manage webhooks and Model Routers | Yes | Yes | No | Yes | No |
| Share a creation publicly | Yes | Yes | No | Yes, unless restricted | No |
| Buy credits, set autobilling, see invoices | Yes | Yes | Yes | No | No |
| Set project and key spend caps | Yes | Yes | Yes | No | No |
| Gift balance | Yes | Yes | Yes | No | No |
| Create or archive projects | Yes | Yes | No | No | No |
| Invite or remove members | Yes | Yes | No | No | No |
| Change roles | Yes | Yes | No | No | No |
| Accept organization or model rules, appeal a model restriction or suspension | Yes | Yes | No | No | No |
| Appeal the removal of a shared creation, or send a counter-notice | Yes | Yes | Only their own | Only their own | Only their own |
| Security settings and audit log (Enterprise) | Yes | Yes | No | No | No |
| Transfer ownership or close the organization | Yes | No | No | No | No |

Changes from today, each for a reason:

- **Billing admins can no longer manage members or roles.** Runway's docs say they can change any role, including their own. That lets a finance contact make themselves an admin.
- **Invitations default to Developer, not Admin.** Today the default is Admin.
- **Building Model Routers no longer comes with the Billing admin role.** Routers affect production traffic.
- **Whoever shared a creation can appeal its removal**, even if their role has changed since. An owner or admin can do it too, for example when that person has left. Appeals about the account stay with owners and admins.
- **Ownership can be transferred.** Today the owner cannot leave or be replaced.

A person without permission sees the control disabled, the reason, and who can help. Runway already does this, and it should be the rule everywhere.

## Free credits, imports and gifts (Proposed)

This is the only table of free credit amounts. Other files link here.

**Free allowance.** It works only in the playground. API calls use purchased, gifted or reward credits.

| Who | Allowance (*illustrative*) |
| --- | --- |
| New account with verified email | 100 credits, once, expiring after 14 days |
| Bought $50 or more in the last 30 days | 25 credits a day |
| Bought $100 or more | 50 a day |
| Bought $1,000 or more | 100 a day |
| Bought $5,000 or more | 200 a day |
| Enterprise | Set by contract |

- The amounts match tier thresholds, but look at the last 30 days. Tiers last, so a one-time buyer would otherwise get free credits forever.
- At $0.01 a credit, the daily allowance costs at most $7.50 a month for a $50 buyer and $60 for a $5,000 buyer.
- The allowance belongs to the organization, resets at 00:00 UTC (shown in local time), and does not accumulate. Extra projects or members do not add more.
- Trial and daily credits cover any playground model, images and video, if enough remains for the whole run. A 5-second Gen-4 Turbo clip costs 25 credits, and a 5-second Gen-4.5 clip costs 60.
- The first preset is an image, so a new person sees a result quickly. Video presets show their price.
- The allowance is spent before other credits, and the run button says which will be used.
- When it runs out, the prompt and settings stay in place while the person adds credits.
- Runs paid from the allowance don't count toward a project's spend cap, and still work when the cap is reached (Proposed). A cap protects the balance, so purchased, gifted and reward credits all count toward it. Free runs still count toward the daily generation limit.

**Two numbers, not four.** The console shows a **balance**, which is everything the API can spend, and the playground shows its **free allowance** separately. Opening the balance lists each kind.

| Credits | Works with the API | Expires | Spent |
| --- | --- | --- | --- |
| Daily allowance | No | Daily | First, playground only |
| Trial | No | 14 days | Second, playground only |
| Reward, labeled promotional | Yes | 12 months (*illustrative*), exact date always shown | Third |
| Gifted | Yes | Never once claimed | Fourth |
| Purchased | Yes | Under Runway's terms | Last |

**Imports.** Bringing in a creation from the Runway app is free. Generating from it uses developer credits. Runway keeps web app and API credits separate, and this design does not blur that. Importing from an Enterprise workspace may lose its no-training protection, so the import warns about that first, and Enterprise admins can turn imports off.

**Gifts.** Only purchased credits can be gifted. An unclaimed gift returns after 30 days. The brief says the giver earns credit when the recipient signs up. We show the reward as pending at sign-up and release it after the recipient's first purchase, because paying on sign-up alone rewards fake accounts. A claimed gift never expires. The wording is "Can't be exchanged for cash, except where the law requires it", because gift card rules may apply. A lawyer should review gifts before any launch.

## Terms, rules and identity checks (Proposed)

- Each person accepts the terms once per version, in a modal before their first playground run, key, purchase or gift claim, whichever comes first. Nobody holds spendable credits before agreeing to the terms. Sign-up links to the terms but does not ask. An owner or admin also accepts for the organization.
- If changed terms are not accepted by their date, the playground, new keys and manual purchases pause until they are. If nobody has accepted for the organization, they pause for everyone. If one person hasn't accepted, they pause for that person. Existing keys and autobilling keep working, because a missed notice should not take down a customer's product. The notice says that using existing keys after the date counts as accepting under Runway's terms. If the change affects prices or autobilling, autobilling pauses until an owner or admin accepts, and the alert says calls stop when the balance runs out. If the change affects prices, calls made before anyone accepts use the old prices. For a price change, the notice doesn't say that use counts as accepting. The cost is limited to the credits already bought. Continued use never reads as giving up the right to reject an arbitration change. Standard terms only. Assumption for a lawyer to confirm.
- Closing an organization stops its keys and turns off its public links at once, because nobody could turn them off later. Reopening brings back the links that were on. Links already turned off or taken down stay off. The first step of closing says this. Gift links are the exception below. Example: it can be reopened for 30 days, then stored files are deleted and promotional credits end. Purchased and claimed gift credits stay on record, and the person can contact support about them. Gifts it sent stay claimable until their date, because the recipient was promised that date. An unclaimed one then returns to the closed organization's record. Each amount is shown before confirming. Runway publishes nothing on this, so a lawyer should confirm it.
- After a denied appeal, remaining credits can't be used, except where the law requires otherwise. This may cover claimed gifts and some locations. Never say the credits expired or were forfeited. Assumption for a lawyer to confirm.
- Extra rules for a model are accepted once per organization, only where a model has them.
- Permission to use a real person's face or voice is confirmed on every upload.
- An ID or age check by location is off by default, and appears only when a rule requires it. We keep the result, never the document.

The legal thread's file has the reasoning and sources.

## Repeated refusals

One ladder applies in the console, emails and API errors: **notice, warning, model restricted, organization suspended**. The first three are Proposed.

Steps apply to the organization, not to a key or project. The organization accepted the terms, and anyone blocked by key could simply create another. The key and tag that caused the refusals are always named, so the team can disable that key and stop the problem. A serious case can go straight to suspension.

**What a refusal costs (unconfirmed).** Runway's pages conflict. The [task failures page](https://docs.dev.runwayml.com/errors/task-failures/) says credits are not refunded for refused inputs, "unlike other failures". The [moderation page](https://docs.dev.runwayml.com/api-details/moderation/) says moderated generations cost the same as successful ones. Example screens follow the task failures page, which is specific to each failure code: a refused input keeps its full charge, and a refused output shows its credits returned. Screens state what happened to that request, never a general refund rule.

## Model retirement

One event has to appear in six places with the same date and the same replacement: the model page, changelog, release post, playground, console alert and email. INT-2 covers it. The email goes only to organizations that called the model in the last 90 days, and lists the projects and keys that still use it.

## How we would measure it

| Bet | Measure | Watch for |
| --- | --- | --- |
| One path | Time from first docs visit to first successful API call | Accounts that run the playground but never create a key |
| No surprises | Share of blocked requests where the team had been warned first | Alerts dismissed without action |
| Grows without a rebuild | Teams with separate keys for each environment | Support requests about access |

Targets need Runway's own baseline, which we don't have.

## Release order

This uses the releases in the delivery plan.

| Release | Product scope |
| --- | --- |
| R0 | This plan, the information architecture and the flow map |
| R1 First call | One path from docs page to working code, including adding credits, terms, one key, the trial allowance, an empty balance and the details of a failed request |
| R2 Production | Environments, expiry, rotation, caps, performance, limits, billing failure, policy warnings, webhooks, model retirement |
| R3 Teams and growth | Roles, project comparison, offboarding, sharing, imports, gifts, languages |
| R4 Enterprise | Contract setup, single sign-on, key rules, audit log, renewal |

If time runs short, R1 and R2 tell the complete story. Gifts are the first thing to cut, then Enterprise setup beyond one overview screen.

## Assumptions

| Assumption | If wrong |
| --- | --- |
| The signed-in portal matches its public docs. We have not inspected it | Some Proposed items may already exist |
| An organization layer above projects is acceptable | Keep environments, and drop project comparison |
| Launch languages are English, Japanese, Korean, French and Brazilian Portuguese. The content thread opened all four translated versions of Runway's marketing site. The app, Help Center and docs are in English only | Another language is added to the same setup |
| Webhooks are not offered today. We found none in the public docs | INT-1 becomes an improvement instead of new work |

## Sources

Read on 29 December 2026, in some cases as copies stored earlier that week.

- Role: [Mind the Product listing](https://www.mindtheproduct.com/jobs/listing/sr-staff-product-designer-developer-platform-54fd86c41885dc20/), [Jobs by Culture listing](https://jobsbyculture.com/jobs/runway/sr-staff-product-designer-developer-platform)
- Structure: [docs home](https://docs.dev.runwayml.com/), [changelog](https://docs.dev.runwayml.com/changelog/), [models](https://docs.dev.runwayml.com/guides/models/)
- Keys, roles and limits: [setup](https://docs.dev.runwayml.com/guides/setup/), [projects and roles](https://docs.dev.runwayml.com/usage/organizations-and-roles/), [tiers](https://docs.dev.runwayml.com/usage/tiers/), [request tags](https://docs.dev.runwayml.com/usage/request-tags/)
- Money and policy: [pricing](https://docs.dev.runwayml.com/guides/pricing.md), [autobilling](https://docs.dev.runwayml.com/usage/autobilling/), [moderation](https://docs.dev.runwayml.com/api-details/moderation/), [task failures](https://docs.dev.runwayml.com/errors/task-failures.md), [API FAQ](https://help.runwayml.com/hc/en-us/articles/21668552945171-Runway-API-FAQs)
- Enterprise and language: [Runway Dev launch](https://runway.com/news/introducing-runway-dev), [workspace reporting](https://docs.dev.runwayml.com/usage/workspace-reporting/), [translating Runway](https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language)
