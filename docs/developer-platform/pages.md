# Page list

Every page planned for the developer platform, with its design review and whether it is live. Owner: delivery. Last updated December 30, 2026, 01:30 UTC. The finish line and what is left to reach it are in [delivery.md](delivery.md).

On December 30, 2026 Andrew asked when all the other pages would be up. The working demo is no longer limited to the first-call path, so every page below now has to go live, not only the ones on that path.

## How to read this

- **Live** means the page is in the source the demo thread published at first-call-demo.vercel.app, at commit `0d50d9f`: 235 pages in English. "Test the live demo site" has checked this version. All 278 pages it opened, translations included, have no dead links and fit five widths. In the other languages, console Home, Usage, log in, reset password, support and Help are still partly in English. The fix that keeps Ask AI working through a publish is live and confirmed, and so is our own page for wrong addresses. Buttons and forms were tried mostly in English, and in Chromium only. The table is in `review/live-site.md` in the project files.
- **Visual**, **Flow** and **Access.** are the three design reviews. A design is final when all three pass the same version. "Open" means a review is unfinished or waiting on a small fix. "Fail" means a finding has to be fixed first.
- **Not drawn** means no screen has been submitted for review.

Rules for going live:

1. A page is built from a final design. A page may be built earlier, but it isn't published until its design is final. Pages that are already live stay up while their designs are finished. Docs pages may go live with only small visual findings open, because Andrew is waiting for them, and are corrected afterwards.
2. A menu item or link appears when the page it leads to is live, whatever its release (this replaces hiding by release number for the demo). Nothing leads to a page that doesn't exist.
3. Every page stays out of search engines, accepts no real details, and simulates every account, payment, key and run.
4. The demo thread publishes. A builder sends it a commit after keyboard, zoom, reduced motion, phone, tablet, desktop and both themes are checked.

## What blocks each group

| Group | Builder | Blocked by | Next |
| --- | --- | --- | --- |
| 1. Console, first release | Build remaining console pages | Nothing. The Next.js move is live, and all designs pass all three reviews | Every page is live, including log in, reset password, support and key detail. Fixes from the accessibility check (PR 45) and the mixed languages are on their way. Keyboard, screen reader and zoom checks need the built pages |
| 2. Docs home, guides, models, reference | Build remaining docs pages, and Build the API reference | The docs file in Paper stopped responding, so its last screens can't be drawn until Andrew reopens it or allows its thread to. The docs drawings have three small visual findings, and accessibility needs the light tablet screen for DOC-1 | 210 pages are live, including the API reference and 91 model pages. The last 38 docs pages (PR 42) and the first 42 pages in four more languages (PR 44) are in the next publish |
| 3. Releases, changelog, search | Build releases, changelog and search | Live in English: both lists, seven posts and search. All of it passes flow, checked in the build. Four translations are missing. The DOC-4 drawings are out of date, so the built pages are the ones to follow | Translations, then the visual and accessibility reviews of the live pages |
| 4. Playground, other pages | Build the working playground | Nothing for publishing. The missing gift, compare and shared link screens (P18 to P20) are drawn and pass flow at `04c8c50`, so all 11 playground flows pass flow | All seven pages are built (PR 29, `67dccc5`), with Past runs. The copyright claim form that held them back is fixed (`d069c71`), so any version with that commit can go live. Sending gifts and sharing comparisons can now be built |
| 5. Console, later pages | Build remaining console pages | Design, for the rest. Project settings, environments and Model Routers pass all three reviews. Webhooks, API status, retired models, policy and Members wait only for visual. Four flows have no screens yet, and Design API key console owns all of them | Project settings (PR 40) and Model Routers (PR 46) are built, and the console translations (PR 48) are merged for the next publish. Enterprise is underway, then the team pages, then the pages that wait for visual |
| 6. Enterprise | Build remaining console pages | Four of the five flows pass all three reviews. The setup checklist waits only for a last visual check | Security is built (PR 49). Contracts and overdue invoices are next |

## Live now

