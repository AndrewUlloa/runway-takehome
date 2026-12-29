# Flow map

Owner: product. Flow IDs are stable, so design files, emails, tests and releases can refer to them.

**Live** is described in Runway's public docs. **Partial** means part of it is. **Proposed** is our design. Releases match the delivery plan.

A flow is covered when it has a start, an end, every state in its "Also design" column, its email where listed, and phone, tablet and desktop layouts. Loading, error, no-permission and offline states apply to every flow, so they are not repeated.

## Account

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| ACC-1 | Sign up | Sign up → verify email → accept terms → name project → return to where they started | Email already used, link expired, unsupported region, terms declined | Verify, welcome | Partial | R1 |
| ACC-2 | Sign back in | Sign in → last project | Forgotten password, session expired mid-task, new device | Reset, new sign-in | Partial | R1 |
| ACC-3 | Accept an invitation | Email → sign in or sign up → see role and projects → join | Wrong account, expired, revoked, already a member | Invitation, joined | Live | R3 |
| ACC-4 | Accept changed terms | Notice before the date → review changes → accept | Notice period, date passed, person without authority | Terms changing, reminder | Proposed | R2 |
| ACC-5 | Become a team | Invite first person → role → Team view appears | Invitation not accepted yet, features that unlock, back to one person | Team created | Partial | R3 |
| ACC-6 | Leave or close | Leave, transfer ownership, or close → consequences → confirm | Last admin, balance left, active keys, transfer declined | Transfer request, closure confirmed | Partial | R3 |
| ACC-7 | Choose notifications | Account → pick topics and channels → save | Required billing, key and policy notices that cannot be turned off, address bouncing | Address change confirmed | Proposed | R2 |

## Docs and releases

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| DOC-1 | Read to first result | Page → run in playground or copy code → create key → task succeeds → next step | Signed out, no credits, task failed, wrong key | None | Partial | R1 |
| DOC-2 | Use docs with AI | Copy page, view Markdown, or connect a tool | Copied, copy failed, tool not installed | None | Live | R1 |
| DOC-3 | Choose a model | Catalog → filter → compare → model page | No match, retiring model, restricted model | None | Partial | R1 |
| DOC-4 | Act on a release | Post → docs, preset or migration steps | Superseded post, subscribed, unsubscribed | Release digest, opt-in | Partial | R1 |
| DOC-5 | Change language | Pick language → same page, translated | Page not translated yet, translation out of date, code stays in English | None | Proposed | R3 |
| DOC-6 | Search the docs | Open search → type → results by page type → page | No result, error code pasted, model name misspelled | None | Partial | R1 |

## Playground

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| PLY-1 | First try | Open signed out → edit preset → Run → sign up → same prompt restored → result | Trial already used, sign-up abandoned | None | Partial | R1 |
| PLY-2 | Accept terms and rules | Run → platform terms → model rules if any → ID or age check if required → run | Declined, changed version, only an admin can accept, check failed or expired, face or voice permission on each upload | Check result | Proposed | R1 |
| PLY-3 | Run a task | See cost → run → queued → running → result → save | Queued, cancelled, moderated, failed and refunded, failed and not refunded, result link expired | None | Live | R1 |
| PLY-4 | Turn a run into code | Result → language → choose project and environment → create or pick key → copy | No permission to create keys, no SDK for the language | None | Partial | R1 |
| PLY-5 | Free allowance ends | Remaining shown → used up → add credits → run continues | Not enough for this run, member who cannot buy, resets soon | None | Proposed | R1 |
| PLY-6 | Import a creation | Choose from Runway → new or existing project → opens as an input | Accounts not connected, rights not confirmed, Enterprise no-training warning, imports turned off by an admin, model not on the API, file expired | None | Proposed | R3 |
| PLY-7 | Share | Share → choose what is visible → public page → viewer opens it or remixes it → stop sharing | Sharing turned off, reported, taken down, creator's account closed | None. Reports are PLY-9 | Proposed | R3 |
| PLY-8 | Gift | Amount → send → claim → sign up → reward pending → released | Unclaimed after 30 days and returned, own gift, existing customer, refund after gifting, claimed gift never expires | Gift sent, received, expiring, reward released | Proposed | R3 |
| PLY-9 | Report a shared creation | Report → reason → received → reviewed → kept or removed | Reporter signed out, urgent case hidden before review, creator appeals | Report received, decision to both sides | Proposed | R3 |
| PLY-10 | Compare models | Prompt → pick models → see total cost → run → play results in sync → keep one | One model fails, models with different inputs, not enough credits for all | None | Proposed | R2 |

