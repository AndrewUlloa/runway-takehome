# Flow review

Independent check of every flow for missing states, dead ends, contradictions between surfaces, and wrong facts about Runway. The reviewer does not draw or write the specs. Visual quality and accessibility are reviewed separately.

Round 1, December 29, 2026, with the first rechecks included. Round 1 covers written specs only. Screens are recorded under Design reviews as they arrive.

| Read | Version |
| --- | --- |
| Product plan, information architecture, flow map | `4af162e`, rechecked at `b297d25` |
| Delivery plan | `e9409e7`, rechecked at `42c9200` |
| Console spec | `fd37f3c`, rechecked at `266d6e4` |
| Playground spec | `fd0bdb3`, rechecked at `0f4b7e4` |
| Emails, all in English, with numbers compared in the other four languages | `74f1ae7`, rechecked at `f717c20` |
| Content plan and code samples | `a3043c6`, rechecked at `431dab6` |
| Legal requirements | `9449efc`, rechecked at `ef9057c` |

## Result

**Specs: all 63 flows pass. Emails: all 41 flows that send one pass. Designs: all 64 flows pass.** ACC-1 to ACC-9, PRJ-1 to PRJ-4, KEY-1 to KEY-7, USE-1 to USE-5, LIM-1 to LIM-3, BIL-1 to BIL-5, POL-1 to POL-3, INT-1 to INT-3, ENT-1 to ENT-5, DOC-1 to DOC-9, and PLY-1 to PLY-11 pass. The console and playground specs now follow product and legal, and every state the flow map requires is in a plan.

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
| R26 | Major | The console's screen plan leaves out states the flow map requires | See the list under the flow results. Example: POL-3 has an email asking for more details, and no screen to give them | Add each state to the plan, or agree with product to drop it | Console |
| R27 | Major | A leaked key is handled two ways | Email KEY-4a says Runway found the key and already disabled it. The console spec opens a banner and lets the person choose to rotate or disable | Choose one. Disabling at once protects credits but stops the app, so the banner and email must both say which happened | Product, console, emails |
| R28 | Major | The header shows two different numbers for one account | The playground header shows trial credits until they are used, then the balance. Product and the console header always show the balance the API can spend. Someone with 1,000 bought and 100 trial credits sees 100 in one and 1,000 in the other | Always show the balance in the header. Keep free credits beside Run | Playground |
| R29 | Major | The reward email contradicts the reward | Email PLY-8f says to use rewards "in the playground" by April 9, about three months. Product says rewards work with the API and last 12 months. The amounts also differ: 500 with 5,000 a month, against 250 with 1,000 a month in the playground | Email follows product, and both use one sample amount | Emails, playground |
| R30 | Minor | Code tabs are in different orders | Playground: Node.js, Python, cURL, CLI. The docs plan puts the command line first, and the playground says it matches the docs | One order in both | Playground, content |
| R31 | Minor | The terms button has different wording | Playground: "Agree and run". Legal T2 asks for "Agree and continue", repeating the checkbox | Use legal's | Playground |
| R32 | Major | The playground plan lacks new sharing and report states | Product added them at `f4dae8a`, both R3. The playground plan at `a48bbda` has no copyright takedown or counter-notice in PLY-7, and no declined report or second review in PLY-9 | Add them to the plan | Playground |
| R33 | Major | Product added states that the plans don't list | At `b297d25`: PRJ-4 Manage Model Routers (R2), a new flow. At `43ffdad`: BIL-1, a payment not confirmed yet, then added or failed. PLY-8 (R3), the sender's organization closed with the gift still claimable. ACC-4, old prices and paused autobilling until someone accepts. ACC-6, gifts not yet claimed, and closed but can be reopened | Add them to the console and playground plans. The BIL-1 waiting state is already drawn | Console, playground |
| R34 | Minor | Five states are missing from the console plan | BIL-4 with autobilling on, LIM-2 heavy system load, KEY-6 a leaver's production key still in use, ENT-1 invoice contact, ENT-2 existing keys that break a new rule | Add each one | Console |
| R23 | Minor | The state matrix omits events that have emails | No row for project cap, key cap, webhook paused, outage, changed terms, overdue invoice or gift | Add the rows | Delivery |

### Recheck status

The findings above are kept as first reported. A finding closes only when every surface it names agrees.

| Finding | Status | Still needed |
| --- | --- | --- |
| R1 to R12, R14 to R25 | Closed at `d2cc21f` or earlier. The demo and screens are checked against them as designs | |
| R13 | Closed at emails `74f1ae7`. Project caps have their own emails, LIM-1g and LIM-1h, which go to Billing admins | |
| R26 | Closed at console `d9191ff`. Product decided: every R1 to R3 state is drawn. For R4, console draws the main path and specifies the other states in words | |
| R27 | Closed at console `d9191ff`. Runway disables a key at once only when it confirms the full key is public. Otherwise the person chooses | |
| R28, R30, R31 | Closed at playground `a48bbda`. The new screens match | |
| R32 | Closed at playground `0f4b7e4`, which lists every new state for PLY-7 and PLY-9. Their screens aren't drawn yet | |
| R33 | Closed at console `d9191ff` and playground `c71f26b` | |
| R34 | Closed at console `376a4a8` | |
| R29 | Closed at emails `74f1ae7`. PLY-8f now says API too, 12 months, and 250 of 1,000. Two other gift emails still say playground (M5) | |

## Flow results

This table is the spec result. Designs are in the next section.

| Flow | Spec | Open findings |
| --- | --- | --- |
| ACC-1 | Pass | |
| ACC-2 to ACC-9 | Pass | |
| DOC-1 to DOC-8 | Pass | |
| PLY-1 to PLY-4 | Pass | |
| PLY-5 | Pass | |
| PLY-6, PLY-10, PLY-11 | Pass | |
| PLY-8 | Pass | |
| PLY-7, PLY-9 | Pass | |
| PRJ-1 | Pass | |
| PRJ-2, PRJ-3, PRJ-4 | Pass | |
| KEY-1, KEY-3, KEY-5, KEY-7 | Pass | |
| KEY-2, KEY-4 | Pass | |
| KEY-6 | Pass | |
| USE-1, USE-2, USE-3 | Pass | |
| USE-4, USE-5 | Pass | |
| LIM-1, LIM-2, LIM-3 | Pass | |
| BIL-1 to BIL-5 | Pass | |
| POL-1 | Pass | |
| POL-2, POL-3 | Pass | |
| ENT-1 to ENT-5 | Pass | |
| INT-1, INT-2, INT-3 | Pass | |

The console plan at `376a4a8` lists every state named in R26, R27, R33 and R34.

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
| S5 | Minor | Terms are placed at account creation | Settled by product and legal: sign-up only links to the terms, and they are accepted before the first purchase. In this guide that is the credits step | Move accepting the terms from the account step to the start of the credits step **Fixed December 30, PR 31 at `2e5a6be`** |
| S6 | Minor | Next leads backward | After finishing, Next opens "Create your account", which was step 1 | Point to "Choose a model", or move account setup before the quickstart |
| S7 | Minor | A rejected key can't be matched to the error | The row says "Unauthorized" with no `401`, and leaves out a suspended account | "401 Unauthorized", with suspension as a cause |
| S8 | Minor | The cost of a blocked prompt isn't mentioned | Refused inputs aren't refunded | Add "Blocked requests can use credits" to the Task failed row |

S1 to S4 and S6 to S8 are fixed in the second export. S5 is fixed in the built pages.

### Docs, DOC-1 to DOC-7

**December 29, 2026: 4 flows pass, 3 fail.** Covers the second export in `/mnt/project-files/developer-platform/docs/screens/`, 325 images. DOC-8 isn't drawn yet.

How closely I looked: every page type and nearly every state at 390 in one theme at reading size. States drawn only at 1440 I read there. I compared most DOC-1 pages at 768 and 1440 in light as thumbnails. I didn't open the scrolled and end images, or compare every state in its second theme. French and Japanese were checked for structure and numbers, not wording.

| Flow | Design | Open findings |
| --- | --- | --- |
| DOC-1 | Pass | S5, S9 to S14, S24, S25 and S27 are fixed. The video result's playing, failed and cancelled states are still to come |
| DOC-2 | Pass | |
| DOC-3 | Pass | S15, S16 |
| DOC-4 | Pass | S17 to S21 fixed in the built pages and the drawings |
| DOC-5 | Pass | S22, S23 fixed |
| DOC-6 | Pass | |
| DOC-7 | Pass | |
| DOC-8 | Pass | S26 fixed |
| DOC-9 (R3) | Pass | S28, S29 fixed. The built Ask AI passes too, at `e4bd15a` (PR 80) |

| ID | Level | Where | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| S9 | Major | `DOC-1-code-panel-states` | The CLI sample can't run | It shows `runway login` and `runway generate video --prompt`. The official CLI 0.1.1 uses `runway auth login` and `runway generate text-to-video --prompt-text`, as the command line quickstart already does | Use the quickstart's command **Fixed December 30, PR 31** |
| S10 | Minor | `DOC-1-quickstart-command-line` | "Exit code 1. Look it up" points at the wrong value | Exit code 1 covers every general error. The CLI prints the failure code on its own `Code:` line | "The command prints a failure code after `Code:`. Look it up in Task failures" **Partly fixed December 30, PR 31:** Task failures and the video guide are right. The quickstart still says "exit code 1. Look it up" **Fixed December 30, PR 31 at `2e5a6be`** |
| S11 | Major | `DOC-1-api-reference`, `DOC-1-guide` | Running out of credits isn't listed as an error | It is the likeliest first failure, and product specifies `402`, marked Proposed. The reference lists 400, 401, 429 and 502 to 504 | Add `402` with a link to add credits, marked Proposed. Add the row to the guide **Fixed December 30, PR 31.** The quickstart still says "Not enough credits" without the code **Fixed December 30, PR 31 at `2e5a6be`** |
| S12 | Minor | `DOC-1-policy` | Enforcement jumps from a blocked request to suspension | The agreed steps are notice, warning, model restricted, suspended. Only a suspension can be reviewed on this page | Name the steps, and let someone ask for a review of a warning or restriction too **Fixed December 30, PR 31** |
| S13 | Minor | `DOC-1-concept` | One page has two names and two places | Quickstart links to "Task lifecycle". The page is titled "How a task runs" and sits at "Using the API". The information architecture puts Task lifecycle under Run in production | Use one name and one place **Partly fixed December 30, PR 31:** one place now. The menu says Task lifecycle and the page says "How a task runs" **Fixed December 30, PR 31 at `2e5a6be`** |
| S14 | Minor | `DOC-1-site-menu-open` | The signed-in menu isn't drawn below 1440 | The 390 and 768 menus show Log in and Get an API key. Console appears only in the 1440 no credits screen | Draw the signed-in menu footer **Fixed December 30.** The playground draws the shared menu signed in, at 390 and 768 |
| S15 | Minor | `DOC-3-model-list`, docs home | The count of 89 models doesn't match the source | A stored copy of Runway's models page, read by a summarizing tool, gave 91 IDs, two of them without a listed price | Recount, and say what is counted |
| S16 | Minor | `DOC-3-model-restricted`, `DOC-3-model-list-restricted` | An admin turns models off, but R1 has one owner and no other admin | Teams arrive in R3. The model page also drops limits, sizes and code, although it says "You can read about it" | Mark both as R3, and keep the full page under the notice |
| S17 | Major | All DOC-4 Get updates boxes | The sign-up promise doesn't match the email | The page says "One email when something ships. No marketing" and "New posts go to". The email is a monthly digest, classed as promotional | "One email a month about what shipped", and drop "No marketing". **Fixed December 30, PR 27** |
| S18 | Major | `DOC-4-changelog-check-email` | An expired confirmation link has no screen | The link lasts 24 hours. The email itself was missing too, and now exists as DOC-4b at `f717c20` | Draw an expired link state that sends a new one. **Fixed December 30, PR 27** |
| S19 | Major | `DOC-4-changelog-subscribed` | Change topics leads nowhere | No topics screen is drawn, and the digest has no topics | Remove it, or draw it and add topics to the email. **Fixed December 30, PR 27** |
| S20 | Minor | `DOC-4-release-post` | Previous names a post that isn't in the list | "Seedance 2.6 on Runway Dev" is "Seedance 2.6 makes 30-second video in 4K" on Releases | Use the same title. **Fixed December 30, PR 27** |
| S21 | Minor | `DOC-4-changelog-default` | "Every change" leaves changes out | The list goes from 17 to 14 December, then to 3 December. Runway's changelog has entries on 16, 15, 11, 8 and 7 December | Add them, or label the list as a sample. **Fixed December 30, PR 27** |
| S22 | Major | `DOC-5-guide-out-of-date` | The outdated translation is drawn in English | The notice says "The English page is newer" above an English page, so the state can't be judged | Draw it in French, with the translation's own date and a French notice **Fixed December 30, 2026: French page, notice and date (December 3)** |
| S23 | Minor | Every R1 header, menu and footer | The language menu appears before its release | DOC-5 is R3 | Delivery decided: the drawings keep the menu, and the R1 build leaves it out. Closes when the docs handoff document says so **Closed at `a942157` (PR 20): `docs-site.md` says a production build leaves the menu out until R3** |
| S24 | Major | PR 31: Projects and environments, Projects and roles, Usage tiers, Pricing, `402` | The docs and the console disagree on who owns credits, limits and roles | The docs say a project has its own credits, limits and tier, and "Nothing is shared between projects". They tell people to give staging its own small balance. In the console, balance, tier and limits belong to the organization, and a project only gets a cap. The docs let Billing admins invite people and list three roles. The console allows only owners and admins, and has a Viewer. The docs describe Runway today, and the console is our proposal | Pick one for the whole concept. I recommend the console's model, marked Proposed, with one line on how Runway works today **Fixed December 30, PR 31 at `2e5a6be`** |
| S25 | Minor | PR 31 | Small points | Autobilling doesn't mention a monthly cap or how to turn it off, which legal asks for. In the Markdown copy of Choose a model, a callout reads "Would you rather not choose?." | Add both to Autobilling. Don't add a period after a question mark **Fixed December 30, PR 31 at `2e5a6be`** |
| S26 | Minor | DOC-8, PR 34 | Sample searches don't add up, and access isn't said | "webhook retry" was searched 30 times in all, but 110 times after the quickstart alone. "batch discount" is 138 in all. The view is for the docs team, and nothing says who can open it on a real site | Keep each page's count below the total. Say in the notes that a real site needs a login here **Fixed December 30, PR 34 at `0d9027e`** |
| S27 | Minor | PR 31, quickstart | `402` isn't marked as proposed | The error pages say it is. The quickstart lists "402 Not enough credits" beside Runway's real `401` | Link it to the note on the Errors page **Fixed December 30, `0d50d9f`** |
| S28 | Minor | DOC-9, Ask AI | It isn't in the flow map | The docs have eight states for Ask AI. The flow map at `jr0nbw` stops at DOC-8, so it has no agreed states or release | Add DOC-9 to the flow map with a release, or show Ask AI only in the demo **Fixed December 30, `8e670cd` (PR 4): in the flow map as R3** |
| S29 | Major | DOC-9 | Two states don't cover the flow map | Since `8e670cd` it requires a state for an API key pasted into the question, which isn't drawn. It also requires no answer to offer search or help. `DOC-9-ask-ai-no-answer` offers only four other questions | Draw the pasted key as in DOC-7, and add Search the docs and Get help to no answer. The docs design thread has been asked **Fixed December 30, `33cc475` (PR 20): both are drawn and in `docs-site.md`** |

