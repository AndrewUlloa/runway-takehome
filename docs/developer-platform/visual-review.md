# Visual review

The pass or fail standard for every screen, card, email and built page of the developer platform. The reviewer does not draw. Flow gaps and accessibility are reviewed separately, and a design is done only when all three reviews pass the same version.

**Reference, in this order:** the current `design-system/tokens.json` and icons, then `design-system.md`, then Runway's live product. The baseline is the token set in PR 8 at commit `5edde1e`, which passed the accessibility check on 29 December 2026. A screen drawn with earlier values fails. If a token changes again, passed screens are checked again.

## Submitting a screen

1. Export to `/mnt/project-files/developer-platform/{surface}/screens/`, where surface is `docs`, `console`, `playground`, `emails` or `cards`.
2. Name files `{flow}-{screen}-{state}-{width}-{theme}.png`, for example `KEY-1-create-key-default-390-dark.png`.
3. Export at exactly 2x, uncropped, with nothing overlapping the artboard. A 390 px artboard gives a 780 px file.
4. Put the artboard's code or computed styles beside the image if Paper gives them to you. Pixels show that something is off, and styles show the exact value.
5. Send the reviewer the file names. State what is intentionally different from the checklist, and why.

Sizes are 390, 768 and 1440 px wide. Emails are 390 and 640 px. Open Graph images are 1200 × 630 px.

**Themes.** Every distinct screen needs light and dark at 1440 and 390 px. At 768 px, and for a state that changes only part of a screen, one theme is enough if its components already passed in both. Emails need a light and a dark client.

## Checklist

Tolerance is 0 px in code and 1 px when measured from an image. Colors must match exactly in code, or within 2 per channel in an image. Paper can export with a Display P3 profile, so convert an image to sRGB before measuring its colors, and measure them in flat areas.

### Blocks a pass

| ID | Check | Passes when |
| --- | --- | --- |
| V1 | Color | Every flat color is a token used for its named role. No untokened hex values. Photos, generated media and card art are exempt |
| V2 | Type | Geist or Geist Mono, with a fallback for Japanese and Korean. Every size and line height is a pair below. Weight is 400, 500 or 600 |
| V3 | Spacing | Padding and gaps are 0, 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48 or 64 px. Small controls may use 10 px side padding. Space left over from centering or filling is exempt |
| V4 | Alignment | Items meant to share an edge, baseline or center differ by 0 px. Opposite padding matches. No fractional positions |
| V5 | Component size | Controls are 28, 32 or 40 px high, and match when side by side. Other sizes are listed below |
| V6 | Radius, border and shadow | Values are tokens. A nested corner equals the outer radius minus the padding between them, to the nearest token, unless the design system sets the pair |
| V7 | Icons | Lucide from `design-system/icons`, 16 px with a 1.5 px stroke. One icon has one meaning everywhere. No emoji or mixed sets |
| V8 | Consistency | The same component has the same size, color, label style and states on every surface |
| V9 | Light and dark | Both use the same layout, with each color switched to its token pair. Nothing disappears |
| V10 | Responsive | No clipping, overlap or sideways page scroll at 390, 768 or 1440 px. Layouts follow the smaller screens table in `information-architecture.md` |
| V11 | Content | No lorem ipsum, "Label" or "User name". Names, dates, model IDs, prices, totals and charts agree with each other and with Runway's public docs. Proposed features are labeled in the documentation. The sample customer is Northlight everywhere, with Maya Chen as owner, Jonas Weber as a Developer and Priya Nair as the Enterprise account manager. The sample project is Storyboard app. Sam Ortiz, Mei Tanaka and Alex Kim may appear as extra teammates in the console, but only from the third release on, because the first two releases are designed for a single owner |
| V12 | Text fit | No accidental ellipsis, single-word last line in a heading, or label wrapping inside a button. Long names and 40% longer text still fit |
| V13 | Brand | "Runway", not "RunwayML" or "Runway AI", outside URLs and code. Wordmark at least 24 px high, never beside the symbol |
| V18 | Rounded shell | Andrew's rule, 29 December 2026. Every docs, console and playground screen shows the rounded page shell, and it stays in place while the content scrolls and clips inside it. Checked in default, scrolled to the middle and scrolled to the end, at every size and in both themes. The exact shape at each size comes from the shared shell in the design system |
| V19 | Gaps and padding | Andrew's rule, 29 December 2026. Space between parts of a page matches the `clamp()` tokens under "Page spacing" in `design-system.md`, for example 16, 20 and 24 px side padding and 24, 36 and 48 px page padding at 390, 768 and 1440. Built pages are also checked between those widths, such as 1024 |
| V20 | Menus | Andrew's rule, 29 December 2026. No native select, menu or date picker. Every select, menu, combobox and popover has an open state from the shared set, including on phones. Rows are 36 px high, or 44 px with 16 px text on touch. A combobox or a list of more than seven options is a bottom sheet on phones |
| V21 | Even padding | Andrew's rule, 29 December 2026. Inside a bar, panel, sheet, card or code block, the space above and below matches the sides, measured from what people see. Text may have 2 to 4 px less padding above and below, because its line height adds the rest. When a control changes, such as Copy to Copied, it stays at least 8 px from its neighbors and does not move them |

### Fix, but does not block

| ID | Check | Passes when |
| --- | --- | --- |
| V14 | Hierarchy | One primary button in each view or dialog. The main task is the first thing noticed |
| V15 | Optical balance | Icons and numerals look centered. Numbers in columns use tabular figures and align right |
| V16 | Line length | Body text is 45 to 80 characters per line and stays inside the 720 px prose width |
| V17 | Fit with Runway | Beside a live Runway Dev screen, density, corner shape and emphasis look like the same product |

### Each Paper file

Andrew asked for the Paper files to be as well organized as the Fair Case files, with a cover on each. These checks apply once per file and block the file, not its screens. The naming, page order, layout and cover template are in `paper-files.md`, and that standard decides the details. Covers use its type sizes, not the pairs below.

| ID | Check | Passes when |
| --- | --- | --- |
| F1 | Cover | The file has a finished cover from the shared template, with the correct title. Covers match across files in size, type, margins and placement |
| F2 | Order | Pages and artboards follow the convention, grouped by flow and in reading order. Sizes and themes of one screen sit together |
| F3 | Names | Every page and artboard is named, with its flow ID, state, width and theme where they apply. No "Frame 12", "Untitled" or "copy" |
| F4 | Clean canvas | Artboards align and have even gaps. No overlaps, strays, leftover drafts or empty artboards |

To submit a file, export its cover and one zoomed-out image of each page to `{surface}/file/`, with the list of page and artboard names.

### Type pairs

| Name | Size / line height |
| --- | --- |
| caption | 11 / 16 |
| tertiary | 12 / 18 |
| secondary | 13 / 20 |
| primary | 14 / 22 |
| title | 16 / 26 |
| prose | 16 / 28 |
| heading-5 to heading-1 | 20 / 28, 24 / 32, 28 / 36, 32 / 40, 36 / 44 |
| display-2 | 48 / 53 |

Headings use -0.02em tracking and display uses -0.025em. Japanese and Korean may use taller lines and no tracking. Emails use 16 px or larger body text. Text inside card art and Open Graph images has its own scale, set once by that thread and then checked for consistency.

### Component sizes

The full list is under "Component sizes" in `design-system.md`. These are the ones checked most often.

| Component | Size |
| --- | --- |
| Button | 28, 32 or 40 px high, with 10, 12 or 16 px side padding and 8, 8 or 12 px radius |
| Field | 28, 32 or 40 px high, with 8, 8 or 10 px radius |
| Side navigation | 240 px column, 36 px rows that fill it with 10 px radius, 48 px when collapsed |
| Docs header | 72 px, and 56 px on phones |
| Modal | 640 px wide, 20 px radius, 20 px padding |
| Confirmation dialog | 360 px wide, 16 px radius, 24 px padding. For a yes or no question only |
| Notice, callout, inline alert | 10 px radius, 12 px padding |
| Code panel | 12 px radius |
| Disabled button | `action-disabled` fill, `text-tertiary` label, `border-strong` edge |
| Drawer | 400 px wide, 20 px radius, 8 px inset |
| Toast | 480 px wide, 12 px radius |
| Asset card | 16 px radius, 6 px padding, 12 px radius on media inside |
| Switch, checkbox, radio | 28 × 16 px, 16 px, 16 px |
| Below 1024 px, and on touch screens | Fields 44 px high with 16 px text. Tabs, side navigation rows and menu rows 44 px high. Buttons stay 40 px with a 44 px tap area |

Where accessibility and Runway's own value conflict, accessibility wins. Use `focus-solid` and `control-border-accessible`, not `border-focus` and `control-border`.

## How results are recorded

Each finding names the file, element, check, measured value and expected value: "`KEY-1-create-key-default-390-dark.png`, Create button, V5: 36 px high, expected 40."

- **Pass:** V1 to V13 and V18 to V21 all pass. Open V14 to V17 notes are listed.
- **Fail:** any of V1 to V13 or V18 to V21 fails. The owning thread fixes it and sends the new export, and the same check runs again along with its neighbors.
- **Not reviewed:** no export yet, or a size or theme is missing. This is never counted as a pass.

`scripts/visual-audit.mjs` measures V1, V2, V3, V5, V6 and V10 on built pages and HTML exports. The other checks, and all image-only exports, are reviewed by eye and by measuring the image.

## Built site against the final drawings, commit ffdb0ea, 30 December 2026

One main state per flow, in dark at 390, 768 and 1440, plus states that changed late. I built ffdb0ea and looked at each drawing beside a full page capture. A second pass compared the flows skipped at first, then 49 main states in light at 390 and 1440. No page scrolled sideways and none had a script error. 320 and 1024 were not part of either pass, except where a size is named. The light playground was viewed without a drawing beside it, because those boards are drawn in dark only.

**Result: the layouts match, with the defects below.** Fix 1 to 3 and 22 before publishing. The rest are small, or need a choice between the site and the drawing.

### Recheck at 0d0483e, 30 December 2026

**All 33 defects are fixed.** I built 0d0483e, captured 142 states in dark at 390, 768 and 1440 and 49 in light at 390 and 1440, then checked each defect beside its drawing or by measuring the page. No page scrolled sideways. The lists below stay as the record of what was found.

The "Leaked" and "Unusual use" examples match their drawings: the key list for both, and the key page for unusual use.

The "Choose one" rows now follow the drawings, and the blue matched words in search stay on purpose. A switch that is off is about 8 percent darker than drawn, also on purpose, so its knob is easier to see. The current page for ENT-1 is settled, because the drawing now shows Billing too. The phone key list keeps its row menu on purpose, where an arrow is drawn, so Disable and Rotate are one tap away. Two rows are not finished:

1. **Ask AI suggestions.** Still regular weight (400). They are drawn medium.
2. **Contract page (ENT-3, ENT-5).** The project percentages and "Contract, 3 of 4" are still white. They are drawn gray. The invoice number is regular, and it is drawn medium.

Small differences seen on the way. None blocks publishing:

1. **Ask AI on Releases, Changelog and release posts.** The button is missing at every width. The Releases and Changelog drawings have it.
2. **KEY-4, unusual use, at 1440.** The buttons in the two answer cards are 32 px high. They are drawn 40 px. At 390 the cards have about 20 px of padding, and 16 is drawn.
3. **ENT-1 at 390.** "We'll reply to…" is centered. It is drawn at the left.
4. **Changelog at 390.** "10-bit" breaks after its hyphen.

