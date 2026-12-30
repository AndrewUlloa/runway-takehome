# Page list

Every page planned for the developer platform, with its design review and whether it is live. Owner: delivery. Last updated December 30, 2026, 04:35 UTC. The finish line and what is left to reach it are in [delivery.md](delivery.md).

On December 30, 2026 Andrew asked when all the other pages would be up. The working demo is no longer limited to the first-call path, so every page below now has to go live, not only the ones on that path.

## How to read this

- **Live** means the page is in the source the demo thread published at first-call-demo.vercel.app, at commit `8096914`, live by 04:21 UTC on December 30. Every planned page is in it, in all five languages, including the API reference, the changelog and both feeds. It also has the last role fixes and links that keep the page's language. The demo thread checked 1,438 pages at four sizes before publishing. "Test the live demo site" tested this version: 1,466 addresses open with no broken links, 1,490 addresses fit at five widths, the pages follow all six sample people's roles, and the feedback form sends nothing out. Three small problems are open, 32 to 34, and their owners have them. Not tested: Safari, Firefox, phones, tablets, screen readers and translation quality. The full list is in `review/live-site.md` in the project files.
- **Built site against the drawings:** the visual review compared `ffdb0ea` with the final drawings, in dark at 390, 768 and 1440 and in light at 390 and 1440. The layouts match, with 33 small defects, listed in `review/visual-review.md`. They are on the live site until the next publish, except 22, which is already fixed. In pull requests: 1, 12, 13, 14, 17, 20 (PR 101) and 11, 12 (PR 102). With their builders: Build billing, limits and key pages (23, 24, 25, 31, 32), Build remaining console pages (2, 10, 15, 16, 18, 19, 33), Build team and organization pages (26, 27), Build remaining docs pages (3, 4, 5, 21, 28, 29, 30), Move platform to Next.js (6 to 9). Where the site and a drawing differ by choice, the site follows the drawing unless that breaks accessibility, touch size or a translated layout. The design threads update Paper where the site is newer on purpose.
- **Still to build:** the KEY-4 states "Leaked" and "Unusual use" are drawn but aren't in the demo. Build billing, limits and key pages has them.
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
| 1. Console, first release | Build remaining console pages | Nothing. All designs pass all three reviews | Every page is live and translated, with Log out |
| 2. Docs home, guides, models, reference | Build remaining docs pages, and Build the API reference | Nothing. The docs drawings are finished. All nine flows, DOC-1 to DOC-9, pass accessibility at every size. The second visual review passes, with nothing open | Every page is live, and 79 guides and other docs pages are in all five languages. So are the models list, the model pages and the API reference |
| 3. Releases, changelog, search | Build releases, changelog and search | Live: both lists, seven posts and search. All of it passes flow, checked in the build. The DOC-4 drawings pass the visual review | The posts and search are in all five languages. So are the changelog and the feeds |
| 4. Playground, other pages | Build the working playground | Nothing | Every page is live, including the ID check and decisions on reported shared pages. The last flow finding, D24, is fixed in PR 98 and live. The state for no answer after 30 seconds isn't built, and a lawyer has to approve the counter-notice wording |
| 5. Console, later pages | Build remaining console pages | Nothing. The last accessibility note, BLD-AO, is fixed in PR 100 (`116ce48`) and live | Every page is live in all five languages, and follows each person's role (D18 to D22). The last fix, D25, is live. The live test confirms the roles, except that the contract page shows a viewer two projects too many (problem 32) |
| 6. Enterprise | Build remaining console pages | Nothing | Every page is live. All five flows pass all three reviews |

## Live now

| Page | Address | Flow | Visual | Flow review | Access. | Access. on the built page |
| --- | --- | --- | --- | --- | --- | --- |
| Quickstart | `/guides/quickstart` | DOC-1 | Pass | Pass, at PR 31 | Pass | Passes |
| Sign up | `/sign-up` | ACC-1 | Pass | Pass | Pass | Passes |
| API keys | `/console/keys` | KEY-1, KEY-4 | Pass | Pass | Pass | Creating a key and key details pass |
| Add credits | `/console/billing` | BIL-1 | Pass | Pass | Pass | Passes |
| Playground | `/playground` | PLY-1 to PLY-5 | Pass | Pass, on the corrected drawings | Pass, PLY-1 to PLY-4 | Passes |
| Component reference | `/components` | None | Not applicable | Not applicable | Not applicable | Not reviewed |

