# Terms, policy and legal requirements

Requirements for the design threads, drawn from Runway's published terms and the main laws that touch these flows. Pages were read on December 29, 2026. Dates in brackets are each document's own "last updated" date.

**This is research by Claude, not legal advice.** A lawyer has to approve anything that would ship. This project is an independent concept, so nothing here is Runway's position.

How to read the labels:

- **Published** is stated in a Runway or model provider document linked here.
- **Law** is a legal rule, with a link to the source we read. Many of these are regulator pages or law firm summaries, not the statute.
- **Proposed** is our design recommendation.
- **Lawyer** means the answer changes the design and we can't settle it.

Most pages were read through a tool that summarizes them, so check exact wording at the link before quoting it. Quotation marks here are used only for text the tool returned as an exact quote.

## The ten that change designs

1. Accept terms with an unticked checkbox and a button that says what it does. Never by closing the modal.
2. Runway can suspend immediately and without notice. Warnings are our proposal, so never write copy that promises one.
3. Blocked requests can use credits, and Runway's pages disagree on when. Say so before the first run, and show the actual charge on each refusal.
4. Under the standard terms Runway may train on inputs and outputs. Under Enterprise terms it may not. Never write "we don't train on your data" without checking the plan.
5. Moving a creation from an Enterprise workspace into a standard developer project could change which of those rules applies. Warn first and let admins block it.
6. Do not collect ID by default. Nothing we read requires a driver's license for a developer website.
7. Gifts paid from purchased credits may be treated as gift cards. Once claimed, they must not expire.
8. Every shared page needs a Report control that works without an account, and a process that can remove intimate imagery within 48 hours.
9. Usage analytics should show metadata by default. Prompts and media are a separate permission.
10. The concept site stays unindexed and never accepts real account, card or key details. Andrew decided on December 29, 2026 to drop the visible "independent concept" label.

## Which terms apply

