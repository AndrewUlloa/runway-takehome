# Page list

Every page planned for the developer platform, with its design review and whether it is live. Owner: delivery. Last updated December 30, 2026, 02:23 UTC. The finish line and what is left to reach it are in [delivery.md](delivery.md).

On December 30, 2026 Andrew asked when all the other pages would be up. The working demo is no longer limited to the first-call path, so every page below now has to go live, not only the ones on that path.

## How to read this

- **Live** means the page is in the source the demo thread published at first-call-demo.vercel.app, at commit `188cf6e`, since 01:38 UTC. `f6038e2` went live by 02:19 UTC, with Log out, company login, API status, the contract example, the new Compare states, the blog post update, the docs accessibility fixes, and Security, Model Routers and company login in all five languages. Its live test is running. At `188cf6e`: It has every docs page, the whole playground except sending gifts, and the console with project settings, Security and Model Routers. "Test the live demo site" opened 523 addresses there, translations included, with no dead links, missing sections or failed files. 528 pages fit at five widths, and Compare, History, sharing, gifts, Bring in from Runway, Project settings, Security and Model Routers work. Still open: the playground's first page, History, Shared and part of the share page show English in the other languages, a background load of `/playground` answers 404, History shows the wrong picture for one Compare run, and two credit totals in the console don't match. Buttons and forms were tried mostly in English, and in Chromium only. The table is in `review/live-site.md` in the project files.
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
| 1. Console, first release | Build remaining console pages | Nothing. The Next.js move is live, and all designs pass all three reviews | Every page is live and translated. A Log out item is still missing from the account menu |
| 2. Docs home, guides, models, reference | Build remaining docs pages, and Build the API reference | The docs file in Paper stopped responding, so its last screens can't be drawn until Andrew reopens it or allows its thread to. The docs drawings have three small visual findings, and accessibility needs the light tablet screen for DOC-1 | Every page is live, and 42 of them in all five languages. Small accessibility fixes (PR 53) are next, then the other translations |
| 3. Releases, changelog, search | Build releases, changelog and search | Live in English: both lists, seven posts and search. All of it passes flow, checked in the build. Four translations are missing. The DOC-4 drawings are out of date, so the built pages are the ones to follow | Translations, then the visual and accessibility reviews of the live pages |
| 4. Playground, other pages | Build the working playground | Nothing. All 11 flows pass flow. Eight small differences from the drawings are open in the visual review | All seven pages are live, with the corrected copyright claim form. The new Compare states (PR 47) are live. Sending gifts and sharing comparisons are built (PR 56) and wait to be published. The gift dialog's link to the Gifts page (D10) is fixed in PR 64 (`dc1b9ed`) and rechecked, and should go out in the next publish. A link in the account menu is in PR 66. PR 68 adds what gifts and reports say while they are sent, and the last two visual points |
| 5. Console, later pages | Build billing, limits and key pages; Build team and organization pages; Build remaining console pages (changed terms, email settings and exports are in PR 66) | Every drawn page passes all three reviews, so nothing drawn is waiting on design. Changed terms, email settings and the team overview (ACC-4, ACC-7, USE-4) pass flow and accessibility and wait for visual. Large exports (USE-5) does too | Project settings, Model Routers and the console translations are live. Everything else is built except key expiry, rotation and caps on the key pages. The next publish waits for the Billing translations, so Billing doesn't go back to English |
| 6. Enterprise | Build remaining console pages | Nothing. All five flows pass all three reviews | Security is live. Contracts and overdue invoices (PR 50) and company login (PR 51) are live. The setup checklist is in PR 67, open |

## Live now

| Page | Address | Flow | Visual | Flow review | Access. | Access. on the built page |
| --- | --- | --- | --- | --- | --- | --- |
| Quickstart | `/guides/quickstart` | DOC-1 | Open | Pass, at PR 31 | Open, one screen missing | Passes |
| Sign up | `/sign-up` | ACC-1 | Pass | Pass | Pass | Passes |
| API keys | `/console/keys` | KEY-1, KEY-4 | Pass | Pass | Pass | Creating a key and key details pass |
| Add credits | `/console/billing` | BIL-1 | Pass | Pass | Pass | Passes |
| Playground | `/playground` | PLY-1 to PLY-5 | Fail | Pass, on the corrected drawings | Pass, PLY-1 to PLY-4 | Passes |
| Component reference | `/components` | None | Not applicable | Not applicable | Not applicable | Not reviewed |