| Page | Address | Flow | Visual | Flow review | Access. | Access. on the built page |
| --- | --- | --- | --- | --- | --- | --- |
| Quickstart | `/guides/quickstart` | DOC-1 | Open | Pass, at PR 31 | Open, one screen missing | Passes |
| Sign up | `/sign-up` | ACC-1 | Pass | Pass | Pass | Passes |
| API keys | `/console/keys` | KEY-1, KEY-4 | Pass | Pass | Pass | Creating a key and key details pass |
| Add credits | `/console/billing` | BIL-1 | Pass | Pass | Pass | Passes |
| Playground | `/playground` | PLY-1 to PLY-5 | Fail | Pass, on the corrected drawings | Pass, PLY-1 to PLY-4 | Passes |
| Component reference | `/components` | None | Not applicable | Not applicable | Not applicable | Not reviewed |

The built pages were checked again in local builds, up to `f1040dc`. One blocking finding is open (BLD-S): in high contrast colors, menus and lists in the console and playground don't show which item someone is on. The style is shared, and the console build thread has it. All docs pages pass at `0d50d9f`. The other console pages pass in English, Project settings included. In the other languages they pass once their translations (PR 48) are live. Model Routers fails and isn't translated yet. The live version doesn't have the last fixes to Home, Requests and key details yet (PR 45). No real screen reader, Safari, Firefox or phone has been used yet.

All but the component reference also exist in Japanese, Korean, French and Brazilian Portuguese. `llms.txt`, `llms-full.txt`, `openapi.json`, the Markdown versions and the agent skill are live too.

## 1. Console, first release

| Page | Flow | Visual | Flow review | Access. | Live |
| --- | --- | --- | --- | --- | --- |
| Home | ACC-Home | Pass | Pass, reviewed with BIL-4 | Pass | Live |
| Usage | USE-1 | Pass | Pass | Pass | Live |
| Log in and reset password | ACC-2 | Pass | Pass | Pass | Live |
| Contact support | ACC-9 | Pass | Pass | Pass | Live |
| Create and switch projects | PRJ-1 | Pass | Pass | Pass | Live |
| Requests and request detail | USE-3, POL-1 | Pass | Pass | Pass | Live |
| Low and empty balance | BIL-4 | Pass | Pass | Pass | Live |
| Key detail | KEY-4 | Pass | Pass | Pass | Live |

## 2. Docs

The templates are reviewed, not each page. All docs templates share these results: visual open (three small findings), accessibility open (one missing screen in DOC-1). The built docs pages pass accessibility.

| Template | Flow | Flow review |
| --- | --- | --- |
| Docs home, guide, concept, recipe, reference, policy | DOC-1 | Pass, in PR 31. S15 and S27, the last minor points, are corrected in PR 38, to be checked |
| Model list and model page | DOC-3 | Pass |
| Copy for LLMs, search, feedback | DOC-2, DOC-6, DOC-7 | Pass |

The Quickstart and these 20 pages went live first:

- `/` (docs home)
- `/guides/`: `setup`, `using-the-api`, `choose-a-model`, `ai-tools`, `plugin`, `mcp`, `go-live`, `task-lifecycle`, `limits`, `webhooks`
- `/assets/`: `uploads`, `outputs`
- `/errors/`: `errors`, `task-failures`, `troubleshooting`
- `/api-details/`: `sdks`, `versioning`, `versions/2024-11-06`
- `/usage/tiers`

These 22 pages from PR 31 are live too, and pass flow:

- `/guides/`: `video`, `image`, `audio`, `3d`, `upscale-hdr`, `professional-outputs`, `projects-and-environments`, `api-keys`, `usage-and-performance`, `pricing`, `enterprise`
- `/assets/inputs`
- `/usage/`: `organizations-and-roles`, `request-tags`, `autobilling`, `workspace-reporting`, `aws-marketplace`, `attribution`
- `/policies/`: `usage-rules`, `data-and-retention`, `warnings-and-appeals`
- `/api-details/moderation`

The models group is live: `/guides/models` and 91 pages at `/models/{id}`, one for each model with a published price (36 video, 30 image, 15 audio, 4 3D, 5 upscale and HDR, 1 real-time). 

