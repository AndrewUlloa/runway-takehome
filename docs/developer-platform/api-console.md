# API console: keys, usage, limits, billing and access

This is the flow and state spec for the signed-in developer console. It is the brief for the Paper screens and the contract with the product, playground and email work. Runway behavior is cited to its public docs, read on December 29, 2026. Anything marked **Proposed** is a design decision for this project and does not describe a shipped Runway feature.

The signed-in portal was not inspected for this document. Compare it with these flows before treating a gap as confirmed.

## What exists and what this adds

| Area | Runway today | Proposed here |
| --- | --- | --- |
| Organization | Not in the public docs. A project holds members, credits, tier and limits | Holds balance, tier, limits and members. Hidden until someone invites a teammate or adds a second project |
| Project | Owns keys, credits, tier and limits | Owns environments and keys. Can have a monthly budget |
| Environment | The docs suggest separate keys for staging and production | A required environment on every key: Development, Staging or Production |
| Key | Named, shown once, can be disabled | Expiry, time remaining, rotation with overlap, model permissions, spend cap |
| Last used | A column covering the past 30 days | The same signal, plus the model, status and a "never used" state |
| Usage | Credits by key, model and tag, with CSV export | The same filters plus environment and member who created the key, with saved comparison to the previous period |
| Performance | No public per-key view found | Queue wait, generation time and success rate per key and per project |
| Limits | Concurrency and daily generations per model per project, monthly spend cap by tier | One page showing headroom, project and key budgets, and alert thresholds |
| Roles | Admin, Billing admin, Developer | The same three, plus a read-only Viewer and enterprise project scoping |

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

Admin, Billing admin and Developer match the documented roles. The project creator is the Owner, who has Admin access and cannot be removed. **Proposed:** Viewer, and assigning a role to one project in an enterprise organization.

| Action | Admin | Developer | Billing admin | Viewer |
| --- | :-: | :-: | :-: | :-: |
| See keys (masked), usage, performance | Yes | Yes | Yes | Yes |
| Create, rotate, disable a key | Yes | Yes | No | No |
| Set a key's spend cap | Yes | Yes, up to the project budget | No | No |
| Set the project budget and alerts | Yes | No | Yes | No |
| Add credits, change payment method, autobilling | Yes | No | Yes | No |
| Invite, remove, change roles | Yes | No | Yes | No |
| Request a higher limit | Yes | Yes | Yes | No |
| Appeal a policy action | Yes | Yes | No | No |
| Set key policy, read audit log (enterprise) | Yes | No | No | No |

A control the person cannot use stays visible and disabled, with a line naming who can do it: "Only Admins and Billing admins can add credits. Ask Priya Shah." On touch, that line is printed under the control, because there is no hover.

Removing a member does not disable the keys they created. The removal dialog lists those keys and offers to rotate or disable them in the same step.

## Key model

| Field | Rule |
| --- | --- |
| Name | Required, 1 to 64 characters, unique within the environment |
| Environment | Required. Cannot change after creation; create a new key instead |
| Secret | Runway's documented form is `key_` and 128 hex characters. Shown once. After that, only the last four characters |
| Expiry | 30, 90 or 365 days, a custom date, or no expiry. Default is 90 days, or no expiry for Production with a reminder to rotate |
| Permissions | All models, or a chosen list. Read-only is a separate option for usage reporting |
| Spend cap | Optional, in credits per calendar month. Shows the dollar value beside it |
| Created by | Member and date. Hidden on Individual |
| Last used | Relative time, with the exact time and model in the detail view |

### Status

One status shows at a time, in this order of priority. Every status has a text label and an icon, so color is never the only signal.

| Status | Condition | What the API returns |
| --- | --- | --- |
| Suspended | The account or project is suspended | 401 (documented) |
| Restricted | **Proposed.** The key is limited after repeated policy blocks | 403, `key_restricted` |
| Disabled | Turned off by a member | 401 (documented) |
| Expired | Expiry has passed | 401, `key_expired` |
| Cap reached | The monthly spend cap is used | 429, `key_budget_exceeded` |
| Expiring | 14 days or less remain | Works normally |
| Rotating | A replacement exists and the overlap is running | Both keys work |
| Unused | No request in 30 days | Works normally |
| Active | None of the above | Works normally |

Named error codes in this document are proposed. The 401 and 429 statuses follow the public docs where noted.

### Time remaining

- More than 14 days: "Expires Mar 29" in regular text.
- 14 days to 48 hours: "9 days left", with a warning icon.
- Under 48 hours: "31 hours left". The row gains a Rotate action.
- Past: "Expired 2 days ago". The action becomes Create replacement.

Dates use the viewer's time zone. The detail view also prints UTC.

## Flows

### F1. Create the first key

