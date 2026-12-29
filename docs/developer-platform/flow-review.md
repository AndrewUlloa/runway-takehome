# Flow review

Independent check of every flow for missing states, dead ends, contradictions between surfaces, and wrong facts about Runway. The reviewer does not draw or write the specs. Visual quality and accessibility are reviewed separately.

Round 1, December 29, 2026, with the first rechecks included. Round 1 covers written specs only. Screens are recorded under Design reviews as they arrive.

| Read | Version |
| --- | --- |
| Product plan, information architecture, flow map | `4af162e`, rechecked at `2677af3` |
| Delivery plan | `e9409e7`, rechecked at `42c9200` |
| Console spec | `fd37f3c` |
| Playground spec | `fd0bdb3` |
| Legal requirements | `9449efc`, rechecked at `ef9057c` |

## Result

**Specs: 16 of 62 flows pass, 46 fail. Designs: one screen reviewed, the DOC-1 default, which fails.** Product and legal have fixed their parts of round 1, and product added seven flows. Most remaining failures wait on the console and playground specs, which have not changed yet.

A spec pass only means the flow is ready to draw. It passes the full review when its screens, email and wording have been checked at all three sizes.

## Findings

**Blocker:** a person can't finish, or two surfaces would show opposite rules. **Major:** a missing state, or a conflict that people would notice. **Minor:** fix it, but it doesn't fail a flow.