The last 38 docs pages are in the next publish, from PR 42 (`5ef534f`): Recipes with the reference media guidelines, Model Routers and Workflows (15 pages), Characters (18), Sample apps, Authentication, `/guides/model-availability`, and pages for the retired Gen-4 Aleph and Gen-3 Alpha Turbo. With them, every docs page in the plan is built in English. The turned-off model list (DOC-3) is on `/guides/model-availability`, with invented models.

At `5ef534f` the docs home, Set up, Using the API, Models and Pricing were compared with the drawings and corrected. These differences stay on purpose, so the drawings have to follow them when the docs file in Paper can be edited again:

- The model count is 91 instead of 89, with a Real-time filter. Prices say "a second", the count shows on desktop too, and the list ends with a note on what is counted.
- Docs home has a "See every change" link.
- Using the API walks through requests. The drawn "How a task runs" content is on Task lifecycle.
- The sidebar also has Authentication, Model availability, Professional outputs, and separate Inputs and Uploads pages.
- Set up and Pricing have no drawing of their own and follow the guide template.
- There is no concept label.

All the pages, from product's page map:

| Group | Pages |
| --- | --- |
| Top level | Docs home |
| Get started | Quickstart (live), Create your account, Using the API, Install the plugin, Connect the MCP, Authentication, Choose a model, Build with AI tools |
| Generate | Models, Inputs, Uploads, Outputs, Professional outputs, Video, Image, Audio, 3D, Upscale and HDR |
| Build | Model Routers, Workflows, Recipes, Reference media guidelines, Characters and its subpages, Sample apps |
| Run in production | Go-live checklist, SDKs, HTTP errors, Task failures, Troubleshooting, Content moderation, Usage tiers, API versions, Task lifecycle, Webhooks, Handling limits and empty balance |
| Manage | Projects and roles, Request tags, Workspace reporting, Pricing, Autobilling, AWS Marketplace, Projects and environments, API keys, Usage and performance, Enterprise |
| Policies | Attribution, Usage rules by model, Data and retention, Warnings and appeals |
| Models | One page for each of 91 models, live |
| API reference | `/api` and one page for each of 74 endpoints, live |

Docs analytics (DOC-8) is an internal page. It passes flow. Visual and accessibility haven't reviewed it. It is live, and a fix to its sample figures is in the next publish: `/docs-analytics`, `/docs-analytics/links` and `/docs-analytics/searches`. It is left out of the menu, `llms.txt` and the page list on purpose.

All five languages: the Quickstart is live in all five, and 42 more docs pages are in the next publish (PR 44). The rest still need Japanese, Korean, French and Brazilian Portuguese. Make docs ready for AI search translates the new pages.

## 3. Releases, changelog and search

| Page | Address | Flow | Visual | Flow review | Access. | Live |
| --- | --- | --- | --- | --- | --- | --- |
| Release list | `/releases` | DOC-4 | Open | Pass, in the build | Pass, in the build | Yes, in English |
| Release post | `/releases/{slug}` | DOC-4 | Open | Pass, in the build | Pass, in the build | Yes, in English |
| Redesign blog post | `/blog/rebuilding-the-docs`, owned by Write the redesign blog post | DOC-4 | In review | Not reviewed | Not reviewed | Yes, as an unlisted draft in English |
| Changelog | `/changelog` | DOC-4 | Open | Pass, in the build | Pass, in the build | Yes, in English |
| Feeds | `/releases/rss.xml`, `/changelog/rss.xml` | DOC-4 | Not applicable | Not applicable | Not applicable | Yes |
| Docs search | Opens over any docs page | DOC-6 | Open | Pass | Pass, in the build | Yes |

## 4. Playground, other pages