1. API keys, empty state. One action, Create API key.
2. Form: name, environment, expiry. Permissions and spend cap sit under More options.
3. The key appears once with Copy, a ready-to-paste `RUNWAYML_API_SECRET` line, and the warning that it cannot be shown again.
4. Done stays disabled until the key is copied or the person ticks "I've saved this key".
5. The list opens with a Test this key panel. It polls for the first request and changes to a success line when one arrives.

Branches: duplicate name, custom date in the past, key creation fails (form keeps its values), role cannot create, no credits yet (key is created, and the panel offers Add credits), and leaving the reveal step early (confirm once).

### F2. Rotate a key

1. Rotate from the row or detail page.
2. Choose how long the old key keeps working: 1 hour, 24 hours or 7 days. Default is 24 hours.
3. The new secret is revealed as in F1. It inherits the environment, permissions and cap.
4. Both keys show Rotating. The old row displays its remaining time and whether it is still getting traffic.
5. When the overlap ends, the old key is disabled. If it had requests in the last hour, the console asks first, and an email goes out.

"I think this key leaked" skips the overlap and disables the old key immediately.

### F3. Disable a key

The dialog states recent traffic: "Production web made 1,204 requests in the last 24 hours. They will start failing with 401." A key with traffic in the last 24 hours requires typing its name. An unused key needs one confirmation. Disabling can be undone for 24 hours, and never after a leak report.

### F4. Investigate a slow or failing key

1. Home flags "Success rate fell to 91% on Production web".
2. The link opens key detail, filtered to the period that changed.
3. Failures are grouped by failure code. Each group says whether to retry, fix the input, or wait.
4. A row opens the request: task ID, model, timing, tags, credits and failure code. Prompts and media are not shown by default.

### F5. Approach and reach a limit

There are five separate limits. Each needs its own message because each has a different fix. Runway applies the first three per project today. They move to the organization here, so that adding projects does not multiply them.

| Limit | Scope | When reached | Fix offered |
| --- | --- | --- | --- |
| Concurrency | Model and organization | Tasks wait as `THROTTLED`. Nothing fails | View queue, reach the next tier |
| Daily generations | Model and organization, rolling 24 hours | 429 | Shows when capacity returns, reach the next tier |
| Monthly spend cap | Organization tier, 30-day window | Purchases are blocked | Reach the next tier, request an exception |
| Project budget | **Proposed.** Set by the customer | 429, `project_budget_exceeded` | Raise the budget |
| Key spend cap | **Proposed.** Set by the customer | 429, `key_budget_exceeded` | Raise the cap |

Tasks already running always finish. Budgets warn at 75% and 90%. Both can be edited.

Reaching concurrency is normal for a batch workload, so it uses neutral styling and "12 waiting". It is not an error.

| Tier | Concurrency | Generations per day | Monthly spend cap | Reached by buying |
| --- | --- | --- | --- | --- |
| 1 | 1 to 2 | 50 to 200 | $100 | Start |
| 2 | 3 | 500 to 1,000 | $500 | $50 |
| 3 | 5 | 1,000 to 2,000 | $2,000 | $100 |
| 4 | 10 | 5,000 to 10,000 | $20,000 | $1,000 |
| 5 | 20 | 25,000 to 30,000 | $100,000 | $5,000 |

### F6. Payment fails

API credits are prepaid. A failed card does not stop the API, but running out of credits does. The banner therefore leads with the time left at the current pace.

| Moment | Console | API |
| --- | --- | --- |
| First failed charge | Warning banner: "Autobilling couldn't charge Visa 4242. About 6 days of credits left." | Works |
| Second attempt, 24 hours later | Same banner with an updated estimate and the time of the final attempt | Works |
| Third failure, 24 hours after that | "Autobilling is off." Stays until a manual retry succeeds | Works while credits remain |
| Low balance, under 48 hours of credits | The banner becomes critical | Works |
| Balance at zero | "Generations are paused." Add credits is the only primary action | New tasks are rejected. The public docs read for this do not state the status code |
| Payment succeeds | "Autobilling is back on. Generations resumed." Dismissible | Works |