## Projects and environments

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| PRJ-1 | Create and switch projects | Switcher → new project → name → its own empty home | Name taken, no permission, long project list | None | Partial | R1 |
| PRJ-2 | Cap or archive a project | Settings → monthly cap, or archive → affected keys → confirm | Cap below current spend, live keys still in use, restore | 80%, cap reached, archived | Proposed | R2 |
| PRJ-3 | Manage environments | Settings → add, rename or remove → keys follow their environment | Production cannot be removed, environment still has keys | None | Proposed | R2 |

Keys carry an environment from R1, using the three defaults. Managing environments waits for R2.

## Keys

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| KEY-1 | Create | Name → environment → expiry → create → copy once → test call | Closed before copying, no permission, key limit reached | Production key created, to admins | Live | R1 |
| KEY-2 | Change expiry | Key → set 30, 60 or 90 days, a date, or none | Rule set by the organization, date in the past | None | Proposed | R2 |
| KEY-3 | Rotate | Rotate → new key → both work for a set time → old key's traffic reaches zero → disable | Old key still in use, overlap ending | Overlap ending | Proposed | R2 |
| KEY-4 | Disable | Disable → recent use and consequence → confirm → requests return `401` | Leaked key found, cannot be undone | Disabled, leaked key | Live | R1 |
| KEY-5 | Expire | 14 days, 3 days and 1 day before → expired → rotate | Unused key, expired but still called | Each notice, to creator and admins | Proposed | R2 |
| KEY-6 | Review a leaver's keys | Remove member → see keys they created → keep, reassign, rotate or disable | No other admin, production key in use | Keys need review, to admins | Partial | R3 |
| KEY-7 | Cap a key's spend | Key → monthly cap → warned at 80% → stops at 100% | Cap raised, task already running at the cap | 80%, 100% | Proposed | R2 |

## Usage and limits

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| USE-1 | See cost | Usage → filter by key, model, tag or environment → export | No data yet, hourly delay, refunds, disabled key | None | Live | R1 |
| USE-2 | Explain slowness | Performance → key → queue time or generation time → cause → fix | Too little data, provider incident, live view paused | Alert, opt-in | Proposed | R2 |
| USE-3 | Investigate a request | Request → input, status, failure code, key, cost → docs for that code | Details no longer kept, sensitive input hidden | None | Partial | R2 |
| USE-4 | Compare projects | Organization overview → what changed → project | One project, projects this person cannot see | Weekly summary, opt-in | Proposed | R3 |
| USE-5 | Export | Range → format → download, or use the API | Too large, preparing, no rows | Export ready | Live | R3 |
| LIM-1 | Daily or spend limit | 80% notice → reached → when it frees up → options | Rolling window, one model limited and others fine, project cap versus tier cap | 80%, reached | Partial | R2 |
| LIM-2 | Concurrency | Tasks queue → queue shown → wait, spread or upgrade | Long queue, heavy system load | None | Live | R2 |
| LIM-3 | Raise limits | Progress to next tier → buy → applied at once, or request an exception | Request pending, approved, declined | Tier raised, decision | Live | R2 |

## Billing

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| BIL-1 | Add credits | Amount from $10 → tax → pay → balance updates | Card declined, bank check, monthly cap leaves less room | Receipt | Live | R1 |
| BIL-2 | Set autobilling | Card → recharge below → recharge amount → on | Amount reduced by monthly cap, changed, turned off | Turned on, receipt | Live | R2 |
| BIL-3 | Payment fails | First failure → retry after 24 hours → retry after 24 more → stopped → fix card → restart | Expired card, insufficient funds, under $10 of monthly cap left | Each failure, stopped, restored | Live | R2 |
| BIL-4 | Balance runs out | Estimated days left → low → empty → calls fail → add credits → recovered | Tasks already running, autobilling on, Developer who must ask billing | Low, empty | Partial | R1 |
| BIL-5 | Receipts and refunds | Billing history → receipt, or question a charge | Refund for failed task shown as its own line, tax details | Refund issued | Partial | R2 |

