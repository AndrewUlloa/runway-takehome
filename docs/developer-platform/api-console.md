# API console: keys, usage, limits, billing and access

This is the flow and state spec for the signed-in developer console. The screens are in the Paper file [Runway Dev · Console](https://app.paper.design/file/01MB1TBQP0NWNKWXYXWB1VCHVY). Flow IDs match the shared flow map, and the rules here follow the product plan and legal requirements. Runway behavior is cited to its public docs, read on December 29, 2026. Anything marked **Proposed** is a design decision for this project and does not describe a shipped Runway feature.

The signed-in portal was not inspected for this document. Compare it with these flows before treating a gap as confirmed.

## What exists and what this adds

| Area | Runway today | Proposed here |
| --- | --- | --- |
| Organization | Not in the public docs. A project holds members, credits, tier and limits | Holds balance, tier, limits and members. Hidden until someone invites a teammate or adds a second project |
| Project | Owns keys, credits, tier and limits | Owns environments and keys. Can have a monthly cap |
| Environment | The docs suggest separate keys for staging and production | A required environment on every key: Development, Staging or Production |
| Key | Named, shown once, can be disabled | Expiry, time remaining, rotation with overlap, model permissions, spend cap |
| Last used | A column covering the past 30 days | The same signal, plus the model, status and a "never used" state |
| Usage | Credits by key, model and tag, with CSV export | The same filters plus environment and member who created the key, with saved comparison to the previous period |
| Performance | No public per-key view found | Queue wait, generation time and success rate per key and per project |
| Limits | Concurrency and daily generations per model per project, monthly spend cap by tier | One page showing headroom, project and key caps, and when warnings are sent |
| Roles | Admin, Billing admin, Developer | The same three, plus a transferable Owner and a read-only Viewer. Any team can limit a person to chosen projects |

Sources: [setup](https://docs.dev.runwayml.com/guides/setup/), [roles](https://docs.dev.runwayml.com/usage/organizations-and-roles), [tiers](https://docs.dev.runwayml.com/usage/tiers/), [autobilling](https://docs.dev.runwayml.com/usage/autobilling/), [request tags](https://docs.dev.runwayml.com/usage/request-tags), [changelog](https://docs.dev.runwayml.com/changelog).

### What to take from Groq, and what to change

Groq's key table is a good baseline because it answers the first questions in one row: name, masked secret, created, last used, and usage over 24 hours. Its project selector also filters keys, logs and usage together. Keep both ideas.

Groq has no expiry column on its [public key page](https://console.groq.com/keys), recommends a separate project for each environment, and offers an organization-wide [spend limit](https://console.groq.com/docs/spend-limits) with 10 to 15 minutes of tracking delay. This design puts environments inside a project, so production and staging can share billing and members while keys stay separate.

Groq measures tokens. Runway sells asynchronous generations, so tokens per second does not carry over. Performance here means how long a task waited, how long it took to generate, and whether it succeeded.

## Navigation

The product thread's information architecture owns the structure. The header holds the project switcher, environment filter, credit balance and one alert slot. The sidebar groups pages by scope.

| Page | Main question it answers |
| --- | --- |
| Home | Is my integration healthy, and does anything need me? |
| Overview | How do my projects compare? Team and Enterprise only |
| API keys | Which credentials exist, where are they used, and when do they end? |
| API keys / key detail | What is this one key doing? |
| Usage | Where are the credits going? |
| Performance | Is it slow or failing, and where? |
| Requests | What happened to this request? |
| Limits | How much room is left, and what happens when it runs out? |
| Billing | How do I pay, and is anything failing? |
| Members | Who can do what? |
| Policy | Which terms apply, and is there a warning or appeal open? |
| Security | Which key rules apply, and who changed what? Enterprise only |

Environment is a filter in the header on Home, API keys, Usage, Performance and Requests. It defaults to Production once a production key has traffic, and to All before that. The filter is stored in the URL so a view can be shared.

## Customers and views

The brief asks for consumer, pro and enterprise, and for individual and team plans. Those map to three console views. The product thread may rename them.

| View | Who | Home leads with | Usage grouped by default by | Added or removed |
| --- | --- | --- | --- | --- |
| Individual | Consumer or solo developer | Credits left and the last request | Model | No Members prompt, no creator column. A quiet "Invite" lives in Settings |
| Team | Pro, 2 or more members | Items needing attention, then spend by key | Key | Creator on each key, member filter, role-aware controls |
| Enterprise | Contract customer | Commitment used, then project health | Project | Invoices, committed spend, custom limits, SSO, audit log, key policy, project-scoped roles |

An individual becomes a team by inviting someone. Keys, history and balance do not move, because the organization was there all along.

## Roles and permissions

Admin, Billing admin and Developer match the documented roles. Owner transfer, Viewer and project-level access are **Proposed**.

| Action | Owner | Admin | Billing admin | Developer | Viewer |
| --- | :-: | :-: | :-: | :-: | :-: |
| See masked keys, usage and performance | Yes | Yes | Yes | Yes | Yes |
| Create, rotate or disable development and staging keys | Yes | Yes | No | Yes | No |
| Create, rotate or disable production keys | Yes | Yes | No | Yes, unless restricted | No |
| Disable any key in an emergency | Yes | Yes | No | Yes | No |
| Manage webhooks | Yes | Yes | No | Yes | No |
| Set project and key spend caps | Yes | Yes | Yes | No | No |
| Buy credits, set autobilling, see invoices | Yes | Yes | Yes | No | No |
| Create or archive projects | Yes | Yes | No | No | No |
| Invite, remove or change roles | Yes | Yes | No | No | No |
| Accept organization terms, submit an appeal | Yes | Yes | No | No | No |
| Security settings and audit log (Enterprise) | Yes | Yes | No | No | No |
| Transfer ownership or close the organization | Yes | No | No | No | No |

Billing admins can no longer change roles, because [today](https://docs.dev.runwayml.com/usage/organizations-and-roles) that lets a finance contact make themselves an admin. Invitations default to Developer.

A control the person cannot use stays visible and disabled, with a line naming who can do it. On touch, that line is printed under the control, because there is no hover. From the third release, the line gains a request that reaches someone who can act (ACC-8).

Removing a member does not disable the keys they created. The removal dialog lists those keys and offers to keep, rotate or disable each one (KEY-6).

## Key model

| Field | Rule |
| --- | --- |
| Name | Required, 1 to 64 characters, unique within the environment |
| Environment | Required. Cannot change after creation; create a new key instead |
| Secret | Runway's documented form is `key_` and 128 hex characters. Shown once. After that, only the last four characters |
| Expiry | Never, 30, 60 or 90 days, or a chosen date. Default is Never. An Enterprise rule can require an expiry |
| Permissions | All models, or a chosen list. Read-only is a separate option for usage reporting |
| Spend cap | Optional, in credits per calendar month. Shows the dollar value beside it |
| Created by | Member and date. Hidden on Individual |
| Last used | Relative time, with the exact time and model in the detail view |

### Status

One status shows at a time, in this order of priority. Every status has a text label and an icon, so color is never the only signal.

| Status | Condition | What the API returns |
| --- | --- | --- |
| Suspended | The organization is suspended | 401 (documented) |
| Disabled | Turned off by a member. Final | 401 (documented) |
| Expired | Expiry has passed | 401, `key_expired` |
| Cap reached | The monthly spend cap is used | 402, `key_cap_reached` |
| Expiring | 14 days or less remain | Works normally |
| Rotating | A replacement exists and the overlap is running | Both keys work |
| Unused | No request in 30 days | Works normally |
| Active | None of the above | Works normally |

Named error codes and every use of 402 in this document are **Proposed**. A 402 separates "pay or raise a cap" from the 429 that SDKs retry.

### Time remaining

- More than 14 days: "Expires Mar 29" in regular text.
- 14 days to 48 hours: "9 days left", in the warning color with the status Expiring.
- Under 48 hours: "31 hours left".
- Past: "Expired 2 days ago". The action becomes Create replacement.

Dates use the viewer's time zone. The detail view also prints UTC.

## Flows

### KEY-1. Create a key

1. API keys, empty state. One action, Create API key.
2. If nobody has accepted the current terms, the terms dialog opens once. The box starts unticked, and closing the dialog counts as declining.
3. Form: name, environment, expiry. All three are visible, with Never selected for expiry.
4. The key appears once with Copy, a ready-to-paste `RUNWAYML_API_SECRET` line, and a warning to keep it on a server.
5. Check that it works calls [`GET /v1/organization`](https://docs.dev.runwayml.com/api/), which creates nothing and uses no credits.
6. If the balance is empty, the next step is Add credits (BIL-1). After paying, a test image costs 1 credit.

Branches: name missing, key limit reached, no permission, and closing before the key is copied, which asks once.

### KEY-2 and KEY-5. Change expiry, and expire

Expiry can change at any time before the key ends. Notices go out 14 days, 3 days and 1 day before. If an expired key is still being called, the page says how many requests failed and offers Rotate.

### KEY-3. Rotate a key

1. Choose how long the old key keeps working: 1 hour, 24 hours, 3 days or 7 days. Default is 24 hours.
2. The new secret is shown once. It keeps the environment, expiry rule and cap.
3. A tracking view compares requests on the old and new keys, and names the SDK still sending the old one.
4. The main action extends the overlap by 24 hours while the old key is in use. Disable old key now is the secondary action.

### KEY-4. Disable a key

The dialog shows when the key was last used, the credits it used in 24 hours and any running tasks. Running tasks finish. Disabling is final. Rotate instead sits beside it, and focus starts on Cancel. When a key is found in a public repository, a banner opens the same choice.

### USE-2 and USE-3. Investigate a slow or failing key

1. Performance separates queue time from generation time for one key and one model.
2. The page says which one changed and what to do. A Runway incident is named as Runway's.
3. Failures open Requests, filtered to that key and period.
4. A request shows its status, failure code, model, timing, tags and actual charge. The prompt is hidden until someone chooses to show it.

### LIM-1 to LIM-3. Approach and reach a limit

There are five separate limits. Each needs its own message because each has a different fix. Runway applies the first three per project today. They move to the organization here, so that adding projects does not multiply them.

| Limit | Scope | When reached | Fix offered |
| --- | --- | --- | --- |
| Concurrency | Model and organization | Tasks wait as `THROTTLED`. Nothing fails | View queue, reach the next tier |
| Daily generations | Model and organization, rolling 24 hours | 429 | Shows when capacity returns, reach the next tier |
| Monthly spend cap | Organization tier | Purchases are blocked | Reach the next tier, request an exception |
| Project cap | **Proposed.** Set by the customer | 402, `project_cap_reached` | Raise the cap |
| Key cap | **Proposed.** Set by the customer | 402, `key_cap_reached` | Raise the cap |

Tasks already running always finish. Limits and caps warn at 80% and 100%. An Enterprise commitment warns at 75%, 90% and 100%, and going over it does not stop calls.

Reaching concurrency is normal for a batch workload, so it uses neutral styling and "12 waiting". It is not an error.

| Tier | Concurrency | Generations per day | Monthly spend cap | Reached by buying |
| --- | --- | --- | --- | --- |
| 1 | 1 to 2 | 50 to 200 | $100 | Start |
| 2 | 3 | 500 to 1,000 | $500 | $50 |
| 3 | 5 | 1,000 to 2,000 | $2,000 | $100 |
| 4 | 10 | 5,000 to 10,000 | $20,000 | $1,000 |
| 5 | 20 | 25,000 to 30,000 | $100,000 | $5,000 |

### BIL-3 and BIL-4. Payment fails, and credits run out

API credits are prepaid. A failed card does not stop the API, but running out of credits does. The banner therefore leads with the time left at the current pace.

| Moment | Console | API |
| --- | --- | --- |
| First failed charge | Warning banner: "Autobilling couldn't charge Visa 4242. About 6 days of credits left at your usual rate." | Works |
| Second attempt, 24 hours later | Same banner with an updated estimate and the time of the final attempt | Works |
| Third failure, 24 hours after that | "Autobilling is off." Stays until a manual retry succeeds | Works while credits remain |
| Balance low: 7 days left, then 1 day left at the recent rate | The banner shows the days left. It becomes critical on the last day | Works |
| Balance at zero | "Generations are paused." Add credits is the only primary action | New tasks return 402 (**Proposed**). The public docs do not state the status code |
| Payment succeeds | "Autobilling is back on. Generations resumed." Dismissible | Works |

The three attempts 24 hours apart, and the manual retry that turns autobilling back on, are [documented](https://docs.dev.runwayml.com/usage/autobilling/). Another documented failure is separate from the card: if less than $10 remains under the tier's monthly cap, autobilling fails. That message must name the cap and must not ask for a new card.

A Developer or Viewer sees the same banner with the names of people who can fix it. Enterprise customers on invoices see "Invoice INV-2041 is 12 days overdue" with their account contact.

### POL-1 to POL-3. Policy

Runway says it will suspend an account that makes too many moderated requests, that moderated generations [cost the same as successful ones](https://docs.dev.runwayml.com/api-details/moderation), and that a suspension can be appealed. The steps before suspension are **Proposed**.

1. **Blocked request.** The request shows its `SAFETY` code, the actual charge and what to change. It says retrying won't help. There is no banner.
2. **Notice, then warning.** The organization sees which key and tag the requests came from, with the option to disable that key. The key is evidence and is not what gets punished.
3. **Model restricted.** The organization loses one model. Every other model keeps working.
4. **Organization suspended.** API calls return 401. Usage, invoices, key disabling and the appeal stay available.
5. **Appeal.** The form says what a denial means before anything is sent. The result reads "Your account is restored" or "The suspension stays in place".

The console never shows a count or threshold, a promised response time, or a blocked prompt. The most serious categories go straight to suspension with a short, neutral notice.

### Work from the playground

A playground creation can start a new project or join an existing one. The console records its source as Playground. Free playground credits never appear in the project balance and cannot be spent by an API key. The playground thread owns the daily allowance.

## Metrics

| Metric | Definition |
| --- | --- |
| Requests | Tasks accepted by the API |
| Credits | Charged minus refunded, with the dollar value at $0.01 per credit |
| Queue wait | Time from accepted to running, including `THROTTLED`. Shown as p50 and p95 |
| Generation time | Time from running to finished, for successful tasks. Shown as p50 and p95 per model |
| Success rate | Succeeded divided by finished. Canceled tasks and policy blocks are excluded and counted separately |
| Running now | Tasks in progress against the concurrency limit |

Generation time is never averaged across models. A turbo image and a ten-second 4K video are not comparable, so All models shows a table of models.

A percentile needs at least 20 finished tasks. Below that, the console shows the individual results and says why.

### Live charts

I read "lifeline" in the brief as [Liveline](https://www.npmjs.com/package/liveline), an MIT-licensed React chart drawn on canvas. Use it where the data is actually live: running tasks on Home, and queue wait on key detail. Use static charts for daily and monthly totals.

I checked version 0.0.7:

- `referenceLine` can draw the concurrency limit. `loading`, `paused` and `emptyText` cover three required states.
- The built package checks `prefers-reduced-motion`. It contains no `aria` attributes, so the page must supply an accessible name, a text summary and a table view.
- `degen` and `momentum` stay off. Green and red arrows mean gain and loss, and a rising queue is not a gain.
- It is a React component. In an Astro site it needs a client island.
- The version is early. Pin it and wrap it in one local component.

Every live chart has a Pause control and says when it last updated. If the connection drops, the last value stays, dimmed, with "Live updates paused. Last update 14:02".

## State matrix

Every page needs a design for each marked state. "Inherit" means the page keeps working under a global banner.

| State | Home | Keys | Key detail | Usage | Performance | Limits | Billing | Members |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Loading | Skeleton | Skeleton | Skeleton | Skeleton | Live loading | Skeleton | Skeleton | Skeleton |
| Empty, new project | Setup steps | Create first key | Not used yet | Sample request | Needs 20 tasks | Tier 1 values | Add credits | Just you |
| Empty, filtered | Reset filters | Reset filters | n/a | Reset filters | Reset filters | n/a | n/a | n/a |
| Load error | Per panel | Page retry | Page retry | Per panel | Per panel | Page retry | Page retry | Page retry |
| Stale data | Timestamp | n/a | Timestamp | Timestamp | Timestamp | Timestamp | n/a | n/a |
| Key expiring | Attention item | Row | Banner | n/a | n/a | n/a | n/a | n/a |
| Key expired | Attention item | Row | Banner | n/a | n/a | n/a | n/a | n/a |
| Limit near | Attention item | Row, if key cap | Banner, if key cap | Marker | n/a | Meter | n/a | n/a |
| Limit exceeded | Banner | Row, if key cap | Banner | Marker | Queue shown | Meter and fix | Inherit | n/a |
| Payment failed | Banner | Inherit | Inherit | Inherit | Inherit | Inherit | Full state | Inherit |
| Out of credits | Banner | Inherit | Inherit | Inherit | Inherit | Inherit | Full state | Inherit |
| Policy warning | Banner | Inherit | Inherit | n/a | n/a | n/a | n/a | n/a |
| Suspended | Full state | Read-only | Read-only | Export only | Read-only | Read-only | History only | Read-only |
| No permission | n/a | Create disabled | Actions disabled | n/a | n/a | Edit disabled | View only | View only |

Only one global banner shows at a time, in this order: suspended, outage, balance empty, payment failed or invoice overdue, model restricted, limit or cap reached, webhook paused, key expiring, model retiring, terms changing, balance low. It says how many other alerts exist and opens the list on Home.

## Responsive behavior

| | Mobile, 390 | Tablet, 768 | Desktop, 1440 |
| --- | --- | --- | --- |
| Navigation | Top bar with a drawer | 48 px icon rail that expands | 240 px sidebar |
| Key list | Rows with name, environment, status and time left. Tap for detail | Table without Creator and Created | Full table |
| Row actions | In detail, and in a sheet | Menu, always visible | Menu, always visible |
| Create key | Bottom sheet | Dialog | Dialog |
| Charts | One at a time, tap to read a value | One column | Chart beside breakdown |
| Tables | Two-line rows, no sideways scrolling | Priority columns | All columns |

The shell measurements come from the repository's [visual reference](../runway-reference.md). No action or value depends on hover at any size. Controls are 40 px high on touch, with a 44 px hit area. Status changes are announced politely; a suspension or a stop in service is announced assertively. Reduced motion removes the live chart's scrolling and skeleton shimmer.

Usage and cost update hourly, and every total prints the time of its last update. Only queue, running tasks and generation time are live. Cost is never shown as live.

## Matching emails

The email thread owns the copy and design. Each message opens the state named here. "Creator" is the person who created the key.

| Trigger | Recipient | Opens |
| --- | --- | --- |
| Key expires in 14 days, 3 days, 1 day, or has expired | Creator, owner and admins | API keys, Rotate |
| Old key stops in 1 day | Creator, owner and admins | Rotation tracking |
| Key disabled, or found in public | Creator, owner and admins | API keys |
| Key cap at 80% and 100% | Creator, owner and admins | Key cap |
| Daily limit, spend cap or project cap at 80% and 100% | Owner, admins and billing admins | Limits |
| Charge failed: first, second, stopped. Then restored | Owner, admins and billing admins | Billing |
| Balance at 7 days, 1 day and empty | Owner, admins and billing admins. Developers can opt in | Billing |
| Policy notice, warning, model restricted, suspended | Owner and admins | Policy |
| Appeal received and decided | Owner and admins | Appeal status |
| Webhook paused | Creator of the webhook, owner and admins | Webhooks |
| Member removed with active keys | Owner and admins | Key review |

## Screens for each flow

Every screen is planned at 1440, 768 and 390 px in dark and light. The state of each flow on December 29, 2026:

- **Laid out:** dark artboards exist at all three sizes. None has passed review yet.
- **Drawn:** the screen and its states exist as a component, but are not laid out yet.
- **To draw:** not started.

| Flow | Screens and states | Release | State |
| --- | --- | --- | --- |
| ACC-1 Sign up | Sign up, email already used, verify, code expired, confirmed on another device, first project, region not supported | R1 | Laid out |
| ACC-2 Sign in | Sign in, wrong password, reset, link sent, session ended | R1 | Laid out |
| ACC-3 Accept an invitation | Join, wrong account, expired, already a member | R3 | To draw |
| ACC-4 Accept changed terms | Notice, what changed, waiting for an admin | R2 | To draw |
| ACC-5 Become a team | First invitation, Team view appears | R3 | To draw |
| ACC-6 Leave or close | Leave, transfer, close | R3 | To draw |
| ACC-7 Choose notifications | Topics, required notices locked | R2 | To draw |
| ACC-8 Ask someone who can act | Ask, waiting, answered, inbox | R3 | To draw |
| ACC-9 Contact support | Topic, details filled in, sent, signed out | R1 | To draw |
| PRJ-1 Create and switch | Switcher, create, name taken, empty home | R1 | Drawn |
| PRJ-2 Cap or archive | Settings, cap below current spend, archive | R2 | Drawn |
| PRJ-3 Environments | List, environment still in use | R2 | Drawn |
| KEY-1 Create | Empty, terms, form, name missing, copy once, closing early, checked, key limit | R1 | Laid out |
| KEY-2 Change expiry | Change expiry | R2 | Drawn |
| KEY-3 Rotate | Choose overlap, copy once, track the switch | R2 | Drawn |
| KEY-4 Disable | Confirm, disabled, leaked | R1 | Drawn |
| KEY-5 Expire | Expiring row, expired and still called | R2 | Drawn |
| KEY-6 Review a leaver's keys | Choose for each key | R3 | Drawn |
| KEY-7 Cap a key | Cap reached, change cap | R2 | Drawn |
| USE-1 See cost | By key, one key, table, individual, empty, delayed, loading | R1 | Drawn |
| USE-2 Explain slowness | Live, paused, reduced motion, queue, incident, too little data, table | R2 | Drawn |
| USE-3 Investigate a request | List, refused, failed, queued, details gone, no match | R2 | Drawn |
| USE-4 Compare projects | Overview, one project | R3 | To draw |
| USE-5 Large export | Choose, preparing, ready, too large | R3 | To draw |
| LIM-1 Daily or spend limit | Healthy, near, reached, spend | R2 | Drawn |
| LIM-2 Concurrency | Queued | R2 | Drawn |
| LIM-3 Raise limits | Request, pending, approved, declined | R2 | Drawn |
| BIL-1 Add credits | Terms, amount, below minimum, over monthly limit, card declined, bank check, paid, waiting for an admin, admin asked | R1, with the admin states in R3 | Laid out |
| BIL-2 Autobilling | On, reduced by the monthly cap | R2 | Drawn |
| BIL-3 Payment fails | Failed, stopped, restored | R2 | Drawn |
| BIL-4 Balance runs out | 7 days, 1 day, empty | R1 | Drawn |
| BIL-5 Receipts and refunds | Question a charge, refund | R2 | Drawn |
| POL-1 A request is refused | Request detail | R1 | Drawn |
| POL-2 Repeated refusals | Notice, warning, model restricted, suspended | R2 | To draw, except the Home banner |
| POL-3 Appeal | Form, received, restored, stays in place | R2 | To draw |
| ENT-1 Get set up | Checklist | R4 | To draw |
| ENT-2 Control access | Single sign-on, key rules, audit log | R4 | To draw |
| ENT-3 Track the contract | Commitment, over commitment, notice date | R4 | Drawn |
| ENT-4 Sign in with single sign-on | Company sign-in, not assigned | R4 | To draw |
| ENT-5 Invoice overdue | Overdue with suspension date | R4 | Drawn |
| INT-1 Webhooks | Add, test, delivery log, paused | R2 | To draw |
| INT-2 Something is retired | Notice, affected keys, replacement | R2 | To draw |
| INT-3 Outage | Home banner, performance during an incident | R2 | Drawn |

## Open questions

1. **Charges on blocked requests.** Runway's [moderation page](https://docs.dev.runwayml.com/api-details/moderation) says moderated generations cost the same as successful ones. Its [task failure page](https://docs.dev.runwayml.com/errors/task-failures/) says `SAFETY.INPUT` failures are not refunded, and does not mention output failures. Until Runway confirms one rule, the console shows the actual charge and never promises a refund.
2. **Out-of-credits response.** 402 is our proposal. Runway needs to confirm the real status before the docs quote it.
3. **Tier limits by environment.** With limits shared across the organization, a staging load test could use production's daily allowance. This design warns about it and offers a cap per key. A reserved share for production would need backend support.
4. **Suspension steps.** Runway publishes no warning steps. A lawyer and Runway's trust team would need to approve the ones here.