| Page | Address | Flow | Visual | Flow review | Access. | Live |
| --- | --- | --- | --- | --- | --- | --- |
| Model workspace | `/playground/{model}` | PLY-3 | Fail | Pass | Pass | No |
| Compare models | `/playground/compare` | PLY-10 | Fail | Pass | Not reviewed | No |
| Past runs | `/playground/history` | PLY-3 | Not reviewed | Pass | Not reviewed | No |
| Import from Runway | Opens over the playground | PLY-6 | Fail | Pass | Not reviewed | No |
| Shared by me | `/playground/shared` | PLY-11 | Fail | Pass | Not reviewed | No |
| Public creation, with report | `/share/{id}` | PLY-7, PLY-9 | Fail | Pass | Not reviewed | No |
| Gift | `/gift/{code}` | PLY-8 | Fail | Pass | Not reviewed | No |

All of these are built in PR 29 (`67dccc5`), merged for publishing at `9fe4dec`. The flow review used every page there and they work. The copyright claim form (D5) is fixed at `d069c71`, so publish a version that includes it, not PR 29 alone. Four minor points, D6 to D9, can follow. The visual review listed eight small differences, which the playground build thread is fixing in PR 47. About 190 texts show in English until they are translated. A Vercel preview has to check the Markdown response at `/share/k7p2m` before they are published.

Three differences from the drawings to settle: the demo's gift comes from Sam Rivera, because everyone is signed in as Maya Chen. Results are labeled stills with no video player, because the demo has no sample videos. "Log in and claim" can now open the log in page, built in PR 36.

The visual failures are five findings for the playground as a whole, not one for each page. Some screens also have no tablet picture.

## 5. Console, later pages

The flow review has read 29 of these flows as designs: 28 pass, and KEY-6 waits for one dialog (R3-Members-12) from the Members thread. Four have no screens yet: ACC-4 and ACC-7 in the second release, and USE-4 and USE-5 in the third. Design API key console draws them.

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Performance | USE-2, INT-3 | R2 | Passes flow and accessibility, visual open |
| Limits | LIM-1, LIM-2, LIM-3 | R2 | Passes flow. Passes accessibility. Visual open |
| Billing: autobilling, failed payment, receipts | BIL-2, BIL-3, BIL-5 | R2 | Passes flow, with how to stop autobilling now beside the button at every size (DR35). Passes accessibility. Visual open |
| Key expiry, rotation and caps | KEY-2, KEY-3, KEY-5, KEY-7 | R2 | Passes flow and accessibility, visual open |
| Project settings and environments, `/console/settings` | PRJ-2, PRJ-3 | R2 | Passes all three. In the next publish, PR 40 |
| Model Routers, `/console/routers` | PRJ-4 | R2 | The design passes all three. Built, PR 46, but the built page fails accessibility: BLD-S, English text marked as another language, and where focus goes after a cancelled delete. The notice about a retiring model waits for the retired models pages |
| Webhooks | INT-1 | R2 | Passes flow and accessibility, visual open |
| Policy, warnings and appeals | POL-2, POL-3, ACC-4 | R2 | POL-2 and POL-3 pass flow and accessibility, visual open. ACC-4 not drawn |
| Retired models | INT-2 | R2 | Passes flow and accessibility, visual open |
| Account and notifications | ACC-7 | R2 | Not drawn |
| Members and invitations | ACC-3, ACC-5, ACC-6 | R3 | Passes flow and accessibility, last visual check open |
| Member requests | ACC-8 | R3 | Passes flow and accessibility, last visual check open |
| Overview | USE-4 | R3 | Not drawn |
| Large and scheduled exports | USE-5 | R3 | Not drawn |
| A leaver's keys | KEY-6 | R3 | Passes accessibility. Fails flow until the Members thread fixes one dialog, R3-Members-12 (T78) |
| Connections | PLY-6 | R3 | Not in the console plan |

## 6. Enterprise

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Setup checklist | ENT-1 | R4 | Passes flow and accessibility, last visual check open |
| Security: single sign-on, key rules, audit log, `/console/security` | ENT-2 | R4 | Passes all three. Built, PR 49 (`5037450`), not live. Left out because the demo can't reach them: no access, load errors, a bad or new metadata link, and 7 more days for a key. Recovery code log in comes with ENT-4. In English only for now |
| Contract and commitment | ENT-3 | R4 | Passes all three |
| Single sign-on log in | ENT-4 | R4 | Passes all three |
| Overdue invoice | ENT-5 | R4 | Passes all three |