| ID | Level | Finding | Evidence | Suggested fix | Owner |
| --- | --- | --- | --- | --- | --- |
| R1 | Blocker | A new developer's first API call fails, because the main path never adds credits | DOC-1 goes from "create key" to "task succeeds", and KEY-1 ends in a test call. The console spec handles zero credits, but only as a side branch. Free credits don't work with the API. Runway's [quickstart](https://docs.dev.runwayml.com/guides/quickstart.md) adds credits before generating, and the minimum is $10 | Put BIL-1 in the main path of DOC-1 and before KEY-1's test call. State the $10 minimum before someone starts | Product, then docs, console and demo |
| R2 | Blocker | Free credits differ | Product: 100 once, then 25, 50, 100 or 200 a day, starting at $50 bought. Playground: 10 once, then 5 to 40 a day, starting at Tier 1, images only. Product doesn't limit it to images | One table, owned by product. The playground links to it | Product, playground |
| R3 | Blocker | Repeated refusals restrict different things | Product and legal restrict a model, then suspend the organization. Console restricts a key, then suspends a project | Choose one ladder and use it in the console, emails and API errors | Product, with legal and console |
| R4 | Blocker | The two permission tables disagree | Developer setting a key cap: product no, console yes. Billing admin inviting people: no, yes. Developer appealing: no, yes. Limiting people to chosen projects: any team, Enterprise only. Console has no Owner column | Console uses product's table | Console |
| R5 | Blocker | The console's screen list leaves out flows it owns | No screen for ACC-1, ACC-2, ACC-4 to ACC-7, PRJ-1 to PRJ-3, USE-3, USE-5, POL-3, INT-1 to INT-3 or ENT-1 to ENT-3. ACC-3 has only the Members page. Checkout, autobilling setup and receipts aren't listed. C2, C3, C7, C12 and C14 have no tablet version, and C3 has no phone version | Map each owned flow to a screen and all three sizes. ACC-1, ACC-2, PRJ-1 and BIL-1 are first because they are in R1 | Console |
| R6 | Major | Terms are asked for twice, and API-only users may skip them if sign-up doesn't ask | ACC-1 accepts terms at sign-up. PLY-2 asks again on Run. Legal says once per person and version. The brief wants a modal before use | Accept once, in the modal, before the first run or first key, whichever comes first. ACC-1 then links to the terms without a second gate | Product, legal, playground |
| R7 | Major | The cost of a refused request is stated as certain when Runway's pages conflict | See the facts table. Legal's modal says blocked requests use the same credits as successful ones. Product, console and playground call it unconfirmed | Modal: "Blocked requests can use credits." Each refusal then shows the actual charge. Don't promise a refund | Legal, playground, console |
| R8 | Major | Balance rules conflict | Product shows one balance with a breakdown, legal wants three kept apart, and console leaves free credits out. Product says API calls use only purchased credits, so a claimed gift may not work with the API | Show one total for credits usable by the API, with gifts included and labeled. Show the playground allowance separately | Product, with legal |
| R9 | Major | Asking for help goes nowhere | A Developer can ask for credits, a terms acceptance or a higher limit. No email or console item reaches the person who can act | Add one "request waiting" item and email, with approved, declined and expired replies | Product, console, emails |
| R10 | Major | Warning levels differ | Product: 80% for keys, projects and limits. Console: 75% and 90% | Use one set everywhere, including emails. Enterprise commitment can stay at 75% and 90% | Product, console |
| R11 | Major | Disabling a key is both final and reversible | KEY-4 says it can't be undone. Console allows undo for 24 hours. We found no documented way to re-enable a key | Make it final, and keep the traffic warning | Console |
| R12 | Major | Expiry choices and defaults differ | Product: 30, 60, 90 days, and none by default for individuals. Console: 30, 90, 365 days, and 90 by default | Use product's rule, because a default expiry can cause an outage | Console |
| R13 | Major | Notice recipients differ | Low balance: billing roles, or also Developers. Policy: Owner and Admin, or Admins and the key's creator | One recipient table in the flow map. Emails and console link to it | Product, console, emails |
| R14 | Major | First try can stall | Trial credits cover images only in the playground spec, so a video starting point can't run. Verifying an email on another device can lose the prompt | Lead with an image. Label video starting points with their price. Save the draft to the account, and add a "verified on another device" state | Playground, product |
| R15 | Major | The alert slot has no place for four events that need it | Its order omits outage, model retirement, a paused webhook and changed terms. INT-2 and INT-3 both rely on a console alert | Add all four to the order | Product, console |
| R16 | Major | Flows are missing | Contact support. Sign in with single sign-on, as a member. Overdue Enterprise invoice, which the console shows but no flow or email covers. Manage everything I've shared. Read docs page analytics, which the brief asks for. Give page feedback | Add six flows, or add each one to an existing flow | Product |
| R17 | Major | Enterprise differences aren't in shared flows | Enterprise never sees the standard terms (legal T10), has no prepaid balance, and has nothing that says whether calls stop when it goes over commitment | Add an Enterprise state to ACC-1, ACC-4, PLY-2, PLY-5, BIL-3, BIL-4 and ENT-3 | Product |
| R18 | Major | Runway's command line tool is missing from the code plan | The [quickstart](https://docs.dev.runwayml.com/guides/quickstart.md) recommends a CLI first, then Node, Python and cURL | Add a CLI tab to quickstarts and to PLY-4 | Content, docs, playground |
| R19 | Major | Spend caps return an error that SDKs retry | Console proposes `429` for key and project caps. Runway's [error page](https://docs.dev.runwayml.com/errors/errors/) marks `429` as retryable, and both SDKs retry it automatically | Use a status that isn't retried for caps, such as `402`, labeled Proposed | Console, content |
| R20 | Minor | Shared pages have two addresses | `/share/{id}` and `/playground/s/{id}` | Use product's | Playground |
| R21 | Minor | Appeals are labeled Live | Runway documents appeals by email, from an address tied to the portal login. An appeal inside the console is Proposed | Relabel POL-3 as Partial | Product |
| R22 | Minor | Exports have two releases | USE-1 includes export in R1. USE-5 is R3 | Keep CSV in R1 and large or scheduled exports in R3 | Product, delivery |
| R24 | Major | Seven new flows have no release owner in the delivery plan | ACC-8, ACC-9, DOC-7, DOC-8, PLY-11, ENT-4 and ENT-5 are in the flow map at `9d554bc`, but not in the schedule at `2be0feb` | Schedule each one. ACC-8 is R2, while three R1 flows (PLY-2, PLY-5, BIL-4) can block a member, so move it to R1 or move those states later | Delivery, product |
| R25 | Minor | Runway's Enterprise terms describe two ways to change them | The opening says Runway can post an update, and continued use accepts it. Section 11.9 requires a change signed by both sides. ACC-4 and the legal file state only the first | Label the Enterprise notice in ACC-4 as an example, and add the conflict to the questions for a lawyer | Legal, product |
| R23 | Minor | The state matrix omits events that have emails | No row for project cap, key cap, webhook paused, outage, changed terms, overdue invoice or gift | Add the rows | Delivery |