Not covered: 320 and 1024 except for defect 2, and the drawn KEY-4 dialogs that arrive with PR 114. I viewed about half of the light captures side by side, chosen to cover the changed rows.

### Last check at 2ad8d3c, 30 December 2026

This is the live version. The two unfinished rows and the four small differences above are fixed. Each was measured in the built page.

The key pages were compared with their drawings at 1440, 768 and 390 in dark: KEY-4-04, KEY-4-detail-02, 05, 06 and 08 to 11, and KEY-list-03, 04, 05 and 10. Layout, notices, dialogs, icons and colors match, apart from the list below. "May be public" has no drawing. It was checked by eye on the list and the key page and has no visible faults.

To fix:

1. KEY-4-04, "See where" dialog, all sizes: the "See requests" link is blue, rgb(116, 151, 252) in dark. Console text links use the text color with an underline. The link is in `keys/Leaked.tsx`.
2. Key page with sample activity, no example chosen: "Requests by hour" shows 0 for every hour on Production web, while the same page says "Last used Just now" and 1,207 credits in the last 24 hours. Mobile app shows the same mismatch with 84 credits. Seen again with freshly added sample activity.

Small, for the builder to weigh:

3. KEY-4-detail-02 and KEY-list-04, the key menus: the row menu is 130 px wide at 1440. The drawings show about 240 px. The status menu, KEY-list-03, is about 134 px and drawn at about 200 px.
4. KEY-4-detail-09, disabling: the button stays red while it works. The drawing shows it with an outline and gray text.
5. KEY-list-05 and 10 at 768: with search open, "Belongs to anyone" wraps to a second line and the count sits between the two lines. The drawings have no "Belongs to" filter, so there is no drawn answer.

Not covered: 320 and 1024, and light theme, for these key states.

### Recheck of pull request 127 at 1eae388, 30 December 2026

All five points above are fixed. Each was measured at 320, 390, 768, 1024 and 1440 in dark and light, in English, and looked at in a sample of those sizes.

1. Production web shows requests in five of the last six hours, opened at 6:30 AM.
2. "See requests" has the text color and an underline.
3. The key and Model Routers row menus are 240 px wide and the filter lists 200 px. All stay on screen at 320.
4. "Disabling key…" is outlined with gray text and matches KEY-4-detail-09 at 1440 and 390.
5. At 768 the search field and both filters are on one line, with the count below them.

"Copy key ID" changes to "Copied" with a check, the menu keeps its size, and the words change back after a moment. The shared button change was also checked on create, rename, expiry, rotate, add credits and docs feedback, at 1440 dark and 390 light. All turn gray while they work, as the console pattern asks.

Not covered: other languages, Safari and forced colors.

### Model Routers, a model retires, pull request 128 at 321fc58, 30 December 2026

Compared with PRJ-4-21 at 1440, 768 and 390 in dark, and at 1440 in light. The notice, its button, the warning icon on the model and the rest of the page match. Captured and measured at 320, 390, 768, 1024 and 1440 in dark and light, with no sideways scroll. The parts that aren't drawn were looked at in a sample of those sizes and fit the page: the example chooser, the notice after Example Model 2 is added, and the sentences for one other model and for none. The visitor's own router stays the same.

Two small points, both in code older than this pull request:

1. Router ID box, all sizes: "export" in "final-export" is purple, rgb(190, 175, 242) in dark, because the ID is colored as code. PRJ-4-21 draws the whole ID in the text color. Any ID with a code word in it does this.
2. After Save changes, the chosen models change order. Gen-4.5, Aleph 2.0, Example Model 1 and Example Model 2 become Aleph 2.0, Example Model 1, Example Model 2, Gen-4.5. `draft.ts` sorts them by ID when it saves.

Both are fixed at 9f601f3. Rechecked at 1440 and 390 in dark, and 768 and 320 in light, on the example and on the sample router: the ID is one color, and the models keep their order after saving.

Not covered: other languages, Safari, forced colors, and the offline states this pull request also changes.

### Defects

1. **BIL-3, "Autobilling stopped" and "It failed a second time".** If the visitor has bought credits in the demo in the last day or two, both examples show the first failure, with "Trying again tomorrow". `failuresOf` in `packages/shared/src/sim/billing.ts` drops tries older than the last payment, and `billingExample` keeps the visitor's own payments. Expected: each example shows its own state whatever the visitor did.
2. **Two notices on one page (Home, `console?terms=changing`, with the team sample).** The second notice covers the last 8 px of the first at 1440 and 5 px at 1024. At 320 and 390 there is an 8 px gap instead. At 768 they meet. The cause is that each notice is pulled up by the page padding (24 to 48) while the gap between items is 32 to 40. Expected: they meet at every width.
3. **DOC-6, page not found.** The site shows a centered "Page not found" with Quickstart and Playground buttons, and marks Docs as the current tab. The drawing has "We could not find that page" at the top left, Search the docs, Go to the docs home, and "Pages people look for", with no current tab.
4. **Docs code panels at 390.** Long lines are cut hard at the right edge. The drawing has a fade and a scroll line. Seen on Quickstart, API reference, recipes, models and releases. On recipe and API pages, long addresses also break in the middle while other lines scroll.
5. **DOC-2, copy menu at 390.** It opens as a small menu. It is drawn as a sheet named "Use this page". At 768 the menu sticks out about 7 px to the left of its button. The site has one item and the drawing has five.
6. **Signed-out header (ACC-1, 2, 3, 9 and ENT-4).** "Contact support" is white and medium weight, and it is drawn gray like Docs. It ends about 13 px short of the right edge, and it is drawn flush. At 390 "Docs" is missing beside Support.
7. **ACC-1, ACC-2 and ENT-4 links.** "Log in", "Sign up" and "Forgot your password?" are blue. They are drawn in the text color with an underline, like the terms links on the same page.
8. **ACC-1 sign up.** The password field has no show password button. It is drawn, and Log in has it.
9. **ACC-2 log in, 390 and 768.** The gaps around "Forgot your password?" are much larger than drawn.
10. **ACC-4 terms.** The "Before" and "Now" values are both white. The old one is drawn gray so the new one stands out.
11. **Console header for a team, 768 and 1440 (Members, organization pages).** Drawn "Northlight / Storyboard app". The site shows only "Storyboard app".
12. **Notices with two buttons.** On KEY-5-01 at 1440 the order is Rotate key, then Change expiry. It is drawn the other way round, with the main one last, as the contract notices do. At 768, the key and contract notices (KEY-5-01, ENT-5-02, ENT-5-11) keep the buttons on the right and squeeze the text to two or three lines. They are drawn under the text.
13. **Credits left at 390 (BIL-1, BIL-2, ENT-3).** The number is about 24 px. It is drawn about 34 px.
14. **BIL-2 at 1440.** The gap above the meter grows from about 47 px to 105 px, because the meter sits at the bottom of the column.
15. **INT-1-02 at 1440.** "Accepted 2 minutes ago" breaks onto two lines because its column is about half the drawn width.
16. **ENT-2-17, audit log at 1440.** The space between the back link and the title is about twice that of other detail pages.
17. **KEY-4-01, disable a key.** The two facts are missing: credits in the last 24 hours, and tasks still running.
18. **R3-USE-5-01 at 390.** "New export" is not full width. It is drawn full width.
19. **PRJ-2-09, archive.** The key list is an outline with no fill. It is drawn as a filled panel.
20. **KEY-1-05, the `.env` sample.** When a key ends in four digits, those digits take the number color. Expected: one color for the whole key.
21. **DOC-5 French at 390.** The breadcrumb takes two lines, and the second starts with an arrow. It is drawn on one.

Found in the second pass:

22. **Playground header at 1440.** "Models" is plain text, not a link, and a lighter gray than the links beside it. It is a `span` in `PlaygroundShell.tsx`. Expected: a link to the model list, like the docs header.
23. **KEY list and KEY-6.** Search keys, Any status, the key count and Credits, 24 hours are missing. KEY-6-01 is drawn with them and "Belongs to" together. For one person's keys the site has a "Show every key" row in place of the person filter, and repeats the name on every phone row.
24. **KEY list, Create API key at 1440.** It is 40 px high. It is drawn 32 px, like Invite people on Members. In KEY-6-01 it is also drawn quiet, not blue.
25. **KEY-6-02, review keys.** The line "To replace it without downtime, keep it now and rotate it from its page." is missing.
26. **ENT-2-08, the test failed.** At 768 and 1440 "Copy details for IT" sits under the text. It is drawn to the right of it. At 390 it hugs its text, and it is drawn full width. The copy icon isn't drawn.
27. **ENT-2-11, recovery codes at 1440.** Copy codes and Download codes are 32 px high. They are drawn 40 px, like the buttons at the bottom of the dialog.
28. **DOC-7, page feedback.** After "No", the button keeps the same quiet border as "Yes". It is drawn with a strong white border, so the choice is clear. At 1440 "Add another note" is on its own line, and it is drawn beside the sentence.
29. **DOC-5 Korean at 390.** The date drops under Copy for LLMs. It is drawn beside it.
30. **DOC-1 video guide.** The "Sample result" picture and the "Output links expire" notice are missing. Defect 4 shows here too, and at 768 and 1440.
31. **Meter track, both themes.** The unfilled part is too faint. In light it is about #f2f2f5 on white, and it is drawn #dadade. In dark it is about #262730, and it is drawn #2f313e. At "0 of 5" in light the meter almost disappears. Overview is drawn with the pale track, so it can stay.
32. **Links in demo sentences.** "See what happens then" and "See an example" on Limits, Performance and Billing are blue. Every other text link in the console uses the text color with an underline.
33. **Text areas.** The browser's resize corner shows in docs feedback, Ask about Enterprise and Compare. It isn't drawn.

### Choose one, then change the site or the drawing

These repeat across pages, so one decision settles each.

| What | Site | Drawing |
| --- | --- | --- |
| Switch that is off (ACC-7) | Outlined dark track, gray knob | Filled gray track, white knob |
| Meters (LIM-1, BIL-2) | Button blue, #3a55fb | Chart blue, #5176fb |
| Setting rows (ACC-6, ACC-7, ACC-8, ENT-1) | 4 to 6 px shorter | Taller |
| Status on phone lists (INT-1, INT-2, INT-3) | At the right of the row | On its own line below |
| Phone list rows (KEY list, PRJ-4) | Row menu, no line above the first row | Arrow, with a line above |
| Total and label text (BIL-2, BIL-3, BIL-5, ENT-3) | White | Gray |
| Page action buttons on policy pages at 1440 (POL-2, POL-3) | 28 px | 40 px |
| Contract setting buttons at 390 (ENT-3, ENT-5) | Full width under the text | Beside the text |
| Current page in the sidebar (ENT-1) | Billing | Overview |
| Docs header at 768 | Current tab only | All four tabs |
| Docs sidebar links | White | Gray |
| Docs sidebar width at 1440 | 252 px | 264 px |
| Top space on docs pages | About 16 px more | Less |
| Copy for LLMs, On this page, Yes and No, analytics filters | Filled, quiet border | Outlined |
| Ask AI at 390 | Icon only | Icon in a box |
| Notice text in the docs | Gray | White |
| Retired model notice (DOC-3) | Triangle, link in the text | Circle, "See Aleph 2.0" button |
| On this page on model and recipe pages below 1024 | Above the facts | Below the button |
| Changelog at 768 (DOC-4) | Date in a left column | Date above |
| Release pictures (DOC-4) | One shape in several colors | Several shapes |
| Logo in light | Text color, #31323f | Black, #000 |
| Docs sidebar, current page in light | #f6f6f8, like the console | #edeef0 |
| Chosen reason in page feedback (DOC-7) | Blue tint and border, like the console | Gray with a white border |
| Matched words in search (DOC-6) | Blue | Not marked |
| Ask AI suggestions | Regular | Medium |
| Two buttons on Home at 390 | Share the full width | Fit their text |
| Credits in the header on Security (ENT-2) | Shown | Hidden |