| Customer | Governing terms | Training on content | Attribution |
| --- | --- | --- | --- |
| Individual, Pro, Team and self-serve API | [Terms of Use](https://runway.com/terms-of-use) [October 23, 2026] | Allowed. §4.4: "Inputs and Outputs may be used by the Company to train and improve its AI models". We found no opt-out on the page. | Apps shown to end users "must prominently display “Powered by Runway” and link to runway.com" (§1) |
| Enterprise contract | [Enterprise Services Terms](https://runway.com/enterprise-terms) [June 1, 2026] | Not allowed. §5.2: "Runway may not use Customer Content as training data for the Services." | None found in these terms. The order form may differ. |

Both sit alongside the [Usage Policy](https://runway.com/safety/usage-policy) [March 6, 2026] and the [Privacy Policy](https://runway.com/privacy-policy) [October 23, 2026]. No separate API terms document was found. The Terms of Use cover the API.

**Conflict to route around:** the Terms say to link to runway.com, while the [attribution page](https://docs.dev.runwayml.com/usage/attribution) says Runwayml.com. Use runway.com, because the Terms are the contract.

Enterprise facts that shape screens, from the Enterprise Services Terms:

- Contracts renew for one-year terms unless either side gives written notice at least 60 days before the order expires, or the order says otherwise (§10.1). Show that notice date, not only the renewal date.
- Usage limits come from the order (§2.1). The terms don't mention overage, so whether calls stop or are billed past the commitment is a contract question. Label either behavior as an example.
- Overdue balances may carry a finance charge of 1.5% a month (§4.1). Suspension for non-payment needs an undisputed fee 30 or more days overdue, and at least 10 days' prior notice (§10.3).
- The terms conflict on changes. The preamble says updates are "effective upon posting" and that continued use is acceptance. Section 11.9 says no modification is effective unless it is in writing and signed by both parties. The page doesn't reconcile them. Design a notice of posted changes, and don't say that continued use accepts them.

Other published rules the docs should state plainly:

- The developer is responsible for everything done with their keys, and must not share them (§2.1).
- The developer's own users must be bound by an enforceable end user agreement (§2.5).
- Outputs may not be used to build or train competing products (§5(viii)).
- Users must be at least 13, and under-18s need a parent or guardian's permission (§2.2).

## 1. Terms acceptance

Covers ACC-1, ACC-4 and PLY-2.

**Law.** In [Godun v. JustAnswer](https://www.fenwick.com/insights/publications/ninth-circuit-reinforces-stricter-standards-for-online-user-agreements) (Ninth Circuit, April 15, 2025) terms were not enforceable. The notice was small, low in contrast or far from the button, and the button text didn't match the notice. There is no official checklist, and courts look at the whole screen.

| ID | Requirement | Basis |
| --- | --- | --- |
| T1 | One unticked checkbox next to the primary button. The button is disabled, with the reason given in text, until it is ticked. | Law, Proposed |
| T2 | The button repeats the checkbox's wording: "Agree and continue". Not "Get started" or "Generate". | Law |
| T3 | Links to the Terms and Usage Policy are visibly links, in body-size text at normal contrast, beside the checkbox. The Privacy Policy is linked as information, not as something agreed to. | Law, Proposed |
| T4 | Decline is a visible button. Declining keeps docs, prices and code samples open and keeps the draft prompt. | Proposed |
| T5 | Closing the modal, pressing Escape or tapping outside counts as declining. | Proposed |
| T6 | The summary states moderation cost, training, and responsibility for keys. It says the full documents control. | Proposed |
| T7 | Record person, organization, document, version, time, language shown and method. Show this history under Organization, Policy. | Proposed |
| T8 | Only an owner or admin accepts for an organization. Members see "Waiting for an admin" and still accept the Terms of Use and Usage Policy for themselves. Enterprise members accept only the Usage Policy. | Proposed, Lawyer |
| T9 | Changed terms show what changed, the effective date and a link to the earlier version. Changes to the arbitration clause need their own line, because the Terms allow 30 days from the effective date to reject them, by mailed letter (§16.11). Agreeing in the modal must not read as giving up that right. | Published, Proposed |
| T10 | Enterprise organizations never see the standard terms modal, because their contract governs. | Published, Proposed |
| T11 | Translated modals say which language version controls. | Lawyer |
| T12 | Ask once per version, before the first playground run, first key, first purchase or first gift claim, whichever comes first. Sign-up only links to the terms. A Billing admin who reaches checkout first sees "Waiting for an admin" if nobody has accepted for the organization (T8). | Proposed, agreed with product |

Runway's Terms treat continued use as acceptance of a change. Asking again is stricter than Runway's own rule, and we recommend it.

### Draft modal

> **Before your first run**
>
> - **Blocked requests can use credits.** This applies when a request breaks the Usage Policy. You'll see the charge on each one.
> - **Runway may use your content.** On this plan, inputs and outputs may be used to train and improve Runway's models.
> - **You're responsible for your keys.** That includes anything other people make with them.
>
> This is a summary. The full documents apply.
>
> ☐ I agree to the Terms of Use and the Usage Policy, and I'm allowed to accept them for {organization}.
>
> [Agree and continue] [Not now]
>
> Privacy Policy

For an individual account, end the checkbox sentence after "Usage Policy". The second bullet is only for organizations on the standard terms.

## 2. Model rules

Runway's [model list](https://docs.dev.runwayml.com/guides/models/) includes models from Google, ByteDance, Kling, OpenAI, ElevenLabs and others. It states no per-model restrictions. Runway's agreements with those providers aren't public, so the provider rules below show what kinds of rules exist. They don't prove which ones reach a Runway API customer.

| Provider | Rule on its own service | Design consequence |
| --- | --- | --- |
| OpenAI | May require [organization or ID verification](https://help.openai.com/en/articles/10910291) for some models. Mobile driver's licenses and scans are not accepted. | A "verification required" state on the model |
| Google | [Gemini API terms](https://ai.google.dev/gemini-api/terms) [April 28, 2026]: users must be 18 or older, and apps can't be directed at or likely used by under-18s. | An 18+ label and confirmation. Stricter than Runway's 13. |
| ByteDance | [BytePlus rules](https://docs.byteplus.com/en/docs/ModelArk/BytePlus_Real_Person_Verification_H5_and_API_Usage_Rules) for real-person checks need explicit consent, with no pre-ticked boxes or bundling. [Venice](https://docs.venice.ai/guides/media/seedance-face-consent), a reseller, asks for three confirmations when it detects a face, and doesn't charge for the prompt to confirm. | A consent step when a real face is uploaded |
| ElevenLabs | Has its own [use policy](https://elevenlabs.io/use-policy) [October 9, 2026], covering impersonation and minors. The full text wasn't readable. | A voice consent step for cloned voices |

| ID | Requirement | Basis |
| --- | --- | --- |
| M1 | Each model page has a "Usage rules" block: provider, extra terms, age, face and voice rules, region. Empty fields read "No extra rules published", not "None". | Proposed |
| M2 | Extra model terms are accepted once per organization for each version, in a separate step from the main terms. | Proposed, Lawyer |
| M3 | Uploading a recognizable person asks: "This is me, or I have this person's permission". Ask per upload, since permission is about the person shown, not the model. | Published, Proposed |
| M4 | Characters cannot use the face or voice of anyone under 18. State it in the uploader, before a file is chosen. | [Published](https://runway.com/safety/usage-policy) |
| M5 | Consent never overrides a block. Don't offer "confirm and retry" on a policy rejection. | Proposed |
| M6 | Enterprise admins can already turn third-party models on and off [one by one](https://help.runwayml.com/hc/en-us/articles/51248305153683-Enterprise-FAQ-Third-party-Models-in-Runway). Show "Turned off by your admin", not an error. | Published |

## 3. "License collection depending on state"

Andrew confirmed on December 29, 2026 that this means an ID or age check by location. Design it as a step that is off by default and appears only when a rule triggers it. The other two readings are recorded here for reference and are not in scope.

| Reading | What we found | What it needs |
| --- | --- | --- |
| **ID or age check by location** (confirmed) | The new [app store age laws](https://securityboulevard.com/2026/12/app-store-age-laws-what-changes-on-january-1-2027/) in Texas, Alabama, Utah, Louisiana and California apply to app stores, operating systems and app developers. That source reads California's as not reaching websites. None was described as making developers collect a driver's license. Some model providers do ask for ID. | A step that appears only when a rule triggers it |
| **Business or tax documents by US state** | [About 20 states and DC](https://stripe.com/resources/more/software-sales-tax-for-saas-companies) tax software subscriptions, and some treat business use differently. Exempt buyers normally provide a certificate. Runway already says sales tax [may apply](https://docs.dev.runwayml.com/guides/pricing/). | A tax section in billing: address, business details, certificate upload, pending, accepted, expired |
| **Model or commercial license** | Black Forest Labs sells a [commercial license](https://bfl.ai/legal/self-hosted-commercial-license-terms) for models that customers host themselves. Runway's API is hosted, and its Terms don't restrict commercial use of outputs. | Probably nothing beyond M2 |

States to draw: choose location, check not needed, check needed and why, choose a method, handed off, verified, could not verify, refused, and unavailable in this location. Use a sample rule in the designs, such as "This model requires ID verification". Don't name a US state as requiring ID, because we found none that does for a developer website.

When a check is triggered:

| ID | Requirement | Basis |
| --- | --- | --- |
| L1 | Say which rule requires it, which models it unlocks and what happens on refusal, before asking for anything. | Proposed |
| L2 | Hand off to a specialist provider. Store the result, date and rule. Never store the image or license number. | Proposed |
| L3 | Accept other government ID. Not everyone has a driver's license. | Proposed |
| L4 | A selfie or face match needs its own written consent screen and a published deletion schedule. The screen names the company doing the scan, the purpose and [how long the scan is kept](https://ilga.gov/legislation/ilcs/documents/074000140K15.htm). [Illinois](https://www.venable.com/insights/publications/2026/07/biometric-data-in-focus-what-businesses-need) lets individuals sue. Texas and Washington also require consent. | Law |
| L5 | Block only the affected models. | Proposed |

A lawyer should confirm the current state list before launch, because several of these laws start in 2027 or are in court.

## 4. Disallowed requests, warnings and suspension

Covers POL-1 to POL-3, and the policy emails.

**What Runway publishes:**

- Moderated requests return `FAILED`. Too many lead to suspension of the account.
- Runway's pages conflict on cost. The [moderation page](https://docs.dev.runwayml.com/api-details/moderation/) says "Moderated generations have the same credit cost as successful generations." The [task failures page](https://docs.dev.runwayml.com/errors/task-failures/) says refused inputs aren't refunded, unlike other failures, which implies refused outputs might be. Only the charge for refused inputs is consistent across both, so don't promise a charge or a refund for refused outputs.
- [Failure codes](https://docs.dev.runwayml.com/errors/task-failures/) beginning `SAFETY.INPUT` should not be retried or refunded. The last part of the code is for diagnosis and shouldn't be shown to end users. `THIRD_PARTY.UNAVAILABLE` and `INTERNAL` errors are not policy failures.
- §14.2 lets Runway "immediately and without notice, suspend or terminate any Services provided to you".
- Enterprise terms list specific grounds for suspension (§10.3). Suspending for overdue fees needs them to be undisputed, 30 or more days late, and at least 10 days' prior notice.
- Child sexual abuse material is reported to NCMEC, and all associated accounts are suspended indefinitely.
- Appeals go to [suspension@runwayml.com](https://runway.com/safety/account-suspensions), or through the help center for API accounts. If an appeal is denied, the plan is canceled with no refund and the account's assets are lost.

**Law.** For EU users, [Article 17 of the Digital Services Act](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-17/) requires hosting services to give reasons when they restrict content or accounts. The reasons cover what was restricted, for how long, the facts, whether automation was used, the rule broken and how to challenge it. They are due by the time the restriction starts.

### Proposed ladder

| Step | Trigger | Console | Email |
| --- | --- | --- | --- |
| 1. Blocked request | One policy failure | Inline: the rule, the credits used, a link to the policy | No |
| 2. Pattern notice | Repeated blocks. Threshold set by Runway, never shown | Project banner, with affected keys | Owner and admins |
| 3. Model restricted | Continued blocks on one model | That model is off, others work | Owner and admins, with reasons |
| 4. Suspended | Serious or continued violation | Full-page state: reasons, scope, appeal, billing | Owner and admins, with reasons |
| 5. Appeal | The person disputes it | Received, needs information, upheld, reversed | At each change |

**Scope of each step.** Restrict the model, then suspend the organization. Runway's docs describe suspension of the account, not of a key or project. Restricting only a key is easy to get around by creating another. The key and tag that caused the blocks are shown as evidence, with a "Disable this key" action the customer can choose. This is our proposal, and product has confirmed it as final.

| ID | Requirement | Basis |
| --- | --- | --- |
| E1 | Any step can be skipped. Copy never says "you will be warned first" or counts down strikes. | Published |
| E2 | Severe harm, including anything involving children, goes straight to suspension. Use a short neutral notice with no detail about detection. | Published, Proposed |
| E3 | Emails and banners name the rule, project, key name and time. They never include the prompt, the media, or the end user's details. | Proposed |
| E4 | Notices have four parts: what happened, the rule, what is restricted, what to do. Say whether the decision was automated. | Law, Proposed |
| E5 | Don't publish exact thresholds or the detector that fired. | Proposed |
| E6 | Say "this request" or "requests from this key", not "you". The developer's end user may have written it. | Proposed |
| E7 | Keep usage history, invoices, key disabling and the appeal available while suspended. Say what happens to autobilling. | Proposed, Lawyer |
| E8 | Keep billing, limit and policy failures visually and verbally distinct. Only policy failures point to the Usage Policy. | Proposed |
| E9 | Policy notices are service messages. Don't mix promotion into them, because the [subject and opening](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) help decide whether an email counts as marketing. | Law |

### Draft copy

**Blocked request, inline**

> This request wasn't allowed. It appears to break the Usage Policy on {category}. {It used {n} credits. / No credits were used.} Retrying the same request won't help.
> [Read the policy] [Edit request]

Use the category only if the API provides one that can be shown. Otherwise drop "on {category}".

**Pattern notice, email**

> Subject: Requests from {project} are being blocked
>
> Several requests from the key "{key name}" were blocked between {start} and {end} under the Usage Policy. Blocked requests can use credits, and continued blocks can lead to suspension.
>
> Check what your app is sending, and add your own moderation before calling the API.
>
> [Review blocked requests] [Read the Usage Policy]

**Suspension, email**

> Subject: {organization} has been suspended
>
> We suspended {organization} on {date} for breaking the Usage Policy on {category}. API requests and the playground are off {until date / until further notice}. This decision was made {by automated systems / after review by a person}.
>
> You can still see usage, invoices and keys. If you think this is a mistake, you can appeal.
>
> [Appeal this decision]

### Appeal outcomes

Tracked as G19 in the delivery plan. Two published facts shape the wording: a denied appeal means the plan is canceled with no refund, and access to the account and its assets is lost. Enterprise contracts have their own terms, so an Enterprise outcome should come from the account team with the contract's wording.

| ID | Requirement | Basis |
| --- | --- | --- |
| E10 | The appeal form says what a denial means before the person submits. | Published, Proposed |
| E11 | Say "upheld" and "reversed" only inside Runway. To the customer, say "The suspension stays in place" and "Your account is restored". | Proposed |
| E12 | A denial gives the reason, the consequences and any further options. For EU users, that includes [the ways to challenge it](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-17/). | Law, Lawyer |
| E13 | Don't promise refunds, credits or a data export in either outcome. Runway publishes none for these cases. Show those lines only if they are true for the account. | Published |
| E14 | A reversal lists what is back on and what still needs action. Autobilling stays off until the person turns it on again. | Proposed |
| E15 | For severe harm, use the denial email without the reason line or any detail. | Proposed |

**Suspension stays, console**

> **The suspension stays in place**
> We reviewed your appeal and confirmed that {organization} broke the Usage Policy on {category}. Your plan is canceled, and fees already paid aren't refunded. You will lose access to this account and its assets {on date}.
> [Read the decision] [See your options]

**Suspension stays, email**

> Subject: Decision on your appeal for {organization}
>
> We reviewed your appeal of the suspension on {date}. The suspension stays in place.
>
> **Why:** {reason, naming the rule}. This appeal was reviewed {by a person / by automated systems}.
>
> **What happens now:** Your plan is canceled, and fees already paid aren't refunded. You will lose access to the account and its assets {on date}. API keys no longer work.
>
> **Your options:** {further options for the person's location}
>
> [Read the decision]

**Account restored, console**

> **Your account is restored**
> We reviewed your appeal and lifted the suspension on {organization}. The playground and API are back on. Autobilling is off until you turn it on again.
> [Review API keys] [Turn on autobilling]

**Account restored, email**

> Subject: {organization} is restored
>
> We reviewed your appeal and lifted the suspension from {date}. We're sorry for the disruption.
>
> **Back on:** API requests and the playground.
> **Check these:** Autobilling is off until you turn it on again. Requests made during the suspension weren't run, so send them again if you still need them.
> {Credits line, only if credits were returned: We returned {n} credits.}
>
> [Open {project}]

Before use, Runway would need to confirm whether access ends on a set date, whether keys resume after a reversal, and who reviews appeals. If no date is given, drop "{on date}". If keys don't resume, replace the "Back on" line with a step to create new ones.

## 5. Free credits, gifts and rewards

Covers P6, P7, PLY-5, PLY-8 and G10.

**What Runway publishes:** app and API credits are [separate and never transfer](https://help.runwayml.com/hc/en-us/articles/15124877443219-How-do-credits-work). Fees are generally non-refundable (§8.5). Each user gets one promotional membership (§8.4). The app's [referral program](https://help.runwayml.com/hc/en-us/articles/45681304402707-How-do-I-use-referral-codes) gives both people 1,000 credits after two paid months. The Terms don't mention gifts or credit transfers, so gifting needs new terms.

**Law.** A gift someone paid for may count as a gift card.

- [Federal rules](https://www.consumerfinance.gov/rules-policy/regulations/1005/20/) stop the funds expiring for at least five years. They cover cards mainly for personal, family or household use, so a developer gift might fall outside them.
- [California](https://www.morganlewis.com/pubs/2026/03/california-raises-gift-card-cash-out-threshold-to-15) generally bans expiry dates on gift certificates, including electronic ones. Balances under $15 must be redeemable for cash since April 1, 2026.
- Promotional credits that nobody paid for are treated differently in both. Federal rules still need the front to say they are promotional and when they expire.

At $0.01 a credit, the planned gifts of 500 and 1,000 credits are worth $5 and $10, which is under California's cash-out line.

| ID | Requirement | Basis |
| --- | --- | --- |
| C1 | Record purchased, gifted and promotional credits separately. The interface may show one total, if a labeled breakdown is beside it or one tap away, with expiry dates and the order they are spent. Credits that can't be used with the API never count toward an API total. | Proposed |
| C2 | Claimed gifts paid from purchased credits never expire and carry no fees. | Law |
| C3 | Returning an unclaimed gift to the sender after 30 days is reasonable, if both people see the date. Nobody loses money. | Proposed, Lawyer |
| C4 | Don't write "no cash value" or "cannot be cashed out" on purchased gifts. Write "Can't be exchanged for cash, except where the law requires it". | Law |
| C5 | Free daily credits and rewards are promotional. Show "Promotional" and the expiry or reset time wherever the amount appears. | Law, Proposed |
| C6 | Free and promotional credits can't be gifted, transferred or refunded. | Proposed |
| C7 | Purchased credits are held when the gift is made. If the original payment is refunded or disputed, cancel the unclaimed gift. If claimed, recover from the sender, not the recipient. | Proposed, Lawyer |
| C8 | The reward waits for the recipient's first purchase to clear, and has a monthly cap. The gift page tells the recipient that the sender may earn credits. | Proposed |
| C9 | The sender shares the link themselves. If Runway emails the recipient, treat it as marketing, with an opt-out and postal address. A reward for sending can bring [CAN-SPAM](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business) duties. | Law |
| C10 | Runway's privacy policy asks people not to share someone's contact details without permission. Ask for a recipient's email only if there is no other way. | Published |
| C11 | Turning on autobilling needs its own action, showing the threshold, amount, monthly cap and how to stop. These stay visible next to the button at every size. Never a pre-ticked box at checkout. California asks for [express consent](https://www.cooley.com/news/insight/2025/2025-06-04-california-automatic-renewal-law-amendments-take-effect-on-july-1-2025) to consumer renewals. Whether it reaches top-ups or business buyers is unclear. | Law, Lawyer |
| C12 | Reward credits may expire, because nobody paid for them. Show "Promotional" and the exact expiry date at the offer, on the balance and in the email. The 12 months in the product plan is an example. | Law, Proposed |

**Fallback:** if a lawyer rejects purchased gifts, keep the same flow and have Runway fund the gift as promotional credit. Only the balance label and expiry line change.

## 6. Sharing creations

Covers PLY-7, P8 and P10.

**Law.**

- Under the [Take It Down Act](https://www.ftc.gov/business-guidance/resources/complying-take-it-down-act), covered platforms must remove non-consensual intimate images, including AI-made ones, and known copies within 48 hours of a valid request. The FTC has enforced this since May 19, 2026. A public gallery of user work makes coverage more likely.
- [Copyright safe harbor](https://copyright.gov/512/) needs a registered agent, a takedown process and a repeat infringer policy.
- The [EU AI Act, Article 50](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/) has applied since August 2, 2026. Providers must mark generated media in machine-readable form, and people publishing deepfakes must say so. Older systems had until December 2, 2026 for marking.
- [California's AI Transparency Act](https://www.mofo.com/resources/insights/261001-california-revamps-ai-transparency-requirements), as amended September 30, 2026, requires hidden provenance data in generated media. Duties for large platforms start January 1, 2027.

| ID | Requirement | Basis |
| --- | --- | --- |
| S1 | Private by default. Link-only and public are separate choices, and link-only pages are `noindex`. | Proposed |
| S2 | Publishing shows a preview of exactly what becomes visible: media, prompt, settings, name. Prompt and reference files are off by default. | Proposed |
| S3 | Before publishing, the person confirms they have the rights to it and permission from anyone shown (§4.2). | Published |
| S4 | The dialog says that turning a link off doesn't recall copies, and that Runway may keep content that was made public (§14.3). | Published |
| S5 | Every shared page shows "Made with AI" and the model name. Downloads and OG images keep provenance data. | Law, Proposed |
| S6 | Every shared page has Report, usable without an account, with separate paths for intimate images, copyright, and other violations. Runway already has a [report page](https://runway.com/report-content). | Law, Published |
| S7 | Reporting ends with a reference number and what happens next. | Law, recommended by the FTC |
| S8 | Removed pages show a neutral message with no thumbnail, name or reason. The OG image is replaced too. | Proposed |
| S9 | The owner is told what was removed and how to appeal. For copyright, that includes a counter-notice. | Law |
| S10 | Never generate an OG image from a creation that is under review or reported. | Proposed |

**Importing creations (PLY-6).** Files from an Enterprise workspace are covered by the no-training rule. Imported into a standard developer project, they may fall under terms that allow training. Show this before import, require permission to export from the workspace, and let Enterprise admins turn it off. Whether the original terms follow the file is a question for a lawyer.

## 7. Analytics and data retention

Covers C4, C5, C8, USE-1 to USE-5, and docs page analytics.

**What Runway publishes:** output links expire within [24 to 48 hours](https://docs.dev.runwayml.com/assets/outputs/). That is link expiry, not deletion. The privacy policy gives no fixed period for most data. Face scans and voiceprints are kept no longer than needed, and at most three years after the last interaction. [Request tags](https://docs.dev.runwayml.com/usage/request-tags/) must not hold end users' personal data, and can be queried for up to 90 days. Enterprise content can be exported for 30 days after termination (§10.4).

| ID | Requirement | Basis |
| --- | --- | --- |
| D1 | Request lists show time, key name, model, status, duration, cost and tags. No prompts or thumbnails. | Proposed |
| D2 | Opening prompt or media is a separate permission. For teams, log who opened it. | Proposed |
| D3 | Show a retention label wherever content appears. Leave the period as `{n} days`, because Runway hasn't published one. | Published gap |
| D4 | Treat "link expired", "deleted by you" and "removed by policy" as three different states. | Proposed |
| D5 | The tag field warns against names, emails and customer IDs that identify a person. | Published |
| D6 | Team views report by key and project first. A per-person view is limited to admins, and members can see that it exists. | Proposed, Lawyer |
| D7 | Exports carry the same content permission as the screen. | Proposed |
| D8 | Docs analytics count pages and actions. They don't capture playground prompts, search text containing keys, or page contents. | Proposed |
| D9 | Provide a cookie choice and honor Global Privacy Control, as Runway [says it does](https://runway.com/privacy-policy). | Published |
| D10 | A plan's training status appears in project settings: "May be used for training" or "Not used for training under your contract". | Published |

## 8. Using Runway's brand in this project

| Asset | What we found | Rule for this project |
| --- | --- | --- |
| Name | Say ["Runway"](https://runway.com/brand-guidelines), not "RunwayML" or "Runway AI". | Applies to all copy. Keep `runwayml` only in real URLs and package names. |
| Wordmark | Minimum digital height 24 px, black or white only, never retyped or combined with the symbol. | Follow it. Use the symbol where 24 px won't fit. |
| Font | Runway's site uses ABC Normal, as recorded in `docs/runway-reference.md`. The "ABC" prefix suggests Dinamo, though we couldn't confirm it. [Dinamo's license](https://abcdinamo.com/licenses) is tied to the customer's own domain, and bars sharing or converting files. Free trial fonts may be used to pitch design directions. | Never copy font files from Runway's site. Keep Geist, or use an official trial for static pitch images only. |
| Icons | No public icon license found. The Terms bar copying parts of the Services except as stated (§1.3(f)). | Inspecting icons to match them is lower risk. Prefer Lucide equivalents. If exact icons are extracted, keep them in the private repo and out of any public site or downloadable file. |
| Tokens | Measured colors, sizes and spacing. | Lower risk. Record them as observations, not copied stylesheets. |
| Demo media | Runway's own videos and stills. | Prefer work generated for this project. Credit anything borrowed. |
| Other companies' logos | Model providers and competitors. | Names in text only. |

**Showing the concept in public (G13).** We agree with delivery's proposal:

- No visible concept label. Andrew removed it, and the demo's login, on December 29, 2026: "Only people who receive the link will know it's a concept so don't worry". A missing label is not a finding in any review.
- Use `noindex`, and no domain that contains "runway".
- No working sign-up, payment, ID upload or API key fields. A lookalike that collects any of these would resemble phishing.
- Demonstrate search and AI optimization in the built pages and a written audit. Leave the live copy out of search.
- Keep the short sample notes on the forms, such as "Sample details, filled in for you. You can't type your own in this demo." and "Sample cards. Nothing is charged." They are now the only sign on the page that it is a demo.
- Label example data as sample data, and mark features that Runway doesn't offer as proposed.

**Remaining risk after that decision.** The Usage Policy bars misrepresenting affiliation, and the demo uses Runway's name and look. Someone who gets a forwarded link could take it for a real Runway page, and automated phishing checks could flag it. We rate this low while the link is shared directly, the pages stay `noindex` and the forms take no real details. We read the demo's code at `83346b7` on PR 7: the email, password and code fields are read-only samples, cards are picked from a sample list, and pages and headers send `noindex`. Ask Andrew again before the link is posted publicly, the site is indexed, or any form accepts real details.

**Existing work:** `docs/runway-reference.md` records Cutroom's sidebar wordmark at 65 × 15 px, below the 24 px minimum. It was left unchanged, as asked.

## Answers to other threads

| Assumption | Verdict |
| --- | --- |
| Terms accepted once per person and version | Works. Add organization acceptance by an owner or admin (T8). |
| Model rules accepted once per organization | Works for provider terms. Permission for a real person's face or voice is asked per upload (M3). |
| ID collected only where a rule requires it | Keep. |
| Gifts only from purchased balance | Allowed as a design, but this is what triggers gift card rules. See C2 to C4. |
| Gifts cannot be cashed out | Change the wording (C4). |
| Unclaimed gifts return after 30 days | Keep, and show the date to both people (C3). |
| Moderation cost "still to confirm" | Still open for refused outputs. Runway's pages agree only that refused inputs are charged. |
| One balance with a labeled breakdown | Meets C1. |
| Terms accepted once, before the first run, key or purchase | Works. Add claiming a gift (T12). Sign-up can then link to the terms without a second gate. |
| Restrict a key, then suspend a project | Use model, then organization. See the note under the ladder. |

## Questions for a lawyer

1. Do gifted API credits count as gift cards when the buyer is a developer or a business?
2. Which provider terms does Runway have to pass on to API customers, and does Google's 18+ rule apply through Runway?
3. Can a member be bound by an admin's acceptance?
4. Does Enterprise content keep its no-training protection after import into a standard project?
5. Is Runway a "covered platform" once creations can be shared publicly?
6. What must stay accessible to a suspended customer, and may autobilling continue?
7. Can Runway change Enterprise terms by posting an update, given the signed-writing rule in §11.9?
8. Can existing keys and autobilling keep running after changed terms take effect if nobody has accepted them? If prices change, which prices apply to those calls?
9. When an organization closes or loses an appeal, may purchased or claimed gift credits be lost, and where not?
10. If a closed organization sent a gift and nobody claims it, is returning it to that organization's record enough, or is a refund or other step needed?
11. Which terms cover an Enterprise pilot before a contract is signed, and may content from it be used for training?

### Product assumptions checked (December 29, 2026)

Checked against `product-plan.md` at `12d25be` on PR 4. The terms were re-read the same day through a page reader that paraphrases.

| Assumption | Result |
| --- | --- |
| Changed terms not accepted by the date: playground, new keys and manual purchases pause, existing keys and autobilling continue | Reasonable. Runway's preamble treats continued use as acceptance, and stopping live keys would take down customers' products. Three conditions. The notice says that using existing keys after the date counts as accepting under Runway's terms. If the change affects prices or autobilling, autobilling pauses until someone agrees to it. Continued use never reads as giving up the 30 days to reject an arbitration change (§16.11). Lawyer question 8. |
| A closed organization can be reopened for 30 days, then files are deleted and credits are lost | Change the credits part. Losing claimed gifts breaks "never expires" (C2) and may break gift card rules. Promotional credits can end. Purchased and claimed gift credits stay on record, and the person contacts support about them. Show each amount before closing. Runway publishes nothing on credits at closure. §14.3 allows deletion of account content on termination. Lawyer question 9. |
| After a denied appeal, unused credits can't be used | Fine as a statement of access. Don't say the credits are forfeited or expired. Add "except where the law requires otherwise", which covers claimed gifts and location. Lawyer question 9. |

Product adopted all three in `b8a4da8`. Gifts a closed organization already sent stay claimable until their date, then return to its record with its purchased credits. Lawyer question 10.

## Design reviews

### Playground terms and ID check, round 1 (December 29, 2026)

Files: the PLY-2 screens and the PLY-1 sign-up screen, in `playground/screens/`. The first terms dialog passes at all three sizes. The unticked box, matching button, visible Decline and reason text are right.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR1 | Must fix | Terms board: individual, key, purchase, gift | "Runway may use your content" drops the training sentence. Use the first dialog's full three points everywhere, with the Privacy Policy link. |
| DR2 | Must fix | Terms changed | Say how to reject and by when. Runway asks for a mailed letter within 30 days after the change takes effect. State that agreeing here doesn't end that right, and link to instructions. Add the organization version of the checkbox, and what stops on February 1 if nobody agrees. |
| DR3 | Must fix | Selfie consent | Name the company doing the scan. Consent covers purpose and storage, not only the scan. The 30 days is our placeholder: show it as sample data and say what it counts from. |
| DR4 | Must fix | Refused or unavailable | Split it. "You haven't completed the check" can be fixed by the person. "Not offered in your location" can't. |
| DR5 | Should fix | Check needed | Say whose rule it is, and that without a check only this model is off. |
| DR6 | Should fix | Choose an ID | Nothing preselected. |
| DR7 | Should fix | Face or voice | Cover groups: "Everyone shown or heard is me or has given permission". The under-18 line is right for characters. |
| DR8 | Should fix | Extra model rules | Name the provider and rules version. Label the under-18 rule as an example, because it comes from Google's own API terms and may not apply through Runway. |
| DR9 | Should fix | Verified | Say that deleting the record means checking again. |
| DR10 | Should fix | Sign-up | Link the Privacy Policy, because this is where the email address is collected. Call the trial credits promotional. |

### Account emails, round 1 (December 29, 2026)

Files: the English text versions in `emails/html/en/` from PR 12. Read in full: POL-2 to POL-3, ACC-4, ACC-6c, PLY-2, PLY-7 to PLY-9, ENT-3b to ENT-3d, ENT-5, and a sample of the billing, key, usage and docs emails. Other languages weren't checked.

The set follows E1, E3 and E6. Policy emails name the rule, key and dates, promise no warnings, and carry no prompts or promotion. The renewal dates (60 days' notice) and overdue dates (31 days late, 11 days' notice) fit the published Enterprise terms.

| ID | Level | Email | Change |
| --- | --- | --- | --- |
| ER1 | Must fix | POL-3d | Add a severe-harm version with no reason line or detail (E15). Add an Enterprise version, because "Your plan is canceled, and fees already paid aren't refunded" comes from the standard terms. Say what happens to unused credits, as a placeholder. |
| ER2 | Must fix | ACC-4a, ACC-4b | Runway's document is the "Terms of Use", not "API terms". Link the earlier version. If the arbitration section changes, say how to reject it: a mailed letter within 30 days after it takes effect. Don't send these to Enterprise organizations (T9, T10). |
| ER3 | Must fix | PLY-8a, PLY-8d | Claimed gifts also work with the API. "Credits for Runway's playground" and "use them in the playground now" are too narrow. Say in PLY-8a that claiming means accepting the terms. |
| ER4 | Must fix | PLY-7 | Add a copyright-claim version that says how to send a counter-notice. |
| ER5 | Must fix | ENT-5c | Say that disputing the invoice in good faith stops the suspension, if the contract says so. The published terms allow suspension only for undisputed fees. |
| ER6 | Should fix | POL-2c | It says the project broke "the rules for Gen-4.5" but lists a Usage Policy rule. Use one basis. |
| ER7 | Should fix | POL-2d | Say whether the project or the whole organization is suspended, because "Northlight" is used for both. Add the `{Further options}` placeholder that POL-3d has, and how the issue was found, in general terms (E5). |
| ER8 | Should fix | POL-3a, POL-3b, POL-3c, POL-3d | Add a version for a model restriction. "Stays suspended" is only true for suspensions. |
| ER9 | Should fix | ENT-3c, ENT-3d | Say that notice must be in writing, and where to send it. |
| ER10 | Should fix | PLY-9b | Add "We didn't remove the creation", with a way to ask for another review. |
| ER11 | Should fix | ACC-1c | It is a tip, so treat it as marketing and add the postal address, as DOC-4 does. |
| ER12 | Ship blocker | ENT-3b, ACC-4b, ACC-6c, POL-3d | The bracketed placeholders are right for the concept. Nobody should fill them with a guess, because Runway hasn't published the answers. Round 3 allows marked examples. |

POL-2e keeps its neutral wording. Whether it gives enough reasons for EU users is a question for a lawyer.

### Account emails, round 2 (December 29, 2026)

Checked at commit `79bfae3` on PR 12, by building the emails and reading the English text of the changed ones. ER1 to ER12 are resolved. All 113 English HTML files carry the concept label. Other languages weren't checked. No must-fix findings remain.

PLY-8a was dropped, because senders share the link themselves (C9). Its duties move to the gift claim page: the sender's possible reward (C8), the claim date, and accepting the terms to claim. The gift screen review will check them.

| ID | Level | Email | Change |
| --- | --- | --- | --- |
| ER13 | Should fix | POL-3e, POL-3f | An Enterprise customer suspended for severe harm fits neither. Use POL-3e's neutral opening with POL-3f's contract paragraph. |
| ER14 | Should fix | PLY-9c | Add the `{Further options for the person's location}` placeholder. EU rules ask that people who report content are told how to challenge the decision ([Article 16(5)](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-16/)). |
| ER15 | Should fix | PLY-7b | Link to the claim, so the person can see which work it names before sending a legal statement. |

ER13 to ER15 were fixed in commit `65978ea` (POL-3m is the new Enterprise version) and checked in the English text. 

### Account emails, round 3 (December 29, 2026)

Checked at commit `45a73e5` on PR 12, English text only: PLY-7c to PLY-7e, PLY-9d, PLY-9e, ACC-8e and ACC-8g, plus proposed sample values for the placeholders.

| ID | Level | Email | Change |
| --- | --- | --- | --- |
| ER16 | Must fix | ACC-8e, ACC-8g | Don't send these to Enterprise organizations, because their contract governs (T10). |
| ER17 | Should fix | ACC-8g | "Accepted by", not "Approved by". Say when the person is asked: the first time they use the playground or create a key (T12). |
| ER18 | Should fix | PLY-7c | Say that the copy sent to the claimant includes the person's contact details. |
| ER19 | Should fix | PLY-7e | This isn't Runway's decision, so "Decision on your counter-notice" and "Read the decision" are wrong. Use "Update on your counter-notice" and "View case". |

PLY-9d and PLY-9e pass.

**Sample values.** This replaces the ER12 rule against filling placeholders. A sample is fine if it stays in braces, starts with "Example:" and is listed in the emails document as an assumption, not a Runway fact. No sample may contradict the law, the published terms or an agreed rule.

| Placeholder | Result | Sample to use |
| --- | --- | --- |
| Further options | Edited | If you're in the EU, you may be able to use an independent dispute body or go to court. |
| Unused credits (POL-3d, POL-3e) | Edited | You can't use remaining credits. Contact support with questions about them. The proposed "stay on the account" contradicted losing the account. |
| Nobody accepts (ACC-4b) | Edited | From March 1, the playground, new keys and purchases pause until an Owner or Admin accepts. Existing keys and autobilling keep working. Under our terms, using them after that date counts as accepting. |
| You don't accept (ACC-4d) | Edited | From March 1, the playground, new keys and purchases pause for you until you accept. |
| Closing (ACC-6c) | Refused as written | You can reopen the organization for 30 days. After that, stored files are deleted. Contact support about remaining credits. Deleting gifted credits would break C2. |
| Notice address (ENT-3c, ENT-3d) | No sample needed | "The address in your contract", without braces. An example email address would suggest that email counts as written notice. |
| Copyright address (PLY-7b), postal address (ACC-1c, DOC-4) | Approved | As proposed, on `example.com` and Example Street. |
| What happens next (PLY-7c) | Edited | Under US law, we restore the page 10 to 14 business days after we get your counter-notice, unless the person who made the claim tells us they've gone to court. Source: [17 U.S.C. 512(g)(2)](https://www.law.cornell.edu/uscode/text/17/512), read as a summary. |
| Restored date (PLY-7d) | Approved | January 27. It is the 10th business day after January 12, counting January 18 as a holiday. |
| Why it stays removed (PLY-7e) | Approved | The person who made the claim told us they've gone to court. |
| Further options (PLY-7e) | Edited | You may want to get legal advice. |

### Account emails, round 4 (December 29, 2026)

Checked at commit `b1db126` on PR 12, English text only. ER16 to ER19 and the sample values are in as written, and pass. ACC-4e is new: the reminder before terms that change prices or autobilling.

| ID | Level | Email | Change |
| --- | --- | --- | --- |
| ER20 | Must fix | ACC-4e | Say which prices apply to calls made after the date if nobody has accepted. We suggest today's prices until someone accepts, which limits the cost to credits already bought and avoids charging a price nobody agreed to. Product agreed in `43ffdad` on PR 4. Leaving out "counts as accepting" is right with that rule. Runway's own terms (§8.4) treat continued use after a fee change as acceptance, so this is stricter. |
| ER21 | Should fix | ACC-4e | It also goes out when only autobilling changes, but the copy says prices. Add that version. |
| ER22 | Should fix | ACC-4a | When prices or autobilling change, the first notice says so too, not only the reminder. |

ER20 to ER22 are in at `c92ac0f`. ACC-4f is the autobilling version. One wording change remains.

| ID | Level | Email | Change |
| --- | --- | --- | --- |
| ER23 | Must fix | ACC-4f | It says using existing keys counts as accepting, and also that autobilling stays paused until someone accepts. Say that use doesn't turn autobilling back on. New charge terms need their own agreement (C11). |

### Playground, round 2 (December 29, 2026)

Files: the exports dated 23:55 UTC in `playground/screens/`. Viewed: every terms, ID check, report, sharing, gift, import and credit state board, plus the sign-up, gift, shared, suspended, restricted and terms banner pages, each at one or two sizes. Not viewed: every size and theme, or the translated screens.

DR1 to DR7, DR9 and DR10 are fixed. DR8 is mostly fixed, see DR21. No page legally needs the concept label, and Andrew has decided to drop it.

**Counter-notice form.** "10 to 14 business days" matches the statute. The perjury line is right in substance. The court line and the missing item below need changes. Source for all: [17 U.S.C. 512(g)(3)](https://www.law.cornell.edu/uscode/text/17/512), read through a page reader that paraphrases. A lawyer has to approve the final text.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR11 | Must fix | Counter-notice form | Show what was removed and where it was: the title and the page address, filled in. The law requires both in the notice. |
| DR12 | Must fix | Counter-notice form | Court line, US address: "I consent to the jurisdiction of the US federal district court for the area of my address, and I'll accept legal papers from the person who made the claim or their agent." Outside the US: "I consent to the jurisdiction of any US federal district court where Runway can be found, and I'll accept legal papers from the person who made the claim or their agent." Add a country field to choose between them. |
| DR13 | Must fix | Member, waiting for an admin | The box covers only the Usage Policy. Product's rule is that each person accepts both documents, so use "I agree to the Terms of Use and the Usage Policy." with both linked. Our T8 caused this and is corrected. Enterprise members still accept only the Usage Policy. |
| DR14 | Must fix | Terms changed, Nobody agreed in time | Say what keeps working: "Existing keys and autobilling keep working. Under our terms, using them after that date counts as accepting." Add the price and autobilling versions, to match ACC-4e and ACC-4f. |
| DR15 | Must fix | Share this result | The rights box needs permission too: "I have the rights to share this, and permission from everyone shown or heard." |
| DR16 | Must fix | Share this result, Link ready | The shared page shows "Shared by Maya Chen", but neither dialog says the name is visible. Say so before the link is created. |
| DR17 | Must fix | Send a gift | Remove the email field. The agreed flow is that the sender shares a link, and the invitation email was dropped (C9, C10). The button becomes "Create gift link". |
| DR18 | Must fix | Report details, intimate image | The email is optional and there is no signature. [The law's removal request](https://www.law.cornell.edu/uscode/text/47/223a) needs a signature, contact details, what and where, and a short statement that it was shared without consent. Ask for these on this path. Keep hiding the page at once, even if the request is incomplete. |
| DR19 | Should fix | Report reasons | Give a child's safety its own choice, and hide the page before review. It is now under "Something else" next to spam. |
| DR20 | Should fix | Reporter, page stays up, and the second review result | Add the further options line, as in PLY-9c and PLY-9e. Draw the second review results. |
| DR21 | Should fix | Links in checkboxes | Link "Terms of Use" in the organization version, and "Google's rules". People need to open what they agree to. |
| DR22 | Should fix | Link ready | Add that Runway may keep content that was made public (§14.3). |
| DR23 | Should fix | Send a gift | Say the reward is promotional and expires after 12 months. The offer is where this matters most (C12). |
| DR24 | Should fix | Claimed, reward pending | The sender sees when Sam signed up and whether Sam has bought anything. Show only "Reward pending". |
| DR25 | Should fix | Gift page | Link the Terms of Use and gift terms. |
| DR26 | Should fix | Suspended | Say that autobilling is off, and that usage, invoices and keys are still in the console (E7). Add the neutral version for severe harm, without the rule (E2). |
| DR27 | Should fix | Copyright report | The report opens a copyright form that isn't drawn. It needs the work, the page, contact details, a good-faith statement, a statement of accuracy and authority under penalty of perjury, and a signature. |

The import, credit, sign-up, restricted and shared pages pass. The Enterprise import warning is clear and starts unticked. The gift page has the claim date, terms, cash wording and sender reward.

### Playground, round 3 (December 30, 2026)

Files: the exports dated 00:41 to 00:42 UTC, and `playground.md` at `6768b99`. Viewed: the terms, report, sharing, gift, credit and run state boards, and the gift, suspended and failed run pages, each at one size. English only. The ID check and import boards were not viewed again.

DR11 to DR27 are fixed. The two points below came out of this round, and both are now in: DR28 in `playground.md` at `8ae8d04`, and DR29 in the terms board exported at 00:45 UTC. Nothing is open on the playground.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR28 | Must fix | Share this result | The written rules say a result's text description starts as its prompt, and don't say what the share dialog starts with. If it is filled from the prompt, a hidden prompt becomes public. Rule: the title and description never start as the prompt while "Show my prompt" is off. Start them empty or with a neutral text, and use the same rule for the page metadata and preview image. The drawn sample is fine. |
| DR29 | Should fix | Not accepted in time, prices change | "Today's prices" can be read as the new prices, because the message appears after they start. Use "Existing keys keep working at the old prices until then." |

**Refused input and refused result.** Keeping the charge for a refused input matches Runway's task failures page. Returning credits for a refused result is a design assumption, and marking it unconfirmed is right. The screen may show the credits as returned, because it reports what happened. Text shown before a run must not promise it.

### Playground, round 4 (December 30, 2026)

Files: `playground.md` at `04c8c50`, and the shared link, sharing, gift, and report and appeal boards exported at 01:08 UTC. English only. The model comparison changes in the same commit were not reviewed.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR30 | Must fix | Change what people see | Turning on "Show my input video" publishes something the first rights box may not have covered. When the prompt or input video is newly turned on, show the rights box again, unticked, before Save changes (S3). |
| DR31 | Should fix | Links from people who left | Owners and admins can turn back on only a link that was on when the person left. If the person turned it off themselves, it stays off. The page carries their name. |
| DR32 | Should fix | Turn off your links, Turn off Sam Ortiz's link | Add the line about saved copies and content Runway may keep, as in the single link dialog (S4). Show "Links from people who left Northlight stay on" only to owners and admins, and only when there are some. |
| DR33 | Should fix | This gift isn't available | Someone with a gift canceled by a refund is told it "may be claimed already or past its date", which isn't true. Use "It may be claimed already, canceled or past its date." |
| DR34 | Should fix | Refund after the gift was claimed | The rule covers disputed payments, but the text only says "we refunded". Add a disputed version. Say what happens when the balance is below the gift amount: take what is there, never charge the card automatically, and send the rest to support. State the whole rule in the gift terms, so the sender can read it before creating a gift. A lawyer should confirm it (C7). |

These pass: turning one link off or on, the new claimed gift text, the closed sender, the reward limit, gifts turned off, and the case numbers. Removing the 2-day estimate is fine, because intimate image and child safety reports still hide the page at once. Taking credits back from the sender, not from the person who claimed them, matches C7.

### Playground, round 5 (December 30, 2026)

Files: `playground.md` at `07c7321`, and the exports of 01:33 UTC. Viewed: the shared link, sharing and gift boards, the shared comparison at 390, its preview image, and the gift page at 1440. English only.

DR30 to DR34 are fixed. Four smaller points on the new work:

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR37 | Should fix | Balance lower than the gift, and every take from the balance | Take only purchased credits. Credits the sender received as a gift never expire and carry no fees (C2), so don't use them to cover another payment. Say "We took the 320 purchased credits you had left". |
| DR38 | Should fix | Gift page | The sender can now take a gift back, so the claim date is no longer a firm promise. Add "Nina can take it back until you claim it." |
| DR39 | Should fix | Comparison link ready | The public page shows what each result cost and how long it took, but "Visible" doesn't list them. Add "prices and run times" (S2). |
| DR40 | Should fix | Change what a comparison shows | The rights box returns for a newly shown prompt or input video. Do the same when a result is added to the page. |

DR37 to DR40 are fixed in `19f722b`. DR37 and DR39 were checked on the gift and sharing boards exported at 01:47 UTC, and DR38 on the gift page at 390, dark. DR40 was checked in the spec text only.

These pass: the 100 to 10,000 credit range as an assumption, taking back an unclaimed gift, the claim winning a tie, and the shared comparison, which has "Made with AI", both models, Report and the rights box. A limit for each gift doesn't limit the total someone can send, so whether a daily or monthly total is needed is one more point for the lawyer, with C3 and C7.

### Gift terms, draft points

The designs link to "Gift terms", which Runway doesn't have. This is what the page needs to say. It is a draft for a lawyer, not final wording.

1. Only purchased credits can be gifted, from 100 to 10,000 credits in one gift. Trial, free and promotional credits can't.
2. The credits leave the sender's balance when the link is created. Anyone with the link can claim them once.
3. The sender can take a gift back until someone claims it. After 30 days, an unclaimed gift returns in full.
4. The person who claims it accepts the Terms of Use and Usage Policy first. Claimed credits never expire, carry no fees, and work in the playground and the API.
5. Credits can't be exchanged for cash, except where the law requires it.
6. If the payment behind a gift is refunded or disputed, an unclaimed gift is canceled. If it was claimed, the claimer keeps it, and Runway takes the same number of purchased credits from the sender. It never takes gifted, trial, daily or promotional credits. If there aren't enough, Runway takes the purchased credits that are left, doesn't charge the sender's card, and support contacts them.
7. The sender may earn 250 promotional credits if someone new claims the gift and later buys credits, up to 1,000 a month. They expire after 12 months. The sender isn't told who claimed the gift or what they bought.
8. If the sender's organization closes, the gift can still be claimed until its date, and no reward is paid.

### Console, autobilling setup (December 30, 2026)

Files: BIL-2-02 at 390 and 1440, dark, exported at 01:00 to 01:01 UTC. The desktop version passes. The rest of the console has not been reviewed.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR35 | Must fix | Set up autobilling, phone | How to stop is below the fold while "Turn on and pay $217.75" stays in view, so someone can agree without seeing it. Put the terms in the fixed footer, directly above the button: "Adds $200 plus tax when you're below 15,000 credits, up to $1,000 a month before tax, until you turn it off in Billing." The amounts follow the fields. Do the same wherever a fixed button turns autobilling on or restarts it. |

DR35 is fixed. Checked in the dark exports of 01:26 UTC: BIL-2-02, 04 and 12 and BIL-3-07 at 390, setup and restart at 320, and BIL-3-09 at 1440. The other sizes and the light versions were not checked.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR36 | Must fix | Change autobilling (BIL-2-06) | Saving can raise what someone is charged, and new charge terms need their own agreement (C11). Show the same line above Save changes at every size, with the new amounts. At 320 the amount and Turn off are below the fold. If the new threshold is above the balance, saving charges the card, so show the total with tax and make the button "Save and pay $217.75". |

DR36 is fixed. Checked in the exports of 01:29 UTC: BIL-2-06 at 390 and 320, BIL-2-14 at 1440 and 320 in dark and 390 in light, and setup at 1440. Nothing is open on autobilling setup.

**Why.** California requires renewal terms, including how to cancel, "in visual proximity" to the request for consent: [section 17602(a)(1)](https://california.public.law/codes/business_and_professions_code_section_17602) and [section 17601](https://california.public.law/codes/business_and_professions_code_section_17601), read through a page reader on a third-party copy. The law covers people buying for personal, family or household use. Whether it reaches top-ups or developers is unclear (C11), so this is our design rule, and a lawyer should confirm the legal need.

### Console, changed terms (December 30, 2026)

Files: ACC-4 and R3-ACC-4, exported around 01:37 UTC. Viewed in dark: ACC-4-01 at 1440, ACC-4-01 to 03, 06 to 12, both Home notices, and R3-ACC-4-01 to 03 at 390. The loading, offline, tablet and light versions were not viewed. The full text in the markup was searched, not read in full.

| ID | Level | Screen | Change |
| --- | --- | --- | --- |
| DR41 | Must fix | Before the date: ACC-4-01 to 03, R3-ACC-4-01 and 02 | "Nothing changes before then" doesn't say what happens after. Say it beside the box: "If you don't agree by March 1, the playground, new keys and buying credits pause. Existing keys and autobilling keep working. Under our terms, using them after that date counts as accepting." For prices: "...Autobilling pauses too. Existing keys keep working at the old prices." For autobilling: "...Autobilling pauses too. Existing keys keep working. Under our terms, using them after that date counts as accepting, but it doesn't turn autobilling back on." |
| DR42 | Must fix | After the date: ACC-4-10 and 11 | Agreeing turns autobilling back on. The sample balance of 12,480 is below the 15,000 threshold, so it also leads to a charge, and nothing says so. Above the button, add the autobilling line (C11, DR35), then "You're below that now, so we'll charge $217.75, including tax, at the next hourly check." |
| DR43 | Must fix | After the date: ACC-4-10 and 11 | "We never charge you under terms you haven't agreed to" is a promise that ACC-4-09 breaks, because autobilling continues there without a tick. Use "Paused, because the new terms change what we charge." For the autobilling version: "Paused, because the new terms change when we charge your card." |
| DR44 | Must fix | After the date, organization | Only the individual versions are drawn. Draw two: nobody has accepted for Northlight, so it is paused for everyone, and Northlight has accepted but this member hasn't, so it is paused for them only. |
| DR45 | Should fix | The arbitration line | Give the last date and the address: "You can reject this change by mailing us a letter by March 31, 2027. Agreeing here doesn't give up that right. How to reject it". The link leads to the section with the address. Remove the line after that date. |
| DR46 | Should fix | The box | Only the Terms of Use changed, so ask only for them: "I agree to the updated Terms of Use." The playground does this. Add the Usage Policy only if it changed, or if the person never accepted it. |
| DR47 | Should fix | Price change | "The price before March 1" is hard to follow. Use "Until you agree, your keys use the old price." |
| DR48 | Should fix | Deleting outputs, sample | "We delete outputs after 30 days" reads as a fact about Runway, and other screens say API results are kept for 24 to 48 hours. Use a sample that doesn't state a current Runway practice. |

DR41 to DR48 are fixed. Checked in the dark 390 exports of round 11: ACC-4-01 to 03 and 09 to 11, and R3-ACC-4-01, 02 and 04 to 06. Leaving out "buying credits" for a Developer is right, because they can't buy them. A Billing admin can, so their version keeps it. The Enterprise note in the console spec was promised and not yet checked.

"Not now" is right. It needn't say "Decline", because nothing is refused for good and the consequences are shown (T4). The box starts unticked, the button repeats its words, the earlier version is linked, and the page says that the full document applies. An owner or admin confirms that they may accept for the organization, and a member accepts only for themselves (T8). Enterprise organizations never see these pages (T10), and the console spec should say so.

### Console policy, closing and Enterprise setup (December 30, 2026)

Read in the page code, English only: `/console/policy` as merged in PR 59 (`548ce09`), and closing and Enterprise setup on PR 67 (`764df19`), which includes PR 63. Also viewed: 13 of the drawings, dark at 390. The live pages weren't opened, and translations weren't checked.

| ID | Level | Page | Change |
| --- | --- | --- | --- |
| DR49 | Must fix | Policy, a creation is removed | Add when it was removed, and whether a person or an automated check decided. The other decisions show both (E4, and [Article 17](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-17/) for EU users). |
| DR50 | Must fix | Policy, appeal form for a suspension | It says what a denial means but leaves out credits, and the denial then says "You can't use your remaining credits". Say it before the person sends the appeal (E10): "Your plan is canceled, fees already paid aren't refunded, and you can't use your remaining credits. You also lose access to the account and its assets." |
| DR51 | Should fix | Policy, model off, suspended, creation removed | The EU line under "Challenge this decision" appears only after a denied appeal. Article 17 asks for it with the first decision, and the suspension email has it. Add the same row. It gives no detail, so it can also go on the serious case. |
| DR52 | Should fix | Policy, appeal form with a contract | The form states the standard consequences. A contract organization needs "Your contract sets what happens to fees, credits and access", as its denial pages already say. A line in the spec is enough. |
| DR53 | Should fix | Docs, Warnings and appeals | "You see what to fix, and by when" promises a deadline that the console doesn't give (E1). Drop "and by when". Add remaining credits to "Know what a refusal means". |
| DR54 | Must fix | Closing | Only console pages check whether the account is closed. In the code, no playground page does, so it looks as if someone can still run models, send gifts and share after closing. Show the closed page there too. Gifts already sent stay claimable. |
| DR55 | Should fix | Closing, step 1 | Say what happens to public pages the organization shared, because nobody can turn them off afterwards. Use "Public links: turn off now, and come back if you reopen". Product confirmed this in `c856eaf`. Links that were already off or taken down stay off after reopening. |
| DR56 | Should fix | Closing, step 1 | The drawing says "Invoices stay available" and the page doesn't. Add "You can still download receipts." |
| DR57 | Must fix | Enterprise pilot | The page says "Try Enterprise" before a contract, but not which terms apply. Without a contract, the Terms of Use allow training, and a customer would expect the Enterprise protection. Add a row: "Terms: Terms of Use until a contract starts. Your content may be used for training." This is an assumption, because Runway publishes no pilot terms. |
| DR58 | Should fix | Enterprise, waiting for a signature, everyone has signed, and move a project | Training changes when the contract starts, and nothing says so. Add "Training" to Your contract: "Not used for training under your contract" (D10). In the move dialog, say that this covers new content, and earlier content came under the Terms of Use. |
| DR59 | Should fix | Enterprise, pilot running and ending | "What was left ended with the pilot" appears only afterwards. Say it before, as the email does: "Pilot credits you haven't used end on June 16." |
| DR60 | Should fix | Enterprise, waiting for a signature | "Terms agreed" on May 8 can read as a binding deal before anyone signs. Use "Details agreed". |

DR49 to DR51 are fixed in `20e1587` on PR 66, and DR53 in `af0e2a9` on PR 72. All were checked in the code. DR54 to DR60 are fixed in `79a1991` on PR 67, checked in the code. The team that built them also opened all seven playground pages with the example organization closed. DR52 needs one line in the console spec.

| ID | Level | Page | Change |
| --- | --- | --- | --- |
| DR61 | Must fix | Gift page, when the visitor's own account is closed | They can claim a gift into an account they can't use, and after the 30 days they can't reopen it. Don't offer the claim. Say "Your account is closed. Reopen it to claim this gift by {date}." After the 30 days: "Your account is closed and can't be reopened. Claim this gift with another account." The gift stays unclaimed until its date. |

DR61 is fixed on PR 67, checked in the code at `3121149`. The date shown is the earlier of the gift's date and the last day to reopen, which is right.

**These pass.** Policy: notices describe requests and not people (E6), nothing counts strikes or shows a prompt (E1, E3, E5), the serious case stays neutral with no reason line (E2, E15), usage, receipts and key disabling stay open (E7), a restored account keeps autobilling off (E14), and contract denials point to the contract. Closing: every amount is shown first, purchased and gifted credits stay on record, and nothing says they are lost. A contract organization is sent to its account manager. Enterprise: the form promises no reply time and no change until something is signed, the sample contract says it is a sample, and purchased credits stay after the move.

**For a lawyer:** which terms cover a pilot, and what the customer's content is protected by during it (question 11). The contract page's renewal date and notice weren't part of this review.

The console spec now says that Enterprise organizations never see the changed terms pages, so the last open point from the section above is closed.

## Design review checklist

Reviews of finished designs will check these:

- [ ] Terms modal: T1 to T12, including declined, waiting for admin, changed terms, and keyboard dismissal
- [ ] Playground: credit cost before running, blocked state, model rules, face and voice permission
- [ ] Verification: reason first, alternatives, refusal path, nothing stored
- [ ] Policy states: all five steps, plus appeal outcomes
- [ ] Emails: no prompts or end user details, no promised warnings, no promotion in service messages
- [ ] Gifts: labeled breakdown, dates, sender reward disclosed, cancelled and refunded states
- [ ] Sharing: preview, rights confirmation, AI label, report, removed page
- [ ] Console: content permission, retention labels, training status
- [ ] Public site: sample notes on forms, `noindex`, no live data collection, font and icon sources