### Recheck status

The findings above are kept as first reported. A finding closes only when every surface it names agrees.

| Finding | Status | Still needed |
| --- | --- | --- |
| R8, R16, R17, R21, R22, R23, R24, R25 | Closed | |
| R1 | Product fixed | Console and demo. The quickstart page now passes this point |
| R2, R14 | Product fixed. Free credits cover images and video | Playground |
| R3 | Product and legal agree: model, then organization | Console |
| R6 | Product and legal agree: once per version, before the first run, key, purchase or gift claim, whichever comes first | Playground (the modal covers only the first run, and gift claims skip it). Console (key form and checkout, plus "Waiting for an admin" for a billing admin in R3) |
| R7 | Legal and product fixed | Playground and console |
| R9 | Product added ACC-8. It ships in R3 with invitations, because R1 and R2 are designed for a single owner | Console and emails |
| R10, R13, R15 | Product published one set of levels, recipients and alert order | Console and emails |
| R19 | Product proposes `402` for caps and an empty balance | Console |
| R4, R5, R11, R12, R18, R20 | Open | Owner's change |

## Flow results

This table is the spec result. Designs are in the next section.

| Flow | Spec | Open findings |
| --- | --- | --- |
| ACC-1 | Fail | R5 |
| ACC-2 | Fail | R5 |
| ACC-3 | Fail | R4, R5 |
| ACC-4 | Fail | R5, R15 |
| ACC-5, ACC-6, ACC-7 | Fail | R5 |
| ACC-8 | Fail | R5, R9 |
| ACC-9 | Fail | R5 |
| DOC-1 | Fail | R1, R18 |
| DOC-2, DOC-3, DOC-4, DOC-5, DOC-6 | Pass | |
| DOC-7, DOC-8 | Pass | |
| PLY-1 | Fail | R2, R14 |
| PLY-2 | Fail | R6, R7 |
| PLY-3 | Fail | R7 |
| PLY-4 | Fail | R18 |
| PLY-5 | Fail | R2 |
| PLY-6, PLY-9, PLY-10 | Pass | |
| PLY-8 | Fail. The playground spec lets someone claim a gift without accepting the terms | R6 |
| PLY-7 | Pass | R20 |
| PLY-11 | Pass | |
| PRJ-1, PRJ-3 | Fail | R5 |
| PRJ-2 | Fail | R5, R10, R19 |
| KEY-1 | Fail | R1, R6 |
| KEY-2 | Fail | R12 |
| KEY-3 | Fail | R5 |
| KEY-4 | Fail | R5, R11 |
| KEY-5 | Pass | |
| KEY-6 | Fail | R5 |
| KEY-7 | Fail | R4, R10, R19 |
| USE-1 | Pass | |
| USE-2 | Pass | |
| USE-3, USE-4, USE-5 | Fail | R5 |
| LIM-1 | Fail | R10 |
| LIM-2 | Pass | |
| LIM-3 | Fail | R5, no screen for a pending, approved or declined request |
| BIL-1 | Fail | R5, R6 |
| BIL-2, BIL-5 | Fail | R5 |
| BIL-3 | Fail | R15 |
| BIL-4 | Fail | R10, R13, R15 |
| POL-1 | Fail | R7 |
| POL-2 | Fail | R3, R13 |
| POL-3 | Fail | R4, R5 |
| ENT-1, ENT-2, ENT-3 | Fail | R5 |
| ENT-4, ENT-5 | Fail | R5 |
| INT-1, INT-2, INT-3 | Fail | R5, R15 |

## Design reviews