Facts that match Runway's docs or the official SDK 4.32.0: `gen4.5` price, length, ratios and input limits, output format surcharges, the Product Ad price, versions and limits, Muse Video 2 references, Gen-4 Aleph's retirement on 30 July, and the exit code. Runway's inputs page also lists `672:1584` for `gen4.5` image to video. The SDK doesn't, so I left the screens' six ratios alone.

**Docs build again, December 30, 2026: DOC-1 now passes.** I built PR 31 at `2e5a6be`. Credits, tier, limits and members belong to the organization on every page, and the roles match the product plan. Links between docs pages work. I then built the published commit, `d46ebf9`, and the quickstart fixes for S5, S9, S10 and S14 are in it. The live site itself can't be reached from this review. I compared the Pricing page's rates with Runway's pricing page, through a tool that summarizes a stored copy from December 29, and found no difference.

**Analytics, December 30, 2026: DOC-8 passes.** I built PR 34 at `2237e78` and opened the overview, one page, links, searches, and an unknown page at 390 in dark. There were no page errors, and nothing was sent to another site. The words on the nine release and changelog pages are the same as in PR 27.

**Analytics and changelog again, December 30, 2026, at `5a8569a` (PR 74): both still pass.** I built it and used it at 390 in dark. The period, language and page type filters change the numbers. First results are hidden for a small group, with the reason. New pages, an unknown page and the closest page for a failed search work. The changelog starts with six days and adds six at a time, with focus on the first new day. A link to an older day opens it. I didn't see the failed state in the build.

### Console, first release

**Recheck, December 29, 2026: all 10 flows submitted for the first release pass, and so does USE-3.** KEY-4 passed at first, failed on T26, and passed again after the key list export. ACC-2, ACC-9 and BIL-4 passed in round 5. Covers the ten flows submitted in `/mnt/project-files/developer-platform/console/screens/`, which held 322 images in each theme at the first recheck. A flow with only minor findings passes.

How closely I looked in that first recheck: every dark state at 390 at reading size, plus twelve dark states at 1440. The other 1440 and 768 dark states, and light at 390 and 1440, I compared as small thumbnails for missing or different content. I didn't open light at 768 or the scrolling images. The README mentions a 320 wide keyboard state, but the folder has no 320 file. The README says all sizes and themes come from the same code.

| Flow | Design | Open findings |
| --- | --- | --- |
| ACC-1, ACC-2, ACC-9, PRJ-1 | Pass | |
| KEY-1 | Pass | |
| KEY-4 | Pass | T16 moved to R3 |
| BIL-1 | Pass | |
| BIL-4 | Pass | T14 moved to R2 |
| USE-1 | Pass | |
| USE-3 | Pass | T42, T43 fixed. T69 |
| POL-1 | Pass | |
| PRJ-2 (R2) | Pass | T44 to T47 fixed |
| PRJ-3 (R2) | Pass | T47 fixed |
| PRJ-4 (R2) | Pass | T52 to T54 fixed |
| INT-1 (R2) | Pass | T59 fixed |
| INT-2 (R2) | Pass | T72 fixed |
| INT-3 (R2) | Pass | T70 fixed |
| POL-2 (R2) | Pass | T71 fixed |
| POL-3 (R2) | Pass | T72 fixed |
| ACC-4 (R2) | Pass | T82, T83, T84 fixed |
| ACC-7 (R2) | Pass | T85 and T86 fixed |
| BIL-2 (R2) | Pass | T65, T80 fixed |
| BIL-3 (R2) | Pass | T66 fixed |
| BIL-5 (R2) | Pass | T69 |
| LIM-1 (R2) | Pass | T69 |
| LIM-2 (R2) | Pass | |
| LIM-3 (R2) | Pass | T67 fixed |
| USE-2 (R2) | Pass | T68, T79 fixed |
| KEY-2 (R2) | Pass | T79 fixed |
| KEY-3 (R2) | Pass | T79 fixed |
| KEY-5 (R2) | Pass | |
| KEY-7 (R2) | Pass | T77 fixed |
| KEY-6 (R3) | Pass | T78, T79 fixed |
| ACC-5 (R3), with Members | Pass | T73, T75 fixed |
| ACC-6 (R3) | Pass | T74 fixed |
| ACC-8 (R3) | Pass | T75 fixed |
| ACC-3 (R3) | Pass | T63 fixed |
| USE-4 (R3) | Pass | |
| USE-5 (R3) | Pass | T87 to T89 fixed, on the pages and in the emails |
| ENT-1 (R4) | Pass | T61, T62 fixed |
| ENT-2 (R4) | Pass | T60 open. T55 to T57 fixed |
| ENT-3 (R4) | Pass | T49 to T51 fixed |
| ENT-4 (R4) | Pass | T56 and T58 fixed |
| ENT-5 (R4) | Pass | T48 and T49 fixed |

**Round 8, December 29, 2026: BIL-3, LIM-3 and USE-2 now pass. BIL-2 passes except on a phone (T80). KEY-2, KEY-3 and KEY-5 pass on their first review. KEY-6 and KEY-7 fail.** Autobilling shows its threshold, amount, monthly limit, total with tax and how to stop. On a phone, how to stop is below the fold while the button stays in view. Legal says that isn't enough (DR35). I read the changed billing, limits and performance states and all the new key states at 390 in dark. I spot-checked a few at 768, 1440 and in light. I didn't judge the French and Japanese drafts.

**Round 9, December 30, 2026: BIL-2 and KEY-7 now pass.** How to stop autobilling is right above every button that turns it on or restarts it, at 390 and 320. A key cap now follows the same rules as a project cap. LIM-3 still passes with its two new states for withdrawing a request. KEY-6 passes too, now that the Remove dialog on Members removes the person before the key review opens. I read the changed states at 390 in dark.

**Round 10, December 30, 2026: ACC-7 passes and ACC-4 fails, both on their first review.** The terms page shows each change before and after, keeps the right to reject arbitration changes, and never ticks the box. It fails on two legal points, T82 and T83. I read every state at 390 in dark, and a few at 768 and 1440.

**Round 11, December 30, 2026: ACC-4 now passes.** The autobilling terms and the $217.75 charge are above the button, and each version says before the date what pauses and what counts as accepting. Three new states cover an organization after the date. I read the changed states at 390 in dark.

**Round 12, December 30, 2026: USE-4 passes and USE-5 fails, both on their first review.** Every flow now has screens. In USE-4 the totals, changes and success rates add up across the three projects, and also for someone who sees only two. USE-5 covers every state in the flow map, but sends people with a large export to an API that can't do it (T87). I read the states at 390 in dark, except the loading states, and a few at 768 and 1440.

**Round 13, December 30, 2026: USE-5 passes. Only DOC-5 failed at this point.** A large export can now be split into 12 files, and the row counts fit the number of requests. I read the changed pages at 390 in dark, and the console plan at `f74393f`.

**Docs, December 30, 2026: DOC-5 passes, so all 63 flows in the map that day passed as designs.** DOC-9 was added later as the 64th. I read the outdated and untranslated pages, the language menus, and the start of five translated pages: the model list, a model, releases, content moderation and an API reference page. Prices, limits, model names and code match the English. I didn't check the wording as a native speaker would. I also read Ask AI at 390 in dark. Its eight states are complete, and it says its answers are prepared (S28).

Delivery decided T18: in R1, hide Rotate, Change cap and autobilling. They appear in R2 with KEY-3, KEY-7 and BIL-2. A leaked key in R1 offers a replacement key, then Disable. BIL-4 with autobilling on (T14) moves to R2, and a leak reported by a teammate (T16) moves to R3. T18 closes when the screens no longer show those links.

**Round 3 of KEY-1 and BIL-1, December 29, 2026: both still pass.** I read all their dark states at 390 and light at 390, and compared 768 and 1440 in both themes as thumbnails. New and correct: the failed result after "We're still checking your payment", which matches email BIL-3f, the open menus, and one owner throughout. Admin and Viewer states are now marked as R3. T17 is fixed in KEY-1. The French and Japanese drafts are layout tests, and I didn't judge their wording. The other flows below are still round 2.

**Second export of KEY-1 and BIL-1, the same day: both pass.** The navigation no longer shows R2 pages, so T27 is fixed on these two flows. T28 is fixed: a German address has no state, and the tax reads VAT at 19%. A new state covers no answer after 30 seconds. It says we don't know if the key was created and leads to the key list, so nobody creates a second key by accident. I read the new states in both themes, and compared the rest as thumbnails in dark at 390 and 1440.

**Key list and key detail, December 29, 2026: KEY-4 passes.** T26 is fixed. The numbers match email KEY-4d: 6,200 requests in the last hour against about 50. The person can create a replacement, disable the key, or mark the traffic as expected and undo that. The balance falls by the same 2,270 credits as the key's use rises. T18 is fixed here, because Rotate and Change cap no longer appear in R1. I read the dark states at 390, except the environment menu and scroll views, and compared light at 390 and dark at 1440 as thumbnails. I didn't open 768. For KEY-1 and BIL-1 I spot-checked the third export.

**Usage, December 29, 2026: USE-1 passes.** T15 and T19 are fixed. A disabled key keeps its usage and says when it was disabled. The totals agree across keys, models and all 30 days, the changes work out to 14%, and the late state has its own lower total. T30 to T32 are fixed too: the key list shows unusual use, Disable and Rename cover saving, failing and no answer, and the phone menu no longer offers languages. I read the dark states at 390, and compared light at 390 and dark at 1440 as thumbnails. I didn't open 768.

**Round 5, December 29, 2026: ACC-1, ACC-2, ACC-9, BIL-4 and PRJ-1 pass.** T12, T13, T17, T18, T22, T23, T24 and T33 are fixed. Every signed-out page links to support. After an unknown login, the password change leads to Review your API keys. The credit banners now use a 7-day average of 2,180 a day, as email BIL-4a does, and each days left figure follows from it. I couldn't recompute the 2,180, because no screen lists seven days for every project. New states cover creating, sending, loading, failing and being offline. T34 and T35 are new and minor. I read the new and changed dark states at 390, and compared light at 390 as thumbnails, plus 17 dark states at 1440. I didn't open 768 or light at 1440, or review the states now marked R3.

