# Developer account emails

Every email the developer platform sends, what triggers it, who gets it and which screen it matches. Flow IDs come from the [flow map](flow-map.md).

- **Paper file:** [Runway Dev · Emails](https://app.paper.design/file/01MB1TAD077V0A866Y0K2ZCYBH/Pa2)
- **Source:** `emails/content.mjs` (copy), `emails/template.mjs` (layout), `emails/locales/` (translations)
- **Size:** 93 emails in English, Japanese, Korean, French and Brazilian Portuguese, as HTML and plain text, light and dark

These are designs. Nothing here sends email. Names, amounts and dates are samples, and each sample stands alone.

## Status words

| Status | Meaning | Emails |
| --- | --- | --- |
| Live | Runway's public docs show this email, or the event it reports, exists today. The copy here is new | 7 |
| Partial | Only part of it is documented, such as an event with no email | 16 |
| Proposed | The feature or rule is new in this plan | 70 |

## What Runway sends today

I searched five connected inboxes for mail from Runway's domains, with permission, and read only those messages. One inbox had five emails. The other four had none.

| Sent | Subject |
| --- | --- |
| Nov 28, 2026 | Welcome to Runway. Let's make something. |
| Nov 29, 2026 | Two quick things to try |
| Dec 1, 2026 | Start with an image you already have |
| Dec 3, 2026 | Runway: Now in Claude, ChatGPT and Cursor |
| Dec 5, 2026 | Runway – Start here |

All five are onboarding for the creative app. None covers the API, billing, limits, keys or policy, so I could not compare the new emails with Runway's own versions of those.

What the new template keeps: the black header with the white wordmark, a white body, a black footer and one narrow column.

What it changes:

| Found | Now |
| --- | --- |
| Footer text `#666` on black, about 3.7:1 | `#a3a4ad` on black, 8.5:1 |
| Six level 1 headings, empty document title, empty alt text | One heading, a title and useful alt text |
| No dark styles | Light and dark |
| Several buttons and three "explore" links | At most one button |
| English only | Five languages |

## Template

| Part | Value |
| --- | --- |
| Width | 640 px, 64 px side padding. Phones use the full width with 24 px |
| Title | 28/36, weight 500, two lines at most |
| Body | 16/28 |
| Detail rows | 16/26, label then value |
| Button | 44 px high, 12 px radius, `#2c22fa` in light, `#3a55fb` in dark |
| Footer | 14/22 on black: why you got this, then links |
| Font | Geist where installed, then Inter, then Arial |

Each email says what happened, what it affects, when, and the next step. The subject carries the same fact as the title.

### Contrast

All text passes WCAG AA (4.5:1).

| Text | Light | Dark |
| --- | --- | --- |
| Main | 12.7 | 17.7 |
| Secondary | 6.1 | 7.7 |
| Danger | 6.9 | 9.5 |
| Warning | 6.1 | 13.8 |
| Success | 5.6 | 10.3 |
| Button label | 7.7 | 5.4 |

### Exceptions to the design system

- The header and footer stay black in both themes, to match Runway's current emails.
- Buttons are 44 px high, larger than in the console, because email is often read on a phone.

## Sending rules

1. **Required emails cannot be turned off.** They cover money, access, keys, policy and terms. They have no unsubscribe link, and the footer says why.
2. **Optional emails are off until chosen.** They have a link to email preferences.
3. **Promotional emails need consent and one-click unsubscribe.** These are the release digest (DOC-4) and the gift email to its recipient (PLY-8a). Both also need Runway's postal address.
4. **One email per event.** Limits send at 80% and 100%, once each per period. A payment incident sends one email per attempt, then one when it recovers.
5. **No email when nothing is needed.** Tasks marked `THROTTLED` are waiting for a free slot and run on their own. A single blocked request returns an error in the API and the console, not an email.
6. **Never include** a full API key, a prompt, an output or details about an end user.
7. **Every email has a matching screen**, so someone who misses the email still finds the problem in the console.
8. **Send from a Runway domain with SPF, DKIM and DMARC.** Keep account mail separate from marketing mail, so complaints about one do not affect the other.

### Warning levels

| Subject | Emails |
| --- | --- |
| Daily limit, monthly spend cap, project cap | 80%, 100% |
| Balance | 7 days left at the recent rate, 1 day left, empty |
| Key expiry | 14 days, 3 days, 1 day, expired |
| Rotation | 1 day before the old key stops |
| Model retirement | Announcement, 30 days, 7 days, retired |
| Enterprise commitment | 75%, 90%, 100% |
| Enterprise renewal | 90 days before expiry, then 7 days before the last day to give notice |

The 3 day key, 30 day model and 90% commitment emails reuse the copy of the level before them with new numbers.

### Who gets what

| Subject | Sent to |
| --- | --- |
| Payments, invoices, balance, limits and caps | Owner, Admins, Billing admins. Developers can opt in |
| Keys | Owner, Admins and the person who created the key |
| Policy notices, warnings, restrictions, suspensions | Owner and Admins only |
| Terms changes | Everyone |

### Requests that break the usage policy

| Step | Email | What happens to the API |
| --- | --- | --- |
| Several requests blocked | POL-2a | Nothing changes |
| It continues | POL-2b | Nothing changes yet. The email says what could happen |
| One model restricted | POL-2c | That model stops. The rest keep working |
| Organization suspended | POL-2d | All requests stop |
| Severe harm | POL-2e | All requests stop, and the text stays neutral |
| Appeal | POL-3a to POL-3d | Received, more information needed, access restored, suspension stays |

No email promises that every step happens in order, because Runway may act at once. POL-2a to POL-2d name the rule, the project, the dates and whether a system or a person decided. The first three also name the key. POL-2e leaves out the rule and the reviewer on purpose. None gives the number of blocked requests that leads to the next step.

### Leaked keys

If Runway confirms the full key is public, it disables the key at once and sends KEY-4a. If it is less certain, nothing is disabled and KEY-4c asks the person to rotate or disable it.

## Languages

English (US) is the source. The other four are Japanese, Korean, French and Brazilian Portuguese.

**Runway's app is English only today**, according to its Help Center, so there were no existing translations or approved terms to reuse. These four are this plan's choice. The translations were written by Claude and **need review by a native speaker** before use, starting with policy, billing and terms.

- Product names, model names, key names, code and URLs stay in English.
- Each file sets its `lang`. Japanese titles break between phrases, not inside words.
- The build fails if a string has no translation.

## All 93 emails

This section is generated from `emails/content.mjs`. Run `node emails/map.mjs` after changing it.

<!-- map:start -->

### Billing: a payment fails

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIL-3a | Your payment failed. We’ll retry on January 13 | Autobilling charge fails, first of three attempts | Owner, Admins, Billing admins | Billing, payment failed | Required | Live | R2 |
| BIL-3b | Payment failed again. One retry left | Second attempt fails, 24 hours later | Owner, Admins, Billing admins | Billing, payment failed | Required | Live | R2 |
| BIL-3c | Autobilling is off for Northlight | Third attempt fails and autobilling stops | Owner, Admins, Billing admins. Developers can opt in | Billing, autobilling stopped | Required | Live | R2 |
| BIL-3d | Payment received. Northlight is topped up | A payment succeeds after one or more failures | Everyone who got a failure email | Billing, healthy | Required | Proposed | R2 |

### Billing: receipts, autobilling, balance and refunds

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BIL-1 | Receipt for 5,000 credits | A credit purchase or autobilling charge succeeds | Owner, Admins, Billing admins | Billing history, this receipt | Required | Live | R1 |
| BIL-2 | Autobilling is on for Northlight | Autobilling is turned on or its amounts change | Owner, Admins, Billing admins | Billing, autobilling | Required | Proposed | R2 |
| BIL-3e | Your card expires this month | Card on file expires within 30 days, autobilling on | Owner, Admins, Billing admins | Billing, payment method | Required | Proposed | R2 |
| BIL-4a | Northlight has about 7 days of credits left | 7 days of credits left at the recent rate, autobilling off | Owner, Admins, Billing admins. Developers can opt in | Billing, low balance | Required | Proposed | R1 |
| BIL-4b | Northlight could run out of credits tomorrow | 1 day of credits left at the recent rate, autobilling off | Owner, Admins, Billing admins. Developers can opt in | Billing, low balance | Required | Proposed | R1 |
| BIL-4c | Northlight is out of credits | Balance can’t cover a request, first time in 24 hours | Owner, Admins, Billing admins. Developers can opt in | Billing, out of credits | Required | Proposed | R1 |
| BIL-5a | We returned 240 credits to Northlight | Runway returns credits or refunds a charge | Owner, Admins, Billing admins | Billing history, this refund | Required | Partial | R2 |

### Limits: getting close, reached and raised

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LIM-1a | Production web has used 80% of its monthly cap | A key reaches 80% of its monthly cap | Owner, Admins, and the key’s creator | Limits, cap near | Required | Proposed | R2 |
| LIM-1b | Production web has stopped: monthly cap reached | A key reaches its monthly cap | Owner, Admins, and the key’s creator | Limits, cap reached | Required | Proposed | R2 |
| LIM-1g | Northlight has used 80% of its monthly cap | A project reaches 80% of its monthly cap | Owner, Admins, Billing admins. Developers can opt in | Limits, cap near | Required | Proposed | R2 |
| LIM-1h | Northlight has stopped: monthly cap reached | A project reaches its monthly cap | Owner, Admins, Billing admins. Developers can opt in | Limits, cap reached | Required | Proposed | R2 |
| LIM-1c | Close to the daily limit for Gen-4.5 | A project reaches 80% of a model’s daily limit | Owner, Admins, Billing admins. Developers can opt in. At most one a day per model | Limits, daily limit near | Required | Partial | R2 |
| LIM-1d | Daily limit reached for Gen-4.5 | First 429 for a model’s daily limit | Owner, Admins, Billing admins. Developers can opt in. At most one a day per model | Limits, daily limit reached | Required | Partial | R2 |
| LIM-1e | Northlight is close to its purchase cap | Purchases reach 80% of the tier’s 30-day cap | Owner, Admins, Billing admins | Billing, purchase cap near | Required | Proposed | R2 |
| LIM-1f | Northlight can’t buy more credits yet | Purchases reach the tier’s 30-day cap, or autobilling fails because of it | Owner, Admins, Billing admins | Billing, purchase cap reached | Required | Live | R2 |
| LIM-3a | Northlight moved up to Tier 3 | Purchases qualify the project for the next usage tier | Owner, Admins, Billing admins. Developers can opt in | Limits, current tier | Required | Partial | R2 |
| LIM-3b | Your higher Gen-4.5 limit is on | Runway approves a request for a higher limit | The person who asked, Owner, Admins | Limits, current limits | Required | Proposed | R2 |
| LIM-3c | About your request for a higher limit | Runway declines a request for a higher limit | The person who asked, Owner, Admins | Limits, request declined | Required | Proposed | R2 |

### Requests and support

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-8a | Jonas Weber is asking for credits for Northlight | A member asks for credits, terms or access. Sample shows credits | Owner, Admins, and Billing admins for credits only | Billing, pending request | Required | Proposed | R3 |
| ACC-8b | Maya Chen added 5,000 credits | Someone approves the request | The person who asked | Project home | Required | Proposed | R3 |
| ACC-8c | Your request for credits was declined | Someone declines the request | The person who asked | Request, declined | Required | Proposed | R3 |
| ACC-8d | Nobody answered your request for credits | Nobody answers a request for 7 days | The person who asked | Request, expired | Required | Proposed | R3 |
| ACC-9a | We got your message | Someone sends a support request | The person who wrote in | Support request | Required | Partial | R1 |
| ACC-9b | Re: Failed tasks in Northlight | Support replies | The person who wrote in | Support request | Required | Partial | R1 |

### Policy: notice, restriction, suspension and appeal

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| POL-2a | Requests from Northlight are being blocked | Repeated policy blocks on one key | Owner, Admins | Key detail, policy warning | Required | Proposed | R2 |
| POL-2b | Requests from Northlight are still being blocked | Blocks continue after a notice | Owner, Admins | Key detail, policy warning | Required | Proposed | R2 |
| POL-2c | Gen-4.5 is turned off for Northlight | Continued blocks on one model | Owner, Admins | Model restricted, with appeal | Required | Proposed | R2 |
| POL-2d | Northlight has been suspended | Serious or continued violation | Owner, Admins | Organization suspended, with appeal | Required | Partial | R2 |
| POL-2e | Your Runway account has been suspended | Severe harm. Goes straight to suspension, with no detail | Owner only | Account suspended | Required | Partial | R2 |
| POL-2f | Gen-4.5 is back on for Northlight | A model restriction ends without an appeal | Owner, Admins | Models, restriction lifted | Required | Proposed | R2 |
| POL-3a | We got your appeal for Northlight | An appeal is submitted | The person who appealed, Owner, Admins | Appeal status, received | Required | Partial | R2 |
| POL-3b | We need more details for your appeal | The reviewer needs more information | The person who appealed, Owner, Admins | Appeal status, more information needed | Required | Proposed | R2 |
| POL-3c | Northlight is restored | The suspension is lifted after an appeal | The person who appealed, Owner, Admins | Appeal status, restored | Required | Partial | R2 |
| POL-3d | Decision on your appeal for Northlight | The suspension stays after an appeal | The person who appealed, Owner, Admins | Appeal status, suspension stays | Required | Partial | R2 |

### Keys: created, expiring, rotated and exposed

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| KEY-1 | New API key for Northlight: Production web | A production API key is created | Owner, Admins, and the key’s creator | Key detail | Required | Proposed | R1 |
| KEY-3 | Your old key stops tomorrow and is still in use | 1 day before a rotated key stops, if it still gets traffic | Owner, Admins, and the key’s creator | Key detail, rotation | Required | Proposed | R2 |
| KEY-4a | We disabled a leaked key: Production web | Runway confirms the full key is public and disables it | The key’s creator, Owner, Admins | Key detail, disabled | Required | Proposed | R1 |
| KEY-4b | Production web was disabled | Someone disables a production key | Owner, Admins, and the key’s creator | Key detail, disabled | Required | Proposed | R1 |
| KEY-4c | Check this key: Production web may be public | Someone reports a possible leak, or Runway sees unusual use it can’t confirm | The key’s creator, Owner, Admins | Key detail, possible leak | Required | Proposed | R1 |
| KEY-5a | Production web expires in 14 days | 14 days before a key expires. Repeats at 3 days | Owner, Admins, and the key’s creator | Key detail, rotate | Required | Proposed | R2 |
| KEY-5b | Production web expires tomorrow | 1 day before a key expires | Owner, Admins, and the key’s creator | Key detail, rotate | Required | Proposed | R2 |
| KEY-5c | Production web expired and requests are failing | An expired key still receives requests | Owner, Admins, and the key’s creator | Key detail, expired | Required | Proposed | R2 |
| KEY-6 | Jonas Weber left, but 2 of their keys still work | A member with active keys leaves or is removed | Owner, Admins | Keys, filtered to that creator | Required | Partial | R3 |

### Account: sign up, log in and terms

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-1a | 48219036 is your Runway code | Sign-up, or a new login email | The address being verified | Sign up, enter code | Required | Live | R1 |
| ACC-1b | Northlight is ready. Make your first request | First project is created | The project owner | Project home, first steps | Required | Proposed | R1 |
| ACC-1c | Need a hand with your first request? | No successful request 3 days after the first key. Sent once | The key’s creator | Quickstart | Optional | Proposed | R2 |
| ACC-2a | Reset your Runway password | Someone asks to reset a password | The account holder | Choose a new password | Required | Partial | R1 |
| ACC-2b | New login to your Runway account | Login from a device we haven’t seen | The account holder | Account, security | Required | Proposed | R1 |
| ACC-7 | Your Runway email address changed | The email address on an account changes | The old address and the new one | Account, notifications | Required | Proposed | R2 |
| ACC-4a | Please review our updated API terms | Terms change in a way that needs acceptance | Everyone in the organization | Review changed terms | Required | Proposed | R2 |
| ACC-4b | 7 days left to accept the updated API terms | 7 days before new terms take effect, still not accepted | Everyone in the organization | Review changed terms | Required | Proposed | R2 |

### Team and projects

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-3a | Maya Chen invited you to Northlight on Runway | An Admin or Billing admin invites someone | The invited address | Accept invitation | Required | Live | R3 |
| ACC-3b | Jonas Weber joined Northlight | Someone accepts an invitation | The person who invited them | Members | Optional | Proposed | R3 |
| ACC-5 | Northlight is now a team | The first invited person joins a one-person project | The project owner | Project home, Team view | Required | Proposed | R3 |
| ACC-6a | Your role in Northlight is now Billing admin | A member’s role changes | The member | Project home | Required | Proposed | R3 |
| ACC-6b | Maya Chen wants to make you the owner of Northlight | An Owner asks someone to take over a project | The proposed new owner | Transfer, accept or decline | Required | Proposed | R3 |
| ACC-6c | Northlight is closed | An Owner closes a project | Owner, Admins, Billing admins | Closed project | Required | Proposed | R3 |
| PRJ-2 | Northlight Staging was archived | A project is archived | Owner, Admins, and creators of its keys | Archived project, restore | Required | Proposed | R2 |

### Playground: sharing, gifts and checks

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLY-2a | Your check is done | An identity or age check passes after the person left | The person who took the check | Playground, model unlocked | Required | Proposed | R1 |
| PLY-2b | We couldn’t complete your check | An identity or age check doesn’t pass | The person who took the check | Playground, model locked | Required | Proposed | R1 |
| PLY-7 | We removed a creation you shared | A shared creation is taken down | The creation’s owner | Creation, removed, with appeal | Required | Proposed | R3 |
| PLY-8a | Maya Chen sent you 1,000 Runway credits | Sender asks Runway to email the gift | The recipient | Claim gift | Promotional | Proposed | R3 |
| PLY-8b | Your gift is ready to share | A gift is created | The sender | Gifts, waiting to be claimed | Required | Proposed | R3 |
| PLY-8c | Your gift hasn’t been claimed yet | A gift is still unclaimed 5 days before it returns | The sender | Gifts, waiting to be claimed | Required | Proposed | R3 |
| PLY-8d | 1,000 gifted credits are in your account | A gift is claimed | The recipient | Playground, gifted balance | Required | Proposed | R3 |
| PLY-8e | Your gift wasn’t claimed. Credits returned | A gift is unclaimed after 30 days | The sender | Billing, purchased balance | Required | Proposed | R3 |
| PLY-8f | You earned 250 credits | The recipient’s first purchase clears | The sender | Billing, promotional balance | Required | Proposed | R3 |
| PLY-9a | We got your report | Someone reports a shared creation and leaves an email | The person who reported it | Report status | Required | Proposed | R3 |
| PLY-9b | Decision on your report | The report is decided. Sample shows a removal | The person who reported it | Report status, decided | Required | Proposed | R3 |

### Usage, models, webhooks and releases

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| USE-2 | Production web is slower than usual | A performance alert someone set up is crossed | Members who turned the alert on | Performance, this key and hour | Optional | Proposed | R2 |
| USE-4 | Northlight last week: 9,420 credits used | Mondays, if the project had traffic | Members who turned it on | Usage, last 7 days | Optional | Proposed | R3 |
| USE-5 | Your usage export is ready | A large export finishes | The person who asked for it | Exports, login required | Required | Proposed | R3 |
| INT-1 | We paused a failing webhook | Deliveries fail for 24 hours and the endpoint is paused | Owner, Admins, and the webhook’s creator | Webhook, paused | Required | Proposed | R2 |
| INT-2a | A model you use retires on March 31 | A model used in the last 30 days gets a retirement date. Repeats at 30 days | Owner, Admins, and creators of keys that use it | Migration guide | Required | Partial | R2 |
| INT-2b | 7 days until {old model} stops working | 7 days before a model retires, still in use | Owner, Admins, and creators of keys that use it | Requests, filtered to the model | Required | Proposed | R2 |
| INT-2c | Requests to {old model} are failing | A retired model still receives requests | Owner, Admins, and creators of keys that use it | Requests, filtered to the model | Required | Proposed | R2 |
| INT-3 | Gen-4.5 tasks are slower than usual | An incident opens, changes or ends. Sample shows an open one | People who follow the status page | Status page, this incident | Optional | Partial | R2 |
| DOC-4 | New for developers in January | Monthly, if something shipped | People who subscribed | Developer blog | Promotional | Proposed | R1 |

### Enterprise

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ENT-1 | Northlight Enterprise is active | An Enterprise contract starts | Owner, Admins, Billing admins, and the contract’s billing contact | Enterprise setup checklist | Required | Proposed | R4 |
| ENT-2 | A new key rule starts February 1 | An Admin schedules a new rule for keys | Owner, Admins, and creators of keys that break the rule | Keys, filtered to affected keys | Required | Proposed | R4 |
| ENT-3a | Northlight has used 75% of its contract credits | 75% of a commitment is used. Repeats at 90% | Owner, Admins, Billing admins, and the contract’s billing contact | Contract usage | Required | Proposed | R4 |
| ENT-3b | Northlight has used all of its contract credits | 100% of a commitment is used | Owner, Admins, Billing admins, and the contract’s billing contact | Contract usage, commitment used | Required | Proposed | R4 |
| ENT-3c | Your Runway contract renews on July 1 | 90 days before a contract ends | Owner, Admins, Billing admins, and the contract’s billing contact | Contract, renewal | Required | Proposed | R4 |
| ENT-3d | 7 days left to change your Runway contract | 7 days before the last day to give notice | Owner, Admins, Billing admins, and the contract’s billing contact | Contract, renewal | Required | Proposed | R4 |
| ENT-4 | You now have access to Northlight on Runway | First login through single sign-on | The person who logged in | Project home | Required | Partial | R4 |
| ENT-5a | Invoice RW-2041 is ready | An Enterprise invoice is issued | Owner, Admins, Billing admins, and the contract’s billing contact | Billing, invoice due | Required | Proposed | R4 |
| ENT-5b | Invoice RW-2041 is overdue | An invoice is unpaid 1 day after its due date | Owner, Admins, Billing admins, and the contract’s billing contact | Billing, invoice overdue | Required | Proposed | R4 |
| ENT-5c | Pay invoice RW-2041 by February 26 to keep access | Undisputed and at least 30 days overdue. Sent at least 10 days before suspension | Owner, Admins, Billing admins, and the contract’s billing contact | Billing, suspension scheduled | Required | Proposed | R4 |
| ENT-5d | Payment received. Northlight is back on | A suspended contract is paid | Owner, Admins, Billing admins, and the contract’s billing contact | Billing, healthy | Required | Proposed | R4 |

<!-- map:end -->

## Build

```sh
node emails/build.mjs /tmp/emails   # HTML and text, one folder per language
node emails/map.mjs                 # updates the tables above
```

To change a sentence, edit `content.mjs`, then update the same key in each file in `emails/locales/`. Text that should stay the same in every language goes in `same.json`.

## Checked

- All 93 emails in five languages at 390 and 640 px: no overflow, no title over two lines, no wrapped button. English was also checked in dark.
- Colors, type and spacing against the design tokens, in light and dark, with the exceptions above.
- All images off.

Not checked: real email clients such as Gmail, Outlook and Apple Mail. The checks ran in Chromium only. Outlook on Windows ignores rounded corners, and some clients change dark colors themselves.

## Open questions for Runway

1. Are blocked requests charged? The docs disagree, so the copy says they "can use credits".
2. What does the API return when credits run out? The docs do not say.
3. How many blocked requests lead to a notice, a warning or a restriction?
4. After a suspension, does access end on a set date? Do the same keys work again after an appeal?
5. What happens to requests when an Enterprise commitment is used up? It depends on each contract.
6. What happens if nobody accepts new terms by the date?
7. Gift rules, including expiry and refunds, need a lawyer.
8. What happens to leftover credits and stored files when an account closes?

Where the answer is not known, the copy keeps a visible `{placeholder}`, so it cannot be sent by mistake.

### Something to know about the spend limit

Buying credits raises the tier at once, and the tier's monthly cap rises with it. From the published numbers, a customer reaches the next tier before reaching the current cap. **In practice only the Tier 5 cap of $100,000 in 30 days can stop a purchase**, so the purchase cap samples (LIM-1e, LIM-1f) use Tier 5.

## Sources

Read on December 29, 2026.

- Runway API docs: [tiers](https://docs.dev.runwayml.com/usage/tiers/), [autobilling](https://docs.dev.runwayml.com/usage/autobilling/), [setup](https://docs.dev.runwayml.com/guides/setup/), [pricing](https://docs.dev.runwayml.com/guides/pricing/), [moderation](https://docs.dev.runwayml.com/usage/moderation), [moderation in the API](https://docs.dev.runwayml.com/api-details/moderation/), [task failures](https://docs.dev.runwayml.com/errors/task-failures/), [troubleshooting](https://docs.dev.runwayml.com/errors/troubleshooting/), [organizations and roles](https://docs.dev.runwayml.com/usage/organizations-and-roles/)
- Runway policy: [usage policy](https://runway.com/safety/usage-policy), [account suspensions](https://runway.com/safety/account-suspensions)
- Runway Help Center: [Auto Refill](https://help.runwayml.com/hc/en-us/articles/52891343848851), [notifications](https://help.runwayml.com/hc/en-us/articles/4402074756499), [verification](https://help.runwayml.com/hc/en-us/articles/4402099755155), [language](https://help.runwayml.com/hc/en-us/articles/25563791920147)
- Google: [email sender guidelines](https://support.google.com/mail/answer/14229414)