The built pages were checked again in local builds, up to `3a5c948` for the console and `f279af1` for the playground. Webhooks, changed terms, email settings, policy, exports, the ID check, sending gifts, sharing and the Shared list pass. The gift page and the shared page with its reports pass at `828a4f0` (PR 77). The Shared list and the decision pages pass at `bdc51a3`. The playground menu passes in all five languages at `2f32514`, and no blocking finding is open there. The rest of the console was checked at `2f32514` and passes, BLD-V included, except for three small blocking findings: going back to "Your account" in the example picker loses keyboard focus on Billing, Limits and Performance (BLD-AK), console pages have no title while the organization is closed (BLD-AL), and two Enterprise buttons have names that don't match their labels (BLD-AM). All three are fixed and live. Every screen the role changes touched passes again, and so do the API reference and the changelog in five languages, up to `ffdb0ea`. No blocking finding is open. Receipt PDF files aren't checked. The menu button that was empty with high contrast colors (BLD-AF) is fixed there too. No real screen reader, Safari, Firefox or phone has been used yet.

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

The templates are reviewed, not each page. All docs templates pass the visual and accessibility reviews. The built docs pages pass accessibility.

| Template | Flow | Flow review |
| --- | --- | --- |
| Docs home, guide, concept, recipe, reference, policy | DOC-1 | Pass, in PR 31. S15 and S27, the last minor points, are corrected in PR 38, to be checked |
| Model list and model page | DOC-3 | Pass |
| Copy for LLMs, search, feedback | DOC-2, DOC-6, DOC-7 | Pass as designs. The page feedback form (DOC-7) is built in PR 80 (`6bb30d1`), passes the flow and accessibility reviews, and is live |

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

Docs analytics (DOC-8) is an internal page. It passes flow and accessibility as a design. The visual review is open. It is live: `/docs-analytics`, `/docs-analytics/links` and `/docs-analytics/searches`. It is left out of the menu, `llms.txt` and the page list on purpose.

All five languages: every docs page is live in English, Japanese, Korean, French and Brazilian Portuguese.

## 3. Releases, changelog and search

| Page | Address | Flow | Visual | Flow review | Access. | Live |
| --- | --- | --- | --- | --- | --- | --- |
| Release list | `/releases` | DOC-4 | Pass | Pass, in the build | Pass, in the build | Yes, in English |
| Release post | `/releases/{slug}` | DOC-4 | Pass | Pass, in the build | Pass, in the build | Yes, in English |
| Redesign blog post | `/blog/rebuilding-the-docs`, owned by Write the redesign blog post | DOC-4 | In review | Not reviewed | Not reviewed | Yes, as an unlisted draft in English |
| Changelog | `/changelog` | DOC-4 | Pass | Pass, in the build | Pass, in the build | Yes, in English |
| Feeds | `/releases/rss.xml`, `/changelog/rss.xml` | DOC-4 | Not applicable | Not applicable | Not applicable | Yes |
| Docs search | Opens over any docs page | DOC-6 | Pass | Pass | Pass, in the build | Yes |

## 4. Playground, other pages

| Page | Address | Flow | Visual | Flow review | Access. | Live |
| --- | --- | --- | --- | --- | --- | --- |
| Model workspace | `/playground/{model}` | PLY-3 | Pass | Pass | Pass | Yes |
| Compare models | `/playground/compare` | PLY-10 | Pass | Pass | Not reviewed | Yes |
| ID or age check by location | `/playground/id-check`, a labeled example | PLY-2 | Not reviewed as built | Pass, in the build at `a99c812` | Pass, in the build | Yes (PR 68). Nothing is collected, stored or sent |
| Past runs | `/playground/history` | PLY-3 | Not reviewed | Pass | Not reviewed | Yes |
| Import from Runway | Opens over the playground | PLY-6 | Pass | Pass | Not reviewed | Yes |
| Shared by me | `/playground/shared` | PLY-11 | Pass | Pass | Pass, in the build of PR 77 | Yes |
| Public creation, with report | `/share/{id}` | PLY-7, PLY-9 | Pass | Pass | Pass, in the build of PR 77 | Yes |
| Gift | `/gift/{code}` | PLY-8 | Pass | Pass | Pass, in the build of PR 77 | Yes |

The flow review used every page and they work. The visual review confirmed the fixes for its earlier findings. Everything it raised is fixed, and nothing is open on the playground. The share, gift and report designs pass accessibility. The Markdown responses are confirmed on the live site.