T6 is withdrawn. The concept label is no longer required: [legal's plan](legal.md) records that Andrew removed it on December 29, 2026. P6 in the playground is withdrawn for the same reason.

**Usage, exported again at 23:54 UTC on December 29, 2026: USE-1 passes.** This is the current version. The new custom dates error names the earliest date that works and offers another way out, and the phone keyboard state keeps the title and buttons in view. I added up all 30 days again: 48,260 for all keys and 29,840 for Production web. The late total, 47,510, also adds up. Storyboard app averages 1,804 credits a day over the last 7 days, so an organization average of 2,180 leaves about 376 for the other projects, which is believable. I read every dark state at 390 except the scroll views, and compared light at 390 and dark at 1440 as thumbnails. I didn't open 768 or 320.

**Round 6, December 30, 2026: BIL-4, POL-1 and USE-3 pass.** T21, T34 and T35 are fixed. The 402 failures now count on Home, and the sums are right: 41 of 329 failed, which leaves 87.5%. USE-3, the Requests page, is new and complete enough to pass, with minor findings T38, T40 and T41. The console plan now puts it in R1, because POL-1, ACC-9 and BIL-4 all lead there. The flow map (`6f597e4`) and delivery schedule now say R1 too. I read these dark states at 390, and compared light at 390 and dark at 1440 as thumbnails. I didn't open 768 or 320, the scroll views, or the input hidden state marked R3.

**Round 7, December 30, 2026: USE-3 and POL-1 still pass.** T38, T40 and T41 are fixed, and T39 is fixed in the console. New minor findings are T42 and T43. I read the changed states and the four new ones in dark at 390, and compared three of the new ones in light at 390 and all four in dark at 1440 as thumbnails. I didn't open 768.

**First review of PRJ-2, PRJ-3, ENT-3 and ENT-5, December 30, 2026: PRJ-3 and ENT-3 pass, PRJ-2 and ENT-5 fail.** Correct: the key counts, the 80% and reached cap numbers against emails LIM-1g and LIM-1h, and the archive list. In the contract screens I recomputed every total from 5,900 credits a day. The run-out date, the shares by project, the extra use and its three invoices all add up. The dates for notice, 30 days overdue and 11 days' notice follow the flow map. I read every numbered dark state at 390, and compared a sample at 1440 and in light at 390 as thumbnails. I didn't open 768, 320, the drafts or the scroll views.

**Recheck, and first review of PRJ-4, ENT-2 and ENT-4, December 30, 2026: PRJ-2, PRJ-4, ENT-4 and ENT-5 pass, ENT-2 fails.** T44 to T48, T50 and T51 are fixed. Correct in PRJ-4: the ID rule, allowed and blocked models, the credit limits, fallback, the free test and the code sample, all against Runway's docs and SDK 4.32.0. Correct in ENT-2 and ENT-4: connecting locks nobody out, keys that break a rule are listed with a date before anything changes, API keys work when the provider is down, and the request for access lasts 7 days, as in email ACC-8i. I read most dark states at 390 and a few at 1440 and in light. I didn't open PRJ-2-23 to 25, ENT-2-03, 05 and 21, five PRJ-4 states, 768, 320, the drafts or the scroll views.

**First review of INT-1, ENT-1 and ACC-3, and recheck of ENT-2, ENT-4 and PRJ-4, December 30, 2026: all pass except ENT-1.** Runway's context page names no webhooks and says to poll, and I found none in the part of its API description I could read, so INT-1 is rightly marked Proposed. In INT-1 the retry times, the 24 hours before a pause and the 212 missed deliveries agree with each other and with email INT-1. In ENT-1 the contract numbers match ENT-3 and the emails. ACC-3 covers every case in the flow map. I read most dark states at 390, and didn't open 1440, 768, 320, light or the drafts for these.

**DOC-4 recheck, December 30, 2026: pass.** I built PR 27 at `9d7feaa` and clicked through it at 390. Both Get updates boxes go through sent, expired, new link, subscribed and unsubscribed. The previous and next names match all seven posts. The changelog holds 107 entries on 75 dates, the same totals as Runway's page, and the dates since September match one by one.

T36 closed in the emails at `4bf9457`. BIL-4a now has 15,300 credits and BIL-4b 2,100, at 2,180 a day, in all five languages. I read the source changes and didn't rebuild the emails.

T20 and T25 closed in the emails at `b1db126`: both now say "Case", and BIL-3f covers the failed payment.

T1 to T5, T7 to T9 and T11 are fixed. T10 is fixed in the console spec at `d9191ff`. Home isn't a flow of its own, and all its findings are fixed.

| ID | Level | Flow | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| T12 | Major | ACC-2, ACC-9 | Someone locked out can't reach support | `ACC-9-08-signed-out` is drawn for "I can't log in", but log in, reset and link sent only link to Docs. Its own example is a reset email that never arrives, so the link in that email doesn't help | Add Contact support to those screens |
| T13 | Major | BIL-4 | Days of credits left is worked out from one project's unfinished day | The banner divides by "your usual 1,972 a day". That is Storyboard app's total for today so far, in `USE-1-03-table`. The balance is shared, and the project switcher shows Ad variations using 410 more today. At 2,382 a day, 13,800 credits last under 6 days, not 7. Email BIL-4a uses the organization's 7-day average | Use the organization's 7-day average on the banner too |
| T14 | Major | BIL-4 | Autobilling on isn't drawn | The flow map requires it. The 7 day banner also says to turn on autobilling, with no link to do so | Draw the version with autobilling on, and link the sentence or remove it until R2 |
| T15 | Major | USE-1 | Usage from a disabled key isn't drawn | The flow map requires it. Every key shown in Usage is unmarked | Keep the key in the chart and table, marked Disabled |
| T16 | Minor | KEY-4 | A possible leak can't be reported or dismissed | The banner says Jonas Weber reported it, but no screen shows where. The only answers are rotate and disable, so a false alarm stays | Add "Report a leak" to the key's menu, and a way to say the key is safe |
| T17 | Minor | KEY-1, Home | Two screens say nothing can be made without $10 | "Before you can make anything" and "before you can generate". New accounts get 100 trial credits in the playground | "before you can use the API" |
| T18 | Minor | KEY-4, Home | First release screens lead to second release flows | Rotate is KEY-3, Change cap is KEY-7 and autobilling is BIL-2, all R2 | Delivery decides: hide them in R1 or move the flows |
| T19 | Minor | USE-1 | Two sample numbers don't add up | Production web is up 21%, but its models are up 18%, up 9% and down 4%, which makes about 14%. The late state shows the same 48,260 total and bars as the complete one, though it stops at 9:00 AM | Correct the samples |
| T20 | Minor | ACC-9 | The same number has two names | The screen says "case number". Emails ACC-9a and ACC-9b say "Request", which means an API request in the console | "Case" in both |
| T21 | Minor | POL-1 | The failure code is labeled "Status code" | Runway's [task failures page](https://docs.dev.runwayml.com/errors/task-failures.md) calls the field `failureCode`. Status code suggests an HTTP number | "Failure code" |
| T22 | Minor | Home | The concurrency limit reads as one total | "Your Tier 3 limit is 5 at once". Runway's [tiers page](https://docs.dev.runwayml.com/usage/tiers.md) sets it for each model | "5 at once for each model" |
| T23 | Minor | ACC-2 | After an unknown login, nobody is told to check their keys | "No, change my password" ends at "Your API keys still work". An intruder could have copied or created one | On that path, add a link to review keys |
| T24 | Minor | ACC-9 | The outage banner promises too much | "Failed tasks aren't charged". Refused inputs are, as POL-1 shows | "Tasks that fail because of this aren't charged" |
| T25 | Minor | BIL-1 | One promised email doesn't exist | "We'll email you when we know" covers a payment that failed. Only the receipt is written, and BIL-3a is about autobilling | Write one, or promise only the receipt |
| T26 | Major | KEY-4 | Unusual use of a key isn't drawn | Email KEY-4d is R1 and opens "Key detail, unusual use". Product's leaked key rule covers it too. With a teammate's report moved to R3, this is the only uncertain case left in R1 | Draw it with the numbers in the email, a way to say the traffic is expected, and for R1 a replacement key, then Disable |
| T27 | Minor | All | The side navigation links to flows that arrive in R2 | Performance (USE-2), Webhooks (INT-1), Limits (LIM-1 to LIM-3) and Project settings (PRJ-2, PRJ-3) are all R2. Model Routers has no flow in the flow map. Delivery's rule is that R1 screens don't link to later flows | Agreed: R1 screens hide all five until R2. Product added PRJ-4 for Model Routers. Recheck only the navigation when the screens return |
| T28 | Minor | BIL-1 | The card form is drawn only for US addresses | The country menu offers Canada, France, Germany, Japan and the United Kingdom, but every version shows State, ZIP code and sales tax | Draw one address without states, and name the tax for that country |
| T29 | Minor | All | Policy stays in the R1 navigation without a page behind it | Its flows, POL-2 and POL-3, are R2. POL-1 is R1 but lives in Requests | Delivery decided: hide it until R2. Fixed in KEY-1, KEY-4 and BIL-1 |
| T30 | Minor | KEY-4 | The key list never shows unusual use | Only the key's own page has the status. The list and its status filter leave it out, so someone who missed the email won't find it | Add an "Unusual use" row state, count it in "need attention", and add it to the filter |
| T31 | Minor | KEY-4 | Nothing covers Disable failing or getting no answer | In a leak, someone may believe the key is off. KEY-1 already has this state | "We don't know if the key was disabled", with the key's current status and Try again |
| T32 | Minor | Phone and tablet menu | The menu offers languages | Languages are R3. Delivery's exception (S23) covers only the docs drawings | Hide it until R3, or ask delivery to extend the exception |
| T33 | Minor | USE-1 | The small account belongs to Alex Kim | Delivery keeps Alex Kim for R3, as a teammate at Northlight. R1 shows Maya Chen | Use Maya Chen, or a name that isn't used elsewhere |
| T34 | Minor | BIL-4 | Requests that failed for lack of credits aren't in the numbers | `BIL-4-03` and `BIL-4-04` say requests failed with a 402, and offer See failed requests. Home still shows the same "4 of 292 requests failed" as before the balance ran out | Count them, or say the number covers tasks that started |
| T35 | Minor | Home | Setup still ties a first video to paying | `ACC-Home-01` says "Two steps left before your first video". A new account can make things in the playground with trial credits | "Two steps left before your first API request" |
| T36 | Minor | BIL-4 | The credit banner and the emails use different sample numbers | The banner has 15,300 credits at 2,180 a day. Emails BIL-4a and BIL-4b have 1,750 and 240 credits at 250 a day, for the same organization | Use one set. The emails are translated already, so check with that thread first |
| T37 | Minor | USE-4 (R3) | The weekly summary doesn't fit the other usage numbers | The email says Northlight used 9,420 credits last week, and names a project, Catalog tests, that isn't one of the three in the console's switcher, `PRJ-1-01-switcher`. The console's own sample data lists Storyboard app, Catalog tests with 3 keys, and Internal tools, so the switcher's "Ad variations", also 3 keys, looks like the wrong name. At 2,180 a day a week is about 15,260, and Storyboard app alone used 12,627 in the last 7 days of `USE-1-03-table` | The emails now say 15,260, which fits, at `21b4b0f`. Still open: put Catalog tests in the console's project list, or use another project **Fixed December 30** |
| T38 | Minor | USE-3 | A bad output is blamed only on Runway | `USE-3-12-failed` says "Your request was fine" and "Trying again usually works". Runway's [task failures page](https://docs.dev.runwayml.com/errors/task-failures.md) says logos, watermarks or text in the input, or a prompt asking for text, often cause `INTERNAL.BAD_OUTPUT.01`. The playground had the same problem and fixed it (P10) | **Fixed in round 7.** It names a logo, a watermark or a request for text, and leads to Edit in playground |
| T39 | Minor | POL-1, PLY-3 | The same refusal costs different amounts | For `SAFETY.OUTPUT.VIDEO`, the console returns all 60 credits and the playground keeps 84. Runway's pages conflict: the task failures page says only `SAFETY.INPUT` isn't refunded, and the moderation page says moderated generations cost the same as successful ones | **Decided by product at `6f597e4`, marked unconfirmed:** a refused output shows its credits returned, and a refused input keeps its full charge. Fixed in the console, which says only what happened to that request. The playground still has to change its 84-credit screen |
| T40 | Minor | USE-3 | The queue is out of order | `USE-3-01-list` shows a Gen-4.5 request sent at 2:08:41 already running, while one sent at 2:08:12 still waits. The waiting page says that one is next in line | **Fixed in round 7.** The waiting request now sits behind five older running ones on USE-3-11 and USE-3-19, and USE-3-01 has no waiting request |
| T41 | Minor | USE-3 | Three states aren't drawn | Runway tasks can be `CANCELLED`, and neither the status menu nor the list has it. Pause updates has no paused version. "See failed requests" on BIL-4 leads to requests that failed with a 402, and that detail page isn't drawn | **Fixed in round 7.** Drawn as USE-3-16 to USE-3-18, with USE-3-19 for new requests waiting. The status menu has Cancelled |
| T42 | Minor | USE-3 | Cancelling is given a price rule Runway doesn't publish | `USE-3-16-cancelled` says "The model had already started, so it used 60 credits". Runway's [API context page](https://docs.dev.runwayml.com/ai-context.md) says a task can be cancelled, and says nothing about credits. I found no official page that does | Say only what happened: "It used 60 credits". Mark the charge as unconfirmed in the plan, as with T39 **Fixed December 30** |
| T43 | Minor | USE-3 | Three requests vanish from the list | `USE-3-01` and `USE-3-18` show requests sent at 2:09:41, 2:09:20 and 2:09:02. `USE-3-19`, about 11 minutes later, goes from 2:21:13 straight to 2:06:55 | Keep those three in the list as finished **Fixed December 30** |
| T44 | Major | PRJ-2 | A project without a cap can't get one | Every cap screen starts from 60,000. Catalog tests has no cap, and `PRJ-2-15-restored` shows no Monthly cap section at all. Nothing shows how to remove a cap either | Draw the section with no cap set, and a way to remove one. **Fixed December 30** |
| T45 | Major | PRJ-2 | An archived project can't be found again | `PRJ-2-13-archived` is only shown while the project is open. The switcher, `PRJ-1-01` to `PRJ-1-04`, has no archived projects. After switching away, only the email leads back to Restore | Add archived projects to the R2 switcher, and draw it. **Fixed December 30** |
| T46 | Major | PRJ-2 | The time to restore differs | The screens say 30 days, and `PRJ-2-13` says February 21, 2027. The email says "at any time". The screens don't say what happens after 30 days. The email counts 2 keys, and the console's sample data has 3 | **Decided by product at `957aaae`, marked Proposed:** no time limit. The email's sentence is right and only its key count, a minor point, changes. The screens still have to drop the 30 days and the February 21 date. **Fixed December 30** |
| T47 | Minor | PRJ-2, PRJ-3 | A few answers aren't drawn | Rename project: empty, already used, saved, failed. Restore, add, rename and remove environment: saving and failed. A cap of 0. After a restore the environments say "No keys yet", though the old keys are still listed as off | Draw or describe them, and say "No working keys". **Fixed December 30** |
| T48 | Major | ENT-5 | A part dispute hides what is still owed | `ENT-5-06-dispute` agrees to $3,200 and says it can be paid now. `ENT-5-07-disputed` has no way to pay it, marks the whole $4,000 "In review", and says requests still work. The flow map allows suspension for an undisputed fee, so the $3,200 can still stop access | Say "$3,200 is still 12 days overdue", with Pay $3,200. **Fixed December 30** |
| T49 | Minor | ENT-3, ENT-5 | The emails and screens describe different contracts | Emails: INV-2041 is $12,400, due January 15, and the contract ends June 30. Screens: $4,000, due December 17, and May 16. The console sample data says $48,000 | Use the screens' set. Its 2,000,000 credits at $0.008 is $16,000 in four invoices, and every total follows from it. **Fixed December 30** |
| T50 | Minor | ENT-3 | The hard cap can't be removed on any screen | `ENT-3-06` says "raises the cap or removes it". Only setting one is drawn. A number below what is already used isn't drawn either | Draw Change hard cap with Remove, and the low number warning. **Fixed December 30** |
| T51 | Minor | ENT-3 | Offline still offers changes | In `ENT-3-17-offline`, Set a hard cap, Change and Review look active. `PRJ-2-18-offline` turns them off | Turn them off and say why. **Fixed December 30** |
| T52 | Minor | PRJ-4 | The help text names the wrong field | The list and the router page say to use the ID "in place of a model name". Runway takes it as `configId` on `/v1/generate/video`, `image` or `audio`, and that call has no `model` field. The code sample beside it is right | "Send it as `configId`". **Fixed December 30** |
| T53 | Minor | PRJ-4 | The Thumbnails router contradicts itself | The list says all models except 2, and 86 requests in 7 days. `PRJ-4-23` says all models, and no requests in 30 days | Use one set. **Fixed December 30** |
| T54 | Minor | PRJ-4 | A few answers aren't drawn | Saving, not saved, test failed, and empty name. It isn't clear if Test uses changes that aren't saved yet. Runway's optional description isn't offered | Draw or describe them. **Fixed December 30** |
| T55 | Major | ENT-2 | A recovery code alone logs someone in as an owner | `ENT-2-23` asks for one eight-character code and nothing else. It doesn't say which account or organization, and `ENT-2-24` has no limit on wrong codes. A guest needs a password and a second step, so the most powerful account has the weakest login | Show the owner's email, add a second check such as a code sent to it, and draw too many tries. Record the use in the audit log and tell the other owners. **Fixed December 30** |
| T56 | Major | ENT-2, ENT-4 | Nobody chooses what a new person gets | `ENT-4-05` and email ENT-4 give a first login the Developer role, and `ENT-4-05` adds two projects. No step or setting in ENT-2 sets the role or the projects | Add "New people join as" with a role and projects to Security, or to step 3. Suggest Viewer as the default. **Fixed December 30** |
| T57 | Minor | ENT-2 | Smaller gaps | Not drawn: a metadata link that can't be read, Edit provider, turning the requirement off, Replace codes, and Move the date. `ENT-2-25` suggests passwords, but has no button for it. `ENT-2-06` promises an email that isn't in the email list. The audit log never shows Okta being connected, and `ENT-2-16` drops the December 29 login changes. `ENT-2-14` shows no expiry on Production web, Mobile app and Load test, but the key list shows 90, 183 and 45 days left | Draw or describe them, and use one set of key dates. **Fixed December 30** |
| T58 | Minor | ENT-4 | The way in isn't drawn | `ACC-2-01` rightly hides single sign-on until R4. No R4 version of the login page leads to `ENT-4-01` | Draw the R4 login page with the link. **Fixed December 30** |
| T59 | Minor | INT-1 | Small points | "Your server compares the secret with our signature" isn't how it works: the server uses the secret to check the signature. No link shows how. A later try keeps the first try's `webhook-timestamp`, so a server that rejects old messages would refuse it. After leaving `INT-1-30`, nothing offers Send all 212 again. Edit not saved isn't drawn | "Use the secret to check our signature", with a link to the guide. Use a new timestamp for each try. Keep the missed count and button in Details **Fixed December 30** |
| T60 | Minor | ENT-2 | Screens promise emails that don't exist | `ENT-2-25` and `ENT-2-34` say the owners and admins were emailed, `ENT-2-31` emails a new date, and `ENT-2-33` sends a code. None is in the email list. New people can also join as Admin with no warning | Add the emails, or reuse ones that exist. Warn on Admin, or leave it out **Fixed December 30**, with emails ENT-2b to ENT-2e |
| T61 | Major | ENT-1, emails | A pilot can stop someone's app with no email | `ENT-1-18` warns 5 days before, but only in the console. After June 16, or when the credits run out, requests fail with `402`. Product's rule is that people hear about it before a request fails | Add emails for a pilot that is ending, one that is low on credits, and one that has ended **Fixed December 30**, with emails ENT-1b to ENT-1e |
| T62 | Minor | ENT-1 | Samples and names differ | Setup shows Okta required and Production web created by June 2026. ENT-2 connects Okta on December 29, and the key's page says September 30. The email says billing contact, the screen says invoice contact. Pilot credits running out before the end date isn't drawn | Use one timeline and one name, and draw or describe the last one **Fixed December 30** |
| T63 | Minor | ACC-3 | Small points | The invitation ends January 5 on screen and January 20 in the email. Jonas joined on December 22 on screen and January 6 in the email, but created a key on December 16 in the audit log. "Create an account" should be "Sign up", and "cancelled" is spelled both ways across the console | One set of dates and words **Fixed December 30** |
| T64 | Minor | Emails KEY-5d, KEY-6 | Two sample keys don't fit the console | Old test now ends in b310, which is Batch tests in `ENT-2-14`. In KEY-6 Render worker is used on January 12, but the console has it expiring around January 7 | A new ending for Old test, and another key or date in KEY-6 **Fixed December 30** |
| T65 | Major | BIL-2 | Turning on autobilling leaves out what legal requires | Legal C11 asks for the threshold, amount, monthly cap and how to stop. Setup has no monthly cap and doesn't say how to stop. It also charges right away without a total that includes tax | Add the cap, how to stop, and the total **Fixed December 29, round 8** |
| T66 | Major | BIL-3 | Fixing the card and restarting isn't drawn | The flow map says fix the card, then restart. No screen shows what Update payment opens, paying now, or a payment that fails again | Draw those three **Fixed December 29, round 8** |
| T67 | Major | LIM-3 | People are sent to a form that can't take their request | "Ask for more" on `BIL-3-03` and `LIM-1-10` is about the buying limit. The form asks only for a model and requests a day | Let the form ask for a buying limit and tasks at once too **Fixed December 29, round 8** |
| T68 | Major | USE-2 | The rule for small numbers isn't followed | `USE-2-12` says a chart needs 20 requests. `USE-2-06` charts 6, and By key gives a time from 1 | Below 20, show the single results everywhere **Fixed December 29, round 8** |
| T69 | Minor | BIL-2, BIL-3, BIL-5, LIM-1, LIM-3, USE-2, USE-3 | Small points | The card in `BIL-3-02` expired in 11/26 but paid on December 8 and 18. `BIL-3-05` drops the failed tries. `BIL-5-05` returns 60 credits and the balance doesn't change. LIM-3 asks for 3,000 a day where Tier 4 gives at least 5,000. "Slowest" has two meanings. Not drawn: autobilling with under $10 left, a second failed try, a key at 80% of its cap, a request that isn't sent, View request, View case, and turning on the slow alert. "Cancelled" and "canceled" are both used | Fix the samples, draw or describe the missing states, and pick one spelling **Fixed December 29, round 8** |
| T70 | Minor | INT-3 | Small points | `INT-3-17` says "All 3 are still waiting. Some may have started since then". `INT-3-09` lists Gen-4 Turbo, which Storyboard app doesn't use. Signed-out pages link to Status, but the page is drawn only inside the console | One sentence that agrees with itself, a model the project uses, and a signed-out version **Fixed December 30** |
| T71 | Minor | POL-2 | The timeline doesn't hold together | The warning covers January 12 to 15 and the model was turned off on January 15 at 6:30 AM, but the key was disabled at 9:12 AM under a warning. `POL-2-08` leaves out the key and tag that email POL-2c gives | Put the steps in order, and add the key and tag **Fixed December 30** |
| T72 | Minor | INT-2, POL-3 | Small points | `INT-2-08` asks for another shape and has no way to change it. `POL-3-10` says "Policy" twice. `R4-POL-3-01` shows a prepaid balance, which Enterprise doesn't have. The severe Enterprise suspension in email POL-3m and the severe appeal form aren't drawn | Fix the three, and draw or describe the last two **Fixed December 30** |
| T73 | Major | ACC-5, `R3-Members` | The Members page is drawn twice, and the two disagree | `ACC-5-13` has 5 people and no Admin, a button called Invite someone, no menu for the owner, and invitations below. `R3-Members-01` has 6 people with Dana Wells as Admin, a button called Invite people, a menu for the owner, projects in each row, and no invitations. `ACC-6-07` repeats "5, and none of the others is an Admin". Leave Northlight is also drawn in both | Keep one page, and match ACC-5, ACC-6 and ACC-8 to its people. **Fixed December 30:** the three flows now use the six people and wording in `R3-Members` |
| T74 | Major | ACC-6 | Someone working alone can't close their account | Close is in Organization settings, which appears only when a second person joins. `ACC-5-01`, the settings one person sees, has no Close. I found no other place for it in the plans | Add Close to the settings one person sees, with the same steps **Fixed December 30** |
| T75 | Minor | ACC-5, ACC-6, ACC-8 | Small points | `ACC-5-09` says Jonas was invited on December 22, but he joined on December 2. `R3-Members-01` leaves out the invitations that `ACC-5-13` shows on the same page. What members see while the organization is closed isn't drawn. `ACC-8-19` says "$50.00 before tax" and the button says "Pay $50.00". `ACC-8-08` doesn't show what follows Tell me too. Samples in emails ACC-6b and ACC-6c have 3 keys, and the screens have 11 | Fix the samples, show the total with tax, and draw or describe the two states **Fixed December 30.** ACC-6b still says 5 members, see T76 |
| T76 | Minor | Emails ACC-6b, ACC-8d, ACC-8f, ACC-8i, ENT-2d | Five samples don't match | ACC-8f is about Sam Ortiz, but its heading says "Jonas is asking for access". ACC-6b says 5 members, and `ACC-6-12` says 6. ACC-8d and ACC-8i leave out Dana Wells, an Admin who can approve both. ENT-2d says codes work again at 15:10 UTC, and `ENT-2-34` says 3:10 PM, which is 20:10 UTC for this team | Correct the five samples, in every language **Fixed December 30, `b7a729e`** |
| T77 | Major | KEY-7 | The key cap leaves out running tasks, and differs from the project cap | The flow map lists a task already running at the cap. `PRJ-2-08` says those tasks will finish, but `KEY-7-01` to `03` don't. A project cap below what is used can be saved (`PRJ-2-06`), and a key cap can't (`KEY-7-05`) | Say that running tasks finish. Use one rule for a low cap **Fixed December 30, round 9** |
| T78 | Major | KEY-6, Members | It isn't clear when the person loses access | `R3-Members-12` asks "Remove Jonas Weber?" and its only button is Review 2 keys. The README says the review comes first. The review then says Jonas already left, and `KEY-6-06` never says that Jonas was removed. After Cancel, an admin can't tell if Jonas still has access | Remove the person first and say so, then review the keys. Or make the last button remove them **Fixed December 30. `R3-Members-12` now says Remove and review keys, and the removal happens first** |
| T79 | Minor | KEY-2, KEY-3, KEY-6, USE-2 | Small points | Closing without copying says to rotate again, but not which key then counts as the old one. The key an app is using must keep working. `R3-KEY-2-01` says an owner can change the rule, but admins can too. Jonas joined on December 2, but the keys are from October 9 and 140 days ago. `USE-2-12` leaves out Render worker's 1:20 PM request | State the rule, name both roles, and fix the samples **Fixed December 30, round 9, except the date Jonas joined** |
| T80 | Major | BIL-2, BIL-3 | How to stop autobilling isn't beside the button on a phone | In `BIL-2-02` at 390, it is below the fold while Turn on and pay stays in view. `BIL-3-07` restarts autobilling and doesn't say it at all. Legal's C11 and DR35 now ask for it at every size. This is our design rule, not a confirmed legal duty | Put legal's line right above the button, wherever a button turns autobilling on or restarts it **Fixed December 30, round 9** |
| T81 | Minor | BIL-2, PLY-8 | Billing has no way to gifts | The site map and the playground spec put gifts and rewards in Billing. `BIL-2-01` and `BIL-2-05` have no such section, so Gifts opens only from the account menu and Share | Add a third release Billing state with gifts and rewards, linked to `/playground/gifts` **Fixed December 30, `R3-BIL-2-02`** |
| T82 | Major | ACC-4 | Agreeing turns autobilling back on without its terms | In `ACC-4-10` and `11`, Agree and continue restarts autobilling "right away", but nothing beside it gives the amount, threshold, monthly limit or how to stop. The balance shown, 12,480, is below the 15,000 threshold used in Billing, so it could charge the card at once. Legal's C11 and DR35 ask for this line wherever a button restarts autobilling | Add the same line above the button. If the balance is already below the threshold, show the total with tax, or keep autobilling off until the person turns it on in Billing **Fixed December 30, round 11** |
| T83 | Major | ACC-4 | Before the date, the page doesn't say what happens without an answer | `ACC-4-01` says only "Nothing changes before then". What pauses is on Home and in the email, not beside Not now. No screen before the date says that using existing keys afterwards counts as accepting, which legal requires (DR14). `ACC-4-02` doesn't say that autobilling pauses too. The letter to reject the arbitration change has no link to instructions (DR2) | Add "If you don't agree by March 1" with the same three lines as `ACC-4-09` to `11`, for each kind of change. Link to how to reject **Fixed December 30, round 11** |
| T84 | Minor | ACC-4 | Small gaps | The titles in `ACC-4-home-02` and `ACC-4-09` leave out the playground, which also pauses. There is no state after the date for a member who has agreed while the organization has not. `R3-ACC-4-03` can remind only Maya, but Dana is an admin too | Name the playground, draw that state, and let the member choose who to remind **Fixed December 30, round 11** |
| T85 | Minor | ACC-7 | The lists don't match the emails | Always on leaves out paused webhooks (INT-1) and models that are retiring (INT-2), for owners and developers. A developer can't choose the email that autobilling is off (BIL-3c). INT-3 goes to people who follow the status page, but the switch here is on the account. Emails call this page Email settings, and the page says Notifications. A new address that already has an account has no state | Add the missing lines, and settle one name and one audience with the emails thread **Fixed December 30, round 11** |
| T86 | Minor | ACC-7 | Changing an address shows who has an account | `ACC-7-16` says "Another account uses this address". The console plan says log in never tells anyone whether an email has an account, and this lets a signed-in person check any address. The state came from T85 | Always go to Enter the code. Email the address that it already has an account, instead of a code **Fixed in console round 13, `f74393f`: `ACC-7-16` is gone and the email says it** |
| T87 | Major | USE-5 | The API can't replace a large export | `R3-USE-5-04` asks for 12 months, one row for each request, and says "get usage with the API". Runway's usage endpoint gives credits by model and day, for up to 90 days at a time (SDK 4.32.0, `organization.d.ts`). It has no rows for each request | Offer to split the export into files, such as one for each month. If the link stays, say what the API gives: daily credits by model, up to 90 days at a time **Fixed in console round 13: `R3-USE-5-04` offers a file for each month, and `R3-USE-5-19` shows that choice** |
| T88 | Minor | USE-5 | Nobody is told when an export fails | `R3-USE-5-08` says "We'll email you when it's ready. You can leave this page". If the export or a monthly export fails, or has no rows, no email goes out, so the person keeps waiting | Add an email for a failed export, or say on the page that only finished exports send one **Fixed on the pages in console round 13. USE-5b, USE-5c and USE-5d are the emails, at `2f699ea`** |
| T89 | Minor | USE-5 | Sample numbers and one name | An export with one row for each hour shows about 45,000 rows for December. There are 696 hours in 29 days, and about 10,000 requests in a month. The email has 48,210 rows. `R3-USE-5-02` says Download CSV, but the menu says Download this view, CSV | Say what else splits the rows, such as key and model, or use smaller numbers in the console and the email. Use the menu's name **Fixed in console round 13** |

**Round 8, December 30, 2026: 14 flows are new, 9 pass and 5 fail.** BIL-5, LIM-1, LIM-2, INT-2, INT-3, POL-2, POL-3, ACC-5 and ACC-8 pass. BIL-2, BIL-3, LIM-3, USE-2 and ACC-6 fail with one major finding each. I read their dark states at 390, except `INT-2-13` and `INT-2-14`, and two billing states at 1440. I didn't open light, or the other sizes. ACC-5, ACC-6 and ACC-8 changed during the review, so I read their changed team screens again, but not every state. Three choices in ACC-6 and ACC-8 are sound: old keys stay off after reopening, Approvals has two views, and an organization with a contract goes to its account manager. The credits by type add up to 12,480.

**Docs build, December 30, 2026: DOC-1 still fails, on S24.** I built PR 31 at `fd6ddd9`, which makes 59 pages. Every link between docs pages works. Links to the playground, sign-up, billing and keys lead to the demo app, so I couldn't follow them here. I read about 20 pages as text, and looked at the home page, its menu and Autobilling at 390 in dark. Prices on the Pricing page weren't checked against Runway again.

**Round 9, December 30, 2026: ACC-6 now passes.** T74 is fixed: someone working alone can close their account from Project settings. T70 to T73 and T75 are fixed. I read the changed states in dark at 390.

**Export and address emails, December 30, 2026, at `2f699ea`:** there are now 138 emails. USE-5b, USE-5c, USE-5d and ACC-7b are new, and USE-5 has the console's 4,820 rows and 0.6 MB. Dates, projects, request ID and buttons match the console. ACC-7b doesn't name the account that asked. I read the English text and looked at all five at 390 in dark. All pass.

**Emails again, December 30, 2026: ENT-1 now passes.** At `c0fbb88` there are 134 emails. I read the English text of the 11 new ones and the changed ACC-3, ACC-6, ACC-8 and KEY samples, and compared them with the console. I looked at the eight new ENT emails at 390, four in dark and four in light. I didn't check the new translations.

To confirm: the support form shows `INTERNAL.BAD_OUTPUT.CODE01`. My reading tool reports the common code as `INTERNAL.BAD_OUTPUT.01`. Check it on the task failures page.

Correct: usage totals, shares and daily rows add up. Tax, the 30-day window, key expiry dates and the 8-digit code are right. Refused requests show the actual charge. A confirmed leak is already disabled, and a possible one is the person's choice, as the emails say.

#### First review of ACC-1, ACC-2, KEY-1 and BIL-1

**All four failed, December 29, 2026.** Checked all 38 dark images in `/mnt/project-files/developer-platform/console/screens/`, against the flow map, legal's modal wording and the emails each screen sends. Light versions, and most states at 768 and 1440, had not arrived.

Correct: terms appear once, before the first key or purchase, with an unticked box, legal's wording and a visible way to decline. The key check is a free call to `GET /v1/organization`, whose response does include `creditBalance`. Prices, the $10 minimum, tier thresholds, tax sums and the 1-credit test image are right. Session ended keeps the unsaved form. The Billing admin has a way forward.

| ID | Level | Flow | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| T1 | Blocker | ACC-1 | The code in the email doesn't fit the form | The screen has six boxes and says "6-digit code". Email ACC-1a sends eight digits, `4821 9036` | One length in both. Console and emails agree which |
| T2 | Major | ACC-2 | A password reset can't be finished | The link sent screen is the last one. Email ACC-2a opens "Choose a new password", which isn't drawn, and neither is an expired link | Draw both, then return to sign-in |
| T3 | Major | BIL-1 | A first purchase has no way to enter a card | Every state shows a saved Visa, even for a new account with 0 credits | Add card and billing address entry, with its field errors. The address also sets the tax |
| T4 | Major | BIL-1 | The date for buying again is wrong | The over limit state says "wait until January 1". Runway's [tiers page](https://docs.dev.runwayml.com/usage/tiers/) describes a 30-day window, and email LIM-1f counts 30 days | Show the date when earlier purchases leave the 30-day window |
| T5 | Major | KEY-1 | The key check assumes an empty balance | The docs path adds credits before the key, so many people arrive with credits. "Your key works" always says to add them, and the empty state always says you'll need $10. A failed check isn't drawn | Add a version with credits that leads to a first request, and a failed check |
| T6 | Major | All four | No screen carries the concept label | Legal requires "Independent concept by Andrew Ulloa. Not affiliated with Runway." on every page | Add it to the sign-in pages and the console shell |
| T7 | Minor | ACC-1 | The terms sentence is incomplete | "You'll review the API terms before you create a key." It can also be a run or a purchase | "before your first run, key or purchase" |
| T8 | Minor | BIL-1 | The bank check has no failed or timed out state | Only waiting is drawn | Add one, and say that nobody was charged |
| T9 | Minor | ACC-2 | Single sign-on leads nowhere until R4 | The button is on the R1 screen. ENT-4 is R4 | Hide it until R4, or draw its first step |
| T10 | Minor | KEY-1 | The key limit has no source | Runway's [setup page](https://docs.dev.runwayml.com/guides/setup/) gives no maximum | Label it Proposed in the spec |
| T11 | Minor | ACC-2 | Two names for one action | Product's header says "Log in". The console says "Sign in" | Settled by product: "Log in" and "Sign up" everywhere. "Single sign-on" stays |

### PLY-1 to PLY-5 in the playground

**Recheck, December 29, 2026: PLY-2, PLY-3 and PLY-4 pass. PLY-1 and PLY-5 fail.** Covers the new export of 171 images and the spec at `c71f26b`.

| Flow | Design | Open findings |
| --- | --- | --- |
| PLY-1 | Pass | P14 fixed |
| PLY-2, PLY-4 | Pass | |
| PLY-3, with History | Pass | P16 fixed. P22 |
| PLY-5 | Pass | P15 fixed. P21 |
| PLY-6 | Pass | P21 |
| PLY-7 | Pass | P21 |
| PLY-8 | Pass | P18 fixed. P23 fixed |
| PLY-9 | Pass | P21 |
| PLY-10 | Pass | P19 fixed |
| PLY-11 | Pass | P20 fixed. P23 fixed |

P1 to P5 and P7 to P13 are fixed. P6 is withdrawn, because Andrew removed the concept label. The new prices in the model menu match Runway's [pricing page](https://docs.dev.runwayml.com/guides/pricing/) for 720p: 15.7 credits a second for Kling 4.0 and 32 for Seedance 2.6. The credit sums still work. I read the state boards for sign-up, terms, ID check, runs, keys and credits, and the 390 screens for PLY-1 to PLY-5 in the one theme most are exported in. I compared seven screens at 1440 and one at 768 as thumbnails. PLY-6 onward and the sharing, gift, import and appeal boards aren't reviewed yet.

**First review, December 29, 2026: all four failed.** Checked all 26 images in `/mnt/project-files/developer-platform/playground/screens/`, against the playground spec at `a48bbda`, the flow map, legal's modal wording and the SDK. The playground thread counted 28 files. All are dark. PLY-5 onward isn't redrawn yet.

Correct: the header shows only the balance the API can spend (R28), the command line comes first in the code tabs (R30), and the button says "Agree and continue" (R31). The credit sums work: 100, less 5, less 84, leaves 11. Prices, the 21-credit ad recipe, clip limits, error codes and SDK field names are right. The modal uses legal's wording with an unticked box and a visible way to decline. The first run is an image, and the prompt is kept through sign-up. Closing the page or going offline doesn't lose a run.

| ID | Level | Flow | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| P1 | Major | PLY-3 | "Add 73 or more to run this again" is wrong twice | `PLY-3-run-complete-*` at 1440 and 768. The smallest purchase is $10, or 1,000 credits. Product also says trial credits apply only if they cover the whole run, so the 11 left can't be combined with 73 | "This run needs 84 credits. You have 11 trial credits left. The smallest purchase is $10 (1,000 credits)." Also offer something 11 credits can run, because both Try next ideas are Aleph 2.0 edits |
| P2 | Major | PLY-3 | A refund is said to go to the wrong place | "The 84 credits are back in your balance", in `PLY-3-run-states`. The balance is what the API can spend, and it reads 0 on these screens | "Your 84 trial credits are back", naming the kind that was used |
| P3 | Major | PLY-1 | Its own states aren't drawn | Verified on another device, link expired or wrong address, trial already used, and sign-up abandoned are in the spec and flow map. No file shows them | Draw them, or point to the console's ACC-1 screen where it is the same |
| P4 | Major | PLY-3 | Two run states aren't drawn | Failed and not refunded, with Contact support. Input over the limit, shown beside the field before anything runs. "We couldn't read" covers only a failure after Run | Draw both |
| P5 | Major | All four | The signed-in menu isn't drawn | At 768 and 390 the signed-in header has no Console link or project name. `PLY-1-menu-open-390-dark` is signed out | Draw the signed-in menu with Console, project, recent runs, account and log out |
| P6 | Major | All four | No screen carries the concept label | Legal requires "Independent concept by Andrew Ulloa. Not affiliated with Runway." on every page | Add it to the shared layout |
| P7 | Minor | PLY-1, PLY-3 | The trial end date is missing | The spec shows it beside Run. The screens show only the amount left | "11 trial credits left, until January 12" |
| P8 | Minor | PLY-3 | A phone result can't be added to a project | 1440 and 768 have Add to project. 390 has only Share and Download | Add it, or a More menu |
| P9 | Minor | PLY-3 | A seed doesn't repeat a result | "Set a number to repeat a result." The SDK's `aleph2` note says the same seed gives "similar results" | "Use the same number to get similar results" |
| P10 | Minor | PLY-3 | A bad output is blamed only on Runway | "Something went wrong on our side", for `INTERNAL.BAD_OUTPUT`. Runway's [task failures page](https://docs.dev.runwayml.com/errors/task-failures.md) says logos or watermarks in the input, or asking for text, often cause it | Keep the refund line and add what to change before running again |
| P11 | Minor | PLY-4 | The key dialog leaves out expiry, and one word differs | KEY-1 includes expiry, with none by default. "Turn this one off" is "Disable" in the console | Say "No expiry. You can change this in the console", and use "disable" |
| P12 | Minor | PLY-4 | Code copied has no confirmation | It is a listed state and no file shows it | Draw it |
| P13 | Minor | PLY-1 | Single sign-on leads nowhere until R4 | The button is on an R1 dialog. Same as T9 | Same decision as T9 |
| P14 | Blocker | PLY-1 | The playground signs people up in a different way | The playground emails a link that works for 15 minutes, in `check-email-*` and `states-sign-up`. The console and email ACC-1a use an 8-digit code that works for 10 minutes, and no email has the link. The playground also offers no password or Apple, while the console's log in asks for a password | Use the console's ACC-1 steps in the dialog: the same three methods, then the 8-digit code. Replace "link expired" with "code expired" **Fixed December 30** |
| P15 | Major | PLY-5 | The limit states are wrong or missing | `states-credits` says Northlight can spend $100 a month until January 1, and an admin can raise it. $100 is Runway's Tier 1 limit, which counts 30 days (T4) and isn't raised by an admin. The plan gives a monthly cap to projects and keys, not the organization. The spec also lists a daily limit reached, which isn't drawn | Show the date when earlier purchases leave the 30-day window, with how to reach the next tier. Draw the daily limit **Fixed December 30** |
| P16 | Minor | PLY-3 | Support has a second kind of number | `states-run-failed` shows "Reference S-55310". The console and emails say "Case 20418" | "Case" and a five-digit number **Fixed December 30** |
| P17 | Minor | All | First release screens lead to later releases | Compare is R2 (PLY-10). Shared, Share, gift credits and Bring in from Runway are R3, and so are the language menu and Northlight team | Decided by delivery: the R1 build hides these, except the language menu, which stays because the demo has translated pages. Closes when the playground handoff lists each hidden item with its release, and the start and run complete screens are drawn without them at all three sizes **Fixed December 30** |
| P18 | Major | PLY-8 | Required gift states aren't drawn | The flow map requires a refund after gifting, and a gift that can still be claimed after the sender's organization closes. Neither is in `states-gifts`. Also missing: the result for a new customer who claims, the monthly reward cap, and gifts turned off by an admin | Draw the first three. Draw or describe the last two **Fixed December 30, `04c8c50`** |
| P19 | Major | PLY-10 | Only the finished comparison is drawn | The flow starts with choosing models and seeing the total. The flow map also requires models with different inputs, and not enough credits for all. The spec adds mixed progress | Draw choosing, running, different inputs, and not enough credits **Fixed December 30, `04c8c50`** |
| P20 | Major | PLY-11 | One shared link can't be managed on any screen | The flow is open, change what is visible, or stop sharing one or all. Only Turn all off is drawn. The menu on a row and changing what a link shows aren't. The flow map also requires a link shared by a former member | Draw the row menu, changing what it shows, turning one off, and the former member's row **Fixed December 30, `04c8c50`** |
| P21 | Minor | PLY-5, PLY-6, PLY-7, PLY-9 | Small points | Daily credits reset at 00:00 UTC, which is 7:00 PM in the Eastern Time the console and emails use. The board says 4:00 PM. Reports and appeals use R-48213, A-20931 and C-1186, where emails say Case and five digits. A request for credits names only Maya, but Dana Wells and Mei Tanaka can buy too. "Usually within 2 days" for reviews has no source. "Aquarium, take 2" is listed as Aleph 2.0, then said to use a model the API doesn't have. Importing without permission, and the finished import, aren't drawn | Match the console and emails, drop the promise, and draw or describe the two import states **Fixed December 30, `04c8c50`** |
| P22 | Minor | `history-signed-out` | The same screen has two wordings | 390 dark, 768 light and 1440 light say "open the starting points". 390 light, 768 dark and 1440 dark say "try". Running one needs an account | Use "open" everywhere **Fixed December 30, `04c8c50`** |
| P23 | Minor | `shared-links-end`, `states-shared-links`, `states-gifts` | Sam Ortiz has three roles | Sam left Northlight in the shared links and sends the gift to a new customer. In the console Sam is a Viewer there now, and Viewers can't share or gift | Use other names for the person who left and the person who sends the gift **Fixed December 30 in the drawings, `07c7321`. The build still says Sam Rivera** |

The member and admin-request states are in R3, so they don't count against R1. Still to come: the light set, running at 768 and 390, and the state sheets at 768 and 390.

**Playground, December 30, 2026: PLY-1 and PLY-5 now pass, and so do PLY-6, PLY-7 and PLY-9. PLY-8, PLY-10 and PLY-11 fail.** Checked against the spec at `6768b99`. I read the state boards for sign-up, credits, failed runs, runs, keys, import, sharing, gifts, reports and appeals, and the main screens at 390, with some at 1440. I didn't open 768, or compare both themes. History has no flow of its own, so I check it with PLY-3.

**Tablet and both themes, December 30, 2026.** I opened the 768 screens for the playground flows that pass, and compared start, run complete, History and shared in both themes at 390, 768 and 1440. The words, prices and buttons match, apart from P22. The other states are drawn in one theme at each size, so I couldn't compare them.

**Playground again, December 30, 2026: PLY-8, PLY-10 and PLY-11 now pass, so all 11 playground flows pass.** I read the compare and shared link screens at 390 in dark, and the boards for shared links, gifts, import, credits, and reports and appeals. The compare totals and balances add up. I didn't open the new compare and shared link screens at 768 or 1440, or in light.

### Demo

**December 30, 2026: the demo works from start to finish.** I built `0d50d9f`, the published commit, because the live site can't be reached from this review. On a 390 screen I signed up, ran the playground with all four outcomes, created and copied a key, checked it, had a card declined, bought credits, edited a video, opened a request, disabled the key, started over, and logged in. There were no page errors and no requests to other sites. All 253 addresses that the pages link to open. The new Go sample finishes, reports a failed task and stops on a `401` against a local stand-in for the API.

| ID | Level | Where | Finding | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D1 | Minor | Playground menu | Eight items do nothing | Create, Compare, History, Shared and four starting points are gray text with no reason. The playground spec shows a link only when its page is live | Hide them until their pages exist |
| D2 | Minor | Account menu | Nobody can log out | The menu has languages and Start the demo over. There is a Log in page, but no way to reach it again without clearing everything | Add Log out **Fixed, checked December 30 at `75496fd`** |
| D3 | Minor | Playground, Code | It asks for a key you already have | With two keys and 1,000 credits, it still says "You need an API key" and offers Create API key | When there is a working key, say so and link to it **Fixed December 30, `88280a1`** |
| D4 | Minor | Console, Usage | Usage says "No usage yet" after five playground runs | Requests lists all five, with 99 trial credits charged | Count them, or say that playground runs are in Requests **Fixed, checked December 30 at `75496fd`: Usage says why trial runs are left out and links to Requests** |

**The rest of the playground, December 30, 2026, at `9fe4dec`: it works, with one major point.** It isn't published yet. I built it and used it at 390, and used compare at 1440, both in dark. I claimed a gift as a new account and as an existing one, compared models with a failure and a retry, ran all seven demo outcomes, shared a result, turned the link off, sent three kinds of report, and brought in files. The credits add up each time, and refused and failed runs charge what they should. There were no page errors and no requests to other sites. D1 is fixed here, because every menu item now opens a page.

| ID | Level | Where | Finding | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D5 | Major | Shared page, Report, copyright | The claim form leaves out what legal requires | Legal's DR27 asks for contact details and a statement under penalty of perjury. The drawing has an address, a phone number and that statement. The built form has only "Email or phone" and "What I've said is accurate" | Build the form as drawn **Fixed December 30, `d069c71`** |
| D6 | Minor | Report, History | Old wording | References are R-48213 and C-1186, not "Case" and five digits. A report says "usually within 2 days", which the drawings removed. Signed-out History says "try", not "open" | Use the current drawings **Fixed December 30, `88280a1`** |
| D7 | Minor | Bring in from Runway | The file goes to one project and the run to another | Files brought into a new project, Bike shop, open in Storyboard app, and that is where the run would be saved | Switch to the file's project when it opens **Fixed December 30, `88280a1`** |
| D8 | Minor | Bring in from Runway | It says you can disconnect at any time, but there is no way to | No button or link disconnects | Add Disconnect **Fixed December 30, `88280a1`** |
| D9 | Minor | Compare, History | Small points | Two models say "for all 2" and "Run all 2". Kling's result is the aquarium in Compare and the hay in History | Say "both", and use the same still **Fixed December 30, `88280a1`** |

**Rechecked December 30, 2026, at `88280a1`:** D3 and D6 to D9 are fixed. I built it and used it at 390 in dark. D2 and D4 are still open. The Disconnect button is now drawn too (`19f722b`).

**Gifts and sharing in the built playground, December 30, 2026, at `4534ff5` (PR 56):** I built it and used it at 390 in dark.

- **Sending a gift works.** I tried the wrong amounts, a gift nobody claimed, one that was claimed, and one claimed just before I took it back. The balance was right each time, and the old link stops working.
- **Sharing a comparison works.** It needs two results or more, leaves out a model that failed, and stays off until the rights box is checked. The prompt shows only if you choose it, and Compare these models brings it along only then.
- **Changing one link works.** The rights box comes back when something new is shown, and not when something is hidden. Turning a link off asks first, closes the page, and turning it on brings back the same address.
- **P23 is fixed in the build too.** The gift sender is Nina Rivera.

| # | Severity | Where | Finding | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D10 | Major | Gifts page | Nothing links to it | `/playground/gifts` works, but no page or menu in the build has a link to it. The playground plan opens it from the account menu and from Billing. Someone who closes the gift dialog can't get back to copy the link or take the gift back | Add Gifts to the account menu and to Billing, or a link in the gift dialog until those exist **Fixed December 30, `dc1b9ed` (PR 64), with a link in the gift dialog. The account menu and Billing links are still to come** **The account menu link is in at `75496fd`. The Billing link is still to come** **The Billing link is in at `7214cc8` (PR 88)** |

**Rechecked December 30, 2026, at `dc1b9ed` (PR 64):** the gift dialog links to the Gifts page before and after making a gift. Creating a share link offline says nothing is public, keeps what you typed and offers Try again. Cancelling while it works makes no page. I used it at 390 in dark.

**ID check, sending and terms in the built playground, December 30, 2026, at `f279af1` (PR 68):** I built it and used it at 390 in dark. Everything new works, with three minor findings.

- **ID check:** all seven examples reach an end, with no page errors and no outside requests. No kind of ID is chosen at the start, a selfie can be skipped, and no US state is said to need a check.
- **Gifts:** creating, taking back and claiming each fail while offline, say where the credits are, and work on the next try. Canceling a new gift moves no credits. Closing while one is taken back still finishes it.
- **Reports:** a failed report says if the page is still up. An intimate image request hides the page without the box, then asks for it. I didn't send a copyright claim.
- **Terms:** a Developer sees Ask an admin, the request shows as Waiting, and an Owner can accept. I reached this by removing the accepted terms from the demo's saved data. I didn't decline a request or let one end.

| # | Severity | Where | Finding | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D11 | Minor | Run, terms | It forgets that you asked | After Alex asks, pressing Run says "Ask an admin" again. The link then opens Approvals, where the request is Waiting | If a request is open, say who has it and offer See your request **Fixed December 30, `a99c812` (PR 68)** |
| D12 | Minor | Report | Back stays while it sends | Back is there but off. The playground plan has Close take its place, and the text says "If you leave now" | Show Close until there is an answer **Fixed December 30, `a99c812` (PR 68)** |
| D13 | Minor | ID check | Aleph 2.0 can't run a prompt alone | "Your prompt also works with Aleph 2.0". Aleph 2.0 edits a clip, so it needs a video too | Name a model that takes only a prompt, such as Gen-4.5 **Fixed December 30, `a99c812` (PR 68)** |

**Taken-down pages and links from people who left, in the built playground, December 30, 2026, at `e46a991` (PR 77):** I built it and used it at 390 in dark. All of it works, with three minor findings.

- All ten decision examples match the playground plan: removed, restored, stays removed, copyright claim, both counter-notice results, and both reporter results at each review.
- **Appeal and counter-notice.** Offline, each says the page is still down and keeps what was filled in. Try again then sends it. Closing while it sends still finishes it. Shared remembers the answer, and focus moves to the new title.
- **Counter-notice form.** It can't be sent until both boxes are checked. Changing the country changes the court statement, clears only that box and says so. The wording matches Legal's DR11 and DR12. A lawyer still has to approve it.
- **Links from people who left.** Maya sees Leo's two links. The one that was on turns off and on again. The one Leo turned off stays off and says why. Alex, a Developer, doesn't see the group.
- **Turn all off** covers only the person's own links. Maya also reads that Leo's links stay on, and Alex doesn't.
- Both taken-down addresses say "This page isn't available" to visitors.
- Not in the build: the state for no answer after 30 seconds. The new texts are in English on translated pages. For Turn all off, I put a test link in the saved demo data instead of making one.

| ID | Severity | Where | Problem | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D14 | Minor | Shared | Turn all off is grey with no reason | In the Northlight example, none of Maya's own links are on, but Leo's link says On. The button is off, and nothing says why | Hide it when none of the person's own links are on, or say why it's off **Fixed December 30, `bdc51a3` (PR 77)** |
| D15 | Minor | Shared, Turn all off | It says all links are off when one isn't | After Maya turns off every link they made, screen readers hear "All links turned off." Leo's link is still on | Say "Your links are turned off." **Fixed December 30, `bdc51a3` (PR 77)** |
| D16 | Minor | Decision, History | It points to a result that isn't there | "Your result is still in History" for Truck test 11, but History says "Nothing here yet". The pull request says so too | Add the result to the example's History, or leave the sentence out for sample pages **Fixed December 30, `bdc51a3` (PR 77): the sentence is left out. A real product still has to say it, as in the PLY-7 design** |

**Ask AI in the built docs, December 30, 2026, at `e4bd15a` (PR 80):** both missing states now work, so the built Ask AI matches DOC-9. I built it and used it at 390 in dark. I can't reach the live site from here, so I haven't seen it there.

- **Pasted key.** Runway keys, `sk-` and `sk_` keys and long hex strings are hidden at once, with or without text around them, split over two lines or typed by hand. Send is off, Enter does nothing, the message shows, and the key isn't saved in the browser or sent. `key_cap_reached` and a task ID pass. The message shows in all five languages.
- **No answer.** Search the docs opens with the question filled in and the closest pages. Get help opens Runway's Help Center in a new tab. Both are translated.
- **Page feedback (DOC-7)** was built after that, at `6bb30d1` in the same pull request, and it passes too. No opens the four reasons and an optional note, as drawn. A pasted key is hidden and can't be sent. While it sends, the fields are off. Offline, the reason and note stay, and Try again sends them. After a reload it says feedback was sent today and offers another note. Only the day is kept in the browser. All five languages work.

| ID | Severity | Where | Problem | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D17 | Minor | Page feedback | It thanks people for a note they didn't write | The reason and the note are both optional. Sending neither says "Thanks. Your note was sent." | Say "Thanks for your feedback." when the note is empty. The drawing has the same text **Fixed December 30, `accc97a`** |

**The published version, December 30, 2026, at `75496fd`: the console works for owners and admins, but roles don't hold on every page (D18).** The live site can't be reached from here, so I built the same commit and used it at 390 in dark. I read 23 console pages as Maya, and 18 of them as each of the other five people.

- Log out works, and logging in again brings everything back. A new account's playground run shows in Requests, and Usage says why it isn't counted.
- The credits, requests, keys, caps and dates I compared across pages agree, except D19.
- Roles hold on API keys, Billing, Limits, Members, Approvals and Organization settings. Alex and Sam see only Storyboard app.
- I opened the pages and tried the controls below. I didn't go through every example in the pages that have a list of them.

| ID | Severity | Where | Problem | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| D18 | Major | Security, Project settings, Webhooks, Model Routers, Contract, Playground, Gifts | People can do things their role doesn't allow | As Sam, a Viewer, I scheduled a 90-day key rule, and the audit log recorded it under Sam's name. I also raised the project cap to 70,000 and ran a playground request. New webhook, New router, Archive project and Gift credits opened. Security, Project settings and Contract look the same to Jonas and Mei as to Maya. Home offers Create API key to Mei and Sam, who then read that they can't. The product plan's permission table says no to all of these | Check the role on each page, as API keys and Billing do: turn the control off or hide it, and name who can help **Fixed December 30: the playground at `cba17ba` (PR 87), the console at `7214cc8` (PR 88)** |
| D19 | Minor | Overview, Home, Billing | Two answers for how long credits last | Overview says "About 6 days". Home and Billing say "About 7 days", from the same 12,479 credits and 1,850 a day | Round the same way on all three **Fixed December 30, `7214cc8` (PR 88)** |
| D20 | Minor | Email settings | Everyone sees Maya's address | As Sam, Email settings shows `maya@northlight.example` with Change | Show the address of the person chosen in the account menu **Fixed December 30, `7214cc8` (PR 88)** |
| D21 | Major | Contract, Billing | Developers and Viewers can get invoices | At `7214cc8`, Sam can use Download contract, three Download invoice buttons and, on Billing, four receipts. The permission table says only owners, admins and billing admins see invoices | Leave out the contract download, invoices and receipts for the other roles, and name who can help **Fixed December 30, `750e8d1` (PR 93)** |
| D22 | Minor | Decision on a shared page | It isn't clear who can appeal | At `cba17ba`, Jonas can share a page but can't appeal when it's taken down. That follows the permission table, where only owners and admins appeal. The flow map says the creator appeals (PLY-9), and the email goes to that person | Product decides. My suggestion is that the person who shared a page can appeal its removal, and the table covers decisions about the account **Decided December 30, `49a7c80` (PR 4): whoever shared a page can always appeal its removal, and so can owners and admins. Built at `19bf8b3` (PR 92)** |
| D23 | Minor | Retiring | A Viewer can start a paid test | As Sam, Run for 60 credits is on, but Viewers can't run models | Turn it off for Viewers, as in the playground **Fixed December 30, `750e8d1` (PR 93)** |
| D24 | Minor | Shared | An owner or admin can't find a removed page that someone else shared | They can now appeal for a person who left, but Shared lists removed pages only for the person who shared them. As Dana, the page opens only by its address and says "We removed your shared page" about Maya's page | List removed pages in the group for people who left, and name the person who shared the page in the heading **Fixed December 30, `427a887` (PR 98). Owners and admins see removed pages from people who left. For someone who is still here, they still need the address** |
| D25 | Minor | Contract, ended | It still shows what is owed | As Sam, the example of an ended contract shows "$2,612.80 in total" | Leave out the amount, as in the other notices **Fixed December 30, `1aa6d7f` (PR 96)** |

**Roles rechecked December 30, 2026:** I built both pull requests, one at a time, and used them at 390 in dark. In the playground I opened nine pages as five people, and the Share menu as Sam, Mei and Jonas. In the console I opened 20 addresses as Sam, Mei, Jonas and Maya, including the ones that open New webhook, New router and the audit log directly. Each role gets what the table says, except D21 to D23, and the text names who can help. The audit log names Mei for a cap Mei saved. I then built PR 92 and PR 93 together, which include both. As Sam, nine console and playground pages gave the right controls, and all 15 contract examples hid the invoices. Those two pull requests conflict in `translations.json`, so I used PR 93's copy for the test.

**Published version again, December 30, 2026, at `8096914`: nothing is open.** I built the published commit and used it at 390 in dark. It has the fixes for D10 and D17 to D25. Security, Project settings, Webhooks, Model Routers, Contract, Billing, Retiring, Run, Compare and Gifts gave Sam, Jonas and Mei the controls their roles allow. The live site itself can't be reached from here.

**KEY-4 examples, December 30, 2026, at `cad7c58` (PR 111): the main steps work, with one major gap.** I built the branch and used it at 390 in dark, and checked for sideways overflow at 1440 in light. Replacing the leaked key clears its notice and "needs attention" count. For unusual use, replace, disable, mark as expected and undo all work, the list agrees with the key's page, and focus lands on the result. The numbers match email KEY-4d. Offline blocks every action on the unusual key's page. The visitor's own list of keys stays the same. The states where disabling fails or gets no answer, and a possible leak reported by a teammate, are left out on purpose.

| ID | Severity | Where | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| D26 | Major | Leaked, See where | It doesn't say which repository | It shows "config.js, a public GitHub repository", then says to remove the key from "the repository". Email KEY-4a names northlight/web | Name the repository, the file and, if known, a link **Fixed December 30, `c8d978a` (PR 114).** |
| D27 | Minor | Leaked | The notice can only be cleared by making a replacement | Someone who no longer needs the key, or who used the plain Create API key button, keeps the red notice and the "needs attention" count | Add "I don't need a replacement" or Dismiss **Fixed December 30, `c8d978a` (PR 114).** |
| D28 | Minor | Leaked, after a replacement | The key's page no longer says why it was disabled | Only "Disabled, by Runway" is left. See where and the advice about the repository's history are gone, though that cleanup may not be done | Keep the reason and See where in Details **Fixed December 30, `c8d978a` (PR 114).** |
| D29 | Minor | Unusual use, after a replacement | The page still asks for a replacement first | Production web 2 exists, but Review offers "Create a replacement key" as the main button again | Say the replacement exists and make Disable key the main button **Fixed December 30, `c8d978a` (PR 114).** |
| D30 | Minor | Unusual use | Undo is lost after leaving the page | Go back to the list and open the key again: nothing says it was marked as expected, and there is no Undo | Show "Marked as expected" with Undo in Details **Fixed December 30, `c8d978a` (PR 114).** |
| D31 | Minor | Both | Nothing leads to the requests to check | The leaked dialog says to check Requests without a link. "Is this traffic yours?" gives only the client. See usage opens the visitor's own figures, without the 6,200 requests | Link Requests filtered to the key, and say in the example that Usage shows their own keys **Fixed December 30, `c8d978a` (PR 114). The examples say that Usage and Requests don't show them, so the 6,200 requests are still missing there** |
| D32 | Minor | Both | A Viewer or Billing admin gets every control | As Sam and Mei, the examples offer Create, Disable and Mark as expected, but their own list says they can't. The example always loads as the Owner. In the code, someone without the role would see the unusual use notice, with no choices and no one to ask | Keep the person's role in the example, and name who can act **Fixed December 30, `c8d978a` (PR 114).** |
| D33 | Minor | Email settings | Unusual use isn't listed | Keys says "Before a key expires, and if one is leaked or reaches its cap". Email KEY-4d is always on too | Add unusual use **Fixed December 30, `c8d978a` (PR 114).** |

Also open: 29 texts show in English in the other four languages, which PR 111 says.

**KEY-4 examples again, December 30, 2026, at `c8d978a` (PR 114): D26 to D33 are fixed, and no major finding is open.** I built the commit and used it at 390 in dark as Maya, Sam, Mei and Jonas, and checked for sideways overflow at 1440 in light. Three states are new. When disabling fails, the dialog says the key still works, and trying again disables it. When there is no answer, it never reads as success: the key shows "Not confirmed" in the list and on its page, and becomes Disabled after Try again or when the answer arrives. A possible leak can be answered by rotating or disabling the key.

| ID | Severity | Where | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| D34 | Minor | May be public | A false alarm can't be dismissed | The only answers are Rotate and Disable. The console spec for KEY-4 says the person can dismiss it, and T16 asked for this | Add "It's safe" or Dismiss, with Undo **Fixed December 30, `f01e96af`, checked at `78cf19c`** |
| D35 | Minor | May be public, after rotating | The warning goes away while the reported key still works | The old key works for 24 more hours by default, but the page and list no longer say that it may have leaked | Keep the warning until the old key stops, and suggest 1 hour or disabling it as soon as the app has switched **Fixed December 30, `f01e96af`, checked at `78cf19c`** |
| D36 | Minor | May be public, after rotating | The old key looks unused | It says "Never" and 0 in the last hour. The same page shows 26 requests in the last full hour. This is what people read before they disable the old key | Give the old key the use it had before the rotation **Fixed December 30, `f01e96af`, checked at `78cf19c`** |
| D37 | Minor | May be public, key page | A Viewer or Billing admin is told to act, but not who can | As Sam and Mei, it says "Rotate it to stay online, or disable it", without buttons or names. The unusual use page names them | Name who can rotate or disable it **Fixed December 30, `f01e96af`, checked at `78cf19c`** |

**Release posts and changelog in Runway's words, December 30, 2026, at `66a3160` (PR 145): one major finding, now fixed.** I built the commit and used it at 390 in dark. All 107 entries are on the page and in the RSS feed. Of the 269 different links in the changelog, the release list and the seven posts, every one to our site opens a page, and every section it names exists. I didn't open the 14 links to other sites. "Read the latest update" on the Nano Banana 3 post opens the December 11 entry, also from Japanese and French. The numbers in the Muse Video 2, Seedance 2.6, Kling 4.5 and Nano Banana 3 posts match Runway's changelog, except a few that my summary of that page left out. I didn't compare the text word for word. The other four languages still show our earlier texts, as the pull request says.

| ID | Severity | Where | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| D38 | Major | Release posts, changelog | "Try in Playground" doesn't lead to the model | All 71 links open `/playground`. It has only a few models, and none of Muse Video 2, Seedance 2.6, Kling 4.5, Nano Banana 3 or Tripo H3.5 has a page there. Runway's own link opens the model | Open the model where our playground has it. Elsewhere, link to Runway's playground or leave the link out **Fixed December 30, `5f1f4e2` (PR 146). Aleph 2.0 opens in our playground. The other 70 links are Runway's own addresses, unchanged. Not opened from here** |
| D39 | Minor | Releases | The introduction promises something the English posts no longer have | It says "What is new and what to do about it". The part on what to do is gone from the English posts, but the other languages keep it | Change the English introduction, or keep that part as ours, marked as such **Fixed December 30, `5f1f4e2` (PR 146). In all five languages** |
| D40 | Minor | API key last used, API keys | The post and the console disagree | The post says the column covers the past 30 days. The sample key Hackathon says "Used 41 days ago" | Show "Not in the past 30 days" for older use, or note that the concept goes further **Fixed December 30, `56ba8c0` (PR 148). Older use reads "Not in the past 30 days" in the list, key page, Home, disable dialog, Project settings, Security, and the dialogs for removing a member and reviewing their keys** |
| D41 | Minor | Disable dialog | It warns of downtime for a key nobody uses | For a working key that was last used 45 days ago, it says "Nothing has used it in the past 30 days", then "To avoid downtime, switch your app to a new key first" | Show that line only when the key was used in the past 30 days **Fixed December 30, `1c1bbf88` (PR 148)** |

**New playground drawings, December 30, 2026, at `07c7321`:** the Gifts page and sharing a comparison are complete, so PLY-7 and PLY-8 still pass. I read them at 390 in dark, and the hidden prompt and the loading error at 1440.

### Emails

**Update at `c9b8d5c`, December 30, 2026: 40 of 41 pass.** ENT-1 gained a pilot in the console, and no email says that it is ending (T61). T46 and T49 are fixed in the emails.

**All 41 flows pass at `f717c20`, December 29, 2026.** That version adds DOC-4b, which confirms a subscription and closes the email half of S18. It also gives the retiring model emails made-up names. There are now 123 emails, and nine have a second version for Developers who opted in. I built them from source, read every change and new email in English, and compared the numbers and links in the other four languages, which match. Every HTML file carries the concept label.

| Finding | Status at `f717c20` |
| --- | --- |
| M1 to M24 | Closed |

A pass covers the wording. The screens that the new emails open still have to be drawn and reviewed with their flows.

#### First review

30 flows passed and 11 failed at `74f1ae7`. The findings are kept as first reported. Read all 93 emails in English at `74f1ae7`, with the map in `emails.md`, against the flow map, product's roles and recipients, legal's wording and the current console screens. In French, Japanese, Korean and Brazilian Portuguese I compared every number and the count of links, and found no difference. I didn't judge the translations. I looked at four emails as images. Visual quality and accessibility are reviewed separately.

Correct: warning levels, the three payment attempts 24 hours apart, tier numbers and caps, credit sums, the contract notice date, the 31 days overdue and 11 days' notice before suspension, and gift return dates. No email shows a full key or a prompt. Policy emails follow legal's drafts, and none promises a warning first. ACC-1a's 8-digit code and 10 minutes match the console's newest screen. Sending nothing for `THROTTLED` tasks and single blocked requests is right.

| Flows | Emails at `74f1ae7` |
| --- | --- |
| ACC-1, ACC-2, ACC-5, ACC-7, ACC-8, ACC-9, DOC-4, PLY-2, PLY-7, PLY-9, PRJ-2, KEY-1, KEY-3 to KEY-7, USE-2, USE-5, BIL-1, BIL-2, BIL-5, POL-2, ENT-2 to ENT-5, INT-1, INT-3 | Pass |
| POL-3 | Fail, M1 |
| ACC-3, ACC-6 | Fail, M2. ACC-6 also M6 |
| ACC-4 | Fail, M3 |
| INT-2 | Fail, M4 |
| PLY-8 | Fail, M5 |
| LIM-1, LIM-3, USE-4 | Fail, M6. LIM-1 and LIM-3 also M7 |
| BIL-3, BIL-4 | Fail, M7 |

Of these, only BIL-4 is in R1, and M7 affects it only once Developers join in R3. No email finding holds up R1 except the label (M9).

| ID | Level | Flow | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- | --- |
| M1 | Major | POL-3 | Appeals cover only a suspension | POL-2c lets someone appeal a restricted model, and PLY-7 a removed creation. POL-3a then says "Northlight stays suspended until then". POL-3c and POL-3d also speak only of a suspension, and POL-3d cancels the plan | Write received, more details, restored and unchanged for a restricted model and for a removed creation. Only a refused suspension appeal ends the plan |
| M2 | Major | ACC-3, ACC-6 | Billing admins are said to manage members | ACC-6a: "You can now add credits, change payment methods and manage members". The map says a Billing admin can send ACC-3a. Product removed both rights | Drop "manage members" from ACC-6a, and "or Billing admin" from the ACC-3a trigger |
| M3 | Major | ACC-4 | Members aren't told that they must accept too | ACC-4a and ACC-4b go to everyone but say only an Owner or Admin needs to accept. Product asks each person once per version, and an Owner or Admin also accepts for the organization | Two versions: Owners and Admins accept for both, and everyone else accepts for themselves |
| M4 | Major | INT-2 | The retirement notice reaches fewer people than planned | INT-2a goes to those who used the model in the last 30 days. Product says 90 days | Use 90 days in the trigger and the sentence |
| M5 | Major | PLY-8 | Gifted credits sound playground only, and Runway sends the gift | PLY-8a: "credits for Runway's playground". PLY-8d: "you can use them in the playground now". Product says gifts work with the API. PLY-8a is sent when the "sender asks Runway to email the gift", but the playground spec and legal C9 have the sender share the link | "in the playground or the API". Settled by product: drop PLY-8a, because the sender shares the link |
| M6 | Major | LIM-1, LIM-3, USE-4, ACC-6 | Organization and project share one name | Product puts balance, tiers and limits on the organization, and caps on a project. Northlight is both, so LIM-1h's "every key" could mean one project or all of them. LIM-1c, LIM-3a and the map say a project has the tier limit. ACC-6c closes "this project", which is PRJ-2 | Once there are two projects, name both. Tier, balance and closing belong to the organization, and LIM-1g and LIM-1h to a named project. USE-4 should compare projects |
| M7 | Major | BIL-3, BIL-4, LIM-1, LIM-3 | A Developer who opts in can't opt out | Nine emails go to Developers who chose them: BIL-3c, BIL-4a to 4c, LIM-1c, 1d, 1g, 1h and LIM-3a. None has a settings link, and six say they can't be turned off | A second footer for people who opted in, with Email settings |
| M8 | Major | DOC-8 | The weekly docs summary is missing | The flow map lists "Weekly summary, opt-in". None of the 93 is DOC-8 | Closed. Product dropped the email at `8810eb8` |
| M9 | Major | All | Nothing marks these as a concept | The HTML and images carry Runway's wordmark and "© 2027 Runway", with no label. Legal requires one on every page | Label every page or gallery that shows them, and add a note outside the email body in each HTML file |
| M10 | Minor | ACC-1 | The welcome steps are in a different order | ACC-1b: key, credits, request. The quickstart adds credits first, and neither step mentions the terms | Use the quickstart's order |
| M11 | Minor | POL-2 | The tag is missing | Product says the key and tag are always named. POL-2a to POL-2c name only the key | Add a Tag row when there is one |
| M12 | Minor | POL-2 | Recipients differ for severe cases | POL-2e goes to the Owner only. Product sends suspensions to Owner and Admins | Settled by product: Owner and Admins, with neutral wording and no detail. Update POL-2e |
| M13 | Minor | BIL-4, DOC-4 | R1 emails mention R2 features | BIL-4a offers autobilling (BIL-2) and DOC-4 announces monthly key caps (KEY-7) | Leave them out until R2 |
| M14 | Minor | ACC-1, ACC-3 | Two optional emails are sent without being chosen | ACC-1c and ACC-3b. The sending rules say optional emails are off until chosen | Change the rule or the type |
| M15 | Minor | ACC-8, KEY-4, KEY-5, INT-3, PLY-9 | Only one version is written | Not written: a request for terms or access, unusual use, an unused key that expires (KEY-5a says it's still in use), an incident that changes or ends, and a report where the creation stays | Write each one, or list it as a variant in the map |
| M16 | Minor | LIM-1 | "Only the Tier 5 cap can stop a purchase" is too strong | One purchase larger than the room left can be stopped at any tier. Example: $150 at Tier 1, where the cap is $100 | Limit the sentence to purchases that add up over time |
| M17 | Minor | POL-3 | Autobilling is paused, then off | POL-2d says "Paused". POL-3c says it's off until turned on again | "Off" in both |
| M18 | Minor | ENT-3, ENT-5 | Two samples differ from the other files | The console's invoice is INV-2041, the email's RW-2041. ENT-3b leaves a blank where product has an example: calls continue and overage is invoiced | One invoice number, and product's example |
| M19 | Minor | None | The file describes Andrew's inboxes | "I searched five connected inboxes", with dates and counts. Anyone given the repository can read it | Keep only what the existing emails look like |

## Walk by customer

Walked again in the specs at product `1c3ef46`, console `266d6e4` and playground `a48bbda`. Screens are walked separately as they arrive.

| Customer | Result in the specs |
| --- | --- |
| Consumer, individual | Reaches a first image, then a first API call with the $10 minimum stated. The header now shows the same balance everywhere |
| Pro, individual | Creates a key, adds credits and calls the API. Expiry rules now match everywhere. A password reset now has its end screens. Someone who can't log in still has no link to support (T12) |
| Pro, team | A blocked Developer can ask, and someone who can act is told (ACC-8, R3). The console plan now covers a request that nobody answers |
| Enterprise, team | Every flow has a planned screen and shared flows have Enterprise states. The R4 exceptions are now written too |

## Coverage of the brief

I listed the requirements from Andrew's messages before opening the delivery plan. Every one has an owner and a release there. One has an owner but nothing to look at: analytics for each docs page (D10), which had no flow or screen (R16). Product has since added DOC-8.

In round 1 the flow map and delivery schedule matched, with 55 flows each scheduled once. They match again after seven additions, with 62 flows each scheduled once. Product added a 63rd, PRJ-4, at `b297d25`. I haven't checked its place in the delivery schedule yet.

## Facts checked

Read on December 29, 2026 through a tool that summarizes pages, often from a stored copy. This container can't reach Runway's docs directly. Check exact wording at the link before quoting it.

| Claim | Result | Source |
| --- | --- | --- |
| Five tiers: purchases, spend caps, concurrency, daily limits | Correct | [Tiers](https://docs.dev.runwayml.com/usage/tiers.md) |
| Going over concurrency queues as `THROTTLED`. Going over the daily limit returns `429` | Correct | [Tiers](https://docs.dev.runwayml.com/usage/tiers.md) |
| Tier upgrades apply at once | The tiers page says so. The [go-live page](https://docs.dev.runwayml.com/guides/go-live/) mentions waiting intervals | Conflict in Runway's docs |
| Credits cost $0.01 with a $10 minimum | Correct | [Setup](https://docs.dev.runwayml.com/guides/setup/) |
| `gen4_image` is 5 credits at 720p and 8 at 1080p. `aleph2` is 28 a second with a 56 minimum | Correct. The playground's 5 credits needs the 720p setting | [Pricing](https://docs.dev.runwayml.com/guides/pricing/) |
| `gen4.5` is 12 credits a second, `muse_image` 1 an image, `gpt_image_2` medium 5 at 1K or 2K | Correct | [Pricing](https://docs.dev.runwayml.com/guides/pricing/) |
| Autobilling: hourly check, three attempts 24 hours apart, manual restart, fails under $10 of cap | Correct | [Autobilling](https://docs.dev.runwayml.com/usage/autobilling/) |
| Three roles plus an owner, invitations default to Admin, billing admins can change roles, keys survive a removal | Correct | [Projects and roles](https://docs.dev.runwayml.com/usage/organizations-and-roles/) |
| The monthly spend cap covers a 30-day window, not a calendar month | Correct. The page doesn't say whether it rolls | [Tiers](https://docs.dev.runwayml.com/usage/tiers/) |
| 89 models | Matches the page's count | [Models](https://docs.dev.runwayml.com/guides/models/) |
| Output links expire in 24 to 48 hours | Correct | [Outputs](https://docs.dev.runwayml.com/assets/outputs/) |
| A disabled key or suspended account is rejected | Correct. Listed as a cause of a rejected key | [Troubleshooting](https://docs.dev.runwayml.com/errors/troubleshooting/) |
| Enterprise renewal needs 60 days' notice. Suspension for non-payment needs a fee 30 days overdue and 10 days' notice | Correct | [Enterprise terms](https://runway.com/enterprise-terms) |
| Ad localization recipe is 21 credits an image. `gen4_turbo` is 5 a second | Correct | [Pricing](https://docs.dev.runwayml.com/guides/pricing/) |
| Cancelling a run costs 0 credits, as the playground shows | Not found on the pricing or task failures pages. Treat the amount as an example | Still unknown |
| What a call returns with no credits | Not found on the error, troubleshooting, setup or autobilling pages | Still unknown |
| Webhooks | Not in the docs index. Proposed is the right label | [Docs index](https://docs.dev.runwayml.com/llms.txt) |
| Languages: Japanese, Korean, French, Brazilian Portuguese on the marketing site | Correct. All four pages open in their language. The Help Center says the product is only in American English | [ja](https://runway.com/ja), [ko](https://runway.com/ko), [fr](https://runway.com/fr), [pt-br](https://runway.com/pt-br), [Help Center](https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language) |
| Moderated requests cost credits | Certain only for refused inputs. See below | Conflict in Runway's docs |

**Moderation cost.** Three Runway pages say different things:

- The [moderation page](https://docs.dev.runwayml.com/api-details/moderation/) in the current docs index says moderated generations cost the same as successful ones.
- The [task failures page](https://docs.dev.runwayml.com/errors/task-failures.md) says `SAFETY.INPUT.*` failures are not refunded, "unlike other failures". That implies refused outputs are.
- An [older address](https://docs.dev.runwayml.com/usage/moderation) says moderated generations are refunded. It isn't in the current index and its stored copy has no date, so treat it as out of date. The console spec cites this one and should switch.

- PRJ-4 matches Runway's [router configuration](https://docs.dev.runwayml.com/model-routers/configuration.md) and [generating](https://docs.dev.runwayml.com/model-routers/generating.md) pages: the ID is fixed, there is one credit ceiling each for video, image and audio, edits apply to new requests, delete is permanent, and a dry run is free. Two details to draw: a router can list blocked models instead of allowed ones, and then new models join automatically. The pages don't say what happens when a listed model retires, so label that state Proposed.

## Code samples

### Content thread's samples

**Pass at `431dab6`, December 29, 2026, against a local stand-in.** C1 to C7 are fixed. From a new clean install, all 590 samples sent correct requests, 120 reported a failed task correctly, and both type checks passed. My own tests agree: the wait samples in all eight languages show the failure code and exit with an error, the five plain HTTP ones carry on after a `503`, and the workflow samples use the SDK helper. The live API is still untested.

The first review, at `a3043c6`, is kept below. I ran the thread's own checker from a clean install with Node SDK 4.32.0, Python SDK 5.32.0 and CLI 0.1.1. All 590 samples sent the expected method, address, headers and body, and regenerating the pages gave identical files. The checker itself then failed on TypeScript types (C1).

I also ran representative samples against failures, which the checker doesn't cover: failed and cancelled tasks, `401`, `402`, `429`, a brief `503` and a failed upload. The Python SDK sent a `402` request once and a `429` request three times, which supports the `402` proposal.

| ID | Level | Finding | Evidence | Suggested fix |
| --- | --- | --- | --- | --- |
| C1 | Major | The TypeScript check fails when set up as documented | 77 `TS1309` errors, because the setup creates a CommonJS project. With `"type": "module"` all 74 pass | Add `npm pkg set type=module` to the checker's setup, and to the TypeScript install step readers see |
| C2 | Major | "Neither SDK has a working wait helper" for workflows is wrong | `workflow_invocations.retrieve(id).wait_for_task_output()` in Python and `workflowInvocations.retrieve(id).waitForTaskOutput()` in Node both waited and returned `SUCCEEDED` | Use the helper in the samples, and correct the plan and the page |
| C3 | Major | Generation samples hide why a task failed | Python ends with only `TaskFailedError: Task failed`. The plan promises an explanation beside every generation sample, and the pages have none | Print the failure code, and add "Blocked requests can use credits" to each generation page |
| C4 | Major | One brief outage ends the wait | The cURL, Go, Java, PHP and Ruby wait samples stopped on a single `503`, though the same page says to retry it. The task keeps running and its ID may be lost | Keep polling after `429`, `502`, `503` and `504` |
| C5 | Minor | Failure looks like success to a script | The Python and TypeScript wait samples exit with 0 after a failed task. The workflow samples print a failed run as if it were the result | Exit with an error |
| C6 | Minor | The error table omits an empty balance | It lists `429` as "a limit was reached" and says to retry | Add a `402` row labeled Proposed |
| C7 | Minor | "Every API operation gets samples in eight languages" isn't quite true | Transform audio has no SDK samples, and upload has no Java sample. Both pages say so | Say "with two exceptions" |

### What this does and doesn't prove

The Python sample on the DOC-1 screen also runs, as recorded under Design reviews. All of these checks use a local stand-in, so they prove request shape and how the code behaves. They don't prove that Runway accepts the values or that a model produces a result. That needs a real key.

## Not checked

- Runway's signed-in portal, playground and account emails.
- The OpenAPI file, which was too long for the reading tool to return in full.
- Emails in a real mail app, the quality of the translations, and most emails as images.
- Playground screens from PLY-6 on, card art and the demo, until they are submitted.

## How a retest works

The owner names the finding and the new version. I check that finding and every flow listed beside it, then update both tables. A finding closes only when each surface it names agrees.
