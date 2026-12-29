# API playground and sharing

Flows, states and credit rules for the Runway developer playground. Facts were checked on December 29, 2026. Items marked **Proposal** are ours and have not been agreed with Runway.

## What exists today

Runway already has a playground. It [launched for all API users](https://x.com/RunwayMLDevs/status/1970943422556144077), and [the developer site](https://dev.runwayml.com/) links models to it with "Try in Playground". This work is a redesign. The public pages describe trying a prompt and copying the request as code. We have not audited the signed-in screens yet.

| Product | Documented strengths | What we add |
| --- | --- | --- |
| [Black Forest Labs](https://help.bfl.ai/articles/8667153955-what-is-the-bfl-playground) | The playground costs the same as the API. Every successful result exports Python, JavaScript or cURL. | Code is visible before the first run. The price and the credits paying for it sit on the Generate button. |
| [fal Sandbox](https://fal.ai/docs/documentation/model-apis/sandbox) | One prompt across several models, a cost estimate, search, and share links that work without an account and can be remixed. | Comparison ends in a decision: pick a result and leave with its code or a Model Router config. Sharing can carry a gift. |
| [OpenAI](https://developers.openai.com/api/docs/guides/image-generation) | Playground for the Image API. Some models may require organization verification. | Verification appears only when a model or location needs it, and the rest of the playground stays usable. |
| [Google AI Studio](https://ai.google.dev/gemini-api/docs/google-ai-plans) | Free quota with daily resets, then a paid key. | The remaining allowance and reset time are always visible. Switching to paid credits is an explicit choice. |

The competitor research thread owns the full comparison. This table covers only what shaped the playground.

## Principles

1. Show the cost, and which credits pay for it, before every run.
2. Never move from free credits to paid credits without a choice by the person.
3. Everything on screen maps to a real API request.
4. A failed run keeps the prompt, inputs and settings.
5. Limits explain what happened, when it resets and what to do now.

## Credit policy

### Options

| Option | Benefit | Risk |
| --- | --- | --- |
| Same free daily limit for everyone | Easy to explain. Low friction. | New accounts can be farmed. Costs grow with sign-ups, not customers. |
| Own credits from the start, as Black Forest Labs does | Almost no abuse. One balance to understand. | A $10 minimum purchase stands before the first result. |
| Free daily credits by usage tier | Rewards customers and scales with purchases. | Harder to explain. Gives new visitors nothing unless paired with a trial. |

### Recommendation (Proposal)

Use tier-based daily credits, with a small one-time trial and paid credits for all video.

| Organization | Free playground credits | Most it can cost at list price |
| --- | --- | --- |
| New, email verified, no purchase | 10, once | $0.10 in total |
| Tier 1 | 5 a day | $1.50 per 30 days |
| Tier 2 | 10 a day | $3.00 per 30 days |
| Tier 3 | 15 a day | $4.50 per 30 days |
| Tier 4 | 25 a day | $7.50 per 30 days |
| Tier 5 | 40 a day | $12.00 per 30 days |
| Enterprise | Set by contract, with an admin switch | Set by contract |

Tiers follow [Runway's published usage tiers](https://docs.dev.runwayml.com/usage/tiers/). A credit costs [$0.01](https://docs.dev.runwayml.com/guides/pricing/). Five credits buys five `muse_image` images or one medium `gpt_image_2` image.

Rules:

- Free credits cover image models only. Video uses the project's paid balance. Five seconds of `gen4.5` costs 60 credits.
- Daily credits require a purchase in the last 30 days. They reset at 00:00 UTC and do not roll over.
- The allowance belongs to the organization, so extra projects, keys or members do not add to it.
- Free credits work only in the playground. They cannot be called by an API key, gifted, transferred or refunded.
- A run uses one source of credits. If the free allowance cannot cover it, the person chooses paid credits.
- Credits held for a run return if the run fails on our side. What happens after a moderation rejection must follow Runway's billing rules, which we still need to confirm.
- Paid playground runs count toward the project's normal concurrency, daily generation and monthly spend limits.
- Runway [keeps web app and API credits separate](https://help.runwayml.com/hc/en-us/articles/21668552945171-Runway-API-FAQs). Moving a creation between them moves files and settings, never credits.

The allowance is too small to replace a paid plan, which is the main protection against abuse. Rate limits by device, payment method and organization back it up.

## Flows

### 1. First run

1. A visitor can browse starting points, prices and code without an account.
2. Choosing Generate asks them to sign in and keeps their draft.
3. The terms modal appears before the first run.
4. If the model or location requires it, a separate verification step follows.
5. The run starts and the result opens with its request, code and actions.

### 2. Generate

Choose a starting point or model, add a prompt and inputs, check the price, generate, then review. Task states use the API's own names: pending, throttled, running, succeeded, failed and cancelled. Throttled means the request is waiting for a free slot and is not an error.

### 3. Compare

Add up to four models to one prompt. Each column keeps its own settings, price, time and state, so one failure does not hide the others. Choose a winner to get its code, or save the choice as a [Model Router](https://docs.dev.runwayml.com/changelog/) config.

### 4. Start from Runway

Starting points come from Runway's published recipes, workflows and models. Each one shows its output, price and required inputs. Opening one fills the composer and never starts a run.

### 5. Bring in an existing creation

1. Choose a creation from the Runway app or upload a file.
2. Create a new developer project or add it to an existing one.
3. Review what comes across: file, prompt, model and settings.
4. If the original model is not in the API, pick a suggested replacement. Never swap it silently.
5. Open the draft. Nothing is charged until Generate.

The same dialog works in the other direction, from a playground result to a Runway app project. API output URLs [expire within 24 to 48 hours](https://help.runwayml.com/hc/en-us/articles/21668552945171-Runway-API-FAQs), so both directions copy the file.

### 6. Share

1. Choose Share on a finished result.
2. Set access: only people with the link, organization only, or public.
3. Choose whether to include the prompt and settings. Reference inputs are excluded by default, because they may show real people or private work.
4. Optionally add a gift.
5. Copy the link. The owner can change access or turn it off at any time.

Viewers can watch without an account. "Remix in Playground" copies the visible settings into their own draft and uses their own credits.

### 7. Gift and credit back (Proposal)

1. The sender picks 500, 1,000 or 2,500 credits from their **paid** balance. The credits are held when the link is created.
2. The first eligible person to claim gets them in their developer project.
3. Unclaimed credits return to the sender after 30 days. The sender can cancel before a claim.
4. If the recipient is new to the developer platform and makes a first purchase of $10 or more, the sender earns 200 credits after 14 days.
5. A sender can earn this ten times a month.

Paying the reward at sign-up alone would let one person farm it with extra accounts. Runway's app referral program also [waits for both people to be on a paid plan](https://help.runwayml.com/hc/en-us/articles/45681304402707-How-do-I-use-referral-codes). The sender still sees "Joined" at sign-up, so progress is visible.

Self-gifts, shared payment methods and refunded purchases do not earn credit back. Enterprise admins can turn off gifts and public links.

## Terms and verification

The legal review owns the wording and decides when verification is required. The design provides these slots.

**Terms modal.** Shown before the first run and again after a material change. It has a short summary, links to the full documents, one unticked agreement box, and Decline. Declining keeps browsing available. We record the person, organization, document version and time. An owner or admin accepts for the organization. Each member accepts the usage policy.

**Verification.** Off by default. [Runway's terms](https://runway.com/en/terms-of-use) set a minimum age of 13, with a parent's or guardian's permission under 18, and mention no identity check. We recommend against collecting a driver's license unless legal identifies a law or model provider rule that requires it. If one applies:

- Ask for country and state first, and explain why.
- Offer a method that does not need a license where the law allows.
- Send the person to a specialist provider. Store the result, date and rule, never the image or license number.
- Block only the affected models.

## States

| Area | States |
| --- | --- |
| Access | Signed out, first visit, terms needed, terms updated, terms declined, member waiting for an admin |
| Verification | Location, method, in progress, verified, could not verify, declined, unavailable in this region |
| Composer | Empty, starting point loaded, ready, invalid input, uploading, upload failed, model unavailable |
| Run | Pending, throttled, running, succeeded, failed, cancelled, blocked input, blocked output, offline and reconnecting |
| Compare | Two to four models, mixed progress, one failed, winner chosen |
| Credits | Free available, free too low, free used up, paid balance, balance too low, daily generation limit, monthly spend limit, member cannot buy credits |
| Import | Choose, empty library, new project, existing project, model replacement, copying, partly copied, done, no permission |
| Share | Private, link created, public, prompt hidden, access off, link removed, blocked by organization |
| Gift | Offer, held, claimed, expired, cancelled, already claimed, not eligible, joined, credit earned, monthly cap reached |

## Responsive behavior

- **Desktop, 1024 px and up:** composer, result and request inspector side by side.
- **Tablet, 768 to 1023 px:** composer and result side by side. The inspector becomes a drawer.
- **Mobile, below 768 px:** result first, with a prompt bar fixed at the bottom. Settings, code and share open as sheets. Compare becomes a swipeable set with a summary table.

Actions never depend on hover. Touch targets are at least 44 px on touch layouts. With reduced motion, results do not autoplay and progress uses text and a static bar. State is always given in words as well as color. Progress is announced politely to screen readers, and errors move focus to the message.

## Shared page metadata and OG assets

| Field | Requirement |
| --- | --- |
| URL | `/playground/s/{id}`, with a random ID |
| Title | Creation title, then "Made with Runway Dev". Fall back to the model name. |
| Description | Model and output type. Include the prompt only if the owner shared it. |
| Image | 1200 × 630. Creation still, title, model. Safe area of 64 px. |
| Gift image | Same frame plus the gift amount. Never include the recipient's name. |
| Video | Muted preview of up to 6 seconds, with the image as a fallback |
| Indexing | `noindex` for link-only pages. Public pages can be indexed and use `VideoObject` or `ImageObject` data. |
| Language | Interface text and OG labels are localized. Prompts stay in their original language. |
| Removed or expired | Generic Runway Dev image. Removed pages return 410. Previews already cached by other services may remain. |

## Measurement

Track the share of new accounts that reach a first result, the time it takes, code copies, first API call after a playground run, free-to-paid conversion, comparison winners, share-to-remix rate, gift claims, and free credit cost per new customer. Do not send prompts or media to analytics.

## Open questions

- Legal: the verification rules, whether gifted credits count as stored value, and the referral terms.
- Runway: what a moderation rejection costs, and how the signed-in playground behaves today.
- Product: the free amounts, gift sizes and credit back value are starting points to test.