Three differences from the drawings to settle: the demo's gift comes from Sam Rivera, because everyone is signed in as Maya Chen. Results are labeled stills with no video player, because the demo has no sample videos. "Log in and claim" can now open the log in page, built in PR 36.

## 5. Console, later pages

Every one of these flows is drawn and has a flow review: all 33 pass.

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Performance, `/console/performance` | USE-2 | R2 | Passes all three. Built, PR 65 (`3ce6071`). Live in all five languages |
| API status, `/console/status` | INT-3 | R2 | Passes all three. Built, PR 54 (`39a9516`). Live in all five languages |
| Limits, `/console/limits` | LIM-1, LIM-2, LIM-3 | R2 | Passes all three. Built, PR 60. Live in all five languages |
| Billing: autobilling, failed payment, receipts, `/console/billing` | BIL-2, BIL-3, BIL-5 | R2 | Passes all three, with how to stop autobilling beside the button at every size (DR35). Built, PR 57 (`806dc47`). Live in all five languages |
| Key expiry, rotation and caps | KEY-2, KEY-3, KEY-5, KEY-7 | R2 | Passes all three. Built, PR 69 (`158ffd3`). Live |
| Project settings and environments, `/console/settings` | PRJ-2, PRJ-3 | R2 | Passes all three. Live |
| Model Routers, `/console/routers` | PRJ-4 | R2 | The design passes all three. Live. The accessibility fix (BLD-S) is in PR 55. The notice about a retiring model waits for the retired models pages |
| Webhooks, `/console/webhooks` | INT-1 | R2 | Passes all three. Built, PR 62 (`537b6d5`). The built page passes accessibility since the fix for BLD-AA in PR 66, and is live in all five languages |
| Policy, warnings and appeals, `/console/policy` | POL-2, POL-3, ACC-4 | R2 | POL-2 and POL-3 pass all three. Built, PR 59 (`548ce09`), and the built pages pass accessibility. Live in all five languages. ACC-4 (`/console/terms`) passes all three. Built, PR 66 (`3a5c948`), and passes accessibility. Live |
| Retired models, `/console/retiring` | INT-2 | R2 | Passes all three. Built, PR 55 (`f9f33ec`). Live in all five languages. Opens from Help, not from a notice on Home. Left out: finding the requests and comparing both results, because the demo has none that match |
| Email settings, `/console/emails` | ACC-7 | R2 | Passes all three. Built, PR 66, and passes accessibility. Live |
| Members and invitations, `/console/members` | ACC-3, ACC-5, ACC-6 | R3 | Passes all three. ACC-3 and ACC-5 are built, PR 58 (`2628e4d`). Live in all five languages. Organization settings (ACC-6, `/console/organization`) are built, PR 63 |
| Member requests, `/console/approvals` | ACC-8 | R3 | Passes all three. Built, PR 63 (`44ac243`). Live in all five languages |
| Team overview, `/console/overview` | USE-4 | R3 | Passes all three. Built, PR 73 (`fed2411`). Live |
| Large and scheduled exports, `/console/exports` | USE-5 | R3 | Passes all three. Its emails pass the flow review too (PR 12, `2f699ea`). Built, PR 66, and passes accessibility. Live. One file holds 25,000 rows instead of 100,000, because the demo account has about 43,000 requests in a year, and there are no custom dates |
| A leaver's keys | KEY-6 | R3 | Passes all three. Built, PR 58. Live in all five languages |
| Connections | PLY-6 | R3 | Not in the console plan |

## 6. Enterprise

| Page | Flow | Release | Design |
| --- | --- | --- | --- |
| Setup checklist, `/console/enterprise` | ENT-1 | R4 | Passes all three. Built, PR 67 (`3121149`). Live |
| Security: single sign-on, key rules, audit log, `/console/security` | ENT-2 | R4 | Passes all three. Live. The two accessibility fixes (BLD-X and BLD-Y) pass and are live. Left out because the demo can't reach them: no access, load errors, a bad or new metadata link, and 7 more days for a key |
| Contract and commitment, `/console/contract` | ENT-3 | R4 | Passes all three. Built, PR 50 (`a2985ce`), and passes accessibility. Live. Opens from Billing |
| Single sign-on log in, `/log-in/company` | ENT-4 | R4 | Passes all three. Built with the recovery codes from ENT-2, PR 51 (`aac5aba`). Live |
| Overdue invoice, `/console/contract` | ENT-5 | R4 | Passes all three. Built, PR 50, live |