### DOC-1 Quickstart, default state

**Fail, December 29, 2026.** Checked all five files named `DOC-1-quickstart-default-*` in `/mnt/project-files/developer-platform/docs/screens/`: 1440 dark and light, 768 dark, 390 dark and light. The content is the same at each size, so each finding applies to all of them.

Correct: the order of credits, key and first call, the $10 minimum, 60 credits for five seconds of `gen4.5`, the note that free playground credits don't work with the API, the 24 to 48 hour link expiry, throttling, and the independent concept label. The Python sample runs unchanged against the official SDK and a local stand-in.

| ID | Level | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- |
| S1 | Major | The required versions are too old | The page says Python 3.8 and Node 18. Python SDK 5.32.0 requires 3.9 or later, and the Node SDK 4.32.0 README asks for Node 20 or later. Runway's SDK page still says 3.8 and 18, but its quickstart says Node 20 | "Python 3.9 or later, or Node 20 or later" |
| S2 | Major | The advice for a failed task doesn't work with the sample shown | On failure the script stops with `TaskFailedError: Task failed` and prints no code. In Python the field is `failure_code`, on the error's `task_details` | Catch the error in the sample and print the code, or show those lines beside "Task failed", in the selected language |
| S3 | Major | Choosing another language has no design | Install shows only `pip install runwayml`, and the text names a Python method. A CLI, TypeScript or cURL reader would follow the wrong install step | One language choice drives install, text and sample. Draw the CLI state, and one plain HTTP state with its label |
| S4 | Major | There is no way to log in | The information architecture puts "Console or Log in" in the header. The 1440 header has only Get an API key, and the menus at 768 and 390 aren't drawn | Add Log in, a signed-in header with Console, and the open menu |
| S5 | Minor | Terms are placed at account creation | Settled by product and legal: sign-up only links to the terms, and they are accepted before the first purchase. In this guide that is the credits step | Move accepting the terms from the account step to the start of the credits step |
| S6 | Minor | Next leads backward | After finishing, Next opens "Create your account", which was step 1 | Point to "Choose a model", or move account setup before the quickstart |
| S7 | Minor | A rejected key can't be matched to the error | The row says "Unauthorized" with no `401`, and leaves out a suspended account | "401 Unauthorized", with suspension as a cause |
| S8 | Minor | The cost of a blocked prompt isn't mentioned | Refused inputs aren't refunded | Add "Blocked requests can use credits" to the Task failed row |

Still to come from the docs thread: no credits, wrong key and failed task states. DOC-1 can't pass until those are reviewed.

## Walk by customer

As first walked in round 1. It will be walked again when the console and playground specs change.

| Customer | Where the walk stops |
| --- | --- |
| Consumer, individual | Reaches a first image. Stops at video or the API, where nothing has said that $10 is needed (R1, R14) |
| Pro, individual | Can create a key. The test call fails at zero credits (R1). Key expiry behaves differently from the docs (R12) |
| Pro, team | A Developer who runs out of credits can ask, but nobody receives it (R9). What each role may do depends on which spec was followed (R4) |
| Enterprise, team | Contract, sign-in, access and invoice flows have no screens yet (R5, R16), and shared flows assume prepaid credits (R17) |

## Coverage of the brief

I listed the requirements from Andrew's messages before opening the delivery plan. Every one has an owner and a release there. One has an owner but nothing to look at: analytics for each docs page (D10), which had no flow or screen (R16). Product has since added DOC-8.

In round 1 the flow map and delivery schedule matched, with 55 flows each scheduled once. They match again after seven additions, with 62 flows each scheduled once.

## Facts checked

Read on December 29, 2026 through a tool that summarizes pages, often from a stored copy. This container can't reach Runway's docs directly. Check exact wording at the link before quoting it.