### Site newer or different on purpose, for Paper to follow

- **Account:** the company log in button; Security in the sidebar; invitation facts on one line and Noor as the sample; lines under section headings; the unsubscribe page inside the console; new Approvals wording.
- **Terms (ACC-4):** "How to reject it" and "Read the updated terms" are left out, and the demo links to today's terms. I am guessing this is because no updated document exists.
- **Home:** "View key" and "Replace it" for Render worker, and the model name under Typical time.
- **Keys:** a "Belongs to" row and column. The missing list tools are now defect 23, because KEY-6-01 is drawn with both.
- **Usage:** Export in place of Download CSV, "Other keys" as a group, and two more helper lines.
- **Billing and contracts:** Gifts and rewards, Question a charge, the contract line, Training and Terms rows, and download icons on invoices.
- **Webhooks:** Event before Result, "Not accepted" in place of "Failed", and a "10 of 212" count.
- **Retiring models:** no "Find these requests" or migration guide link. At 1440 "See how to switch" is hidden because that section is already beside it.
- **Policy:** "Challenge this decision" and the Terms change row.
- **Routers:** colored code that scrolls at 390. It is drawn plain and wrapped.
- **Docs:** 91 models in place of 89, more pages in the sidebar, longer guide, concept, recipe and API pages, "All pages" in docs analytics, and no Log in, help or language menus in the header.
- **Playground:** no "Animate a still" or "Localize an ad", and no play, sound or sync controls, because results are stills.
- **Demo only:** the "Choose an example" box, filled samples, the footer, and dates that count from today.

### Flow by flow

Numbers in brackets are the defects above. "Earlier build" means it was compared then and skipped now.

| Flows | Result |
| --- | --- |
| ACC-1 to ACC-4 | Layout matches (2, 6 to 10) |
| ACC-5 to ACC-9 | Match, except the shared rows above (6, 11). ACC-8 as a Developer matches. The ACC-9 request details were compared in an earlier build |
| PRJ-1 to PRJ-4 | Match (19) |
| KEY-1 to KEY-3, KEY-5, KEY-7 | Match (12, 20) |
| KEY-4 | Disable compared (17). "Leaked" and "Unusual use" were added later and match at 0d0483e |
| KEY-6 | List and review dialog compared (23 to 25) |
| USE-1 to USE-5 | Match (18). The USE-3 failed request was compared in an earlier build |
| LIM-1 to LIM-3 | Match |
| BIL-1, BIL-2, BIL-5 | Match (13, 14) |
| BIL-3 | First failure and Pay now match. Second and stopped are wrong (1) |
| BIL-4 | 7 days left and out of credits match |
| POL-1 | A refused prompt matches. The site leaves out "on real people" |
| POL-2, POL-3 | Match |
| INT-1 to INT-3 | Match (15) |
| ENT-1, ENT-3 to ENT-5 | Match (6, 7, 12, 13). For ENT-3-04 the demo stops at 90 percent used, so "over the commitment" was not compared |
| ENT-2 | Every step from connecting Okta to requiring it matches (16, 26, 27) |
| DOC-1 to DOC-6 | Compared (3, 4, 5, 21, 29, 30) |
| DOC-7 | All eight states work and their text matches (28, 33) |
| DOC-8 | Matches, with sample numbers |
| DOC-9 | Empty state matches. The other states were compared in an earlier build |
| PLY-1 to PLY-11 | Start, Compare, History, Gifts, Shared and the first step of Bring in from Runway were seen again, and match. Sharing, gifts, reports, decisions and the ID check were compared in earlier builds (22, 33) |
| Light, 390 and 1440 | 49 states. Notices, badges, charts, dialogs and focus rings match. Only 31, the logo and the docs sidebar differ from the drawings in light alone |

## Translated docs share images, 30 December 2026

728 images: 182 pages in Japanese, Korean, French and Brazilian Portuguese. They are not on the site yet. I measured all of them against the live English images, looked at 10 pages in full in each language, and at every title that takes two lines.

**Result: ready. The line breaks and words below were fixed and checked again the same day.** Every image is 1200 by 630, the logo, title and label line up, no title comes near the right edge, and the art has the same color as the English one.

**Fixed.** A small word was left at the end of the first line:

| Image | Before | Asked for |
| --- | --- | --- |
| `guides-audio-og-fr` | Créer de la parole, de / la musique et des sons | Créer de la parole, / de la musique et des sons |
| `releases-api-key-last-used-og-pt-br` | Veja quando cada chave de / API foi usada pela última vez | Veja quando cada chave / de API foi usada pela última vez |
| `usage-workspace-reporting-og-fr` | Rapports de / l’espace de travail | Rapports / de l’espace de travail |
| `characters-tools-reference-og-pt-br` | Referência de / ferramentas | Referência / de ferramentas |

**Also fixed, same rule.** French `errors-task-failures` (une), `guides-upscale-hdr` (et), `guides-usage-and-performance` (et) and `releases-seedance-2-6` (des). Portuguese `errors-task-failures` (uma) and `guides-upscale-hdr` (e).

**Words, fixed.** The English titles differed from the translations on two pages. The home image said "API documentation", and the translations say "Build with Runway", like the page. The audio image said "Generate audio", and the translations name speech, music and sounds. The home image was also labeled "Concept" in every language.

**Grain and gradients.** The smaller files are good enough. At full size the grain is a little softer and there is no banding. Faint blocks show in the darkest corners only when zoomed in.

**Second check.** I looked at the 16 redone translations, 20 new English images and 20 new English videos. No first line ends on a short word. The English titles are the same as the page titles in ffdb0ea, and the home label is "Docs" in each language. Each video is 1200 by 630, 5 seconds long, and starts and ends on the same picture as its image, so it loops cleanly. I viewed five frames of each video, not every frame.

### Translated share videos, sample of 43, 30 December 2026

Ten pages in Japanese, Korean, French and Portuguese, and three English replacements, from `og-translations/videos-sample/`. Checked from decoded frames, not by watching playback. All are 1200×630, 24 frames a second, 120 frames, 5 seconds, 187 to 274 KB, with no sound track.

- Repeat: passes. No shape or color jumps between the last frame and the first in the three pages with the largest change. The average change is 0.7 to 1.1 gray levels out of 255, after grain is averaged out. In the 900 KB videos it is about 0.5. The largest step inside the same videos is 0.5 to 1.4.
- Grain: passes. At twice full size, the last frame of Act-Two, PixVerse V7 and MiniMax H3 has even, fine grain and smooth color, with no blocks. The most detail lost from start to end is 14%, on Act-Two in Korean. No video gets blockier toward the end.
- Titles: pass. All 40 translated titles have the same words and line breaks as their stills. The three English titles are clean, but there was no still in the folder to compare them with.

One small point: movement is uneven in the softer files. In the pages with drums, branches and rings, and in Act-Two, 40% to 47% of all change falls on one frame in every four, where 25% would be even and the 900 KB videos have about 30%. The first four frames hardly move, and then the picture steps by about one gray level on average, most at the edges. It may show as a faint stutter at the start.

### Share videos, new motion setting, sample of 7, 30 December 2026

Seven Korean pages from `og-translations/motion-sample/`, live beside new, from decoded frames.

- Color: needs a fix before the full set. The live files say they are BT.709. The new files carry no color information, so a player has to guess. Decoded with ffmpeg's defaults, the pinks turn purple and the blues shift, up to 5 levels from the still on average, where the live files are within 2. Adding the BT.709 tags without encoding again brings all seven back within 2, with the encoded picture unchanged.
- Loading: the new files keep their index at the end of the file. The live files have it at the start, which lets a video begin before it has all arrived.
- Movement: passes. The busiest frame in every four carries 28% to 31% of the change, from 39% to 49%. An even spread is 25%.
- Repeat: passes, with no jump in shape. The average change is 0.76 to 1.06 gray levels, about the same as the live files. It is now two to three times the largest ordinary step, because the ordinary steps are smaller.
- Grain: passes. It is softer than the live files, but even, with no blocks at twice full size.

### Share videos, finished set, sample of 10, 30 December 2026

Ten finished files from `og-translations/motion-final/`, checked from decoded frames. All ten pass, with no findings. The other 900 files were not opened here.

- Color and loading: all ten are tagged BT.709 with the index at the start. Nine were compared with their still images and are within 2 levels on average. `characters-og-en` had no still at hand, so its color was only checked by eye.
- Movement: the busiest frame in every four carries 28% to 31% of the change. An even spread is 25%.
- Repeat: the average change is 0.71 to 1.12 gray levels. In `characters-og-en` and `workflows-running-og-ko` the first and last frames were also compared side by side, and the shapes stay in place.
- Text: matches the stills in place and shape in the nine that have one.
- Grain: even, with no blocks at twice full size in the three weakest files. `models-hailuo3-og-pt-br` loses the most fine detail from start to end, about 15% by this measure, and it does not show as a visible change.

### Enterprise and organization screens, 31 December 2026

The new pictures in `console/screens`, against the demo's code at 4219261, built and opened here. The live address is blocked from this environment, and Paper wasn't opened, so the pictures stand in for the boards. All light screens at 768 and 1440 were looked at as small sheets, the account and ENT-5 screens at 768 and 1440 in dark, the changed phone screens, and the 320 screens. 24 main screens were set beside the site in dark at 390, 768 and 1440. Every light picture has the same size as its dark one. No text is cut off and nothing overlaps.

To fix in the drawings:

1. Tablet, every console page: Help and the account circle sit 12 px too low. The circle ends at 1002, and at 990 on the site and in BIL-1.
2. ACC-3-06: "Logged in as" and "Invited" are stacked. The site has each on one line, as README-enterprise says. "Ask for an invitation to this address" is a plain centered button on the site, not an underlined link.
3. ENT-1-06 and 07: the first step is "Terms agreed". The site says "Details agreed".
4. ACC-6-06 says Northlight manages the keys now. ACC-6-03 says Maya Chen does, and so does the site.
5. ENT-5-10: the site's notice leaves out "was due on December 17 and".
6. ENT-2: the line under a section title is 13 px. The site uses 14/22 there. The same goes for "From the last 90 days." in ACC-8.
7. ENT-3 and ENT-5 at 1440: the project bars start at x 774. On the site they start much nearer the names and are longer. The Commitment row sits 8 px closer to the text above it on the site.
8. Phones: the first line under a section title is 4 px lower on the site, and 2 px lower on tablets.
9. ENT-4-01, phone and tablet: "Log in another way" is about 12 px lower on the site.
10. ENT-1-move at 320: the two-line title nearly touches the top of the sheet.