The built pages were checked again in local builds, up to `f9f33ec`. Two findings are open. While offline, Disable key says the key is disabled (BLD-V), which the billing, limits and key pages thread has. On Webhooks, Send another test stays off after sending all missed deliveries (BLD-AA), which is fixed in PR 66 and waits for a recheck. All docs pages pass at `0d50d9f`. Home, Usage, Requests, Project settings and the contract page pass in every language. Security, Model Routers, company login, API status and the retiring model page pass too, once PRs 51, 54 and 55 are published. No real screen reader, Safari, Firefox or phone has been used yet.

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

The last 38 docs pages are live, from PR 42 (`5ef534f`): Recipes with the reference media guidelines, Model Routers and Workflows (15 pages), Characters (18), Sample apps, Authentication, `/guides/model-availability`, and pages for the retired Gen-4 Aleph and Gen-3 Alpha Turbo. With them, every docs page in the plan is built in English. The turned-off model list (DOC-3) is on `/guides/model-availability`, with invented models.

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

Docs analytics (DOC-8) is an internal page. It passes flow. Visual and accessibility haven't reviewed it. It is live: `/docs-analytics`, `/docs-analytics/links` and `/docs-analytics/searches`. It is left out of the menu, `llms.txt` and the page list on purpose.

All five languages: the Quickstart is live in all five, and so are 42 more docs pages. The rest still need Japanese, Korean, French and Brazilian Portuguese. Make docs ready for AI search translates the new pages.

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
| Model workspace | `/playground/{model}` | PLY-3 | Fail | Pass | Pass | Yes |
| Compare models | `/playground/compare` | PLY-10 | Fail | Pass | Not reviewed | Yes |
| ID or age check by location | Opens over the playground | PLY-2 | Open | Pass | Pass | No. Drawn in 12 states and confirmed by legal, but never built. Found on December 30 at 02:25 UTC and sent to Build the working playground |
| Past runs | `/playground/history` | PLY-3 | Not reviewed | Pass | Not reviewed | Yes |
| Import from Runway | Opens over the playground | PLY-6 | Fail | Pass | Not reviewed | Yes |
| Shared by me | `/playground/shared` | PLY-11 | Fail | Pass | Not reviewed | Yes |
| Public creation, with report | `/share/{id}` | PLY-7, PLY-9 | Fail | Pass | PLY-7 design passes. PLY-9 design passes. The built page is not reviewed | Yes |
| Gift | `/gift/{code}` | PLY-8 | Fail | Pass | Design passes. The built page is not reviewed | Yes |

All of these except the ID or age check are live at `188cf6e`. The flow review used every page and they work, and the copyright claim form (D5) is fixed. Four minor points, D6 to D9, are open. The share dialog and share menu designs (PLY-7) pass accessibility on phone, tablet and desktop (`47be041`). PR 56 was built before that fix, so its share dialog still has to be compared with the final drawings. The gift screens (PLY-8) and the report and appeal forms (PLY-9) now pass accessibility as designs (`4b2ae40`). The chosen filter was made stronger for that, so the built Gifts, History and Shared pages have to match it. The built share pages have no accessibility review yet. The visual review listed eight small differences, which the playground build thread is fixing. Compare and the copyright claim form are in English only until they are translated. The Markdown responses are confirmed on the live site.

Three differences from the drawings to settle: the demo's gift comes from Sam Rivera, because everyone is signed in as Maya Chen. Results are labeled stills with no video player, because the demo has no sample videos. "Log in and claim" can now open the log in page, built in PR 36.

The visual failures are five findings for the playground as a whole, not one for each page. Some screens also have no tablet picture.

## 5. Console, later pages

