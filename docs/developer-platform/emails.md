# Developer account emails

Every email the developer platform sends, what triggers it, who gets it and which screen it matches. Flow IDs come from the [flow map](flow-map.md).

- **Paper file:** [Runway Dev · Emails](https://app.paper.design/file/01MB1TAD077V0A866Y0K2ZCYBH/Pa2)
- **Source:** `emails/content.mjs` (copy), `emails/template.mjs` (layout), `emails/locales/` (translations)
- **Size:** 138 emails in English, Japanese, Korean, French and Brazilian Portuguese, as HTML and plain text, light and dark. Nine have a second version for Developers who opted in, with a next step a Developer can take

These are designs. Nothing here sends email. Names, amounts and dates are samples, and each sample stands alone. In the samples, **Northlight** is the organization and **Storyboard app** is one of its projects.

## Status words

| Status | Meaning | Emails |
| --- | --- | --- |
| Live | Runway's public docs show this email, or the event it reports, exists today. The copy here is new | 7 |
| Partial | Only part of it is documented, such as an event with no email | 19 |
| Proposed | The feature or rule is new in this plan | 97 |

## What Runway sends today

Runway's existing onboarding emails cover the creative app. None that I found covers the API, billing, limits, keys or policy, so I could not compare the new emails with Runway's own versions of those.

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
| Button | 44 px high, 20 px side padding, 12 px radius, `#2c22fa` in light, `#3a55fb` in dark |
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

### Category line

The colored line above the title says how serious the email is. Red is for something that has stopped, or needs action now. Amber is a heads-up. "Action needed" is always red.

### Exceptions to the design system

- The header and footer stay black in both themes, to match Runway's current emails.
- Buttons are 44 px high with 20 px side padding, larger than in the console, because email is often read on a phone.

## Sending rules

1. **Required emails cannot be turned off.** They cover money, access, keys, policy and terms. They have no unsubscribe link, and the footer says why.
2. **Optional emails are off until chosen, with one exception.** ACC-3b, which tells someone their invitation was accepted, is on by default. Every one has a footer link that turns it off or opens Email settings.
3. **Promotional emails need consent and one-click unsubscribe.** These are the first request tip (ACC-1c) and the monthly release digest (DOC-4). Both also need Runway's postal address. The digest starts only after the subscriber confirms the address (DOC-4b).
4. **One email per event.** Limits send at 80% and 100%, once each per period. A payment incident sends one email per attempt, then one when it recovers. If the console can't confirm a one-time payment, the next email is the receipt (BIL-1) or the failure (BIL-3f).
5. **No email when nothing is needed.** Tasks marked `THROTTLED` are waiting for a free slot and run on their own. A single blocked request returns an error in the API and the console, not an email.
6. **Never include** a full API key, a prompt, an output or details about an end user.
7. **Every email has a matching screen**, so someone who misses the email still finds the problem in the console.
8. **Runway never emails someone who has not claimed a gift.** The sender shares the link. The first email to the recipient is PLY-8d, after they claim it.
9. **Send from a Runway domain with SPF, DKIM and DMARC.** Keep account mail separate from marketing mail, so complaints about one do not affect the other.
10. **A link in the email never unsubscribes by itself.** Some mail scanners open every link. The link opens a page with one **Turn off** button and no login (R3-ACC-7-03). The unsubscribe button in a mail app works at once, because it sends a POST request ([RFC 8058](https://www.rfc-editor.org/rfc/rfc8058)). Optional and promotional emails need the `List-Unsubscribe` and `List-Unsubscribe-Post` headers for that.

### Warning levels

| Subject | Emails |
| --- | --- |
| Daily limit, purchase cap, key cap, project cap | 80%, 100% |
| Balance | 7 days left at the recent rate, 1 day left, empty |
| Key expiry | 14 days, 3 days, 1 day, expired |
| Rotation | 1 day before the old key stops |
| Model retirement | Announcement, 30 days, 7 days, retired. Goes to organizations that used the model in the last 90 days, and names the projects and keys |
| Enterprise pilot | Credits at 80% and 100%. 5 days before it ends, then when it ends |
| Enterprise commitment | 75%, 90%, 100% |
| Enterprise renewal | 90 days before expiry, then 7 days before the last day to give notice |

The 3 day key, 30 day model and 90% commitment emails reuse the copy of the level before them with new numbers.

### Who gets what

| Subject | Sent to |
| --- | --- |
| Payments, balance, limits and project caps | Owner, Admins, Billing admins |
| Keys | Owner, Admins and the person who created the key |
| Policy notices, warnings, restrictions, suspensions | Owner and Admins only |
| Enterprise invoices | Owner, Admins, Billing admins and the invoice contact, who has no Runway account. For them, the button opens the invoice as a PDF |
| Recovery codes | Every Owner and Admin. The one-time code goes only to the Owner who is logging in |
| Terms changes, for the organization and yourself | Owner and Admins (ACC-4a, ACC-4b, ACC-4e, ACC-4f) |
| Terms changes, for yourself | Billing admins, Developers and Viewers (ACC-4c, ACC-4d) |

Enterprise organizations have their own contract, so they don't get the terms emails.

**Developers can opt in** to nine emails: BIL-3c, BIL-4a, BIL-4b, BIL-4c, LIM-1c, LIM-1d, LIM-1g, LIM-1h and LIM-3a. Their version has a different footer with a link to Email settings, so they can opt out again. Developers can't pay or raise a cap, so six of them (BIL-3c, BIL-4a, BIL-4b, BIL-4c, LIM-1g and LIM-1h) say who can. BIL-4a to BIL-4c also have an **Ask for credits** button. The files end in `-opted-in`.

### Organization or project

| Belongs to the organization | Belongs to a project |
| --- | --- |
| Balance, tier, daily limits, purchase cap, policy steps, members, closing | Keys, project cap, archiving |

### Requests that break the usage policy

| Step | Email | What happens to the API |
| --- | --- | --- |
| Several requests blocked | POL-2a | Nothing changes |
| It continues | POL-2b | Nothing changes yet. The email says what could happen |
| One model restricted | POL-2c | That model stops. The rest keep working |
| Organization suspended | POL-2d | All requests stop |
| Severe harm | POL-2e | All requests stop, and the text stays neutral |

No email promises that every step happens in order, because Runway may act at once. POL-2a to POL-2d name the rule, the project, the dates and whether a system or a person decided. The first three also name the key. POL-2e leaves out the rule and the reviewer on purpose. None gives the number of blocked requests that leads to the next step.

### Appeals

| Appeal of | Received | Restored | Decision stays |
| --- | --- | --- | --- |
| Suspended organization | POL-3a | POL-3c | POL-3d, POL-3e for severe harm, POL-3f for Enterprise, POL-3m for both |
| Restricted model | POL-3g | POL-3h | POL-3i |
| Removed creation | POL-3j | POL-3k | POL-3l |

POL-3b asks for more information on any appeal. POL-3e and POL-3m give no reason on purpose.

A creation removed after a copyright claim uses a counter-notice instead (PLY-7b). PLY-7c confirms it arrived, PLY-7d says the creation is public again and PLY-7e says it stays removed. The waiting period and the reason are marked examples, because they are legal points.

Someone who reported a creation can ask for a second review. PLY-9d and PLY-9e give that decision.

### Requests to an Owner or Admin

| Request | Asked | Approved | Declined | Expired |
| --- | --- | --- | --- | --- |
| Credits | ACC-8a | ACC-8b | ACC-8c | ACC-8d |
| Accept the terms | ACC-8e | ACC-8g | ACC-8h | ACC-8i |
| A different role | ACC-8f | ACC-6a | ACC-8h | ACC-8i |

ACC-8h and ACC-8i show a role request. A terms request uses the same layout with its own request row. Requests to accept the terms are not sent to Enterprise organizations.

### Usage exports

| What happened | Email |
| --- | --- |
| The file is ready | USE-5 |
| The export didn't finish | USE-5b |
| A monthly export failed 3 times | USE-5c |
| There were no rows to export | USE-5d |

Every export ends in one of these emails, because the Exports page says one is coming. A monthly export sends nothing after the first and second try.

### Changing your email address

The page always asks for a code, so it never shows whether another account uses the address. If the address is free, the email has the code (ACC-1a). If it already has an account, the email says so and has no code (ACC-7b). It doesn't name the account that asked. After a change, ACC-7 goes to the old address and the new one.

### Leaked keys

If Runway confirms the full key is public, it disables the key at once and sends KEY-4a. If it is less certain, nothing is disabled and KEY-4c asks the person to rotate or disable it.

## Languages

English (US) is the source. The other four are Japanese, Korean, French and Brazilian Portuguese.

**Runway's app is English only today**, according to its Help Center, so there were no existing translations or approved terms to reuse. These four are this plan's choice. Claude wrote the translations.

**Review status:** Andrew approved every translation on December 29, 2026, in three steps: the 824 texts in commit `74f1ae7`, the 133 newer ones up to `79bfae3`, and the last 151 up to `f717c20`. That covered all 1,070 texts at that commit. There are 1,194 now. He also approved later translation changes in advance, so a translation that changes after a review does not go back to him.

- Product names, model names, key names, code and URLs stay in English.
- Each file sets its `lang`. Japanese titles break between phrases, not inside words.
- The build fails if a string has no translation.

## All 138 emails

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
| BIL-3f | Your payment failed. No credits were added | A one-time payment fails after the console couldn’t confirm it | Owner, Admins, Billing admins | Billing, buy credits | Required | Proposed | R1 |

### Limits: getting close, reached and raised

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LIM-1a | Production web has used 80% of its monthly cap | A key reaches 80% of its monthly cap | Owner, Admins, and the key’s creator | Limits, cap near | Required | Proposed | R2 |
| LIM-1b | Production web has stopped: monthly cap reached | A key reaches its monthly cap | Owner, Admins, and the key’s creator | Limits, cap reached | Required | Proposed | R2 |
| LIM-1g | Storyboard app has used 80% of its monthly cap | A project reaches 80% of its monthly cap | Owner, Admins, Billing admins. Developers can opt in | Limits, cap near | Required | Proposed | R2 |
| LIM-1h | Storyboard app has stopped: monthly cap reached | A project reaches its monthly cap | Owner, Admins, Billing admins. Developers can opt in | Limits, cap reached | Required | Proposed | R2 |
| LIM-1c | Close to the daily limit for Gen-4.5 | The organization reaches 80% of a model’s daily limit | Owner, Admins, Billing admins. Developers can opt in. At most one a day per model | Limits, daily limit near | Required | Partial | R2 |
| LIM-1d | Daily limit reached for Gen-4.5 | First 429 for a model’s daily limit | Owner, Admins, Billing admins. Developers can opt in. At most one a day per model | Limits, daily limit reached | Required | Partial | R2 |
| LIM-1e | Northlight is close to its purchase cap | Purchases reach 80% of the tier’s 30-day cap | Owner, Admins, Billing admins | Billing, purchase cap near | Required | Proposed | R2 |
| LIM-1f | Northlight can’t buy more credits yet | Purchases reach the tier’s 30-day cap, or autobilling fails because of it | Owner, Admins, Billing admins | Billing, purchase cap reached | Required | Live | R2 |
| LIM-3a | Northlight moved up to Tier 3 | Purchases qualify the organization for the next usage tier | Owner, Admins, Billing admins. Developers can opt in | Limits, current tier | Required | Partial | R2 |
| LIM-3b | Your higher Gen-4.5 limit is on | Runway approves a request for a higher limit | The person who asked, Owner, Admins | Limits, current limits | Required | Proposed | R2 |
| LIM-3c | About your request for a higher limit | Runway declines a request for a higher limit | The person who asked, Owner, Admins | Limits, request declined | Required | Proposed | R2 |

### Requests and support

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-8a | Jonas Weber is asking for credits for Northlight | A member asks for credits | Owner, Admins, Billing admins | Billing, pending request | Required | Proposed | R3 |
| ACC-8b | Maya Chen added 5,000 credits | Someone approves a request for credits | The person who asked | Project home | Required | Proposed | R3 |
| ACC-8c | Your request for credits was declined | Someone declines a request for credits | The person who asked | Request, declined | Required | Proposed | R3 |
| ACC-8d | Nobody answered your request for credits | Nobody answers a request for credits for 7 days | The person who asked | Request, expired | Required | Proposed | R3 |
| ACC-9a | We got your message | Someone sends a support request | The person who wrote in | Support case | Required | Partial | R1 |
| ACC-9b | Re: Failed tasks in Northlight | Support replies | The person who wrote in | Support case | Required | Partial | R1 |
| ACC-8e | Jonas Weber is asking you to accept the Terms of Use | A member needs the terms accepted for the organization | Owner, Admins. Not sent to Enterprise organizations | Terms, pending request | Required | Proposed | R3 |
| ACC-8f | Sam Ortiz is asking for the Developer role | A member asks for a different role | Owner, Admins | Members, pending request | Required | Proposed | R3 |
| ACC-8g | The Terms of Use are accepted for Northlight | An Owner or Admin accepts the terms after a request. A new role sends ACC-6a | The person who asked. Not sent to Enterprise organizations | Playground | Required | Proposed | R3 |
| ACC-8h | Your request for access was declined | Someone declines a request for terms or access. Sample shows access | The person who asked | Request, declined | Required | Proposed | R3 |
| ACC-8i | Nobody answered your request for access | Nobody answers a request for terms or access for 7 days. Sample shows access | The person who asked | Request, expired | Required | Proposed | R3 |

### Policy: notice, restriction, suspension and appeal

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| POL-2a | Requests from Northlight are being blocked | Repeated policy blocks on one key | Owner, Admins | Key detail, policy warning | Required | Proposed | R2 |
| POL-2b | Requests from Northlight are still being blocked | Blocks continue after a notice | Owner, Admins | Key detail, policy warning | Required | Proposed | R2 |
| POL-2c | Gen-4.5 is turned off for Northlight | Continued blocks on one model | Owner, Admins | Model restricted, with appeal | Required | Proposed | R2 |
| POL-2d | Northlight has been suspended | Serious or continued violation | Owner, Admins | Organization suspended, with appeal | Required | Partial | R2 |
| POL-2e | Your Runway account has been suspended | Severe harm. Goes straight to suspension, with no detail | Owner, Admins | Account suspended | Required | Partial | R2 |
| POL-2f | Gen-4.5 is back on for Northlight | A model restriction ends without an appeal | Owner, Admins | Models, restriction lifted | Required | Proposed | R2 |
| POL-3a | We got your appeal for Northlight | An appeal of a suspension is submitted | The person who appealed, Owner, Admins | Appeal status, received | Required | Partial | R2 |
| POL-3b | We need more details for your appeal | The reviewer needs more information about any appeal | The person who appealed, Owner, Admins | Appeal status, more information needed | Required | Proposed | R2 |
| POL-3c | Northlight is restored | The suspension is lifted after an appeal | The person who appealed, Owner, Admins | Appeal status, restored | Required | Partial | R2 |
| POL-3d | Decision on your appeal for Northlight | The suspension stays after an appeal, standard terms | The person who appealed, Owner, Admins | Appeal status, suspension stays | Required | Partial | R2 |
| POL-3e | Decision on your appeal | The suspension stays after an appeal, severe harm. Leaves out the reason on purpose | The person who appealed, Owner, Admins | Appeal status, suspension stays | Required | Partial | R2 |
| POL-3f | Decision on your appeal for Northlight | The suspension stays after an appeal, Enterprise contract | The person who appealed, Owner, Admins | Appeal status, suspension stays | Required | Proposed | R4 |
| POL-3g | We got your appeal for Gen-4.5 | An appeal of a model restriction is submitted | The person who appealed, Owner, Admins | Appeal status, received | Required | Proposed | R2 |
| POL-3h | Gen-4.5 is back on for Northlight | A model restriction is lifted after an appeal | The person who appealed, Owner, Admins | Appeal status, restored | Required | Proposed | R2 |
| POL-3i | Decision on your appeal for Gen-4.5 | A model restriction stays after an appeal | The person who appealed, Owner, Admins | Appeal status, restriction stays | Required | Proposed | R2 |
| POL-3j | We got your appeal for a removed creation | An appeal of a removed creation is submitted | The person who shared it | Appeal status, received | Required | Proposed | R3 |
| POL-3k | Your creation is public again | A removed creation is restored after an appeal | The person who shared it | Appeal status, restored | Required | Proposed | R3 |
| POL-3l | Decision on your appeal for a removed creation | A creation stays removed after an appeal | The person who shared it | Appeal status, removal stays | Required | Proposed | R3 |
| POL-3m | Decision on your appeal | The suspension stays after an appeal, severe harm, Enterprise contract. Leaves out the reason on purpose | The person who appealed, Owner, Admins | Appeal status, suspension stays | Required | Proposed | R4 |

### Keys: created, expiring, rotated and exposed

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| KEY-1 | New API key for Storyboard app: Production web | A production API key is created | Owner, Admins, and the key’s creator | Key detail | Required | Proposed | R1 |
| KEY-3 | Your old key stops tomorrow and is still in use | 1 day before a rotated key stops, if it still gets traffic | Owner, Admins, and the key’s creator | Key detail, rotation | Required | Proposed | R2 |
| KEY-4a | We disabled a leaked key: Production web | Runway confirms the full key is public and disables it | The key’s creator, Owner, Admins | Key detail, disabled | Required | Proposed | R1 |
| KEY-4b | Production web was disabled | Someone disables a production key | Owner, Admins, and the key’s creator | Key detail, disabled | Required | Proposed | R1 |
| KEY-4c | Check this key: Production web may be public | Someone reports a possible leak that Runway can’t confirm | The key’s creator, Owner, Admins | Key detail, possible leak | Required | Proposed | R1 |
| KEY-5a | Production web expires in 14 days | 14 days before a key in use expires. Repeats at 3 days | Owner, Admins, and the key’s creator | Key detail, rotate | Required | Proposed | R2 |
| KEY-5b | Production web expires tomorrow | 1 day before a key in use expires | Owner, Admins, and the key’s creator | Key detail, rotate | Required | Proposed | R2 |
| KEY-5c | Production web expired and requests are failing | An expired key still receives requests | Owner, Admins, and the key’s creator | Key detail, expired | Required | Proposed | R2 |
| KEY-6 | Jonas Weber left, but 2 of their keys still work | A member with active keys leaves or is removed | Owner, Admins | Keys, filtered to that creator | Required | Partial | R3 |
| KEY-4d | Check this key: unusual use of Production web | Runway sees unusual use of a key that it can’t confirm | The key’s creator, Owner, Admins | Key detail, unusual use | Required | Proposed | R1 |
| KEY-5d | An unused key expires in 14 days: Old test | 14 days before an unused key expires. Repeats at 3 days and 1 day | Owner, Admins, and the key’s creator | Key detail, rotate | Required | Proposed | R2 |

### Account: sign up, log in and terms

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-1a | 48219036 is your Runway code | Sign-up, or a new login email | The address being verified | Sign up, enter code | Required | Live | R1 |
| ACC-1b | Storyboard app is ready. Make your first request | First project is created | The Owner | Project home, first steps | Required | Proposed | R1 |
| ACC-1c | Need a hand with your first request? | No successful request 3 days after the first key. Sent once | The key’s creator | Quickstart | Promotional | Proposed | R2 |
| ACC-2a | Reset your Runway password | Someone asks to reset a password | The account holder | Choose a new password | Required | Partial | R1 |
| ACC-2b | New login to your Runway account | Login from a device we haven’t seen | The account holder | Account, security | Required | Proposed | R1 |
| ACC-7 | Your Runway email address changed | The email address on an account changes | The old address and the new one | Account, notifications | Required | Proposed | R2 |
| ACC-7b | You already have a Runway account | Someone changes their email to an address that already has an account. Sent instead of the code | The address they entered | Log in | Required | Proposed | R2 |
| ACC-4a | Please review our updated Terms of Use | Terms change in a way that needs acceptance | Owner, Admins. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |
| ACC-4b | 7 days left to accept the updated Terms of Use | 7 days before new terms take effect, still not accepted | Owner, Admins. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |
| ACC-4c | Please review our updated Terms of Use | Terms change in a way that needs acceptance | Billing admins, Developers, Viewers. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |
| ACC-4d | 7 days left to accept the updated Terms of Use | 7 days before new terms take effect, this person hasn’t accepted | Billing admins, Developers, Viewers. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |
| ACC-4e | 7 days left to accept the new terms and prices | 7 days before new terms that change prices take effect, still not accepted | Owner, Admins. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |
| ACC-4f | 7 days left to accept the new autobilling terms | 7 days before new terms that change autobilling, but not prices, take effect, still not accepted | Owner, Admins. Not sent to Enterprise organizations | Review changed terms | Required | Proposed | R2 |

### Team and projects

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ACC-3a | Maya Chen invited you to Northlight on Runway | An Owner or Admin invites someone | The invited address | Accept invitation | Required | Live | R3 |
| ACC-3b | Jonas Weber joined Northlight | Someone accepts an invitation | The person who invited them | Members | Optional | Proposed | R3 |
| ACC-5 | Northlight is now a team | The first invited person joins a one-person organization | The Owner | Project home, Team view | Required | Proposed | R3 |
| ACC-6a | Your role in Northlight is now Billing admin | A member’s role changes | The member | Project home | Required | Proposed | R3 |
| ACC-6b | Maya Chen wants to make you the owner of Northlight | An Owner asks someone to take over the organization | The proposed new owner | Transfer, accept or decline | Required | Proposed | R3 |
| ACC-6c | Northlight is closed | The Owner closes the organization | Owner, Admins, Billing admins | Closed organization | Required | Proposed | R3 |
| ACC-6d | Mei Tanaka is now the owner of Northlight | Someone accepts a request to take over the organization | The previous Owner, Admins, Billing admins | Organization settings | Required | Proposed | R3 |
| ACC-6e | Mei Tanaka didn’t take over Northlight | The person asked to take over declines, or doesn’t answer in 7 days. The Answer row says Declined or No answer | The Owner | Organization settings, transfer ended | Required | Proposed | R3 |
| ACC-6f | Northlight is open again | The Owner reopens a closed organization | Owner, Admins, Billing admins | Project home | Required | Proposed | R3 |
| PRJ-2 | Catalog tests was archived | A project is archived | Owner, Admins, and creators of its keys | Archived project, restore | Required | Proposed | R2 |

### Playground: sharing, gifts and checks

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| PLY-2a | Your check is done | An identity or age check passes after the person left | The person who took the check | Playground, model unlocked | Required | Proposed | R1 |
| PLY-2b | We couldn’t complete your check | An identity or age check doesn’t pass | The person who took the check | Playground, model locked | Required | Proposed | R1 |
| PLY-7 | We removed a creation you shared | A shared creation is taken down | The creation’s owner | Creation, removed, with appeal | Required | Proposed | R3 |
| PLY-7b | We removed a creation after a copyright claim | A shared creation is taken down after a copyright claim | The creation’s owner | Creation, removed, with counter-notice | Required | Proposed | R3 |
| PLY-8b | Your gift is ready to share | A gift is created | The sender | Gifts, waiting to be claimed | Required | Proposed | R3 |
| PLY-8c | Your gift hasn’t been claimed yet | A gift is still unclaimed 5 days before it returns | The sender | Gifts, waiting to be claimed | Required | Proposed | R3 |
| PLY-8d | 1,000 gifted credits are in your account | A gift is claimed | The recipient | Playground, gifted balance | Required | Proposed | R3 |
| PLY-8e | Your gift wasn’t claimed. Credits returned | A gift is unclaimed after 30 days | The sender | Billing, purchased balance | Required | Proposed | R3 |
| PLY-8f | You earned 250 credits | The recipient’s first purchase clears | The sender | Billing, promotional balance | Required | Proposed | R3 |
| PLY-9a | We got your report | Someone reports a shared creation and leaves an email | The person who reported it | Report status | Required | Proposed | R3 |
| PLY-9b | Decision on your report | The report is decided and the creation is removed | The person who reported it | Report status, decided | Required | Proposed | R3 |
| PLY-9c | Decision on your report | The report is decided and the creation stays | The person who reported it | Report status, decided | Required | Proposed | R3 |
| PLY-7c | We got your counter-notice | The creation’s owner sends a counter-notice | The creation’s owner | Creation, counter-notice received | Required | Proposed | R3 |
| PLY-7d | Your creation is public again | A creation is restored after a counter-notice | The creation’s owner | Creation, public | Required | Proposed | R3 |
| PLY-7e | Update on your counter-notice | A creation stays removed after a counter-notice | The creation’s owner | Creation, removed, counter-notice update | Required | Proposed | R3 |
| PLY-9d | Decision on your second review | A second review of a report removes the creation | The person who reported it | Report status, second decision | Required | Proposed | R3 |
| PLY-9e | Decision on your second review | A second review of a report keeps the creation | The person who reported it | Report status, second decision | Required | Proposed | R3 |

### Usage, models, webhooks and releases

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| USE-2 | Production web is slower than usual | A performance alert someone set up is crossed | Members who turned the alert on | Performance, this key and hour | Optional | Proposed | R2 |
| USE-4 | Northlight last week: 15,260 credits used | Mondays, if the organization had traffic | Members who turned it on | Usage, last 7 days | Optional | Proposed | R3 |
| USE-5 | Your usage export is ready | An export is ready, including a monthly one | The person who asked for it | Exports, login required | Required | Proposed | R3 |
| USE-5b | We couldn’t finish your usage export | An export doesn’t finish | The person who asked for it | Exports, didn’t finish | Required | Proposed | R3 |
| USE-5c | Your monthly usage export didn’t finish | A monthly export fails 3 times | The person who set it up | Exports, monthly export didn’t finish | Required | Proposed | R3 |
| USE-5d | There was nothing to export | An export has no rows, including a monthly one | The person who asked for it | Exports, no rows | Required | Proposed | R3 |
| INT-1 | We paused a failing webhook | Deliveries fail for 24 hours and the endpoint is paused | Owner, Admins, and the webhook’s creator | Webhook, paused | Required | Proposed | R2 |
| INT-2a | A model you use retires on March 31 | A model used in the last 90 days gets a retirement date. Repeats at 30 days | Owner, Admins, and creators of keys that use it | Migration guide | Required | Partial | R2 |
| INT-2b | 7 days until Example Model 1 stops working | 7 days before a model retires, still in use | Owner, Admins, and creators of keys that use it | Requests, filtered to the model | Required | Proposed | R2 |
| INT-2c | Requests to Example Model 1 are failing | A retired model still receives requests | Owner, Admins, and creators of keys that use it | Requests, filtered to the model | Required | Proposed | R2 |
| INT-3 | Gen-4.5 tasks are slower than usual | An incident opens | People who follow the status page | Status page, this incident | Optional | Partial | R2 |
| DOC-4 | New for developers in January | Monthly, if something shipped | People who subscribed | Developer blog | Promotional | Proposed | R1 |
| DOC-4b | Confirm your developer updates | Someone subscribes to developer updates | The address being confirmed | Developer blog, subscribed | Required | Proposed | R1 |
| INT-3b | Update: Gen-4.5 tasks are still slow | An open incident changes | People who follow the status page | Status page, this incident | Optional | Partial | R2 |
| INT-3c | Resolved: Gen-4.5 tasks are back to normal | An incident ends | People who follow the status page | Status page, this incident | Optional | Partial | R2 |

### Enterprise

| ID | Subject | Sent when | Sent to | Matching screen | Type | Status | Release |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ENT-1 | Northlight Enterprise is active | An Enterprise contract starts | Owner, Admins, Billing admins | Enterprise setup checklist | Required | Proposed | R4 |
| ENT-1b | Northlight has used 80% of its pilot credits | 80% of the pilot’s credits are used | Owner, Admins, Billing admins | Enterprise pilot | Required | Proposed | R4 |
| ENT-1c | Northlight’s pilot credits have run out | The pilot’s credits run out before its end date | Owner, Admins, Billing admins | Enterprise pilot | Required | Proposed | R4 |
| ENT-1d | Your Enterprise pilot ends in 5 days | 5 days before a pilot ends, with no contract signed | Owner, Admins, Billing admins | Enterprise pilot, ending | Required | Proposed | R4 |
| ENT-1e | Your Enterprise pilot has ended | A pilot ends and no contract has started | Owner, Admins, Billing admins | Enterprise pilot, ended | Required | Proposed | R4 |
| ENT-2 | A new key rule starts February 1 | An Admin schedules a new rule for keys | Owner, Admins, and creators of keys that break the rule | Keys, filtered to affected keys | Required | Proposed | R4 |
| ENT-2b | 73051862 is your Runway code | An Owner enters a correct recovery code | The Owner who is logging in | Company login, check your email | Required | Proposed | R4 |
| ENT-2c | Maya Chen logged in with a recovery code | An Owner logs in with a recovery code | Every other Owner and Admin | Audit log | Required | Proposed | R4 |
| ENT-2d | Too many wrong recovery codes for Northlight | 5 wrong recovery codes in a row | Every Owner and Admin | Audit log | Required | Proposed | R4 |
| ENT-2e | The new key rule now starts March 1 | An Admin moves the start of a key rule | Owner, Admins, and creators of keys that break the rule | Keys, filtered to affected keys | Required | Proposed | R4 |
| ENT-3a | Northlight has used 75% of its contract credits | 75% of a commitment is used. Repeats at 90% | Owner, Admins, Billing admins | Contract usage | Required | Proposed | R4 |
| ENT-3b | Northlight has used all of its contract credits | 100% of a commitment is used | Owner, Admins, Billing admins | Contract usage, commitment used | Required | Proposed | R4 |
| ENT-3c | Your Runway contract renews on May 17 | 90 days before a contract ends | Owner, Admins, Billing admins | Contract, renewal | Required | Proposed | R4 |
| ENT-3d | 7 days left to change your Runway contract | 7 days before the last day to give notice | Owner, Admins, Billing admins | Contract, renewal | Required | Proposed | R4 |
| ENT-4 | You now have access to Northlight on Runway | First login through single sign-on | The person who logged in | Project home | Required | Partial | R4 |
| ENT-5a | Invoice INV-2041 is ready | An Enterprise invoice is issued | Owner, Admins, Billing admins, and the invoice contact | Billing, invoice due. Invoice contact: the invoice PDF | Required | Proposed | R4 |
| ENT-5b | Invoice INV-2041 is overdue | An invoice is unpaid 1 day after its due date | Owner, Admins, Billing admins, and the invoice contact | Billing, invoice overdue. Invoice contact: the invoice PDF | Required | Proposed | R4 |
| ENT-5c | Pay invoice INV-2041 by January 28 to keep access | Undisputed and at least 30 days overdue. Sent at least 10 days before suspension | Owner, Admins, Billing admins, and the invoice contact | Billing, suspension scheduled. Invoice contact: the invoice PDF | Required | Proposed | R4 |
| ENT-5d | Payment received. Northlight is back on | A suspended contract is paid | Owner, Admins, Billing admins, and the invoice contact | Billing, healthy. Invoice contact: the receipt PDF | Required | Proposed | R4 |

<!-- map:end -->

## Build

```sh
node emails/build.mjs /tmp/emails   # HTML and text, one folder per language
node emails/map.mjs                 # updates the tables above
```

To change a sentence, edit `content.mjs`, then update the same key in each file in `emails/locales/`. Text that should stay the same in every language goes in `same.json`.

## Checked

- All 138 emails in five languages at 390 and 640 px, plus the nine opted-in versions: no overflow, no title over two lines, no wrapped button. English was also checked in dark.
- The same files at 320 and 360 px, and with text at 200% at 320, 360, 375, 390, 412, 430 and 640 px: nothing is cut off or covered. Below 360 px, detail labels sit above their values.
- Colors, type and spacing against the design tokens, in light and dark, with the exceptions above.
- Every date with a month and a day stays on one line, in all five languages at 360, 390 and 640 px.
- The contrast of every text, 28,898 in all, in light and dark: the lowest is 5.4:1.
- All images off, on all 138 emails in English and the nine opted-in versions.

Not checked: screen readers, and real email clients such as Gmail, Outlook and Apple Mail. The checks ran in Chromium only. Outlook on Windows ignores rounded corners, and some clients change dark colors themselves.

## Open questions for Runway

1. Are blocked requests charged? The docs disagree, so the copy says they "can use credits".
2. What does the API return when credits run out? The docs do not say.
3. How many blocked requests lead to a notice, a warning or a restriction?
4. After a suspension, does access end on a set date? Do the same keys work again after an appeal?
5. What happens to requests when an Enterprise commitment is used up? It depends on each contract.
6. What happens if nobody accepts new terms by the date?
7. Gift rules, including expiry and refunds, need a lawyer.
8. What happens to leftover credits and stored files when an account closes?

### Example values we assumed

Only Runway can settle these. The emails show an example in braces, such as `{Example: February 20}`, so nobody takes it for a fact. The legal and product reviews agreed the wording on December 29, 2026. Replace each one before real use.

| Emails | Example shown |
| --- | --- |
| POL-2d, POL-3d to POL-3f, POL-3i, POL-3l, POL-3m, PLY-9c, PLY-9e | In the EU, someone may be able to use an independent dispute body or go to court |
| POL-3d, POL-3e | Access ends on February 20. Remaining credits can't be used, and support answers questions about them |
| ACC-4b | If nobody accepts by March 1, the playground, new keys and purchases pause. Existing keys and autobilling keep working, and using them after that date counts as accepting |
| ACC-4d | The same pause, for one person |
| ACC-4e | If the new terms change prices, autobilling pauses too. Existing keys keep working at today's prices until someone accepts, and calls stop when credits run out |
| ACC-4f | If only autobilling changes, it pauses too, and calls stop when credits run out. Using existing keys after that date counts as accepting, but doesn't turn autobilling back on |
| ACC-6c | A closed organization can be reopened for 30 days. After that, stored files are deleted |
| PLY-7b | Copyright notices go to copyright@example.com |
| PLY-7c | Under US law, the page comes back 10 to 14 business days after the counter-notice, unless the person who made the claim goes to court |
| PLY-7d | Restored on January 27 |
| PLY-7e | The claimant has gone to court, and legal advice may help |
| ACC-1c, DOC-4 | Runway's postal address is 100 Example Street, New York, NY 10001 |
| ENT-3b | Requests keep working after a commitment is used up, and extra use is invoiced |

If one update changes both prices and autobilling, send ACC-4e, not ACC-4f, because its price rule protects the customer more.

Some lines appear only when they apply: whether prices or autobilling change (ACC-4a), the right to reject an arbitration change (ACC-4a to ACC-4f), and not suspending access over a disputed amount (ENT-5c).

Retirement dates and support replies are samples instead. INT-2a to INT-2c use made-up names, Example Model 1 and Example Model 2, so nobody reads them as a real retirement.

### Something to know about the spend limit

Buying credits raises the tier at once, and the tier's monthly cap rises with it. From the published numbers, purchases that add up over time reach the next tier before they reach the current cap, until Tier 5 and its cap of $100,000 in 30 days. The purchase cap samples (LIM-1e, LIM-1f) use Tier 5 for that reason.

One large purchase can still be blocked at any tier. For example, $150 is over the $100 cap at Tier 1.

## Sources

Read on December 29, 2026.

- Runway API docs: [tiers](https://docs.dev.runwayml.com/usage/tiers/), [autobilling](https://docs.dev.runwayml.com/usage/autobilling/), [setup](https://docs.dev.runwayml.com/guides/setup/), [pricing](https://docs.dev.runwayml.com/guides/pricing/), [moderation](https://docs.dev.runwayml.com/usage/moderation), [moderation in the API](https://docs.dev.runwayml.com/api-details/moderation/), [task failures](https://docs.dev.runwayml.com/errors/task-failures/), [troubleshooting](https://docs.dev.runwayml.com/errors/troubleshooting/), [organizations and roles](https://docs.dev.runwayml.com/usage/organizations-and-roles/)
- Runway policy: [usage policy](https://runway.com/safety/usage-policy), [account suspensions](https://runway.com/safety/account-suspensions)
- Runway Help Center: [Auto Refill](https://help.runwayml.com/hc/en-us/articles/52891343848851), [notifications](https://help.runwayml.com/hc/en-us/articles/4402074756499), [verification](https://help.runwayml.com/hc/en-us/articles/4402099755155), [language](https://help.runwayml.com/hc/en-us/articles/25563791920147)
- Google: [email sender guidelines](https://support.google.com/mail/answer/14229414)