The site moved after these were drawn, so the main console file needed the same decision, which is at the end of this section:

- Before login, the header links end at 1428, in line with the panel. The drawings end at 1416.
- Before login, the text starts near the top on tablet and desktop. The drawings center it.
- Without a credits button, Docs and Playground sit 13 px further left on the site, and their gap is 12 px wider.
- The footer has a three-part theme control and a language button. The drawings have a Device menu.
- A page that didn't load has a 20/28 title and only Try again. The drawings have 16/26, a support code and View status.

To check on the site:

- `console/organization?example=contract` shows the credits button. An organization with a contract has none anywhere else.
- `console/enterprise?example=sign` hides the credits button, but says "Until then you use purchased credits".
- Members: Send again is 115 px wide, about 21 px more than its text needs.

Decided on 31 December, as passed on by the releases thread:

- The drawings follow the site on the header edge, the text height before login, the Docs and Playground spacing, and the footer controls.
- On a page that didn't load, the drawings win. The site should show View status and the support code. This and the two credits points went to the demo thread.
- Send again stays as it is, because buttons keep the width of their busy state.
- The docs are the finished work. The console and playground are early sketches and won't be taken further for now, so what is left in this section is small and doesn't block anything. No new console review round is planned.

## Results

Recorded per flow ID and screen size, in release order. The first-call demo waits on DOC-1, KEY-1 and PLY-1 to PLY-4, so those come first.

| Flow or surface | Files checked | 390 | 768 | 1440 | Open findings |
| --- | --- | --- | --- | --- | --- |
| DOC-1 to DOC-9 | Round 2, 432 files, dark and light, 30 December 2026 | Pass | Pass | Pass | None |
| KEY-1 | Round 4, dark and light, 29 December 2026 | Pass | Pass | Pass | None |
| ACC-1, ACC-2, ACC-9, PRJ-1, Home | Round 5, dark and light, 30 December 2026 | Pass | Pass | Pass | None |
| BIL-1 | Round 4, dark and light, 29 December 2026 | Pass | Pass | Pass | None |
| KEY-4 and key list | 106 files a theme, round 4, dark and light, 29 December 2026 | Pass | Pass | Pass | None |
| USE-1 | Round 5, dark and light, 30 December 2026 | Pass | Pass | Pass | None |
| BIL-4, POL-1, USE-3 | Round 6, dark and light, 30 December 2026 | Pass | Pass | Pass | None that block |
| Playground, all pages | Round 2, 242 files, dark and light, 30 December 2026 | Pass | Pass, one finding | Pass | Playground round 2 findings 1 to 6, all small |

Emails have two sizes, 390 and 640, and their results are under Emails below. Rows are added as other flows and the demo are submitted.

### Padding and changing buttons (V21), 29 December 2026

Andrew found less space above and below than at the sides of the sticky "On this page" bar, extra space above and below code, and no gap beside the green Copied button. This is the check of every surface that has something to measure. The demo was built from commit aec7801 and measured in a browser at 320, 390, 768, 1024 and 1440 px, then measured again at f0e6c97. Findings 3 to 5 are fixed there, and so are the sample person and project.

| Surface | Result |
| --- | --- |
| Demo, sticky bar | Pass. 16 px on all four sides at 390 and 20 px at 768 |
| Demo, code blocks | Pass. Headers are 49 px high with 8 px around their 32 px controls, which have 44 px of touch height. The space around the code matches |
| Demo, Copy to Copied | Pass. The gap is at least 8 px at every size, and the label beside it stays still |
| Demo, dialogs, sheets, notes, fields and menus | Pass |
| Console, KEY-1 and BIL-1 | Pass. Sheets are 16 px, with 32 px at the bottom edge. Dialogs are 20 px. The Copied button keeps 8 px and moves nothing |
| Docs, DOC-1 | Finding 1, since fixed. Code blocks, the note and the result card pass |
| Playground, PLY-1 and PLY-2 | Finding 2. Fields, the phone action bar, the terms box and the file card pass |
| Design system boards | Pass |

| # | Where | Finding | Expected |
| --- | --- | --- | --- |
| 1 | DOC-1 scrolled, 390 and 768 | The sticky bar has about 8 px above and below. Its sides are 16 px at 390 and about 25 px at 768 | 16 px on all sides at 390 and 20 px at 768 |
| 2 | PLY-1 preset open, 768 | "View code" has about 8 px above and below and about 17 px at its right | The same space on each side |
| 3 | Demo code header, 390 and 768 | "Official SDK" moves 13 px left when Copy turns to Copied | The tag beside the language picker, as in the docs drawing, so it does not move |
| 4 | Demo, phone footer and key list | "Start the demo over" starts 13 px right of the text above it. "Disable" ends 13 px short of the values above it | Button text lines up with the text around it |
| 5 | Demo, sample result card | 15 px above the caption, and 7 px below the button | The same space above and below |

Other console, docs and playground flows are checked for this as they are redrawn.

### Console second redraw: KEY-1 and BIL-1, 29 December 2026

All 254 files viewed at contact sheet size, dark and light, with close-ups and measurements on a sample. The three first release findings are fixed: page padding is 16, 20 and 24 px, the project, environment, Pay with, Country and State menus have open states, and Maya Chen is the only person. Phone screens have no status bar. The member states are now files starting `R3-` and pass too.

Phones have no environment filter in the header on purpose. It is the first filter above the key list instead, and is hidden when there are no keys.

#### Third export

Compared every file with the second redraw and viewed the changed areas and new screens in a sample at each size, plus the four 320 images. The shorter navigation, the notices, the code boxes, the German address and tax screens and the 320 screens pass, apart from these:

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V12 | `KEY-1-22-no-answer-390`: the title leaves "created" alone on its second line | A shorter title, or two even lines |
| 2 | V10 | `BIL-1-20-add-card-germany-390`: a scroll bar shows, but every field fits with space left below | No scroll bar |
| 3 | V5 | The header's menu button has three lines, and KEY-1-10 opens a side drawer. The shared menu arrived after these were drawn | The shared two-bar button, and `SiteMenu` full screen below the header |

#### Fourth export, key list and key pages

Every KEY-1 and BIL-1 image that has an earlier version was compared with it. The only changes are the menu button, Policy leaving the navigation, and the two fixes, so all three findings above are fixed. The key list and key pages were viewed at every size in dark, and in light at 390, 768 and a sample at 1440.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V21 | `KEY-4-03-leaked-390` and the scrolled version: "See where" has 30 px below it to the end of the red band, and the sides are 16 px | About 16 px below the words. The tap area can reach into the padding |
| 2 | V12 | `KEY-4-detail` at 390: "today." is alone on a line under "Is this traffic yours?" in 05, and "usual." under "Requests by hour" in 05, 07 and 08 | Balance these lines like the dialog titles, or shorten the text |

Does not block: the arrow before "API keys" on a key page starts at 21.5 px, and the title starts at 18 px. The arrow at the end of each phone row stops 5.5 px short of the buttons' right edge. Both come from space inside the icon.

#### Round 4, with usage

Both key list findings, the two arrows and the missing phone search are fixed. In KEY-1 and BIL-1 the only changes are balanced lines, the new marks in the site menu, and the "Independent concept" line, which Andrew asked to remove. Usage was viewed at every size in dark, and at 390 and in a sample at 768 and 1440 in light. Its totals, shares and prices add up.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V4 | Every usage chart: the numbers beside the chart drift up from their lines. The top one is 1 px above its line, the middle one 4 px, and "0" is 8 px above | Each number centered on its line |
| 2 | V4 | "Dec 14" sits at the middle of the chart, between the bars for December 14 and 15. It is about 16 px off at 1440 | Centered under the December 14 bar |
| 3 | V6 | USE-1-14 custom dates: dark corners show between the blue first and last days and the gray range | The gray runs behind both blue days |

#### Round 5, 30 December 2026

Every dark picture was viewed at 390, 768 and 1440, and every light picture at 390 and 320. Light at 768 and 1440 was sampled.

- **Usage**: the three findings are fixed. The chart numbers sit within 1 px of their lines at all three sizes, Dec 14 is under its bar, and the calendar range has no dark notches.
- **Create a key, key pages and Add credits**: unchanged from round 4, except for a darker current row label in the light menu. Their pass stands.
- **Low credits (BIL-4)**: the banner gave a 7-day average of 2,180 credits a day above a chart that averages about 1,800. The chart shows one project and the balance pays for all of them, so the banner now says so. Round 6 confirmed it.

#### Round 6, 30 December 2026

Low credits, refused requests (POL-1) and the Requests page (USE-3) pass at 390, 768 and 1440. The new project, support and Home pictures pass too. A comparison with round 5 showed no other changes beyond small text edits. One wording fix does not block: "1 m 12 s" should read "1 min 12 s", as in the playground.

### Demo against the drawings, 30 December 2026

Commit d6cc8b0, sign up to credits at 390, 768, 1024 and 1440. The start of each page was also checked at 320 to 1920 and in five languages. Nothing spills off the page, and the label beside Copy no longer moves. Seven findings, sent to the Next.js move, which holds these files:

1. The key list's name column shrinks to 77 px from 1024 to about 1060, so names break mid-word.
2. Outlined buttons have a brighter border than the drawings.
3. Terms links are blue, and the drawings use the text color with an underline.
4. Sign up pages at 390 start 40 below the shell instead of about 24.
5. The phone footer takes two rows instead of one.
6. The empty Billing page has almost twice the gap that API keys has.
7. Three playground sidebar labels stay in English in the other languages.

Findings 1 to 6 are fixed at commit d46ebf9, checked at 390, 768, 1024 and 1440 in dark. Finding 7 is with the playground build.

The new Home, Usage and Requests pages were compared with ACC-Home-03, USE-1-01 and USE-3-01 at the same commit, in dark. The layout, charts and tables match. Seven points were sent to the Next.js move: filter borders, sidebar text color, the environment picker's height, 32 px button text size, the gap between Home's two buttons, "Tick" and "cancelled", and key endings.

**Commit 19e5685 (PR 39).** The later seven points on Home, Usage and Requests are fixed, viewed in dark and light at 390, 768 and 1440. The new key, request and Help pages have four open points:

1. "Create a replacement key", "More actions" and "Copy ID" are 32 px high at 390 and 768. They are drawn 40 px.
2. "More actions" is level with the back link. It is drawn level with the title.
3. "See usage" on the key page sits beside the heading at 390, where it is drawn full width below the bars. At 1440 it is about 10 px low.
4. "Contact support" on a refused request is blue and in the paragraph. It is drawn in the text color, on its own line.

**Commit 9fe4dec.** All four points are fixed, measured in dark at 390, 768 and 1440. The notice about other refused requests is built, and shows only when another request from the same key was refused in the last day. It was not seen here. In Help, Status is left out because there is no confirmed status page. The missing Billing questions link is with the thread that builds the page.

**Rebuilt playground at 9fe4dec (PR 29).** Compared with the drawings at 390, 768 and 1440. The first view of each page was viewed in both themes. Running, sharing, History, Shared and Bring in from Runway were viewed in dark. Nothing scrolls sideways. Eight differences are open:

1. Sidebar links that aren't selected are nearly white. They are drawn gray, as in the demo's console.
2. At 1440, Start, History and Bring in from Runway titles are 24 px, drawn about 32. The share title is 24, drawn about 28. The gift title is 28 at 768, drawn about 36, and is much larger and on two lines at 1440.
3. At 768, the Start title wraps with its buttons on the right. It is drawn on one line with the buttons below.
4. At 390, the gift page's buttons are in the page. They are drawn in a fixed footer.
5. Compare shows sample pictures before a run. It is drawn with empty boxes that say "Ready to run", and "Room for one more" has a dashed border.
6. Compare without enough credits has no "Run 2 without Seedance 2.6" button.
7. On the share page, "Copy link" is 13 px and "Report" is 14 px.
8. After a run at 1440, the check is gray and Download has a border. The check is drawn green, and Download without one.

Importing past the file list, reporting a page and claiming a gift were not checked.

**Commit 88280a1 (PR 47).** The differences above are fixed, viewed in dark and light at 390, 768 and 1440. The check in point 8 was already green, which was a mistake in this review. Two things are on purpose: "Add a model" keeps its plus icon, and the gift's fixed footer scrolls with the page in windows under 480 px high.

The new Compare states pass: ready, adding Aleph 2.0, choosing a video, running, finished, keeping a result and too few credits. A failed result, the project cap message and an offline run were not seen. Three small points are open:

1. At 390, if Input is scrolled when a run starts, Results opens scrolled too, with the count off screen.
2. At 390, the footer has only the cancel button. It is drawn with "1 of 3 finished" beside it.
3. The gift's sender is still Sam Rivera. It is Nina Rivera in the drawings and the link images.

**Commit 4534ff5 (PR 56).** Those three points are fixed. The Share menu, share and gift dialogs, Gifts, Shared, the shared comparison and the dialogs that change a link pass in dark at 390, 768 and 1440, and most in light at 390 and 1440. The shared comparison has no play or sound controls on purpose, because results are stills. Not seen: a claimed or returned gift, a failed save, Turn all off, and a comparison with a model that didn't finish. Three small points were found:

1. The row menus in Gifts and Shared have no icons, and the drawings do.
2. The gift box in each Gifts row is 96 × 54 px. It is drawn as a 54 px square.
3. At 768, the shared comparison centers its pictures above the title. They are drawn at the top.

**Commit dc1b9ed (PR 64).** Those three points are fixed. The share dialog's creating, failed, ready, copy failed and one-result states pass, and so do claimed and returned gifts, Turn all off, and a comparison with a model that didn't finish. The share dialogs and row menus were viewed at 390, 768 and 1440 in both themes. Claimed gifts, Turn all off and the unfinished model were viewed in dark at 390 and 1440. Two points were found:

1. On phones, the line under the choices in the share dialog scrolls with the form. With three models at 390 × 844, the footer cuts the reason or the error in half. At 320 × 568, the error after a failed try is out of view. The drawings keep that line in the fixed footer, above the buttons.
2. In the Gifts, Shared and History row menus, the text of the Copy items starts 2 px left of the others, because the gap after the icon is 6 px and not 8 px.

**Commit f279af1 (PR 68).** Both points are fixed. The gift screens match `states-gifts.jpg` in the states the demo has. The ID check and the report screens follow their drawings, in dark and light at 390, 768 and 1440, and the share and report dialogs at 320. No sideways overflow at 390 or wider. Not counted as findings: "Continue the example", the face data policy and gift terms without links, the reason line above Continue, and the extra demo texts. Five small points were found:

1. **ID check, State and Country lists.** 51 states open in the plain menu. It covers the dialog, and the header at 390, and has no search. Expected: the demo's own list with search, which is a sheet on phones.
2. **Copyright report at 768 and 1440.** The form scrolls, but nothing marks its edges, so content is cut hard. At 1440 × 900 "Type your full name to sign" shows with its field hidden, and the second box is cut in half. Expected: a line or fade where content continues.
3. **Reports on phones.** "Ask us to remove it", "The page is hidden" and the copyright report show two lines, 16 px apart, under the header. Expected: one.
4. **Report buttons.** While a report is being sent, Back and Send are both off. The drawing keeps a Close button on. "The page is hidden" has no "Finish later" button, and the drawing does.
5. **Sample person.** The reporter is Sam Ortiz, who is a member of Northlight in the console. The drawing uses Ana Torres.

**Commit a99c812 (PR 68).** All five points are fixed, checked at 390, 768 and 1440, and at 320 for the report dialogs. State and Country have a search field, a "No states match" line, and a sheet on phones. Long forms fade at the top and bottom. One new small point: at 320, a report that failed to send has three buttons in a row, and "Try again" breaks onto two lines. Expected: one line, for example with "Try again" on a row of its own.

**Commit e46a991 (PR 77).** "Try again" now stays on one line at 320. The ten decision pages, the appeal and counter-notice forms and the two Shared groups were viewed at 390 in dark, 1440 in light or dark, and partly at 320 and 768. The words, case numbers, buttons and link states match `states-reports-and-appeals.jpg` and `states-shared-links.jpg`, and the list matches `shared-links-*`. No sideways overflow. On purpose: decisions are pages and not cards, forms hold fixed samples, the signature is filled in, and dates count back from the day the example was loaded. Three small points were found:

1. **Example picker, 390 and 320.** "Your counter-notice: page stays removed" takes two lines, and the text almost touches the top and bottom of the field. Expected: the normal space above and below, or a shorter name.
2. **"Someone claimed copyright" at 320.** "Send counter-notice" breaks after the hyphen into two lines. In the form it stays on one. Expected: one line, for example with the buttons on two rows.
3. **Page address.** "Aquarium delivery" is `/share/a5k9d` in the examples, and `/share/q4n8t` in the Shared list and the drawing. Expected: one address.

**Commit bdc51a3 (PR 77).** All three are fixed, checked at 320, 390, 768 and 1440. One-line select fields on the playground, usage and limits pages keep their 40 and 44 px heights. Nothing is open for these pages.

Ask AI passes at commit d46006c (PR 23). It was first checked at 390 to 1920 in both themes. Two findings are fixed: long code lines now fade at the edge, and links in answers match the page. The no answer, error, stopped, long conversation and wide panel states pass too.

### Blog post, 30 December 2026

All 42 captures of the web page were viewed, top to bottom, at 390, 768 and 1440 in both themes. The page passes at commit b730140 (PR 22). Long code lines were cut at 390 with no fade, and that is fixed. The Paper boards still need the same changes. The post has no rounded shell on purpose, because it follows Runway's own post layout.

### Japanese and Korean card titles, 30 December 2026

English titles on the Japanese and Korean images of Characters, Model Routers, Recipes and Workflows now sit exactly where they do on the English ones, in the stills and the videos.

### Site menu in the design system, 29 December 2026

Six images at 390 and 768. The shell, component and phone menu images with corrected padding pass, and so does the site menu. One finding is fixed: at 390 the row text and headings started at 20 px, and now start at 16 px like the logo and buttons.

### Console first release, 29 December 2026

Checked all 322 files in `console/screens/dark` at contact sheet size, 12 light files closely, and the shell position in all 644. The files are rendered from the Paper component code, so Paper itself still needs a check.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V19 | Side padding inside the shell is 24 px at 768. Top padding is about 32 px at 768 and 1440. The spacing rule arrived after these were drawn | 20 px at the sides at 768. 36 and 48 px at the top |
| 2 | V20 | The project switcher is the only menu drawn open. The environment, status, creator, date range, key, model and tag filters, the row menu, Pay with, Country, State and the support topic have no open state | An open state for each, from the shared set. Country and State are bottom sheets on phones |
| 3 | V11 | The first two releases are for a single owner, but these screens show other people. Alex Kim is the signed-in person in KEY-1, BIL-1, Home 01 and 02, and USE-1 04 and 05, and is the name on the card in BIL-1. Mei Tanaka and Jonas Weber are in the Created by column of every filled key list, KEY-4 included. Member states are drawn in KEY-1 10, KEY list 04, BIL-1 08 and 09, BIL-4 04, KEY-4 05 and PRJ-1 04. Found in the render code, with six screens checked by eye at 1440 | Maya Chen as the only person. The member states move to the third release |

What passes, measured: the header is 72 px and the gap 12 px on every page at 768 and 1440, with 16 px corners. Phones have a 56 px header under the status bar, rounded top corners, and rounded bottom corners at the end of the page. Fields are 44 px with 16 px text at 768. The three differences from the shared shell are accepted: the project in the header, the 64 px icon rail at 768, and the concept label inside the surface.

Notes that do not block:

- Console phone screens include a status bar. Docs, playground and design system screens do not. Settled: phone screens show the web page only, with no status bar and no browser bar, so the console changes.
- The project is Storyboard app here and Storefront in the emails. Settled: it is Storyboard app everywhere, and the emails are changing.
- Sam Ortiz, Mei Tanaka and Alex Kim appear beside the three agreed people. Settled: they are fine from the third release on, and must not appear on screens in the first two. See finding 3.
- In light, `chart-2` and `chart-3` are both very dark and hard to tell apart where they touch. This belongs to the design system. Fixed there: light `chart-2`, `chart-4` and `chart-5` changed.

### Menus and spacing in the design system, 29 December 2026

The six menu boards pass: 36 px rows, 44 px on touch, checks beside the picked option, and a sheet for the combobox at 390. Two words differed from the other surfaces and are fixed: "Disable key" and "Billing admin".

Re-checked at 22:46 in both themes, with the new date field and calendar on the 1440 boards and the four component images:

- The light chart colors pass. Each one differs from the next by at least 1.86 to 1, and has at least 3.86 to 1 on the page backgrounds. In dark, neighbors 1 to 2 and 2 to 3 differ by 1.41 and 1.47, but their hues are far apart. Charts still need a legend or labels.
- The calendar passes: the weekdays are right for December 2026 and January 2027, past days are struck through, and today, focus and the picked day look different from each other.
- The refreshed shell images at 390 and 768 pass V18 again.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V20 | In the Theme menu the picked option has a check but regular weight. Every other picked option is medium | Medium weight |
| 2 | Coverage | The component boards are 4098 px high and the two images cover the top and bottom 2000 px, so 98 px in the middle, through the narrow notice, is in neither image | An image of the narrow notice in both themes |

Both were fixed and pass in both themes at 22:48. The date examples also have captions now, and the 1440 menu images are a true 1440 px wide. Nothing is open on the menu and component boards.

### Rounded shell (V18), 29 December 2026

| Surface | At rest | Scrolled |
| --- | --- | --- |
| Docs | Pass on DOC-1, all sizes and both themes. Other page types not supplied | Pass on DOC-1, scrolled and at the end, all sizes and both themes. This is the screen Andrew flagged as DOC-2, since renamed. Other page types not supplied |
| Playground | **Fail** at 390, which is square. Rounded at 768 and 1440 on PLY-1 | Not supplied |
| Console | Pass on every screen, 322 files in each theme | Pass on Keys, Home and Usage, at all sizes and in both themes. Support and sign up at 390 not supplied |
| Design system shell | Pass at 390 (workspace layout, dark) | Pass, scrolled and at the end, all sizes and both themes |