Every one of these flows is drawn and has a flow review: all 33 pass.

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Performance, `/console/performance` | USE-2 | R2 | Passes all three. Built, PR 65 (`3ce6071`). Waiting to be published, in English only for now |
| API status, `/console/status` | INT-3 | R2 | Passes all three. Built, PR 54 (`39a9516`). Live. In English only for now |
| Limits, `/console/limits` | LIM-1, LIM-2, LIM-3 | R2 | Passes all three. Built, PR 60. Waiting to be published, in English only for now |
| Billing: autobilling, failed payment, receipts, `/console/billing` | BIL-2, BIL-3, BIL-5 | R2 | Passes all three, with how to stop autobilling beside the button at every size (DR35). Built, PR 57 (`806dc47`). Waiting to be published, in English only for now |
| Key expiry, rotation and caps | KEY-2, KEY-3, KEY-5, KEY-7 | R2 | Passes all three. Being built |
| Project settings and environments, `/console/settings` | PRJ-2, PRJ-3 | R2 | Passes all three. Live |
| Model Routers, `/console/routers` | PRJ-4 | R2 | The design passes all three. Live. The accessibility fix (BLD-S) is in PR 55. The notice about a retiring model waits for the retired models pages |
| Webhooks, `/console/webhooks` | INT-1 | R2 | Passes all three. Built, PR 62 (`537b6d5`). The built page fails accessibility on one bug: after sending all missed deliveries, Send another test stays off (BLD-AA). Fixed in PR 66, waiting for a recheck. Waiting to be published, in English only for now |
| Policy, warnings and appeals, `/console/policy` | POL-2, POL-3, ACC-4 | R2 | POL-2 and POL-3 pass all three. Built, PR 59 (`548ce09`), and the built pages pass accessibility. Waiting to be published, in English only for now. ACC-4 (`/console/terms`) passes flow and accessibility, visual open. Built, PR 66 (`bcfa8ea`), open |
| Retired models, `/console/retiring` | INT-2 | R2 | Passes all three. Built, PR 55 (`f9f33ec`), waiting to be published. Opens from Help, not from a notice on Home. Left out: finding the requests and comparing both results, because the demo has none that match |
| Email settings, `/console/emails` | ACC-7 | R2 | Passes flow and accessibility, visual open. Built, PR 66, open |
| Members and invitations, `/console/members` | ACC-3, ACC-5, ACC-6 | R3 | Passes all three. ACC-3 and ACC-5 are built, PR 58 (`2628e4d`). Waiting to be published, in English only for now. Organization settings (ACC-6, `/console/organization`) are built, PR 63 |
| Member requests, `/console/approvals` | ACC-8 | R3 | Passes all three. Built, PR 63 (`44ac243`). Waiting to be published, in English only for now |
| Team overview, `/console/overview` | USE-4 | R3 | Passes flow and accessibility, visual open. A first version is in PR 58 and has to be matched to the newest drawing |
| Large and scheduled exports, `/console/exports` | USE-5 | R3 | Passes flow and accessibility, visual open. Its emails pass the flow review too (PR 12, `2f699ea`). Built, PR 66, open. One file holds 25,000 rows instead of 100,000, because the demo account has about 43,000 requests in a year, and there are no custom dates |
| A leaver's keys | KEY-6 | R3 | Passes all three. Built, PR 58. Waiting to be published, in English only for now |
| Connections | PLY-6 | R3 | Not in the console plan |

## 6. Enterprise

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Setup checklist, `/console/enterprise` | ENT-1 | R4 | Passes all three. Built, PR 67 (`764df19`), open |
| Security: single sign-on, key rules, audit log, `/console/security` | ENT-2 | R4 | Passes all three. Live. The two accessibility fixes (BLD-X and BLD-Y) pass and are live. Left out because the demo can't reach them: no access, load errors, a bad or new metadata link, and 7 more days for a key |
| Contract and commitment, `/console/contract` | ENT-3 | R4 | Passes all three. Built, PR 50 (`a2985ce`), and passes accessibility. Live. Opens from Billing |
| Single sign-on log in, `/log-in/company` | ENT-4 | R4 | Passes all three. Built with the recovery codes from ENT-2, PR 51 (`aac5aba`). Live |
| Overdue invoice, `/console/contract` | ENT-5 | R4 | Passes all three. Built, PR 50, live |