The three attempts 24 hours apart, and the manual retry that turns autobilling back on, are [documented](https://docs.dev.runwayml.com/usage/autobilling/). Another documented failure is separate from the card: if less than $10 remains under the tier's monthly cap, autobilling fails. That message must name the cap and must not ask for a new card.

A Developer or Viewer sees the same banner with the names of people who can fix it. Enterprise customers on invoices see "Invoice INV-2041 is 12 days overdue" with their account contact.

### F7. Policy violation

Runway says too many moderated requests can suspend an account, and that suspended accounts can [appeal](https://docs.dev.runwayml.com/usage/moderation). The steps before suspension are **Proposed**.

1. **Blocked request.** The request shows its `SAFETY` code and what to do. It is marked Do not retry. There is no banner.
2. **Pattern warning.** Blocks pass a threshold for one key. A banner names the key, model, category and count, and links to that model's terms.
3. **Key restricted.** Only the key at fault stops. Other keys in the project keep working.
4. **Project suspended.** All keys return 401. The console becomes read-only. Appeal, billing history, and usage export remain available.
5. **Appeal.** Sent, under review, then reinstated or upheld. Each has a visible state.

Copy states what was detected and does not accuse the developer, since the content may come from their end users. It suggests moderating input before calling the API, as Runway recommends. Never print the blocked prompt in a banner or email.

Severe categories skip to step 4. The legal thread needs to confirm the thresholds, categories and wording.

### F8. Bring in work from the playground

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
| Policy warning | Banner | Row | Banner | n/a | n/a | n/a | n/a | n/a |
| Suspended | Full state | Read-only | Read-only | Export only | Read-only | Read-only | History only | Read-only |
| No permission | n/a | Create disabled | Actions disabled | n/a | n/a | Edit disabled | View only | View only |

Only one global banner shows at a time, in the order the information architecture sets: suspended, payment failed, balance empty, model or key restricted, limit reached, key expiring, balance low. It prints how many other alerts exist and opens the list. The full list sits under "Needs attention" on Home. When the balance is empty because a payment failed, one banner covers both.

## Responsive behavior

| | Mobile, 390 | Tablet, 768 | Desktop, 1440 |
| --- | --- | --- | --- |
| Navigation | Top bar with a drawer | 48 px icon rail that expands | 256 px sidebar |
| Key list | Rows with name, environment, status and time left. Tap for detail | Table without Creator and Created | Full table |
| Row actions | In detail, and in a sheet | Menu, always visible | Menu, always visible |
| Create key | Full-screen sheet | Dialog | Dialog |
| Charts | One at a time, tap to read a value | One column | Chart beside breakdown |
| Tables | Two-line rows, no sideways scrolling | Priority columns | All columns |

The shell measurements come from the repository's [visual reference](../runway-reference.md). No action or value depends on hover at any size. Touch targets are at least 44 px. Status changes are announced politely; a suspension or a stop in service is announced assertively. Reduced motion removes the live chart's scrolling and skeleton shimmer.

## Matching emails

The email thread owns the copy and design. Each message should link to the state named here.

| Trigger | Recipient | Opens |
| --- | --- | --- |
| Key expires in 14 days, 3 days and 24 hours | Creator and Admins | Key detail, Rotate |
| Key expired and still receiving requests | Creator and Admins | Key detail |
| Old key still busy as its overlap ends | Creator and Admins | Key detail |
| Budget or key cap at 75%, 90% and 100% | Admins and Billing admins, plus the key's creator for a key cap | Limits |
| Charge failed: first, second, final | Admins and Billing admins | Billing |
| Under 48 hours of credits, and at zero | Admins, Billing admins and Developers | Billing |
| Policy warning, key restricted, project suspended | Admins and the key's creator | Key detail, or appeal |
| Appeal received and decided | Person who appealed and Admins | Appeal status |
| Member removed with active keys | Admins | Keys filtered to that creator |

## Screen list

| ID | Screen | Desktop | Tablet | Mobile |
| --- | --- | :-: | :-: | :-: |
| C1 | Home, team, healthy | Yes | Yes | Yes |
| C2 | Home, individual | Yes | | Yes |
| C3 | Organization overview, enterprise | Yes | | |
| C4 | API keys, populated | Yes | Yes | Yes |
| C5 | API keys, empty | Yes | Yes | Yes |
| C6 | Create key, then reveal | Yes | Yes | Yes |
| C7 | Rotate and disable | Yes | | Yes |
| C8 | Key detail with performance | Yes | Yes | Yes |
| C9 | Usage | Yes | Yes | Yes |
| C10 | Limits, near and exceeded | Yes | Yes | Yes |
| C11 | Billing, healthy, payment failed, out of credits | Yes | Yes | Yes |
| C12 | Members and roles | Yes | | Yes |
| C13 | Policy warning, key restricted, suspended | Yes | Yes | Yes |
| C14 | Loading, load error, stale, no permission | Yes | | Yes |

## Open questions

1. **Refunds on blocked requests.** Runway's [moderation page](https://docs.dev.runwayml.com/usage/moderation) says moderated generations are refunded, while its [task failure page](https://docs.dev.runwayml.com/errors/task-failures/) says `SAFETY.INPUT` failures are not. The console must show the real charge. Legal and docs should settle which is current.
2. **Out-of-credits response.** The status code needs confirming before the docs and console quote it.
3. **Tier limits by environment.** With limits shared across the organization, a staging load test could use production's daily allowance. This design warns about it and offers a cap per key. A reserved share for production would need backend support.
4. **Policy thresholds.** Legal needs to set the counts, the categories that suspend immediately, and the appeal response time.