| Claim | Result | Source |
| --- | --- | --- |
| Five tiers: purchases, spend caps, concurrency, daily limits | Correct | [Tiers](https://docs.dev.runwayml.com/usage/tiers.md) |
| Going over concurrency queues as `THROTTLED`. Going over the daily limit returns `429` | Correct | [Tiers](https://docs.dev.runwayml.com/usage/tiers.md) |
| Tier upgrades apply at once | The tiers page says so. The [go-live page](https://docs.dev.runwayml.com/guides/go-live/) mentions waiting intervals | Conflict in Runway's docs |
| Credits cost $0.01 with a $10 minimum | Correct | [Setup](https://docs.dev.runwayml.com/guides/setup/) |
| `gen4.5` is 12 credits a second, `muse_image` 1 an image, `gpt_image_2` medium 5 at 1K or 2K | Correct | [Pricing](https://docs.dev.runwayml.com/guides/pricing/) |
| Autobilling: hourly check, three attempts 24 hours apart, manual restart, fails under $10 of cap | Correct | [Autobilling](https://docs.dev.runwayml.com/usage/autobilling/) |
| Three roles plus an owner, invitations default to Admin, billing admins can change roles, keys survive a removal | Correct | [Projects and roles](https://docs.dev.runwayml.com/usage/organizations-and-roles/) |
| 89 models | Matches the page's count | [Models](https://docs.dev.runwayml.com/guides/models/) |
| Output links expire in 24 to 48 hours | Correct | [Outputs](https://docs.dev.runwayml.com/assets/outputs/) |
| A disabled key or suspended account is rejected | Correct. Listed as a cause of a rejected key | [Troubleshooting](https://docs.dev.runwayml.com/errors/troubleshooting/) |
| Enterprise renewal needs 60 days' notice. Suspension for non-payment needs a fee 30 days overdue and 10 days' notice | Correct | [Enterprise terms](https://runway.com/enterprise-terms) |
| What a call returns with no credits | Not found on the error, troubleshooting, setup or autobilling pages | Still unknown |
| Webhooks | Not in the docs index. Proposed is the right label | [Docs index](https://docs.dev.runwayml.com/llms.txt) |
| Languages: Japanese, Korean, French, Brazilian Portuguese on the marketing site | Correct. All four pages open in their language. The Help Center says the product is only in American English | [ja](https://runway.com/ja), [ko](https://runway.com/ko), [fr](https://runway.com/fr), [pt-br](https://runway.com/pt-br), [Help Center](https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language) |
| Moderated requests cost credits | Certain only for refused inputs. See below | Conflict in Runway's docs |

**Moderation cost.** Three Runway pages say different things:

- The [moderation page](https://docs.dev.runwayml.com/api-details/moderation/) in the current docs index says moderated generations cost the same as successful ones.
- The [task failures page](https://docs.dev.runwayml.com/errors/task-failures.md) says `SAFETY.INPUT.*` failures are not refunded, "unlike other failures". That implies refused outputs are.
- An [older address](https://docs.dev.runwayml.com/usage/moderation) says moderated generations are refunded. It isn't in the current index and its stored copy has no date, so treat it as out of date. The console spec cites this one and should switch.

## Code samples

The Python sample on the DOC-1 screen runs, as recorded under Design reviews. No other project sample has been submitted to this review. To prepare, I wrote a two-step image then video script against the official SDKs and ran it against a local stand-in for the API.

| Check | Result |
| --- | --- |
| Node, `@runwayml/sdk` 4.32.0 | Type-checks and runs |
| Python, `runwayml` 5.32.0 | Runs |
| Both send `Authorization: Bearer` and `X-Runway-Version: 2024-11-06`, and read `RUNWAYML_API_SECRET` | Confirmed from the requests received |

This proves request shape only. It doesn't prove that Runway accepts the values, that a model produces a result, or what an error looks like. Those need a real key. Each project sample will get the same check, and plain HTTP samples will be compared with the same recorded requests.

## Not checked

- Runway's signed-in portal, playground and account emails.
- The OpenAPI file, which was too long for the reading tool to return in full.
- Screens, emails, card art, the demo and project code samples, until they are submitted.

## How a retest works

The owner names the finding and the new version. I check that finding and every flow listed beside it, then update both tables. A finding closes only when each surface it names agrees.