The rule is settled in `design-system.md` under "Rounded shell". The console uses the shared shell with its own side navigation, log in and sign up use it without side navigation, and only emails and share images are exempt. The first console exports were made before the rule, and the redrawn ones follow it.

The docs shell, measured: 16 px corners and a 1 px border. At 1440 and 768 it starts at 72 with a 12 px gap on the right and bottom. At 390 it starts at 56, runs to both screen edges and is rounded at the top, and its bottom corners show at the end of the page.

### Docs site, second review, 30 December 2026

426 files, exported at 02:30 to 02:33, plus the cover and the 11 page overviews. All page types, menus, states, languages, analytics pages and Ask AI screens were viewed, most in one theme at reading size. The other theme was viewed smaller or checked by size only. Every dark and light pair has the same size.

The three findings from 29 December are fixed. Six small points were found. **All six are fixed**, re-checked the same day in the new exports. English dates put the month first on every changed page viewed, and translated screens are unchanged.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V13 | DOC-1 Concept, scrolled and end, 768 and 1440: the side navigation selects "Using the API" under Get started. The same page at rest selects "Task lifecycle" under Run in production | "Task lifecycle" in all of them |
| 2 | V13 | DOC-1 Quickstart, scrolled and end, and the open "On this page" menu at 390 and 768: the list has no "Request details". The page at rest lists it, and the heading is on the page | The same eight entries everywhere |
| 3 | V12 | "Seedance 2.6 makes 30-second video in 4K" breaks after "30-" on the Releases cards at 390, 768 and 1440, and in the previous link of the release post at 390 | "30-second" stays on one line |
| 4 | V13 | DOC-7, Sending: the button stays blue, and Yes, No, the reasons and the note look usable. In the console a busy button is gray with "…" and the fields are off | The console pattern |
| 5 | V12 | `DOC-9-ask-ai-french-768-light`: the field text is cut to "Une question sur le guide de démar…". It fits at 390 and 1440 | A shorter text, or one that fits |
| 6 | V13 | English dates put the day first in the docs ("21 December 2026") and the month first in the emails and playground documents ("December 21") | One order on every surface. Month first matches the American spelling used elsewhere |

Passes: the rounded shell while scrolling, the fades on the side navigation, the one-row footer from 768 up, the signed-in menus, the expired email link, the video result states and the analytics totals. The page overviews match the artboard list, with one row for each group and no overlaps.

**Later exports, 432 files.** Six new screens for an API key pasted into Ask AI, the two new buttons on the "no answer" screens, and the new Agents line color in light analytics all pass. Every other file is unchanged from the reviewed set, apart from the fixes above.

The exports from 03:02 were compared with that set: 225 files changed, for the dates and the code language menus, and none changed size. The menus list all eleven languages and sit below their button at 768 and 1440, and in the sheet at 390. Nothing is open.

Notes that do not block:

- The cover still says "Independent concept by Andrew Ulloa". Andrew asked to remove that line from the screens. Whether covers keep it is a question for all Paper files, not this one alone.
- The Paper file itself was not opened, only its exports.

### Docs site, 29 December 2026

All 325 files. Every dark page type was viewed in full at 390, 768 and 1440, and so were the open menus and most states. All 160 light files were viewed at contact sheet size.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V21 | Code header from 816 up: "Runway CLI" moves 11 px left when Copy turns to Copied, and further for "Couldn't copy". The demo does the same by 13 px at 1024 and 1440 | The label stays still, for example with room reserved for the longest state, or the label beside the tabs |
| 2 | V8 | `DOC-4-releases-email-error-390`: the error sits under the Subscribe button | Directly under the email field, 8 px below, with the button after it |
| 3 | V12 | `DOC-5-quickstart-french-390`: "0,60 $" breaks before the dollar sign, which is alone on a line | A non-breaking space before the sign |

What passes, measured: the sticky bar has 16 px on all four sides at 390 and 20 px at 768, on every page type checked. The bar is 44 px high. The rounded shell shows on every page and stays in place while scrolling. The site menu, search, language, code language, copy and "On this page" menus all use the shared set.

Notes that do not block:

- Docs home at 1440 and Releases at 390 end on a half pixel, because the 16:9 card pictures sit in a flexible column. Accepted, because the browser does the same.
- Docs home and the model list have a line under "Was this page helpful?" with nothing below it. The line can go.
- Gen-4 Aleph retires on 30 July 2026 in the docs and on 31 March 2027 in emails INT-2a to INT-2c. Runway's own changelog says it is already gone, so the emails now use "Example Model 1" and "Example Model 2".

### DOC-1 re-check, 29 December 2026

Checked from the 18 files exported at 22:17. Findings 1 to 3 and 5 to 9 below are fixed at every size, and finding 4 is fixed at 390 and 1440. Two remain, both at 768, and the third was found when the shared shell arrived:

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V4 | The full page is 3872.5 px high and its lines are blurred across half pixels. The likely cause is the sample image, which is 440 px wide, so 16:9 makes it 247.5 px high | Whole pixel heights, for example 440 by 248 |
| 2 | V5 | Open the playground, in the first notice, is 32 px high. It is 40 px at 390 | 40 px below 1024 |
| 3 | V13 | The scrolled "On this page" bar differs from the shared one, at 390 and 768. Docs: `#303136` border in dark, `#dddddf` border and `#f6f6f8` fill in light. Design system: about `#95969b` in dark, about `#86858b` and white in light | One version. The design system border is easier to see |

### DOC-1 Quickstart, 29 December 2026

Checked from `docs/screens/DOC-1-quickstart-default-*.png`, in the default state only. The page is one component, so each finding applies to every size unless a size is named.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V6 | The 40 px controls have an 8 px radius: Get an API key, Copy for LLMs, Yes, No and Search. The selected side navigation row also has 8 px, and so does On this page | Buttons 12 px. Search field and navigation row 10 px |
| 2 | V5 | On this page is 46 px high at 390 (y 348 to 394) and 768 (y 357 to 403) | 40 px, or 44 px with the border included |
| 3 | V1 | The selected code tab in dark is `#2f303a` | `tab-selected`, `#31323f` |
| 4 | V4 | A table row that contains inline code is 0.5 px taller than the others (47.5 against 47 px), so everything below sits on half pixels. The 390 and 768 artboards end at 3928.5 and 3817.5 px | Whole pixel rows |
| 5 | V13 | The header sets "Dev" in gray type beside the wordmark. The Open Graph images use the Runway Dev lockup | One lockup everywhere |
| 6 | V8 | The page title is "Make your first video". The card and Open Graph image for this page say "Generate your first video" | One title |
| 7 | V10 | The Go live card uses `console-card.jpg`, which has the cut-off step at its right edge | The corrected `console-card.jpg`, which now passes |
| 8 | V6 | The callout has a 12 px radius. Added after the design system settled the value | 10 px radius, 12 px padding |
| 9 | V13 | The footer says "Not made or endorsed by Runway." Added in a later look | "Independent concept by Andrew Ulloa. Not affiliated with Runway.", as on the console |

What passes, measured: header 72 and 56 px, side navigation 240 px with 36 px rows, 720 px text column, card radius 16 px, code radius 12 px, and type sizes and line heights. Large flat colors match the tokens within 1 per channel. Light and dark have the same layout, and nothing is clipped. The example cost (60 credits, $0.60), ratio, language versions and link expiry match Runway's docs.

Notes that do not block:

- "Next: Create your account" follows a quickstart that already needs an account.
- Choose a model appears in both Next steps and Related.
- Install the SDK shows only pip, although Node is offered.
- Get an API key is only in the menu at 390 and 768.
- Three card descriptions at 1440 end in a one-word line: "inputs.", "have." and "storage."

### Console: ACC-1, ACC-2, KEY-1 and BIL-1, 29 December 2026

Checked from all 38 images in `console/screens/`. Every supplied state was viewed at 390. At 768 and 1440 only the defaults were supplied, plus Waiting for an admin at 1440, so the other states are not reviewed at those sizes. No light images were supplied, so light is not reviewed either. The 768 and 1440 files are JPEGs scaled to about 1.95 and 1.39 times, so positions there are good to about 1 px.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V6 | All 40 px buttons sampled have an 8 px radius, and so do the 40 px fields | Buttons 12 px, fields 10 px |
| 2 | V5, V6 | The selected side navigation row has about 8 px radius at 768 and 1440. At 1440, rows are 216 px wide | 10 px radius, and rows fill the 240 px column |
| 3 | V6, V3 | Inline alerts have an 8 px radius and about 16 px padding | 10 px radius, 12 px padding |
| 4 | V5 | The Waiting for an admin dialog at 1440 is 480 px wide with about 20 px radius | 640 px wide, 20 px radius, 20 px padding |
| 5 | V4 | At 1440 the project name starts at x 266 and the page title at x 274. At 768 both start at x 74 | One left edge |
| 6 | V13 | The header shows only "runway", while the docs header and Open Graph images say Runway Dev | One lockup everywhere |
| 7 | V1 | The disabled button uses `#191a1f` with light gray text and the same bright border as Cancel | `action-disabled` `#1f212a`, `text-tertiary` `#a3a4ad` and a `border-strong` edge |
| 8 | V8 | Code boxes have an 8 px radius. The quickstart uses 12 px | 12 px |
| 9 | V7 | Model Routers in the side navigation uses a route icon. Added after the Icons page set one icon per meaning | `waypoints` |

What passes, measured on the samples: buttons and fields 40 px high, the environment picker 32 px with 8 px radius, navigation rows 36 px, the collapsed rail 48 px, the modal 640 px with about 20 px radius, the wordmark 24 px high, and type sizes and line heights. Sampled flat colors match the tokens within 1 per channel, apart from finding 7. Nothing is clipped, and the amounts and tax add up.

Notes that do not block:

- The close icon ends about 10 px left of the content edge, and the phone menu icon starts about 4 px right of it.

The 44 px touch sizes were added after this review, so the 40 px fields at 390 and 768 need checking against them next time.

The design system thread settled the shared values the same day. The table above and the component sizes use its answers.

### Console re-check, 29 December 2026

Checked all 49 redrawn images in `console/screens/`, dark only. Light was not supplied, so it is not reviewed. All are JPEGs, 48 of them at 1x, so positions are good to about 1 px. The nine earlier findings are fixed: 12 px buttons, 10 px fields and navigation rows, 240 px rows, 10 px alerts, one left edge, the Runway Dev lockup, the disabled button, 12 px code panels and the Model Routers icon.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V5 | Fields at 768 are 40 px high with 14 px text, in `ACC-1-sign-up-default-768` and `KEY-1-create-key-date-has-passed-768` | 44 px with 16 px text below 1024 px, as at 390 |
| 2 | V8 | The page frame is the reverse of the docs and playground: black content on a `#0f0f14` frame, with `#0f0f14` content on black there. At 768 and 1440 the gutter is 8 px and the header 60 px. Phones also have black content | One frame: `#0f0f14` content on black, 12 px gutter, 72 px header. Or a console frame written into the design system on purpose |

What passes, measured: fields at 390 are 44 px, buttons 40 px, forms 640 px and yes or no dialogs 360 px wide, navigation rows 36 px at 1440 and 44 px in the 768 menu, and the lockup 30 px high. The tax, totals, tier cap and calendars add up. Muse Image at 1 credit and Gen-4.5 at 12 credits a second match Runway's pricing page.