## Policy

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| POL-1 | A request is refused | Reason → rule for that model → edit or stop | Charged or refunded, input or output, likely mistake | None for one refusal | Live | R1 |
| POL-2 | Repeated refusals | Notice → warning → model restricted → suspended | Which keys and end users caused it, serious case that skips steps, restriction lifted | Each step, to owner and admins | Partial | R2 |
| POL-3 | Appeal | Decision → explain → received → upheld or reversed | More information needed, already appealed | Received, decision | Live | R2 |

Runway's docs say accounts with too many moderated requests are suspended. They describe no steps before that and no number. The three earlier steps are Proposed, and thresholds are deliberately not shown, because publishing them invites people to stay just under.

## Enterprise and integration

| ID | Flow | Path | Also design | Email | Status | Release |
| --- | --- | --- | --- | --- | --- | --- |
| ENT-1 | Get set up | Contact → contract → setup checklist → first production key | Pilot, moving an existing project, invoice contact | Contract active | Partial | R4 |
| ENT-2 | Control access | Single sign-on → test → require → key rules → audit log | Locked-out admin, people outside the domain, keys that break a new rule | Rule starts soon | Partial | R4 |
| ENT-3 | Track the contract | Commitment used → forecast → notice → renew | Over commitment, unused commitment, expired | 75%, 90%, renewal | Proposed | R4 |
| INT-1 | Add a webhook | URL → events → signing secret → test → live → delivery log | Failing endpoint, retry, paused after repeated failures, secret rotated | Endpoint paused | Proposed | R2 |
| INT-2 | Something is retired | Notice → affected projects and keys → replacement → test → date passes | Still in use at the deadline, no direct replacement | Notice, 30 days, 7 days, retired | Partial | R2 |
| INT-3 | The API has an outage | Requests fail or slow → banner says it is Runway, not you → status page → resolved | One model or provider affected, console itself affected, tasks stuck | Incident updates, opt-in | Partial | R2 |

## Gaps

Gaps in Runway's public docs, plus places where two parts of the brief conflict. The design has to resolve each one.

| # | Gap | Resolution | Flows |
| --- | --- | --- | --- |
| 1 | The autobilling and error pages we read don't say what a call returns when credits run out | Give it a distinct error, a docs page and a console alert. Until confirmed, mark the response as an assumption | BIL-4 |
| 2 | `429` covers both too many requests and a reached limit, but the fixes differ | The console and docs name which limit was reached and when it frees up | LIM-1 |
| 3 | The docs mention suspension but no warning | Add the steps in POL-2 | POL-2 |
| 4 | Refused requests can be charged, and Runway's own pages differ on when a refusal is refunded | Confirm one rule. State it before the first run, and show charged or refunded on every refusal | PLY-3, POL-1 |
| 5 | Removing a person leaves their keys working | Review keys as part of removal | KEY-6 |
| 6 | A billing admin can raise their own role, and invitations default to Admin | Change both. See the permission matrix | ACC-3 |
| 7 | A disabled key stops at once, with no documented rotation | Allow an overlap where both keys work | KEY-3 |
| 8 | Result links expire within 24 to 48 hours, so a shared page would break | Save a copy when someone shares, and say so | PLY-7 |
| 9 | Usage updates hourly, but a live performance chart implies live cost | Label each chart with its own freshness. Never show cost as live | USE-1, USE-2 |
| 10 | Expiring keys can cause outages | No expiry by default for individuals, clear notices, and expiry required only by an Enterprise rule | KEY-2, KEY-5 |
| 11 | Developers cannot buy credits but are the ones who see calls fail | A request button that notifies billing admins | BIL-4, PLY-5 |
| 12 | Free allowance, trial, gifts and purchased credits make four balances | Show one balance with a breakdown, spent in a fixed order: allowance, trial, gift, purchased | PLY-5, PLY-8 |
| 13 | End users can trigger refusals that suspend the whole account | Show which key and tag caused them, and recommend checking input first | POL-2 |
| 14 | Many models come from other companies, each with possible extra rules | Accept rules per model, only where they exist | PLY-2 |
| 15 | Emails about billing and policy must arrive even if someone unsubscribes | Separate required notices from optional ones | All |

## Emails

About 70 messages follow from these flows. They share seven templates: verify, invite, receipt, notice, warning, action required and digest. Each states what happened, what it affects, when, and one action. Billing notices go to Owner, Admin and Billing admin. Key notices go to the key's creator and admins. Policy notices go to Owner and Admin.
