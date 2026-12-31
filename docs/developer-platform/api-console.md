# API console: keys, usage, limits, billing and access

This is the flow and state spec for the signed-in developer console. The screens are in Paper: [Runway Dev · Console](https://app.paper.design/file/01MB2D6JYSW61PBXC4PE6H2037), the same boards in the [light theme](https://app.paper.design/file/01MB2DFKQW7J8CEB6A0KDP1XSN), [Enterprise and organization](https://app.paper.design/file/01MB2AS4MSR6BZN8361EAVKGJG/Pa5), and [Members, policy and connections](https://app.paper.design/file/01MB2AS7X9C3JCZKN84CNPVJJ8/PaC). Flow IDs match the shared flow map, and the rules here follow the product plan and legal requirements. Runway behavior is cited to its public docs, read on December 29, 2026. Anything marked **Proposed** is a design decision for this project and does not describe a shipped Runway feature.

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

The [information architecture](information-architecture.md) owns the structure. The header holds the project switcher, environment filter, credit balance and one alert slot. The sidebar groups pages by scope.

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
| Security | Which key rules apply, and who changed what? Every team has this page |

The navigation shows only pages that exist in the current release:

| Release | Pages in the navigation |
| --- | --- |
| R1 | Home, API keys, Usage, Requests, Billing and Help. One owner, so there is no organization name and no Members page |
| R2 | Adds Performance, Webhooks, Model Routers, Project settings, Limits and Policy |
| R3 | Adds Overview, Members, Security, the organization name and the language picker |

R1 screens never link to a page or an action that arrives later. Rotate, Change cap and autobilling appear from R2.

Environment is a filter in the header on Home, API keys, Usage, Performance and Requests. It defaults to All environments. On phones it moves into the page's own filters. The filter is stored in the URL so a view can be shared.

## Customers and views

The brief asks for consumer, pro and enterprise, and for individual and team plans. Those map to three console views.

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
| Security settings and audit log | Yes | Yes | No | No | No |
| Transfer ownership or close the organization | Yes | No | No | No | No |

Billing admins can no longer change roles, because [today](https://docs.dev.runwayml.com/usage/organizations-and-roles) that lets a finance contact make themselves an admin. Invitations default to Developer.

A control the person cannot use stays visible and disabled, with a line naming who can do it. On touch, that line is printed under the control, because there is no hover. From the third release, the line gains a request that reaches someone who can act (ACC-8).

Removing a member ends their access right away, but does not disable their keys. The key review opens next, and offers to keep or disable each one (KEY-6). In R3 a key belongs to a person, and that person gets its warnings.

## Key model

| Field | Rule |
| --- | --- |
| Name | Required, 1 to 64 characters, unique within the environment |
| Environment | Required. Cannot change after creation; create a new key instead |
| Secret | Runway's documented form is `key_` and 128 hex characters. Shown once. After that, only the last four characters |
| Expiry | Never, 30, 60 or 90 days, or a chosen date. Default is Never. An Enterprise rule can require an expiry |
| Permissions | All models, or a chosen list. Read-only is a separate option for usage reporting |
| Spend cap | Optional, in credits per calendar month. Shows the dollar value beside it |
| Number of keys | **Proposed.** A project has a maximum. Runway's [setup page](https://docs.dev.runwayml.com/guides/setup/) doesn't give one |
| Created by | Member and date. Hidden on Individual |
| Last used | Relative time, with the exact time and model in the detail view. It covers the past 30 days, as Runway's column does. Older use says "Not in the past 30 days", and a key that nothing has used says "Never" |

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

### ACC-1 and ACC-2. Sign up and log in

Buttons and links say Log in and Sign up. Sign-up links to the terms. Accepting them happens before the first run, key or purchase, once per version.

1. **Sign up** with Google, Apple, or an email and a password of at least 12 characters.
2. **Check your email.** The 8-digit code is shown as two groups of four and can be pasted whole. It ends after 10 minutes. A new code replaces the old one.
3. **First project.** One name field, already filled in and editable. An empty name is an error on that field.

| Flow | States |
| --- | --- |
| ACC-1 | Email already used, invalid email, short password, creating, not created, check your email, wrong code, new code sent, code expired, confirmed on another device, first project, region not supported |
| ACC-2 | Wrong email or password, reset, link sent, choose a new password, new password too short, password changed, reset link expired, new login to review, password changed after an unknown login, session ended |

- While Log in, Send reset link or Save password is working, the button says so, the fields keep their text and a second press does nothing. If it fails, a notice above the form says what happened and focus moves to it, as in ACC-1.
- After too many wrong passwords, the form says when to try again and offers a reset. It never says whether the email has an account.
- "No, change my password" on a login the person doesn't recognize logs out every device. After the new password is saved, the page leads to Review your API keys, because a stranger may have made or copied one.
- Log in also offers Log in with your company, which leads to ENT-4. Sign up doesn't, because a company sets that up after it has an account.
- Every signed-out page links to support.

### ACC-9. Contact support

The form has a topic, a message and the details we already know, such as the request, failure code and key name. It never adds the full key or the prompt.

States: from a failed request, topic menu open, sending, answers missing, not sent, received, signed out, signed out and received, suspended, outage, and Enterprise contact (R3). A suspended account can still write. During an outage, the page shows the incident first and says that a message isn't needed to report it. Enterprise customers see their account manager above the form.

### PRJ-1. Create and switch projects

States: switcher, long list, long list scrolled, no match, create, name already used, creating, not created, created, and no permission (R3).

While a project is being created, Escape and close leave the dialog but don't cancel the work, and a message says when it finishes. If no answer comes in 30 seconds, the dialog says the project may exist and offers Check projects before another try.

### KEY-1. Create a key

1. API keys, empty state. One action, Create API key.
2. If nobody has accepted the current terms, the terms dialog opens once. The box starts unchecked, and closing the dialog counts as declining.
3. Form: name, environment, expiry. All three are visible, with Never selected for expiry.
4. The key appears once with Copy, a ready-to-paste `RUNWAYML_API_SECRET` line, and a warning to keep it on a server.
5. Check that it works calls [`GET /v1/organization`](https://docs.dev.runwayml.com/api/), which creates nothing and uses no credits.
6. If the balance is empty, the next step is Add credits (BIL-1). After paying, a test image costs 1 credit.

Branches: name missing, key limit reached (**Proposed**), expiry date in the past, creating, not created, no answer after 30 seconds, copied, copy failed, check failed, and closing before the key is copied, which asks once. Someone without permission sees who can help (R3).

If no answer comes, the page says the key may exist and links to the key list, because a second try could create two.

### KEY-2 and KEY-5. Change expiry, and expire

Expiry can change at any time before the key ends. A date in the past is refused with a message on the field. An organization's rule can set the longest time a key lasts, such as 90 days from the day it was made (R3). A key that has reached it can't be extended, so the dialog says so and offers Rotate. Notices go out 14 days, 3 days and 1 day before.

| Moment | What the key's page says |
| --- | --- |
| 9 days left, 33 hours left | When it stops, how much it was used in 24 hours, Rotate key and Change expiry |
| Not used for months, expiring | It can be left to expire |
| Expired, still called | How many requests failed with a 401, and Create a replacement key |
| Expired, not called | Nothing to do |

States for changing: choose, pick a date, date in the past, not saved, no answer after 30 seconds, and saved.

### KEY-3. Rotate a key

1. Choose how long the old key keeps working: 1 hour, 24 hours, 3 days or 7 days. Default is 24 hours. Choose when the new key expires, too.
2. The new secret is shown once. It keeps the environment and cap.
3. A tracking view compares requests on the old and new keys, and names the SDK still sending the old one.
4. The main action extends the overlap by 24 hours while the old key is in use. Disable old key is the secondary action. When nothing has used the old key for 6 hours, disabling it becomes the main action.

Branches: creating, not created, no answer after 30 seconds, closing before the new key is copied, old key extended, and old key disabled. If the new key was never copied, rotating again replaces that new key. The key the app uses keeps its original end time. It never gets shorter without a person choosing it.

### KEY-6. Keys of someone who left (R3)

1. An admin removes the person. Access ends right away.
2. The review lists each key with its environment and last use. Keep is chosen for every key, so nothing stops by accident.
3. Kept keys move to a chosen person who can manage keys. If the admin is the only one, they move to the admin.
4. The result says the person no longer has access, but may have a copy of a key, and suggests rotating it.

Closing the review changes nothing. The keys keep working and the notice stays on API keys. States: notice, review, disable a key in use, only one admin, not saved, and done.

### KEY-7. Cap a key (R2)

A cap counts credits in a calendar month. States: set, 80% used, reached, change, below what is already used, not saved, and working again. When a cap is reached, new requests fail with a 402 and tasks already running finish. A cap below what is already used can be saved after a warning. Project caps follow the same rule.

### KEY-4. Disable a key

The dialog shows when the key was last used, the credits it used in 24 hours and any running tasks. Running tasks finish. Disabling is final. From R2, Rotate instead sits beside it. Focus starts on Cancel.

| State | What the console says |
| --- | --- |
| Disabling, not disabled, no answer after 30 seconds, still not confirmed | Whether the key still works, as far as we know. No answer never reads as success |
| Leaked in public, confirmed | Runway has already disabled the key. The page shows where it was found, with the secret hidden, and offers a new key |
| Possible leak (R3) | Nothing is disabled. It shows who reported it and when, with Rotate key, Disable key and Dismiss |
| False alarm (R3) | The key works as before. Undo brings the warning back |
| Possible leak, after rotating (R3) | The warning stays until the old key stops, and says when that is. On the key's page, Disable old key comes before Keep the old key 24 hours longer |
| Unusual use | Nothing is disabled. It shows the last hour beside a normal hour, the client and the credits spent, with Disable key and This was me |
| Marked as expected | The notice goes away, and the choice can be undone |

Renaming a key covers an empty name, a name in use, not saved, and no answer.

### USE-1. See the cost

Filters cover dates, keys, models and tags. The same numbers are available as a chart and as a table, for 7 days or all 30. A failed request returns its credits and isn't counted as cost.

States: by key, one key, table, all days, small account, empty, no match, running late, loading, didn't load, offline, a disabled key's past usage, and each filter open. Custom dates can be typed as MM/DD/YYYY or picked from a calendar. If To comes before From, the error names the earliest date that works. On a phone with the keyboard open, the title and buttons stay in view.

The console has two search boxes in the first release. The key list matches a name or the last four characters. Requests matches a request ID.

### USE-2 and USE-3. Investigate a slow or failing key

1. Performance separates queue time from generation time for one key and one model.
2. The page says which one changed and what to do. A Runway incident is named as Runway's.
3. Failures open Requests, filtered to that key and period.
4. A request shows its status, failure code, model, timing, tags and actual charge. What was sent is hidden until someone chooses Show, and is hidden again when they leave the page.

Performance opens on the whole account's last 24 hours. A chart needs at least 20 requests, and a key needs at least 5 for a typical time. Below that, each request is listed. States: live, reading a point, each filter open, one key, table, paused, less motion, waiting in the queue, Runway is slow, too little data, loading, didn't load, and offline.

The first release has step 4 with the list around it. States: list, status menu, key menu, model menu, search, no match, empty, loading, didn't load, offline, waiting, failed, shown, no longer kept after 30 days, not found, canceled, out of credits, updates paused, and new requests waiting. New rows wait behind a button while someone is working in the list, and Pause updates stops them. Arriving from Performance with one key and one model chosen is R2.

A request refused for its input keeps its charge. A request refused for its output, or failed on Runway's side, returns its credits. The screen shows a full charge for a canceled request. The refund for refused output and the charge for canceled requests are unconfirmed, so the screens describe only that request.

### LIM-1 to LIM-3. Approach and reach a limit

There are five separate limits. Each needs its own message because each has a different fix. Runway applies the first three per project today. They move to the organization here, so that adding projects does not multiply them.

| Limit | Scope | When reached | Fix offered |
| --- | --- | --- | --- |
| Concurrency | Model and organization | Tasks wait as `THROTTLED`. Nothing fails | View queue, reach the next tier |
| Daily generations | Model and organization, rolling 24 hours | 429 | Shows when capacity returns, reach the next tier |
| Monthly spend cap | Organization tier | Purchases are blocked | Reach the next tier, request an exception |
| Project cap | **Proposed.** Set by the customer | 402, `project_cap_reached`. The playground still works on trial and daily credits | Raise the cap |
| Key cap | **Proposed.** Set by the customer | 402, `key_cap_reached` | Raise the cap |

Purchased, gifted and reward credits count toward a project cap, including when the playground spends them. Playground runs paid with trial or daily credits don't count toward it, but they do count toward the daily generation limit. A cap message must not say that everything stops.

The tier table below also explains a rare state: buying enough to reach a tier's monthly cap normally moves the account to the next tier at once. So reaching the cap mostly happens on tier 5, or with one large purchase.

LIM-3 asks for more requests a day, more at once, or more buying. States: ask, number too low, not sent, in review, view, withdraw, withdrawn, approved, and declined with what to do instead. Withdrawing asks first, because it can't be undone.

Tasks already running always finish. Limits and caps warn at 80% and 100%. An Enterprise commitment warns at 75%, 90% and 100%, and going over it does not stop calls.

Reaching concurrency is normal for a batch workload, so it uses neutral styling and "12 waiting". It is not an error.

When Runway itself is under heavy load (LIM-2, R2), tasks can wait below the account's own limit. The message names Runway as the cause, links to Status, and does not suggest a higher tier.

| Tier | Concurrency | Generations per day | Monthly spend cap | Reached by buying |
| --- | --- | --- | --- | --- |
| 1 | 1 to 2 | 50 to 200 | $100 | Start |
| 2 | 3 | 500 to 1,000 | $500 | $50 |
| 3 | 5 | 1,000 to 2,000 | $2,000 | $100 |
| 4 | 10 | 5,000 to 10,000 | $20,000 | $1,000 |
| 5 | 20 | 25,000 to 30,000 | $100,000 | $5,000 |

### BIL-1. Add credits

States: terms, amount, below $10, over the monthly cap, card declined, bank check, bank check failed, processing, paid, no card yet, add a card, card errors, and choosing a card, country or state. Tax follows the billing country.

When a payment isn't confirmed yet, the page says so, asks people not to pay again, and later shows either Credits added or Payment didn't go through. It never guesses.

If someone needs an admin to pay, they can ask from the same dialog (R3).

### BIL-2. Autobilling (R2)

Autobilling adds a chosen amount when the balance drops below a chosen number. It has its own limit for each calendar month, before tax. At that limit it stops until the 1st, and the page says how long the credits last.

Turning it on needs its own action. On every screen that turns it on, changes it or restarts it, the amount, threshold, monthly limit and how to stop it are visible with the button. On a phone they sit in the fixed footer, right above it.

If a new threshold is above the balance, saving charges the card, so the form shows the total and the button says Save and pay.

States: set up, pay with, less than asked, amount too small, on, change, change and pay, turn off, off, monthly limit reached, loading, didn't load, and offline.

### BIL-3 and BIL-4. Payment fails, and credits run out

API credits are prepaid. A failed card does not stop the API, but running out of credits does. The banner therefore leads with the time left at the current pace.

With autobilling on (BIL-4, R2), the 7-day and 1-day banners don't appear, because the balance refills. They return as soon as a payment fails, autobilling is turned off, or the monthly cap leaves less than $10.

| Moment | Console | API |
| --- | --- | --- |
| First failed charge | Banner: "Autobilling couldn't charge Visa ending in 4242." It gives the bank's reason and the time of the next try | Works |
| Second attempt, 24 hours later | Same banner with an updated estimate and the time of the final attempt | Works |
| Third failure, 24 hours after that | "Autobilling stopped after 3 failed tries." Pay now or add a card. Stays until a payment succeeds | Works while credits remain |
| Balance low: 7 days left, then 1 day left | The banner shows the days left at the average of the last 7 days across all projects, because they share one balance. It says so, because the chart below covers one project. It becomes critical on the last day | Works |
| Balance at zero | "You're out of credits." Requests that failed with a 402 count as failed on Home. Add credits is the only primary action | New tasks return 402 (**Proposed**). The public docs do not state the status code |
| Payment succeeds | "Credits added. Requests work again." It says failed requests need to be sent again and links to them | Works |

The three attempts 24 hours apart, and the manual retry that turns autobilling back on, are [documented](https://docs.dev.runwayml.com/usage/autobilling/). Another documented failure is separate from the card: if less than $10 remains under the tier's monthly cap, autobilling fails. That message must name the cap and must not ask for a new card.

Paying by hand has its own states: pay now, add a card, paying, and the new card declined.

### BIL-5. Receipts and refunds (R2)

States: receipt, tax details, question a charge, question not sent, sent, view the case, and credits returned. Returned credits go to the balance, not to the card, and History says so.

A Developer or Viewer sees the same banner with the names of people who can fix it. Enterprise customers on invoices see "Invoice INV-2041 is 12 days overdue" with their account contact.

### POL-1 to POL-3. Policy

Runway says it will suspend an account that makes too many moderated requests, that moderated generations [cost the same as successful ones](https://docs.dev.runwayml.com/api-details/moderation/), and that a suspension can be appealed. The steps before suspension are **Proposed**.

1. **Blocked request.** The request shows its failure code, such as `SAFETY.INPUT.TEXT`, the actual charge and what to change. It says that sending the same input again won't help, and links to support for a likely mistake. There is no banner.
2. **Notice, then warning.** The organization sees which key and tag the requests came from, with the option to disable that key. The key is evidence and is not what gets punished.
3. **Model restricted.** The organization loses one model. Every other model keeps working.
4. **Organization suspended.** API calls return 401. Usage, invoices, key disabling and the appeal stay available.
5. **Appeal.** The form says what a denial means before anything is sent. The result reads "Your account is restored" or "The suspension stays in place". For an organization with a contract, the appeal form says "Your contract sets what happens to fees, credits and access" instead of the standard consequences.

POL-2 also covers a restriction that is lifted and a serious case. POL-3 also covers more information needed and a decision that was already appealed.

The console never shows a count or threshold, a promised response time, or a blocked prompt. The most serious categories go straight to suspension with a short, neutral notice.

### PRJ-4. Manage Model Routers (R2)

A [router](https://docs.dev.runwayml.com/model-routers/configuration.md) picks a model for each request. Owners, Admins and Developers can manage them. Billing admins and Viewers can only look.

1. New router: a name, and an ID that can't change later.
2. Allowed models: all, only these, or all except these. With all, or all except these, new models join automatically, and the form says so.
3. Prefer lower cost, speed or quality.
4. One credit ceiling each for a video, an image and audio.
5. A dry run shows which model would be picked. It's free.
6. Copy the ID into code. Edits apply to new requests.

States: empty, no model fits and the rule that caused it, saving, not saved, and delete. Deleting is permanent and requests that use the router fail at once, so the dialog first lists recent requests and the keys that sent them (**Proposed**). A listed model that is being retired is also **Proposed**.

### ACC-4. Accept changed terms (R2)

| State | What happens |
| --- | --- |
| Notice period | Home says when the terms change. The page shows what changes first, then asks. Beside the button it says what pauses if nobody agrees, and what counts as accepting |
| Date passed, no price change | The playground, new keys and purchases wait until the terms are accepted. Existing keys keep working |
| Date passed, prices go up | Calls keep the old prices until an Owner or Admin accepts. Autobilling pauses. The alert says so. It must not say that using a key counts as accepting |
| Autobilling affected | Autobilling pauses until an Owner or Admin accepts. The alert says that calls stop when the balance runs out. Agreeing starts autobilling again, so its amount, threshold, monthly limit and next charge are above the button |
| No authority | Each member agrees for themselves. The page names the Owner and Admins, who accept for the organization, and can remind them |
| Date passed, organization (R3) | Three versions: nobody accepted for the organization, this person hasn't agreed, and this person agreed but the organization hasn't |

The box starts unchecked and covers only the documents that changed. An arbitration change shows the last date to reject it, with a link to how. Enterprise organizations never see these pages, because their contract sets the terms. A Developer can't buy credits, so their version says only that the playground and new keys pause. A Billing admin can buy credits but can't accept for the organization, so their version keeps "buying credits".

### ACC-7. Choose emails (R2)

The page is called Email settings, as in the emails, and opens from the menu above the person's name. A switch saves right away. Emails that keep an app running are listed as always on, with no switch. Slow requests asks for a model, a key, a time and how long it must last, and warns if the usual time would already trigger it.

An optional email's unsubscribe link opens a page that asks first, because some mail scanners open every link. No login is needed. The one-click button in a mail app works at once.

Changing the address always goes to Enter the code. The page never says whether another account uses the address, because that would tell anyone who has an account. The email to that address says so instead of giving a code.

States: saved, not saved, slow request rule and a number that is too low, change the address, the same address, enter the code, wrong code, changed, address not working, test sent, loading, didn't load and offline. In R3, organizations get a weekly summary, and Developers can opt in to credit and limit emails. Enterprise organizations also get contract and invoice emails, which are always on.

### USE-4. Compare projects (R3)

Overview compares every project over the last 7 days with the 7 days before: credits by day, then each project's credits, change, requests and success. What changed names the biggest rises and drops. Needs attention lists keys that expire or reached a cap, in any project.

A person who can't see every project gets totals for the ones they can see, and isn't told how many are hidden. The menu hides Overview when there is one project. If usage is running late, changes wait until the totals are complete.

### USE-5. Large and monthly exports (R3)

Download CSV on Usage becomes Export, with the quick download and a link to Exports. An export has one row for each day, hour or request, in CSV or JSON Lines. The form shows about how many rows there will be. A day or an hour has a row for each key and model. One file holds 100,000 rows (**Proposed**), and a larger export can be split into a file for each month. It doesn't point to the API, which gives credits by model and day only, up to 90 days at a time.

We prepare the file, email the person who asked when it's ready, when it fails or when it has no rows, and delete it after 7 days. Only that person can download it. Monthly exports run on the 1st for the month before. If one fails 3 times, the page says so and offers to make it now.

### Leaving, closing and asking (R3)

| Flow | States beyond the main path |
| --- | --- |
| ACC-3 | Wrong account, expired, revoked, already a member |
| ACC-5 | Invitation not accepted, back to one person |
| ACC-6 | Last admin, balance left, gifts not claimed, active keys, transfer declined, closed but can be reopened. Closing deletes stored files and ends promotional credits. Purchased and claimed gift credits stay on record, and sent gifts can be claimed until their date. The dialog shows each amount by type first. An organization can be reopened for 30 days |
| ACC-8 | Nobody available, already asked, expired after 7 days, solved another way |

### Work from the playground

A playground creation can start a new project or join an existing one. The console records its source as Playground. Trial and daily playground credits never appear in the project balance and cannot be spent by an API key. The daily allowance is set in [playground.md](playground.md).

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
| Load error | Page retry | Page retry | Page retry | Page retry | Per panel | Page retry | Page retry | Page retry |
| Stale data | Timestamp | n/a | Timestamp | Timestamp | Timestamp | Timestamp | n/a | n/a |
| Offline | Banner, last numbers stay, actions off | Same | Same | Same | Same | Same | Same | Same |
| Unusual use of a key | Attention item | Row | Banner | n/a | n/a | n/a | n/a | n/a |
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
| Navigation | Header with a full-screen menu | 64 px icon rail and the same menu | 240 px sidebar |
| Key list | Rows with name, environment, status and time left. Tap for detail | Table without Creator and Created | Full table |
| Row actions | In detail, and in a sheet | Menu, always visible | Menu, always visible |
| Create key | Bottom sheet | Dialog | Dialog |
| Filters and menus | Short lists open under the button. Long or searchable lists open as a sheet | Under the button | Under the button |
| Charts | One at a time, tap to read a value | One column | Chart beside breakdown |
| Tables | Two-line rows, no sideways scrolling | Priority columns | All columns |

On phones a row in the API keys list keeps its menu button, so Rotate and Disable are one tap away. The key's name opens its page.

Phones 320 px wide are supported. A sheet that doesn't fit keeps its title and buttons in place while the middle scrolls.

The header, sidebar and rounded surface stay still, and only the inside of the surface scrolls. All four corners are always in view, also on phones, where the surface ends 8 px above the bottom of the window. Console pages have no footer. Signed-out pages have one 56 px row that stays in view, with Status, Help Center, Terms, Privacy and the theme. On tablet and desktop, the theme is a three-part control with the language button beside it, and the text starts near the top of the surface. On phones, the theme is a menu, because the controls don't fit beside the links.

Menus are our own components on every device: Select for a short list, Combobox for a long one with search, Dropdown menu for actions, and Popover for a small form. A list fades at its edge, by up to 32 px, only where there is more to scroll to. Spacing uses the shared tokens, which set the page gutter to 16, 20 or 24 px and scale between sizes. A page has that gutter as padding on all four sides. On phones the rounded surface also has an 8 px gap at the sides and the bottom. Menus stay inside the surface when a filter button wraps to a new row.

The shell measurements come from the repository's [visual reference](../../cutroom/docs/runway-reference.md). No action or value depends on hover at any size. Controls are 40 px high on touch, with a 44 px hit area, and fields are 44 px high with 16 px text. Close buttons have a 44 by 44 px area. Status changes are announced politely; a suspension or a stop in service is announced assertively. Reduced motion removes the live chart's scrolling and skeleton shimmer.

Every icon draws a 1 px line, including the menu button, the checkbox tick and the empty circles in the setup list. An icon shown at a size other than 16 needs `absoluteStrokeWidth` and `strokeWidth={1}`. Chart lines are data, so they keep their own widths.

Every Copy button swaps its label and icon in place with a short pop, using `AnimatePresence mode="popLayout"` and a spring of 0.22 s. Copied stays for 1.4 seconds and Couldn't copy for 3. The change is announced. With reduced motion, the label changes at once.

Long names are cut with an ellipsis and stay available in full to screen readers. French and Japanese drafts test the longest and densest layouts. They haven't been checked by a native speaker.

Usage and cost update hourly, and every total prints the time of its last update. Only queue, running tasks and generation time are live. Cost is never shown as live.

## Matching emails

The copy and design are in [emails.md](emails.md). Each message opens the state named here. "Creator" is the person who created the key.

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

- **Passed:** designed at all three sizes in dark and light, and passed the flow review.
- **In review:** designed at all three sizes in dark and light, with review fixes waiting for a second look.
- **To draw:** not started.

| Flow | Screens and states | Release | State |
| --- | --- | --- | --- |
| ACC-1 Sign up | Listed under ACC-1 above | R1 | Passed |
| ACC-2 Log in | Listed under ACC-2 above | R1 | Passed |
| ACC-3 Accept an invitation | Join, wrong account, expired, revoked, already a member | R3 | In review |
| ACC-4 Accept changed terms | Listed under ACC-4 above. Organizations are R3 | R2 | Passed |
| ACC-5 Become a team | First invitation, Team view appears, invitation not accepted, back to one person | R3 | In review |
| ACC-6 Leave or close | Leave, transfer, transfer declined, last admin, balance left, gifts not claimed, active keys, close, reopen | R3 | In review |
| ACC-7 Choose emails | Listed under ACC-7 above | R2 | Passed |
| ACC-8 Ask someone who can act | Ask, waiting, answered, inbox, nobody available, already asked, expired | R3 | In review |
| ACC-9 Contact support | Listed under ACC-9 above. Enterprise contact is R3 | R1 | Passed |
| PRJ-1 Create and switch | Listed under PRJ-1 above | R1 | Passed |
| PRJ-2 Cap or archive | Settings, cap below current spend, archive, live keys still in use, restore | R2 | In review |
| PRJ-3 Environments | List, environment still in use. Production can't be removed | R2 | In review |
| PRJ-4 Model Routers | Listed under PRJ-4 above | R2 | In review |
| KEY-1 Create | Listed under KEY-1 above | R1 | Passed |
| KEY-2 Change expiry | Listed under KEY-2 above. The organization rule is R3 | R2 | Passed |
| KEY-3 Rotate | Listed under KEY-3 above | R2 | Passed |
| KEY-4 Disable | Listed under KEY-4 above, with key detail and rename | R1 | Passed |
| KEY-5 Expire | Listed under KEY-2 above | R2 | Passed |
| KEY-6 Review a leaver's keys | Listed under KEY-6 above | R3 | Passed |
| KEY-7 Cap a key | Listed under KEY-7 above | R2 | Passed |
| USE-1 See cost | Listed under USE-1 above | R1 | Passed |
| USE-2 Explain slowness | Listed under USE-2 above | R2 | Passed |
| USE-3 Investigate a request | Listed under USE-3 above. Arriving from Performance is R2 | R1 | Passed |
| USE-4 Compare projects | Listed under USE-4 above | R3 | Passed |
| USE-5 Large export | Listed under USE-5 above | R3 | Passed |
| LIM-1 Daily or spend limit | Limits, model menu, daily near and reached, project cap near and reached, key cap reached, change cap, buying limit, loading, didn't load, offline | R2 | Passed |
| LIM-2 Concurrency | Requests waiting, Runway is busy | R2 | Passed |
| LIM-3 Raise limits | Listed under LIM-3 above | R2 | Passed, except withdraw, which is new |
| BIL-1 Add credits | Listed under BIL-1 above | R1, with the admin states in R3 | Passed |
| BIL-2 Autobilling | Listed under BIL-2 above | R2 | Passed |
| BIL-3 Payment fails | First and second failed try, card expired, monthly cap nearly used, stopped, pay now, add a card, paying, card declined, restored | R2 | Passed |
| BIL-4 Balance runs out | 7 days, 1 day, empty, working again. Asking someone who can pay is R3 | R1 | Passed |
| BIL-5 Receipts and refunds | Listed under BIL-5 above | R2 | Passed |
| POL-1 A request is refused | Prompt refused, output refused | R1 | Passed |
| POL-2 Repeated refusals | Notice, warning, model restricted, restriction lifted, serious case, suspended | R2 | In review |
| POL-3 Appeal | Form, received, more information needed, already appealed, restored, stays in place | R2 | In review |
| ENT-1 Get set up | Checklist, pilot, moving a project, and an invoice contact who doesn't need a console account | R4 | In review |
| ENT-2 Control access | Single sign-on, key rules, existing keys that break a new rule (listed before it is saved, with a date to fix them, and never disabled at once), audit log, locked-out admin, people outside the domain | R4 | In review |
| ENT-3 Track the contract | Commitment, over commitment, unused commitment, notice date, notice given or missed, expired | R4 | In review |
| ENT-4 Sign in with single sign-on | Company sign-in, first sign-in, not assigned, provider down, access removed | R4 | In review |
| ENT-5 Invoice overdue | Overdue with suspension date, disputed, wrong contact, payment on its way | R4 | In review |
| INT-1 Webhooks | Add, test, delivery log, failing, retry, paused, secret rotated | R2 | In review |
| INT-2 Something is retired | Notice, affected keys, replacement, no direct replacement, still in use at the deadline | R2 | In review |
| INT-3 Outage | Home banner, performance during an incident, one model affected, console affected, stuck tasks | R2 | In review |

Home isn't a flow of its own. In R1 it has setup, small account, working, loading, didn't load and offline, plus the BIL-4 states.

## Open questions

1. **Charges on blocked requests.** Runway's [moderation page](https://docs.dev.runwayml.com/api-details/moderation/) says moderated generations cost the same as successful ones. Its [task failure page](https://docs.dev.runwayml.com/errors/task-failures/) says `SAFETY.INPUT` failures are not refunded, "unlike other failures", which implies refused outputs are. Until Runway confirms one rule, the console shows the actual charge and never promises a refund.
2. **Out-of-credits response.** 402 is our proposal. Runway needs to confirm the real status before the docs quote it.
3. **Tier limits by environment.** With limits shared across the organization, a staging load test could use production's daily allowance. This design warns about it and offers a cap per key. A reserved share for production would need backend support.
4. **Suspension steps.** Runway publishes no warning steps. A lawyer and Runway's trust team would need to approve the ones here.