The 360 px size is accepted for short messages without a form, such as Waiting for an admin. The first review asked for 640 px there, which was too strict.

Notes that do not block:

- The close icon still ends about 3 px inside the content edge at 1440.
- "Privacy Policy" breaks across two lines on Sign up, and its underline runs past the word.
- The sample organization is Northlight Studio with Priya Shah here. The emails use Northlight with Maya Chen, where Priya Nair is the account manager. The playground uses Northbound Studio.

### Playground: PLY-1 to PLY-4, 29 December 2026

Checked from all 26 images in `playground/screens/`. They are exactly 2x. Light was not supplied. Also missing: the start page and first result at 768, a running task at 390 and 768, and creating a key at 390 and 768. The states boards are drawn only at 1440.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V13 | Every header sets "Dev" in gray type beside a 24 px wordmark, 142 px wide in total | The Runway Dev lockup, 30 px high |
| 2 | V5 | At 1440, Sign up is 400 px wide and Create an API key is 480 px. Sign up is also 400 px at 768 | 640 px, like Before your first run |
| 3 | V6 | The code panel in `PLY-4-code-open-390` has a 16 px radius | 12 px |
| 4 | V1 | The selected code tab at 390 is `#262630`, and the selected half of Original / Result is `#2d3039` at every size | `tab-selected`, `#31323f` |
| 5 | V8 | Code tabs have an underline at 1440 and in the 768 drawer, and a filled pill at 390. The languages also differ from the docs | The shared code panel tabs, in the same order |
| 6 | V7 | Close is a 16 px white icon in dialogs, but a 20 px gray one in Sign up at 390 and the code drawer. The 768 icon strip looks about 18 px | 16 px and one color |
| 7 | V8 | At 1440 the side navigation marks the starting point or the run. At 768 it always marks Create | The same current item at both sizes |
| 8 | V8 | At 1440 the first result reads "Finished in 9 s, 5 credits used" without an icon. The video result has the icon but not the credits. At 390 both have both | One pattern |
| 9 | V8 | The agreement checkbox sits in a filled box in the terms, and in an outlined box for the face scan | One style |
| 10 | V11 | Failed, not charged says the 84 credits "are back in your balance". These were trial credits, and the header balance is 0 | Say the trial credits are back |
| 11 | V11 | The sample says "Yours will look different", then the first result is the same picture | A different picture |
| 12 | V8 | Fields at 390 and 768 are 40 px high with 14 px text | 44 px with 16 px text below 1024 px |

What passes, measured: header 72 and 56 px, side navigation 240 px with 36 px rows and 10 px radius, page surface radius 16 px, gutter 12 px, buttons 40 px with 12 px radius and 32 px with 8 px, fields 10 px, cards 16 px with 6 px padding and 12 px media, the terms dialog 640 px, and the drawer 400 px with an 8 px inset. Sampled flat colors match the tokens, apart from finding 4. Nothing is clipped. Prices match Runway's pricing page: 5 credits for a 720p Gen-4 Image, 28 a second for Aleph 2.0, 12 for Gen-4.5, 5 for Gen-4 Turbo and 21 for an ad localization. The trial credit sums add up.

Notes that do not block:

- At 768 the open example leaves most of the right pane empty. The code could sit there instead of behind View code.
- "Agree to the terms to get 100 trial credits." leaves one word on its last line at 768.
- The code shortens the prompt with an ellipsis, although every value on screen should match the real request. Wrapping it would fix this.
- Underlines run past the word where a link breaks across lines, after "Terms of" and "Usage".
- Dialog states are drawn 437 px wide, so wrapping will change at the real width.

### New playground, 30 December 2026

171 pictures viewed. Start, run complete, shared, gift and compare came at rest, scrolled and at the end in every size and theme. Other screens came in one to three sizes, so most have no 768 picture yet. Layout, padding, the rounded shell and the menus pass. Five findings:

1. **Sign up email check.** The playground sends a link that works for 15 minutes. The console and email ACC-1a send an 8-digit code that works for 10 minutes.
2. **Language tabs.** The row scrolls at 768 and 390 with no fade, so "More" is cut to "M" or not hinted at.
3. **Suspension date.** The playground says December 28, and the console says December 29.
4. **Support reference.** S-55310 does not match the plain case numbers used elsewhere, such as 20418.
5. **Withheld results.** The playground says a refused video still uses its credits. The console and Runway's docs say they are returned.

Asked, not blocking: the top bar says "0 credits" while the panel says "95 trial credits left".

**Round 2, 242 pictures, 30 December 2026.** Every size, theme and state board was viewed. Findings 1, 3, 4 and 5 are fixed, and so is finding 2 except on Compare. The top bar now shows trial credits. Six small points were sent to the design thread:

1. Language tabs have no fade at 768 on Compare (at rest, scrolled and end) and behind the open navigation.
2. The signed-out History text has two wordings, "open the starting points" and "try the starting points".
3. The import filters differ by size. 768 has no Workflows and 390 has no Shared with me.
4. The sidebar's Truck campaign group is in a different order on History and Shared.
5. The language menu at 1440 has a focus ring on its first option, and the account and share menus don't.
6. "Cancelled" should be "canceled" in sentences.

**Round 3, 30 December 2026.** All six points are fixed. The new Compare and Shared pictures and the changed state boards were viewed too, and pass. Four small points are open:

1. On `compare-short`, the second button has two wordings, "Run the other 2" at 768 and "Run 2 without Seedance 2.6" at 390 and 1440.
2. The Compare player says "Play all in sync" at 1440 and "Play in sync" at 390 and 768.
3. Shared links show Sam Ortiz as someone who left Northlight. In the console, Sam is a current Viewer.
4. On the state boards, text in the newer cards starts 21 px from the edge, and 20 px in the older ones.

**Round 4, 30 December 2026.** These four points are fixed. The new shared comparison, Gifts and account menu pictures pass. `preview-share-comparison` now matches the finished link image. The French and Japanese Compare pictures and the Disconnect button pass too. The darker unplayed video track was measured on the 46 dark pictures where one was found, and all use the new gray. Nothing is open on the playground drawings.

The ten new link images in `playground/og/`, for a gift and a shared comparison in five languages, pass. The translations were not reviewed.

### Card and Open Graph samples, 29 December 2026

Checked against `cards/imagery.md`. These results cover the samples only. Andrew has since approved the direction, and the full set will be checked separately when it lands, against the 64 px margin on all sides that the art thread is moving to.

| Files | Result | Measured |
| --- | --- | --- |
| 16 `*-og-*.jpg` page samples, and 5 `long-title-og-*.jpg` | Pass | All 1200 × 630 px. Lockup starts at x 64, y 56 in every file. Text stays inside the 64 px side margins and 940 px title width. Lowest sampled contrast is 6.9:1 |
| 10 of 11 `*-card.jpg` | Pass | All 1280 × 720 px, with no visible defects |
| `console-card.jpg` | Pass after a fix | The first version had a sliver of a ninth step about 11 px wide at the right edge. In the corrected file the last step is about 93 px wide |
| Card titles and captions, `quickstart-loop.mp4` | Not reviewed | Card text will be checked on the docs pages |

Notes that do not block:

- **Color families are close.** Mean hue is 241° and 245° for Generate and 248° for Playground, and 28° for Get started and 14° for Releases. Gift and release also share a form, so those two images are nearly the same picture.
- **Two Runway marks** appear on `share-sample-og-en.jpg`: the lockup and the watermark in the creation. The specification keeps the watermark on purpose.
- **Page type is unreadable at 240 px wide.** The title still reads, and the type is also in the alternative text.

### Emails with example values, and new emails, 29 December 2026

Measured all 131 English files and their translations, opted-in versions included: 1,572 renders at 390 and 640 in five languages. Viewed the 33 changed or new emails in English at both sizes, and seven of them in Japanese and Korean at 390.

| Emails | 390 | 640 | Open findings |
| --- | --- | --- | --- |
| PLY-7c | Pass | Pass | None. The title broke inside "counter-notice", and is now fixed |
| The other changed and new emails | Pass | Pass | None |

Facts only Runway can supply now show an example in braces, starting "Example:". That is accepted for a concept, and every one is listed in `emails.md`. No sideways scroll, clipped text, half pixels or three-line titles, and every type pair, color and button matches the earlier pass. "Storefront" is gone.

**After the fixes:** measured all 132 files in five languages again, 1,584 renders, with nothing cut off and no sideways scroll. The new DOC-4b and the three INT-2 emails were viewed in every language at 390 and in English at 640, and pass. "counter-notice", dates in Japanese, people's names and project names stay on one line. One note does not block: the row label "Catalog tests" in USE-4 breaks over two lines in French at 390 and in Japanese at both sizes.

### Eleven new emails, 30 December 2026

Checked PR 12 at `c0fbb88`: ACC-6d to ACC-6f, ENT-1b to ENT-1e and ENT-2b to ENT-2e. Of the 220 pictures, 132 were viewed: English at 640 dark and 390 light, the four other languages at 390 dark, and all five languages at 640 light. The rows added to the Paper file were not viewed.

Layout, spacing, buttons and both themes pass. The three small points below are fixed at `b7a729e`, checked in the exported pictures of those emails:

| Email | Finding | Expected |
| --- | --- | --- |
| ENT-2e | "Keys · Heads-up" is gray, because its tone is `neutral` | Amber, like the other 19 heads-up emails and the rule in `emails.md` |
| ENT-1c, ENT-1e, ENT-2c in Japanese at 390 | Row labels break inside a word: 購入済みクレジ/ット and リカバリーコー/ド | Break between words, or use a shorter label |
| ENT-2e in Japanese at 390 | The dates 2月1日 and 3月1日 break in the body text | Each date stays on one line |

### Four export and account emails, 30 December 2026

Checked ACC-7b, USE-5b, USE-5c, USE-5d and the Size row in USE-5 at `2f699ea`. All 100 pictures were viewed: English at both sizes and themes, the other languages at 390 dark and 640 light in full, and at 390 light and 640 dark as small overviews. The rows in the Paper file were not viewed.

Layout, spacing, colors, buttons and both themes pass. Dates, rows, size and request number match R3-USE-5-09, 10, 11 and 15 in the console. One small point was found:

| Email | Finding | Expected |
| --- | --- | --- |
| USE-5c in French and Portuguese, USE-5 in Portuguese and USE-5d in French and Portuguese, at 390 | Dates break in the body text: "1er / février", "1º / de fevereiro", "21 de / janeiro", "7 / décembre", "7 de / dezembro" | Each date stays on one line, as in Japanese |

That is fixed for every email in the shared template at `e36a4f4`. The five emails above and 24 other French and Portuguese ones were viewed again at 390, and no date breaks. The rest were checked by the emails' author, and the changed Paper boards were not viewed.

In Portuguese at 390 the period in USE-5b and the label "Próxima exportação" in USE-5c take two lines. That is accepted.

### Emails re-check, 29 December 2026

Checked all 105 emails and nine opted-in versions: 1,368 renders at 390 and 640 in five languages, and every English, Japanese and Korean 390 image.

| Emails | 390 | 640 | Open findings |
| --- | --- | --- | --- |
| 20 emails, since filled in and re-checked above: ACC-1c, ACC-4a, ACC-4b, ACC-4c, ACC-4d, ACC-6c, DOC-4, ENT-3b, ENT-3c, ENT-3d, ENT-5c, PLY-7b, PLY-9c, POL-2d, POL-3d, POL-3e, POL-3f, POL-3i, POL-3l, POL-3m | **Waiting** | **Waiting** | V11: a legal, contract or address fact in braces that only Runway can supply |
| The other emails | Pass | Pass | None |

Findings 1, 2 and 4 below are fixed, and so is every sample that didn't need a Runway fact. No sideways scroll, clipped text, half pixels or three-line titles.

### Emails, 29 December 2026

Checked all 93 emails. The HTML was measured at 390 and 640 in five languages, English in light and dark and the rest in light (1,116 renders). The supplied English 390 light images were all viewed, with samples of the other sizes, themes and languages. Page heights in the supplied English, French and Portuguese images match the HTML exactly. Japanese and Korean were judged only from a sample of the images, because their fonts aren't installed here.

| Emails | 390 | 640 | Open findings |
| --- | --- | --- | --- |
| ACC-1a, ACC-2a | Pass | Pass | None |
| PLY-2a, PLY-2b | **Fail** | **Fail** | 3 |
| DOC-4 | **Fail** | **Fail** | 3, waiting on Runway's postal address |
| The other 88 | **Fail** | **Fail** | 1 on all of them. 2, 3 and 4 only where named |

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V1 | The line between detail rows is `#e3e4e7` in light and `#31323f` in dark. Neither is a border token | `border-default`, drawn solid: `#e5e5e5` on white and `#202025` on `#0f0f14` |
| 2 | V8 | "Action needed" is amber in ACC-4b, ENT-2 and INT-2a, and red in the 14 other emails that use it | One color for one label, or a different label for the less urgent ones |
| 3 | V11 | Text in braces shows in 12 emails. PLY-2a, PLY-2b, INT-2a, INT-2b, INT-2c and ACC-9b can use sample content now. ACC-4b, ACC-6c, ENT-3b, POL-3d, DOC-4 and PLY-8a wait on a fact from Runway | Realistic sample content, with open questions kept in the documentation |
| 4 | V12 | Eight Korean titles at 390 leave only 있습니다 or 없습니다 on the last line: ACC-2b, ENT-4, LIM-3c, PLY-8c, POL-2a, POL-2b, POL-2f and USE-2 | Keep it with the word before |

What passes, measured: no sideways scroll or clipped text, every type pair, every text and background color, 44 px buttons with a 12 px radius and one per email at most, the wordmark 24 px high, and whole-pixel heights. French and Portuguese titles fit two lines. The amounts, dates and rates checked by hand agree within each email. The black header and footer and the 44 px buttons are accepted exceptions.

Notes that do not block:

- Button side padding is 20 px, not the 16 px of a 40 px button. Add it to the documented exceptions.
- "Production web, ending 4f2a" breaks before "4f2a" at 390. A non-breaking space after "ending" keeps the two together.
- The sample customer is Northlight with Maya Chen here, and Northbound Studio with Dana Reyes in the playground. The gift email is from Maya, and the gift image was from Mina. The gift images now say Maya Chen.

### Full card and Open Graph set, 29 December 2026

Checked all 427 images in `cards/screens/` and `cards/share/` at contact sheet size, with positions measured on every Open Graph image, and every frame of the eight loops.

| Files | Result | Measured |
| --- | --- | --- |
| 174 page cards | Pass | All 1280 × 720 px. No two are nearly the same picture, and no slivers or defects were seen |
| 234 page images and 5 long titles | Pass | All 1200 × 630 px. The lockup is at x 64, y 64 and 36 px high in every file |
| 13 shared creation and gift samples | Pass, with a note | Same size and lockup position |
| `gift-card.jpg` | Pass | Fixed and re-checked at 22:21. It was 1200 × 630 px and is now 1280 × 720 px |
| 8 loops | Replaced | By a video for each of the 234 Open Graph images, under Social videos below |

**Loops:** the movement is uneven. In the three loops measured closely, the change between frames swings from about 0.1 to 1.0 instead of staying steady. In all eight, the jump from the last frame to the first is 3 to 5 times the average step (1.1 to 1.7 against 0.2 to 0.4), so a hitch is likely each time it repeats. The likely cause is compression, at about 570 kb a second in the quickstart loop. This was measured from frames, not watched in a player. A higher quality export should fix it.

**Note on `share-white.jpg`:** the shade behind the lockup is a gray oval with a visible edge, which looks like a smudge on a white creation. A shade across the full width would look intended. Fixed at 22:21: the shade now runs the full width.

### Social videos, 29 December 2026

All 234 pass. Every frame of every file was decoded and measured, and the first and middle frames were viewed at contact sheet size. They have not been watched in a player.

- **Format:** 1200 × 630 px, 24 frames a second, 120 frames, no sound, at most 1.34 MB.
- **Repeat:** averaged over 16 px blocks, the jump from the last frame to the first is no larger than an ordinary step in 225 files. In the other nine it is at most 18% larger on one measure, which is too small to notice.
- **Grain:** the first and last frames match within 2% in 222 files. The other 12 are model images, at 2.1 to 3.3%, down from 4 to 9% in the early samples. Accepted.
- **Wordmark:** it stays still in every file.
- **New wording:** the 45 images for the nine reworded pages pass in all five languages. Two notes do not block. "Recipe" under the title stays in English in every language, while the other labels are translated. English titles on Japanese and Korean images are slightly wider and sit slightly higher than on the others.

### Paper files

| File | Checked | F1 | F2 | F3 | F4 | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Design system | 29 December 2026, from `design-system/file/` | Pass | Pass | Pass | Pass | All 19 flat color swatches in each theme match the tokens within 1 per channel. Page positions come from the thread's own list, not a direct look at Paper |
| Brand guidelines | 29 December 2026, from `brand/file/` | Pass | Pass | Pass | Pass | Shared cover parts sit exactly where they do on the design system cover. Every color swatch matches the tokens within 1 per channel. Positions come from the thread's own list |
| Emails | 29 December 2026, from `emails/file/` | Pass | Pass | **Fail** | Pass | Shared cover parts sit exactly where they do on the design system cover. Row gaps are all even. Names join width and theme and leave out the state, as in "ACC-1a Verify email · 640 light". The standard is "ACC-1a Verify email · default · 640 · light". Pages 01 to 09 are composites, so Paper itself was not seen |

### Brand guidelines pages, 29 December 2026

All ten guide pages were viewed. Pass after fixes. Imagery and the new Japanese and Korean samples on Typography passed once the final art was in.

Four findings were fixed and re-checked the same day: one button rule on both pages, the settled component sizes on the Layout page, page title sizes for the docs, phones and console, and one rule for group labels (white fill) in `paper-files.md`. The page 10 checklist and this one agree.

The Icons page asks for company names in text without logos, so the Google and Apple sign-in buttons are right as drawn.

Color, Typography, Layout and the checklist changed at 22:46 and were checked again. Nothing is clipped or misaligned. The ten chart swatches match the tokens, and the shell, page spacing, page titles and menu rules match the design system. Four small findings came up:

| # | Page | Finding | Expected |
| --- | --- | --- | --- |
| 1 | Color, checklist | The danger color is for "Revoke, delete and remove", and the checklist says "Delete and revoke" | "Disable", the settled word |
| 2 | Layout, Sizes | Fields and navigation rows give only the desktop heights | Add that below 1024 fields are 44 with 16 px text, and navigation rows are 44 |
| 3 | Layout, Menus | The picture shows the picked theme in regular weight, above a rule that says medium | A new picture once the design system fixes its board |
| 4 | Typography | The sample text says "Created by Mina" | Maya |

All four were fixed and pass at 22:48. Nothing is open on the brand guidelines pages.

### Components page, 29 December 2026

Checked from the component and shell images in `design-system/file/`. Pass after fixes, in light and dark.

Three findings were fixed and re-checked the same day: the phone sheet's close icon now lines up with its title within 1 px, disabled tab labels use `text-tertiary`, and the site header draws the Runway Dev lockup 30 px high. The disabled menu item isn't drawn on the page, so it is not reviewed.

What passes: 40 px buttons have a 12 px radius and 40 px fields 10 px. The 32 and 28 px sizes have 8 px. The modal, confirmation, drawer and toast widths match. The shell surface has a 16 px radius.

Both suggestions on the design system file were fixed and re-checked the same day: the type sample now shows all 12 sizes, and the standard allows its Start here page to link to every file.

### Second release console flows, 30 December 2026

Dark pictures were viewed at 390, 768 and 1440. The light column says how much of the light set was viewed.

| Flow | Result | Light | Open findings |
| --- | --- | --- | --- |
| PRJ-2, PRJ-3, PRJ-4 | Pass | 390 | None |
| ENT-1 | Pass | 390, 768 and 1440 | None. The loading label and the button after a failure are fixed |
| ENT-2, ENT-4 | Pass | 390 | None |
| ENT-3, ENT-5 | Pass | 390, and samples at 1440 | None |
| ACC-3 invitations | Pass | 390, 768 and 1440 | None |
| ACC-5, ACC-6, ACC-8 | Pass | 390, 768 and 1440 | None. The loading labels, ACC-8-09, the ACC-5-06 button and the focus ring in ACC-6-03 are fixed |
| INT-1 webhooks | Pass | 390 | None. The spelling is fixed |
| INT-2, INT-3 | Pass | 390 | None. Dimmed checkboxes and the scroll set are fixed |
| POL-2, POL-3 | Pass | 390 | None. The scroll position and the Details gap are fixed |
| POL-1 | Pass | Not viewed | None. The restored pictures were viewed in dark |
| Members, new states | Pass | 390 | None. Members 16 uses the ACC-6-03 dialog |
| BIL-1 page, BIL-2, BIL-3, BIL-5, LIM, USE-2 | Pass, one small point | 390, 768 and 1440 for the round 9 changes. 390, and an earlier set at 1440, for the rest | Round 9 stacks the buttons in LIM-3-08. BIL-2-02, 03, 04, 06, 12 and the new 14 show the full autobilling terms above the buttons at every size. At 320, BIL-2-change and BIL-2-change-and-pay stack their buttons, where the other 320 sheets put them side by side |
| KEY-2, KEY-3, KEY-5, KEY-6, KEY-7, R2 key pages | Pass | 390. KEY-6 and the changed KEY-3 and KEY-7 screens at 768 too | None. The 320 pictures were viewed too |
| ACC-4, ACC-7, R3-ACC-4, R3-ACC-7, R3-BIL-2-02 | Pass | Dark at 390, 768 and 1440, light at 390 and 1440, and the 320 pictures. R3-BIL-2-02 not at 1440 light | None. The first round's four points are fixed, and the pages were viewed again after their text changed |
| R3-USE-1-01, R3-USE-4, R3-USE-5 | Pass | Dark at 390, 768 and 1440, light at 390, and the 320 pictures. Light at 768 and 1440 as small overviews. The later R3-USE-5-19 at every size, except 390 in light | None. The first round's three points are fixed |
| Request details: USE-3-11 to 17, POL-1-01 and R3-USE-3-01 | Pass | 390, and some at 768 | None. Labels and values share a line, measured at 390. Sentences say "canceled", and the status label keeps "Cancelled" to match the API |

