# Developer platform accessibility

Requirements for the docs site, console, playground, blog and emails, plus a contrast check of the design tokens. Every requirement here is an acceptance criterion unless it is marked as a house rule. Built page and design reviews are logged at the end.

**Target:** WCAG 2.2 level AA. It is also the level used by the current European standard, [EN 301 549 v4.1.1](https://www.dwt.com/insights/2026/09/european-accessibility-act-ict-standards-update), published in September 2026. Items marked *(house rule)* go further than AA.

## Design system tokens

The design system thread extracted Runway's own colors on 29 December 2026 (`design-system/tokens.json`). **Use those, not the Cutroom tokens or the earlier candidates further down.** I rechecked them on base, primary, secondary and elevated surfaces, then with the hover, selected and status tints layered on top.

Primary, secondary and tertiary text, links, status text and code colors pass in light and dark on every background tested. Accent text and the solid focus color pass on plain surfaces. The first review found the issues below. The five value changes were made in [PR 8](https://github.com/AndrewUlloa/runway-takehome/pull/8) and passed a recheck on 29 December 2026. The other rows are rules for using the tokens.

| Token | Problem found | Fix or rule |
| --- | --- | --- |
| `text-placeholder`, light | 4.28 to 4.62:1 on plain surfaces | Use `#5f6170`, 5.67 or higher on plain surfaces |
| `action-danger` hover, dark | White label drops to 4.16:1 because the overlay lightens the button | Darken on hover. Black at 10% gives 5.59:1 |
| `chart-2` with `chart-5`, `chart-2` with `chart-4`, dark `chart-1` with `chart-3` | Nearly the same under simulated color blindness | Use the set below, or never rely on these pairs without labels and line styles |
| `control-border-accessible`, dark | 2.58:1 on a selected row in an elevated surface | Use `#9495a1`, 3.80 or higher everywhere tested |
| `text-accent`, dark | 4.31:1 on a selected row in an elevated surface | Use `#99b7fd` there, 5.67 or higher |
| `status-success` and `status-warning`, light | 1.98 and 1.43:1 as dots or icons | Decoration beside a written status only. Use the matching `text-*` color for an icon that carries meaning |
| `focus-solid` on `action-primary`, light | Same color, 1:1 | Keep a 2 px gap in the surface color between button and ring |
| `control-off` and `control-track` | 1.08 to 1.51:1 against primary and secondary | Outline switches and sliders with the accessible control border |
| `text-disabled` and `text-faint` | 1.38 to 3.43:1 across the backgrounds tested | Disabled or decorative text only |
| `text-link` | Same gray as tertiary text in light | Always underline inside body text |

Runway's `border-focus` and `control-border` stay below 3:1, so use `focus-solid` and `control-border-accessible` in their place.

**Final chart set.** Each color is at least 3:1 on all four plain surfaces. The smallest difference between any two, across normal vision and three simulated types of color blindness, is 12.9 in light and 12.4 in dark (OKLab distance × 100). The first set dropped to 2.3. Charts still need a legend or direct labels.

| Series | Light | Dark |
| --- | --- | --- |
| 1 | `#2c22fa` | `#5176fb` |
| 2 | `#7a3113` | `#df8260` |
| 3 | `#4f3c7f` | `#84c2f3` |
| 4 | `#009394` | `#ad5ea8` |
| 5 | `#a27900` | `#ecd9b2` |

**Fonts:** the bundled Geist file has no Japanese or Korean glyphs. Both are launch languages, so the font stack now adds Noto Sans JP and Noto Sans KR with system fallbacks. The built site must load those files. It covers English, French and Brazilian Portuguese.

## Cutroom token contrast

Background for the existing prototype. The design system tokens above replace these for the developer platform.

Measured from the hex values in `src/app/globals.css` with the WCAG relative luminance formula. Text needs 4.5:1, or 3:1 when large. Meaningful non-text parts need 3:1. "Range" covers all eight surface tokens: canvas, panel, popover, hover, active, shell backdrop, shell and preview banner.

| Pair | Light range | Dark range | Result |
| --- | --- | --- | --- |
| `--text-primary` on surfaces | 12.80 to 16.37 | 11.19 to 18.93 | Pass |
| `--text-muted` on surfaces | 4.81 to 6.16 | 5.61 to 9.48 | Pass. Lowest is on `--surface-active`, so never add opacity to it |
| `--text-accent` on surfaces | 6.16 to 7.88 | 9.35 to 15.81 | Pass as text and as a focus ring |
| `--surface-panel` label on `--text-accent` fill | 7.88 | 13.35 | Pass for primary buttons |
| White label on `--surface-new-chat-tile` | 7.07 | 7.55 | Pass |
| `--surface-new-chat-tile` against surfaces | 5.53 to 7.07 | 1.65 to 2.78 | The dark shape falls below 3:1, so its label or icon must identify it |
| `--border-default` on surfaces | 1.15 to 1.47 | 1.09 to 1.85 | Dividers only |
| `--border-shell` on surfaces | 1.18 to 1.50 | 1.05 to 1.77 | Dividers only |
| `--surface-hover` against panel, canvas, shell | 1.05 to 1.15 | 1.22 to 1.45 | Hover hint only |
| `--surface-active` against panel | 1.28 | 1.43 | Selected state needs a second cue |
| Primary text at 40% opacity on panel | 2.45 | 3.56 | Disabled only |
| Muted text at 40% opacity on panel | 1.82 | 2.35 | Do not use |

WCAG exempts disabled controls. *(house rule)* If someone needs to know why a control is disabled, keep it focusable with `aria-disabled` and show the reason in normal text.

### Candidate tokens

These were stand-ins until Runway's own values were found, and are kept only for Cutroom. Ranges cover the same eight surfaces.

| Proposed token | Light | Range | Dark | Range |
| --- | --- | --- | --- | --- |
| `--border-control` | `#777870` | 3.49 to 4.46 | `#858a99` | 3.60 to 6.09 |
| `--text-danger` | `#b42318` | 5.14 to 6.57 | `#ff9b8f` | 6.11 to 10.34 |
| `--text-warning` | `#7f4a00` | 5.70 to 7.29 | `#f5c15c` | 7.49 to 12.67 |
| `--text-success` | `#256029` | 5.90 to 7.54 | `#8bd993` | 7.36 to 12.44 |
| `--text-info` | `#2f3bd0` | 6.18 to 7.90 | `#a9b4ff` | 6.30 to 10.66 |

Each status color also passes as a fill with a `--surface-panel` label (6.57 or higher), and as text on its own 12% tint over the panel (5.38 or higher).

## Rules for every surface

### Color and focus

- Status must never rely on color alone. Pair it with a word, and an icon where space allows.
- Links inside body text must be underlined.
- Every interactive component needs default, hover, focus, pressed, disabled, loading and error states in the design file, in light and dark.
- Focus is a 2 px outline with at least 3:1 contrast against what it sits on. Over images or video, use a light and dark double ring.
- Sticky headers, cookie notices and toasts must not cover the focused element. Set `scroll-padding` to the sticky header height.
- In forced colors mode, keep real borders and outlines. Draw logos and icons as SVG using `currentColor`, because a masked background color can disappear.

### Keyboard and screen readers

- Everything works with a keyboard, in reading order, with no traps. A skip link is the first stop.
- Each page has one `h1`, ordered headings, labelled landmarks and a unique title.
- Use native elements first. For menus, tabs, comboboxes and dialogs, use the Base UI primitives already in the repository, or match their behavior in Astro.
- Icon-only buttons need a name that includes the object, such as "Revoke key Production".
- Announce results politely: "Copied", "Key created", "12 results". Use an assertive alert only when something needs action now.
- Field errors sit beside the field, are linked with `aria-describedby`, and say how to fix it. Failed submits move focus to the first error or an error summary.
- Do not ask for the same information twice in one flow. Sign-in must allow paste and password managers, and cannot depend solely on a puzzle.

### Touch and no hover

- Nothing may be available only on hover. Under `@media (hover: none)`, copy buttons, row actions, heading links and card details are always visible or sit in a labelled menu.
- Tooltips never hold essential information. Any that exist also open on focus, close with Escape and stay open while hovered.
- Targets are at least 24 × 24 px. *(house rule)* Use 44 × 44 px when the pointer is coarse. Existing 28, 32 and 36 px controls therefore need a larger touch area on mobile.
- Dragging always has a tap or button alternative.

### Reduced motion

- Under `prefers-reduced-motion: reduce`, remove movement, parallax, scaling, smooth scrolling and autoplay. Keep instant state changes or a short fade.
- New motion uses duration tokens that become `0ms`, as the sidebar tokens do today.
- Loading must still read as loading without motion, so include text such as "Generating" and elapsed time or progress.
- Anything that moves on its own for more than five seconds needs a visible pause control. Nothing flashes more than three times a second.

### Reflow

- Design at 390, 768 and 1440 px, and check the layout changes at 767, 768, 1023 and 1024 px. Pages must also work at 320 px wide, which matches 400% zoom on a 1280 px screen, without horizontal page scrolling.
- Code blocks, data tables and charts may scroll sideways inside their own labelled, focusable region.
- Text must survive 200% zoom and increased text spacing without clipping. Avoid fixed heights on anything holding text.
- Do not lock orientation. Sticky areas must not consume most of a short landscape screen.

### Localization

- Launch languages match Runway's marketing site: English, [Japanese](https://runway.com/ja), [Korean](https://runway.com/ko), [French](https://runway.com/fr) and [Brazilian Portuguese](https://runway.com/pt-br). The app itself is [currently only available in American English](https://help.runwayml.com/hc/en-us/articles/25563791920147-Translating-Runway-into-a-different-language).
- For Japanese and Korean, allow more line height, do not use italics or letter spacing for emphasis, and check line breaks in headings and buttons. Use `word-break: keep-all` for Korean, with `overflow-wrap: anywhere` as a fallback.
- Allow 40% text growth, and 100% for labels under about 10 characters *(house rule)*. Labels wrap. They do not truncate.
- Use logical properties such as `margin-inline-start`, never left or right. Flip arrows, breadcrumbs, drawers and progress in right-to-left layouts. Do not flip code, media controls, logos or numerals.
- Code, API keys, URLs and model IDs stay left-to-right inside right-to-left text. Wrap them in `<bdi>` or `dir="ltr"`, and mark them `translate="no"`.
- Set `lang` and `dir` on the page, and `lang` on passages in another language. List languages by their own names, without flags.
- Format dates, numbers and currency by locale. Show the time zone on usage data and key expiry.
- Provide one French or Portuguese mock and one Japanese or Korean mock for each main template. No launch language is right-to-left, so a right-to-left mock is optional. Build with the direction rules above so one can be added later.

## Requirements by surface

### Docs and blog

- Header, sidebar, page contents, article and footer are separate landmarks. The current page uses `aria-current="page"` and a cue beyond background color.
- On mobile, the sidebar becomes a modal drawer that returns focus to its trigger.
- Search opens from a visible button as well as a shortcut. Arrow keys move through results, and the result count is announced. Single-character shortcuts can be turned off or only work when their component has focus.
- Language tabs for code use the tab pattern. The choice persists and does not move the page when other blocks change.
- Code blocks have a language label, a persistent copy button and syntax colors at 4.5:1. Diffs and highlighted lines use a symbol as well as color.
- "Copy for LLMs" announces success and failure. If it opens a menu, the menu works by keyboard.
- Cards contain one link whose name is the title. Decorative card art has empty alt text. Informative diagrams have alt text or a nearby description.
- Social images need `og:image:alt`. Any text in the image must also appear in the page title or description.

### Console and API keys

- The new key dialog shows the secret once, says so in text before it closes, and has a labelled copy button. Do not close it on an outside click.
- Masked keys have a readable name, such as "Key ending in 4f2a", not a string of bullets.
- Tables use real headers with `aria-sort`. On mobile, rows become labelled lists or scroll within their own region. Row actions stay visible.
- Expiry shows a date as well as "in 3 days". Active, expiring, expired and revoked are written out.
- Revoke and delete name the key and its consequences, and start focus on the safe action.
- Usage and limit warnings state the number, limit, reset time and next step. A meter has a text value.
- If permissions hide or disable an action, explain which role can do it.
- Warn before a session times out and let people extend it without losing form data.

### Charts

- Each chart has a title, a one-sentence summary and a "View as table" option with the same data.
- Separate series by direct label, line style, marker or pattern as well as color. Lines, bars and markers need 3:1 against the chart background, so test them on panel, canvas and popover.
- Tooltip values are reachable by tap and keyboard. Arrow keys move between points and Escape dismisses the tooltip.
- Do not use only red and green for errors and success. Mark thresholds with a labelled line.
- Live charts update without announcing each point and can be paused. Reduced motion removes draw-in animation.
- Design the empty, loading, partial, error and no-permission states.

### Playground

- Order is prompt, settings, run, result. On mobile, the run button must not cover the focused field or sit under the keyboard.
- Sliders have a paired number input. Upload works by button as well as drop. Reordering has move buttons.
- Announce queued, generating, complete and failed once each. Do not move focus to a finished result. Failures explain the cause and whether credits were charged.
- Show cost and remaining credits as text before running.
- Generated video never autoplays with sound, and has keyboard controls and a pause button. Runway-made video with speech has captions, and an audio description where the visuals carry meaning.
- Generated media uses the prompt as a starting description, and people can edit it before sharing. Shared pages show that description.
- Switching between interface and code views keeps settings, and tells assistive technology which view is active.

### Modals, including terms and billing

- Use a labelled dialog. Focus moves in, stays in, and returns to the trigger. Escape closes it unless a choice is required.
- If terms acceptance is required, there is still a clear way out, such as "Decline and leave".
- Do not require scrolling to the end to enable acceptance. The terms area is focusable, has headings and links to a full page.
- Checkboxes start unchecked and have specific labels. The accept action states what is accepted.
- At 320 px or 400% zoom, the dialog becomes full screen, its content scrolls and its actions stay reachable.
- Before a purchase, plan change or license submission, let people review and correct their entries.

### Emails

- Set `lang`, `dir` and a title. Layout tables use `role="presentation"`. Use real headings and a logical order.
- Use live text, not text in images. The email must make sense with images off. Include a plain text version.
- Use at least 16 px body text *(house rule)*, one column on mobile, and 44 px tall buttons with specific labels, such as "Update payment method".
- Put the problem, deadline and action in the subject and first paragraph. Color is only support.
- Use literal hex values, because support for `light-dark()` and custom properties varies by client. Check that logos and buttons remain visible when a client inverts colors.
- Never include a full API key. Identify it by name and last four characters.

## Checks by flow

IDs come from the product thread's flow map. Review findings use the same IDs.

| Flows | Check most closely |
| --- | --- |
| ACC-1 to ACC-7, PRJ-1 to PRJ-3, PLY-2 | Paste and password managers work, no puzzle-only checks, terms can be declined, license details can be corrected |
| DOC-1 to DOC-6 | Skip link, search, copy announcements, language names, focus and page position kept when the language changes |
| PLY-1, PLY-3, PLY-4, PLY-5 | Input, Result and Code tabs keep their state on phones. A finished run is announced and the Result tab shows new content in text. The fixed Run button never covers focus |
| PLY-6 to PLY-9 | File selection without dragging, editable descriptions on shared media, clear share status |
| KEY-1 to KEY-7 | One-time secret warning, readable masked keys, dates as well as countdowns, row actions on touch |
| USE-1 to USE-5 | Table view for every chart. The phone series picker is labelled and announces the new series |
| LIM-1 to LIM-3, BIL-1 to BIL-5, POL-1 to POL-3 | Status in words, amount and deadline, next step, purchase review |
| ENT-1 to ENT-3, INT-1 to INT-3 | Reachable sign-on errors, labelled log tables, dates for retirement and renewal |

Two layout choices need care:

- **Tablet icon rail:** every icon needs an accessible name and a way to expand to visible labels by tap. A hover tooltip is not enough.
- **Single alert slot:** it shows only the most serious problem, so the others need a visible count and a list. Announce a new alert once, not on every page.

## Built page review

Built pages are reviewed separately from the designs. A pass here covers what the design review cannot: keyboard, names and roles, zoom and high contrast colors.

### Current results

Checked on 30 December 2026 in Chromium on local builds of the commits named here, not on the public address, which this machine cannot reach. The live version was 0d50d9f when the docs were checked. Later commits may not be live. The newest checks are 3a5c948 (pull request 66), bdc51a3 (pull request 77), 2f32514 (the shared platform branch, `claude/project-thread-n8hslj`), e4b35f8 (pull request 80), 4a7d757 (pull request 89), c2b4f18 (pull request 90), 5db9ace and ffdb0ea (the shared branch again), 6f4a1c0 (pull requests 105 and 110), cad7c58 (pull request 111) e44ee76 (the shared branch) and d3d702f (pull request 115), merged unchanged as 0800ea4, 66f1565 (pull request 123, which also holds the newest key alerts), 6b19877 (pull request 126, with the new key menu), 321fc58 (pull request 128, with the offline descriptions) 01341ab, then bef878d (pull request 132, with live answers in Ask AI) and dbee4b2 (pull request 134, with new motion in Ask AI, and the header's language menu from pull request 130), then aac5d97 (pull request 135) and 56ad6bd (pull request 7).

| Page | Flows | Commit | Phone | Tablet | Desktop | Open findings |
| --- | --- | --- | --- | --- | --- | --- |
| All 229 docs pages and the 404 page | DOC-1 and the other docs flows | 0d50d9f | Pass | Pass | Pass | BLD-G, BLD-H, BLD-I, notes only |
| API reference, 75 pages in all five languages | DOC-1 | 5db9ace | Pass | Pass | Pass | |
| Changelog in all five languages | DOC-1 | ffdb0ea | Pass | Pass | Pass | |
| Sign-up | ACC-1 | 66239cd | Pass | Pass | Pass | |
| API keys, creating and disabling a key | KEY-1, KEY-list | 66239cd, disabling at 2f32514 | Pass | Pass | Pass | |
| Key details, with expiry, rotation, caps and all 11 examples | KEY-2 to KEY-5, KEY-7 | 2f32514 | Pass | Pass | Pass | |
| Leaked key and unusual use, in the list and on the key's page | KEY-4 | cad7c58, translations at e44ee76, changes at 66f1565 | Pass | Pass | Pass | |
| A key that may be public, with a false alarm and an old key that may have leaked, and disabling that fails or gets no answer, in all five languages | KEY-4 | 66f1565, false alarm and old key at 6b19877, offline at 321fc58 | Pass | Pass | Pass | BLD-AZ, note only |
| Row menu on the key list, with renaming, copying the ID and rotating | KEY-list, KEY-3, KEY-4 | 6b19877, copying at 321fc58 | Pass | Pass | Pass | |
| Search and filters on the key list, in all five languages | KEY-list | d3d702f | Pass | Pass | Pass | |
| Billing, with receipts, autobilling, cards and questions about a charge | BIL-1 to BIL-5 | 2f32514, roles at 5db9ace | Pass | Pass | Pass | |
| Billing, choosing "Your account" in the example picker | BIL-1 to BIL-5 | 4a7d757 | Pass | Pass | Pass | |
| Limits, with caps and asking for more | LIM-1 to LIM-3 | 2f32514, roles at 5db9ace | Pass | Pass | Pass | |
| Limits, choosing "Your account" in the example picker | LIM-1 to LIM-3 | 4a7d757 | Pass | Pass | Pass | |
| Members, inviting, roles, removing a person and reviewing their keys | ACC-5, KEY-6 | 2f32514, roles at 5db9ace | Pass | Pass | Pass | |
| Invitation page, all 5 examples, and "You left" | ACC-3, ACC-6 | 2f32514 | Pass | Pass | Pass | |
| Approvals, asking and answering | ACC-8 | 2f32514 | Pass | Pass | Pass | |
| Organization settings, renaming, transferring, leaving and closing | ACC-6 | 2f32514, labels at 66f1565 | Pass | Pass | Pass | |
| The console and the playground after an organization is closed | ACC-6 | c2b4f18 | Pass | Pass | Pass | |
| Overview | USE-4 | 2f32514 | Pass | Pass | Pass | |
| Performance, with the live queue wait chart | USE-2, LIM-2 | 2f32514 | Pass | Pass | Pass | |
| Performance, choosing the first example in the picker | USE-2, LIM-2 | 4a7d757 | Pass | Pass | Pass | |
| Enterprise setup, 10 of 12 examples | ENT-1 | 2f32514 | Pass | Pass | Pass | |
| Enterprise setup, "The pilot has ended" and "Waiting for a signature" | ENT-1 | c2b4f18 | Pass | Pass | Pass | |
| Page feedback form at the end of every docs page | DOC-7 | e4b35f8 | Pass | Pass | Pass | BLD-AN, note only |
| Copy menu on docs pages, in all five languages | Docs page tools | 6f4a1c0, touch at d3d702f | Pass | Pass | Pass | |
| "Cursor did not open" notice, in all five languages | Docs page tools | d3d702f | Pass | Pass | Pass | |
| Page not found in the docs, the console and the playground, in all five languages | Page not found | 6f4a1c0, fixes at d3d702f | Pass | Pass | Pass | |
| Ask AI, the API key message, Search the docs and Get help | DOC-9 | aac5d97, live answers again at 56ad6bd, first checked at e4b35f8 | Pass | Pass | Pass | |
| Language menu in the header, and the theme switch in the footer, the phone menu and the account menu | Every page | dbee4b2, widths at 56ad6bd | Pass | Pass | Pass | |
| Playground | PLY-1, PLY-3 | 66239cd | Pass | Pass | Pass | BLD-F, note only |
| Home, new project | ACC-Home, PRJ-1 | 31746d4, languages at a2985ce | Pass | Pass | Pass | |
| Usage | USE-1 | 31746d4, languages at a2985ce | Pass | Pass | Pass | |
| Requests | USE-3 | 31746d4, languages at a2985ce | Pass | Pass | Pass | |
| Log in, reset password | ACC-2 | 31746d4 | Pass | Pass | Pass | |
| Support, help | ACC-9 | 66239cd | Pass | Pass | Pass | |
| Project settings | PRJ-2, PRJ-3 | f1040dc, languages at a2985ce, roles at c2b4f18 | Pass | Pass | Pass | |
| Model Routers | PRJ-4 | f1040dc, fixes at a2985ce and f9f33ec, roles at c2b4f18, a retiring model at 321fc58 | Pass | Pass | Pass | |
| Security, audit log | ENT-2 | a2985ce, fixes at f9f33ec, roles at c2b4f18 | Pass | Pass | Pass | |
| Billing by contract, all 15 examples | ENT-3, ENT-5 | a2985ce, roles at 5db9ace | Pass | Pass | Pass | |
| Company login and recovery codes, all 9 examples | ENT-4 | e4ffcf5 | Pass | Pass | Pass | |
| API status, all 6 examples and both incidents | INT-3 | e4ffcf5 | Pass | Pass | Pass | |
| Retiring model, all 9 examples | INT-2 | f9f33ec, roles at 5db9ace | Pass | Pass | Pass | |
| Policy and appeals, all 19 examples | POL-1 to POL-3 | 537b6d5, changes at 3a5c948, roles at c2b4f18 and 116ce48, offline at 321fc58 | Pass | Pass | Pass | |
| Webhooks, all 7 examples | INT-1 | 537b6d5, fix at bcfa8ea, roles at c2b4f18, offline at 321fc58 | Pass | Pass | Pass | |
| Changed terms, all 14 examples, and the notice on Home | ACC-4 | bcfa8ea | Pass | Pass | Pass | |
| Email settings, all 7 examples | ACC-7 | bcfa8ea, roles at c2b4f18 | Pass | Pass | Pass | |
| Exports, all 7 examples, and the Export menu on Usage | USE-4, USE-5 | bcfa8ea, fix at 3a5c948 | Pass | Pass | Pass | |
| ID check example, all 7 examples | PLY-1, model rules | f279af1 | Pass | Pass | Pass | |
| Gifts list, sending and taking back a gift | PLY-8 | f279af1, roles at c2b4f18 | Pass | Pass | Pass | |
| Gift page, claiming a gift | PLY-8 | f279af1, translations at 828a4f0, roles at c2b4f18 | Pass | Pass | Pass | |
| Sharing a result and turning a link off | PLY-7 | f279af1 | Pass | Pass | Pass | |
| Shared list, with pages taken down and links from people who left | PLY-7 | 828a4f0, translations at bdc51a3, roles at c2b4f18, removed pages of people who left at 5db9ace | Pass | Pass | Pass | |
| Playground menu, not in English, on every playground page | Every PLY flow | 2f32514 | Pass | Pass | Pass | |
| Decisions about a shared page, all 10 examples, with the appeal and counter-notice | PLY-7, PLY-9 | 828a4f0, picker at bdc51a3, translations at 2f32514, roles at 5db9ace | Pass | Pass | Pass | |
| Shared page and reports | PLY-7, PLY-9 | f279af1, fixes at 828a4f0 | Pass | Pass | Pass | |
| Terms as a member, asking an admin | ACC-4 | f279af1 | Pass | Pass | Pass | |

| ID | Where | Finding |
| --- | --- | --- |
| BLD-G | Docs home | Note. Headings go from level 1 to level 3 at the first card group |
| BLD-H | 11 docs pages | Note. Several tables or code blocks on one page share a name, such as "Table", "CSS" or "Terminal code". Name each after its heading |
| BLD-I | Docs pages, phone | Note. Related links are 18 px tall. The space around them is enough for WCAG 2.5.8, but the house rule is 44 px on touch |
| BLD-J | Key details, new project, project settings | Fixed in 31746d4. Was: blocking. "Saving…" and "Disabling key…" were in the page behind the dialog, which is hidden from screen readers while the dialog is open |
| BLD-K | Requests | Fixed in 31746d4. Was: blocking. Choosing a filter announced nothing when there were results. It now says how many match |
| BLD-L | Request details | Fixed in a2985ce. The copy button now starts with the visible word in French, Japanese, Korean and Portuguese. Was: a translated word on screen with an English name |
| BLD-M | Home | Fixed in 31746d4. Was: blocking. The credit number changed about every 30 seconds inside a live region, so the whole message could be read again and again |
| BLD-N | Console, offline | Fixed in 31746d4. Was: links that are off could not be reached with Tab |
| BLD-O | Usage | Fixed in 31746d4. Was: the bars and legend squares disappeared in high contrast colors |
| BLD-P | Log in, reset password | Fixed in 31746d4 for "Forgot your password?", now 24 px. Was: 22 px tall |
| BLD-Q | Log in, reset password | Closed. The 5 px of sideways scroll with WCAG text spacing at 390 px came from a header link that the builder reports is gone. Not measured again |
| BLD-R | Project settings | Fixed in f1040dc (pull request 46). Add, Rename, Remove for an environment with keys, Archive, Restore, New project and Delete router now show and announce the reason in the dialog. Was: blocking. If the connection dropped with a dialog open, the main button turned off without a reason |
| BLD-S | Every menu and list in the console and playground | Fixed in a2985ce and f9f33ec. In high contrast colors, the current item has a 2 px outline. In lists with a search field, it also has a 2 by 20 px bar in the main text color, in dark and light, and the ring stays on the field. Measured in the project list and the project picker. The model picker uses the same part as the project picker. Was: no mark in high contrast colors (WCAG 2.4.7), and only a 1.2:1 fill in normal colors (WCAG 1.4.11) |
| BLD-T | Home, Usage, Requests, Project settings, Model Routers | Fixed in a2985ce. Home, Usage, Requests and Project settings are translated. The routers, Security and contract pages stay in English and are marked `lang="en"`, with their menus and dialogs. Was: English text marked as French (WCAG 3.1.1) |
| BLD-U | Model Routers list | Fixed in a2985ce. Cancelling a second delete returns to that row's menu button. Was: focus went to the old "was deleted" message |
| BLD-V | API keys list | Fixed at 2f32514. While offline, Disable key turns off, stays in the tab order, and the dialog says why. Was: it said that the key was disabled |
| BLD-W | Model Routers, phone | Fixed in a2985ce. The crosses now have a 44 px tap area on touch |
| BLD-X | Security, "New people join as" | Fixed in f9f33ec. The picker is named "Projects, " and then what is chosen. Was: blocking. The visible label "Projects" was not in its name (WCAG 2.5.3) |
| BLD-Y | Security, replacing codes | Fixed in f9f33ec. Escape goes back to the codes, however often it is pressed. Was: pressing Escape twice dropped the new codes |
| BLD-Z | Security | Fixed in f9f33ec. The stray period in dialog names is gone, and the button is "Require it for single sign-on" |
| BLD-AA | Webhooks, a paused webhook | Fixed in bd8d715. After all missed deliveries are sent, "Send another test" shows and announces its own result. Was: blocking. It showed the old "Sending missed deliveries" message and stayed off (WCAG 4.1.3) |
| BLD-AB | Console, offline | Fixed at 321fc58 (pull request 128, not merged yet when checked). Buttons that are off while offline now point to the page's offline message, or to the dialog's. Checked on 26 console views in English and Japanese, on all policy and webhook examples, the appeal form and one webhook in English, and in six dialogs. The API keys list is the exception, see BLD-AZ. Was: a note. They didn't say why they were off |
| BLD-AC | Exports, Change monthly exports | Fixed in 3a5c948. After a dropped connection the message says "Monthly exports weren't turned off", and Turn off keeps its name and turns them off when pressed again. A failed save still offers "Try again" and saves. Was: blocking. "Try again" turned them on, the opposite of what the person asked for |
| BLD-AD | Gift page and report dialog, not in English | Fixed at 828a4f0. The texts are translated in all four languages, including sending and failing. The sample video titles stay in English. Was: blocking. English text was mixed into translated pages without being marked (WCAG 3.1.2) |
| BLD-AE | Copy link button on a shared page | Fixed at e46a991. With WCAG text spacing the whole label shows in English, French and Japanese at 1440 and 390 px. Was: blocking. The end of the label was cut off on desktop (WCAG 1.4.12) |
| BLD-AF | Every page with the menu button, high contrast colors | Fixed at e46a991. The two lines, and the cross when the menu is open, show in high contrast colors. Was: an empty box |
| BLD-AG | Report reasons, high contrast colors | Note. The dot in the chosen circle disappears. The thicker outline around the chosen card still shows the choice |
| BLD-AH | Copyright form while it sends | Note. For about one second the fields can't be reached by keyboard, so the form can't be scrolled with the keys. The buttons still work |
| BLD-AI | Shared list and the playground menu, not in English | Fixed at 2f32514. Every item in the playground menu is translated in French, Japanese, Korean and Portuguese. The Shared list, its menus and its dialogs were fixed at bdc51a3. Was: blocking. English text was mixed into translated pages without being marked (WCAG 3.1.2) |
| BLD-AJ | Decisions about a shared page, Choose an example | Fixed at bdc51a3. Focus stays on the picker after each choice at 1440 and 390 px, and the next Tab goes to the next control. Was: blocking. Focus dropped to the top of the page (WCAG 2.4.3) |
| BLD-AK | Billing, Limits and Performance, Choose an example | Fixed at 4a7d757. When the picker goes away, the page title takes the focus, and the next Tab lands on the page's first button. "Try again" on the "doesn't load" examples does the same. Was: blocking. Focus dropped to the top of the page (WCAG 2.4.3) |
| BLD-AL | The console and the playground while the organization is closed | Fixed at c2b4f18. The closed screen has its own title in all five languages, and each page's title comes back after reopening. Was: blocking. The page had no title (WCAG 2.4.2) |
| BLD-AM | Enterprise setup, two buttons | Fixed at c2b4f18. "Use them" and "Send it again" are named by their visible text in all five languages. Was: blocking. The names didn't contain the labels (WCAG 2.5.3) |
| BLD-AN | Docs, "Add another note", phone | Note. It is 36 px tall on touch. That is enough for WCAG 2.5.8, but the house rule is 44 px |
| BLD-AO | Policy, "Appeal: we have a question" | Fixed at 116ce48 (pull request 100). It now says who can answer, in all five languages. Was: a note only. Someone whose role can't answer wasn't told who can |
| BLD-AP | Docs, "Cursor did not open" notice | Fixed at d3d702f (pull request 115). Close sends focus back to "More ways to use this page" at every size, and the next Tab goes on from there. Was: blocking. Focus dropped to the top of the page (WCAG 2.4.3) |
| BLD-AQ | Docs, "Cursor did not open" notice | Fixed at d3d702f. Escape closes it and returns the focus. With the menu or the search open, Escape closes that first. Was: a note only. Escape did nothing while the notice covered controls that take focus (WCAG 2.4.11) |
| BLD-AR | Docs copy menu and page not found, phone | Closed at d3d702f. The four page links now take touches across the whole row, 72 px tall. The buttons look smaller than 44 px, but an invisible area around them takes touches across at least 44 px. My first check measured only what is visible |
| BLD-AS | Console and playground, page not found, not in English | Fixed at d3d702f. The page says it is English when the English text shows. Was: a note only. It still said it was Japanese, for example (WCAG 3.1.1) |
| BLD-AT | Leaked key and unusual use, not in English | Fixed at e44ee76. All 29 texts are translated in Japanese, Korean, French and Portuguese. Was: blocking. They were in English, and nothing marked them as English (WCAG 3.1.2) |
| BLD-AU | Notices with two or more buttons, phone and tablet | Fixed at 66f1565. The keyboard follows what is on the screen at 1440, 768 and 390 px, checked on the two key notices. Was: a note only. The main button was shown first but came second by keyboard |
| BLD-AV | "Create a replacement key" from the notice in the list | Fixed at 66f1565. Closing the form returns the focus to that button. Was: a note only. It went to "Create API key" |
| BLD-AW | Organization settings, the button that closes the organization, in Japanese and Portuguese | Fixed at 66f1565 (pull request 123). The button shows "閉鎖" and "Encerrar", which its name contains. Was: blocking. It showed the word for dismissing a dialog, so saying the visible word didn't press it (WCAG 2.5.3). My check at 2f32514 missed it |
| BLD-AX | "Rotate key" from the key list, in its row menu or a notice | Fixed at 6b19877 (pull request 126). Escape and Cancel return the focus to "More actions" at 1440 and 390 px, also when the disable dialog led there. From the key's own page the focus still returns to the button that opened it. Was: blocking. Focus dropped to the top of the page (WCAG 2.4.3) |
| BLD-AY | Key and router lists, copying an ID | Fixed at 321fc58. The menu stays open and the item itself says "Copied" or "Couldn't copy", which is also read out. Was: a note. The result was only read out, and nothing said when copying failed |
| BLD-AZ | API keys list, offline, with a key that is or may be public | Note. The buttons in the notice go off, but this list has no offline message, so nothing on the page says why, and the buttons point to a message that isn't there. Show the same offline message as the other pages. On the changed terms page, "Agree and continue" also points to a hint that is hidden while offline. Its offline message is still read out |
| BLD-BA | Ask AI, "Try again", "Answer again" and the suggested questions | Fixed at bef878d (pull request 132, not merged yet when checked). Each one moves the focus to the conversation, at 1440, 1024 and 390 px. Was: blocking. The button goes away when pressed, and on desktop the focus dropped to the top of the page (WCAG 2.4.3). The same code was there before live answers, and my check at e4b35f8 missed it |
| BLD-BB | Ask AI on tablets and phones, a source that leads to a section on the same page | Fixed at bef878d. The focus goes to the heading once the sheet has closed, and the next Tab goes to the first control after it, also when the same source is followed twice. A source on another page does the same. Was: blocking. The focus landed on the "Ask AI" button in the header (WCAG 2.4.3) |
| BLD-BC | Ask AI, status messages | Fixed at bef878d and aac5d97 (pull request 135), and checked again at 56ad6bd. "Reading the docs" and "Searching for" are in a status message outside the conversation, also for a search partway through an answer. A source for the page itself goes to its title without loading again, and the highlight has an outline in high contrast mode |
| BLD-BD | Ask AI, a source or button in the conversation has the focus while an answer arrives | Fixed at aac5d97, and checked again at 56ad6bd. The list stops following, the focused control stays where it is, and "Jump to latest" appears. Checked at 1440 and 390 px, with and without reduced motion. Was: a note. The control scrolled out of view |
| BLD-BE | Header on touch phones, docs pages at 320 to 360 px | Fixed at 56ad6bd. No page is wider than the screen: six pages in five languages at seven touch widths from 320 to 1024 px. At 320 px the language button's tap area in the docs header is 25 px wide, above the 24 px minimum but under our 44 px rule, because four buttons share the row. Was: a note. The menu button's invisible tap area made the page 6 to 9 px too wide |

What was checked:

- **Docs, 0d50d9f:** the automated rules on every docs page, half in dark and half in light, at 1440 and 390 px, with no contrast failures. Width at 320 px on every page. Tab and Shift+Tab on nine views at 1440, 720, 390 and 320 px, with no hidden stop.
- **Console, 66239cd and 31746d4:** the automated rules on 32 states and on project settings. Tab and Shift+Tab in both directions at up to four sizes. Creating, renaming, disabling, archiving, restoring, saving, filters, dates, search, errors and focus return by keyboard. Zoom to 400% and all five languages.
- **Model Routers and dialogs, f1040dc:** the automated rules on the list, a new router, a saved router, a missing router and open dialogs. Creating, choosing models, errors, testing, saving, undoing, deleting and dropped connections by keyboard. Tab in both directions at 1440, 720, 390 and 320 px, with no hidden stop. Five languages at 320 px, and WCAG text spacing at 390 px.
- **Security and the contract page, a2985ce:** the automated rules on Security, the audit log, all 15 contract examples and the open dialogs, in dark, and on six page views in light. Connecting a provider, requiring it, replacing codes, key rules, the hard cap, paying, disputing, ending, changing the contact and the log filters by keyboard. Saving with a dropped connection was checked in the hard cap and "stop requiring" dialogs only. Tab in both directions on four views at 1440, 720, 390 and 320 px, with no hidden stop. Five languages at 320 px, and WCAG text spacing at 390 px.
- **Company login and API status, e4ffcf5, and the retiring model page, f9f33ec:** the automated rules on every example in dark, and on eight views in light. Every step by keyboard, with errors, busy states, focus after each step and what is announced. A dropped connection in the cancel dialog only. Tab in both directions at 1440, 720, 390 and 320 px, with no hidden stop. Five languages at 320 px, where these pages stay in English and are marked `lang="en"`. WCAG text spacing at 390 px.
- **Policy, appeals and webhooks, 537b6d5:** the automated rules on every example in dark, and on six views in light. Every form, dialog, filter, row menu and secret step by keyboard, with errors, busy states, focus after each step and what is announced. A dropped connection when sending an appeal or an answer, disabling a key, creating a webhook and turning one off. Tab in both directions on seven views at 1440, 768, 720, 390 and 320 px, with no hidden stop. Six views in four languages at 320 px, where these pages stay in English and are marked `lang="en"`. WCAG text spacing at 390 px.
- **Changed terms, email settings and exports, bcfa8ea:** the automated rules on all 28 examples, the Home notices and the open dialogs in dark, and on eight views in light. Agreeing, reminding, switches, both email dialogs, new and monthly exports, splitting a large file, canceling and retrying by keyboard, with errors, busy states, focus and what is announced. A dropped connection when agreeing, changing the address, setting slow request emails, starting an export and turning monthly exports off. Tab in both directions on eight views and four dialogs at 1440, 768, 720, 390 and 320 px, with no hidden stop. Tap areas on an emulated phone. Four languages at 320 px, where these pages and dialogs stay in English and are marked `lang="en"`. WCAG text spacing at 390 px.
- **Policy and monthly exports, 3a5c948:** the automated rules on all 19 policy examples at 1440 and 390 px and three appeal forms at 390 px. Width at 1440, 768, 390 and 320 px, and one appeal in four languages at 320 px. Turning monthly exports off and saving them by keyboard, with and without a dropped connection.
- **ID check, gifts, sharing and reports, f279af1:** the automated rules on every ID check example, the gift, report and share steps, and the Shared and History lists in dark, and on the main views in light. Creating, copying, taking back and claiming a gift, four kinds of report, making a link and turning one off by keyboard, with errors, busy states, focus and what is announced. A dropped connection when creating, taking back and claiming a gift, sending a report and creating a link. Tab at 1440, 768, 720, 390 and 320 px. Four languages at 320 px, and WCAG text spacing.
- **Decisions and the Shared list, e46a991 and 828a4f0:** only translations and page data changed between the two. The automated rules on all 10 examples at 1440 and 390 px, every dialog in dark, and two examples and the list in light. The appeal, counter-notice, second review, claim and case dialogs, and turning a former member's link off and on, by keyboard, with errors, busy states, a dropped connection, focus and what is announced. Width at 1440, 768, 390 and 320 px, and in four languages at 320 px. WCAG text spacing at 1440 and 390 px.
- **The two fixes at bdc51a3:** the example picker by keyboard at 1440 and 390 px, also after sending an appeal. The Shared list in four languages at 1440 and 320 px, with two menus, two dialogs and the automated rules. The menu labels on three playground pages in four languages. The new performance page work in this commit was not checked.
- **The playground menu at 2f32514:** all eight items on seven playground pages in four languages at 1440 and 768 px, and in the phone menu on the Shared list at 390 px, with the automated rules on one page in each language. The example picker and the Shared list were checked again, because their translations changed in the same merge. The same merge translated the decision pages, so all 10 examples were checked in four languages at 1440 and 320 px, with the automated rules at 320 px and the appeal and claim dialogs open.
- **Keys, Billing, Limits, Members, Approvals, Organization, Overview, Performance and Enterprise, 2f32514:** the automated rules on every page and example at 1440 and 320 px in dark, on 18 views and seven dialogs in light, and on the open dialogs. Every form and dialog used here by keyboard, with errors, busy states, declined payments, focus after each step and what is announced. Going offline with 14 dialogs open. The same pages as Sam Ortiz and Dana Wells, who see less. Tab in both directions on seven views at 1440, 720, 390 and 320 px, with no hidden stop. Width at 1440, 768, 390 and 320 px, and 18 views in four languages at 1440 and 320 px. WCAG text spacing at 1440 and 390 px. Six views in high contrast colors. The receipt PDF files were not checked.
- **The live queue wait chart, 2f32514:** it holds still for people who ask for less motion. Otherwise it moves, Pause stops it, and the arrow keys read each point, which holds the chart in place. New points are not announced, so it doesn't interrupt. "View as table" shows the same numbers.
- **Rechecks, 4a7d757 and c2b4f18:** the example picker and "Try again" by keyboard on the three pages, at 1440 and 390 px in English and at 1440 px in Japanese. The title on five console pages and four playground pages in five languages, before closing, while closed and, in English, after reopening. The two Enterprise examples in five languages at 1440 px, with both buttons pressed in English. The automated rules found nothing on the screens where they ran.
- **What each role can do, c2b4f18:** 23 console and playground views as Sam Ortiz (viewer), Mei Tanaka (billing admin), Jonas Weber (developer) and Dana Wells (admin), with the automated rules at 1440 and 320 px and the width at 768, 390 and 320 px. Controls that are turned off stay in the tab order, do nothing when pressed, and give the reason and who can help as their description. In the Share menu, the reason is part of the item. Compare, Shared, Gifts, a gift's page, routers, webhooks, the project cap, the project switcher and the email change were used by keyboard. 16 views as the viewer in four languages at 1440, 390 and 320 px, and in light. The Share menu was also opened at 390 and 320 px in English and French. "Try again" on one failed model in Compare was not checked.
- **The newest merge, 5db9ace:** all 75 API reference pages in five languages, with the automated rules at 1440 px, the width at 768, 390 and 320 px, and a search for English text left in the translations. The rules named one thing, the Search button in the header, which was already on the published pages. One page was used by keyboard in English, Japanese and French. Billing, Limits, Keys, Members, the retiring model and all 15 contract examples as the viewer. The removed pages as the viewer, an admin and the owner, with an appeal sent for a person who left. The same views in four languages, down to 320 px. The page feedback form is the same as at e4b35f8.
- **Changelog, ffdb0ea:** the Changelog, Releases, the API reference home, one API page and the Overview in five languages, with the automated rules at 1440 and 320 px, the width at 768, 390 and 320 px, and a search for English text left in the translations. The feeds were not checked.
- **The copy menu and page not found, 6f4a1c0:** the menu at 1440, 1024 and 768 px and the phone sheet at 390 and 320 px, with the arrow keys, Escape, copying, focus return and the automated rules, in five languages. The notice after "Connect to Cursor", with every Tab stop while it is open. Four missing addresses in five languages, with the title, the language, the width down to 320 px, a slow device, scripts that fail and scripts turned off.
- **The notice and page not found again, d3d702f:** Close and Escape at 1440 and 390 px in five languages, and at 768 and 320 px in some, with the menu and the search open. The area that takes touches at 390 px. Page not found in the docs in five languages with the automated rules, and in the console and playground in two with scripts that fail.
- **The console changes in 0800ea4, checked at d3d702f, which has the same code:** the key search by keyboard at 1440 and 390 px, with typing, no results, clearing, Escape and what is announced, and both filters. The open search at 768, 390 and 320 px in five languages. The audit log filters in English and Japanese. The first view of 21 console pages, support and the playground in English and Japanese, with the automated rules at 1440 and 320 px and the width at 768, 390 and 320 px. The same 21 console pages in Korean, French and Portuguese at 1440 px. Sign-up, log in, company login and reset password in five languages at four sizes. The translated share images were not checked.
- **The newest key alerts, 66f1565:** the lists for a leaked key, a key that may be public, and disabling that fails or gets no answer, in five languages, with the automated rules and the width at 768, 390 and 320 px. By keyboard in English: dismissing, disabling, a failed try and trying again, no answer, an answer that comes by itself while the focus is elsewhere or on "Try again", and undoing "Mark as expected" from Settings. The missing answer also in Japanese and Portuguese. The key page for a possible leak in five languages. Four views in light. The button that closes the organization and its dialog in five languages. Other pages with two-button notices, such as Email settings and the contract page, were not opened again.
- **The new key menu and false alarms, 6b19877:** the menu in five languages, and by keyboard in English, with every item. Renaming with an empty name, a name in use, a failed save and trying again. Dismissing a possible leak and undoing it, on the list and the key's page. Rotating a key that may be public, then disabling the old key or keeping it longer, at 1440 and 390 px. The list as a viewer, who gets only the three items that read. Dismissing in all five languages, with the automated rules and the width at 768, 390 and 320 px.
- **Ask AI, last two notes, aac5d97:** a focused source or code block while a long answer arrives, then "Jump to latest". Asking again and typing a question, which still follow the answer. A search partway through an answer in English and Korean. The focus checks from bef878d again. No real screen reader.
- **Ask AI motion and the header, dbee4b2:** scrolling up while an answer arrives, by arrow key, Page Up, Home, Shift+Space and wheel, and "Jump to latest", with and without reduced motion. With reduced motion no movement was left. The focus checks from bef878d again. The language menu by keyboard at 1440 px on six kinds of page, with the automated rules, and opened at 768 and 390 px. The theme switch by keyboard in the footer and the account menu, and by touch size in the phone menu. Header tap areas at 320 px in French, Japanese and Portuguese. The blog has no language menu, because it is in English only.
- **Ask AI fixes, bef878d:** the buttons that ask again, sources on the same page, twice in a row, and on another page, a source for the page itself, closing the sheet, and "Search the docs", by keyboard at 1440, 1024 and 390 px, with and without reduced motion. The other page was reached by changing an address in the stand-in model's reply. The status messages in Japanese, and the outline in high contrast colors. The automated rules with an answer and after following a source. No real screen reader.
- **Ask AI with live answers, 01341ab:** with the stand-in model, not a real one. A long answer, a search, an error, answers turned off, stopping and trying again, by keyboard at 1440 px, with focus after each step. Scrolling up while an answer arrives and "Jump to latest". Numbered sources, their names and where they lead, on the same page at 1440, 1024 and 390 px and on another page at 1440 px. The automated rules in each state in dark, and for an answer, an error and answers turned off in light. Five languages at 320 px, touch areas and text spacing at 390 px, 400% zoom, and high contrast colors by eye. Not checked: a wide table in an answer, and a real screen reader.
- **Offline descriptions, copying and a retiring model, 321fc58:** every button that is off while offline, on 26 console views in English and Japanese, plus every policy and webhook example, the appeal form and one webhook in English, with the message it points to, and the automated rules in English. Six dialogs, five of them also after the connection returned. Copying a key ID in English and Japanese and a router ID in English, with a blocked copy. A router with a retiring model in five languages at 768, 390 and 320 px. Choosing the example, adding the new model and saving by keyboard, the same page offline, and as a viewer. Opening and closing Ask AI on the changelog at 1440 and 390 px. The descriptions were read from the page's code, not with a real screen reader.
- **Leaked key and unusual use, cad7c58:** both lists in five languages, and both key pages in English, with the automated rules and the width at 768, 390 and 320 px. "See where", the replacement form, "Mark as expected", "Undo", disabling, the row menu, the link from the list and the picker by keyboard, with focus after each step. A new key made from the leaked notice. At e44ee76, both lists, the key page, the dialogs and "Marked as expected" again in the four translations, with the automated rules and the width down to 320 px. Lost connection. On phones, the new text measures 5.42:1 or higher in dark and 5.7:1 or higher in light, and "by Runway" 9.52:1 and 6.92:1. Examples always show the owner's view, so other roles can't be checked here.
- **Page feedback form and Ask AI, e4b35f8:** Yes, No, sending with and without a note, sending again, a dropped connection and a pasted API key by keyboard, with focus and what is announced. The automated rules in each state, in dark and light. Five languages at 1440, 768, 390 and 320 px. Touch sizes, text spacing and high contrast colors. In Ask AI, a pasted key, an answer, and a question without an answer at 1440 and 390 px. The dimmed look of pills and text fields while disabled was looked at in dark, and stays readable.
- **High contrast colors:** the Shared list, counter-notice form, ID check, gifts list and report dialog, Usage, the playground, Model Routers, the contract page, company login, API status, the retiring model page, policy, webhooks, changed terms, email settings and exports, by eye. Lists and menus were measured at a2985ce.

Not checked: VoiceOver, NVDA or any other screen reader, Safari, Firefox and real phones. What a screen reader would hear is read from the browser's accessibility tree. The rows at 66239cd were not tested again at 31746d4.

### First check, commit 5b1e388

These results are replaced by the ones above.

Checked on 30 December 2026 on a local build of the pull request 7 branch in Chromium, not on the public address, which this machine cannot reach.

| Page | Flows | Phone | Tablet | Desktop | Open findings |
| --- | --- | --- | --- | --- | --- |
| Quickstart and Ask AI | DOC-1 | Fail | Fail | Fail | BLD-A |
| Sign-up | ACC-1 | Pass | Fail | Pass | BLD-A, at 200% and 400% zoom |
| API keys | KEY-1, KEY-list | Fail | Fail | Fail | BLD-B |
| Billing | BIL-1 | Pass | Pass | Pass | |
| Playground | PLY-1, PLY-3 | Fail | Fail | Pass | BLD-A |

Tablet means a 720 px wide window, which is also a 1440 px window at 200% zoom.

| ID | Where | Finding |
| --- | --- | --- |
| BLD-A | Quickstart, sign-up, playground | Fixed in 66239cd for the console and playground, and in 0d50d9f for the docs. Was: blocking. Moving back with Shift+Tab puts the focused control completely behind the fixed header, or behind the sticky section bar. This fails WCAG 2.4.11. Counts of fully hidden stops: quickstart 3 at 1440, 8 at 720, 10 at 320 by 256 and 3 at 390; sign-up 1 at 720 and 2 at 320; playground 2 at 720, 320 and 390. On a phone-size playground, "Demo outcome" also hides behind the Run bar when moving forward. Adding `scroll-padding-top` for the header and sticky bar, and `scroll-padding-bottom` for the Run bar, to `html` cleared all but one stop in a test: a code panel on the quickstart at 320 by 256 |
| BLD-B | API keys | Fixed in 66239cd. The button is now described by the dialog's title and text. Was: blocking. When the dialog changes to "Copy your key now", focus goes straight to "Copy key". That button has no description, and the dialog was already open, so a screen reader is likely to say only "Copy key, button". The person may not hear that the key exists or that it is shown once. "Close without copying the key?" has the same problem. Give the button that gets focus an `aria-describedby` that points to the dialog title and description, or move focus to the title as the other steps do |
| BLD-C | Playground, site and console menus | Fixed in 66239cd. The current page and chosen side now stand out. Was: a note. In high contrast colors, the chosen side of Original and Result, and the current page in the side menus, look the same as the others. Add an outline or underline in `forced-colors`, as the option buttons already have |
| BLD-D | Quickstart, sign-up, keys, billing, playground | Note. With only the text size doubled, some pages scroll sideways: up to 1444 px in a 1280 px window, and 464 px in a 390 px window in French. Page zoom is fine, so this does not fail WCAG 1.4.4 |
| BLD-E | Component page | Note. The sample "Copy sample key" button has a name that leaves out its visible label. No real page has this problem |
| BLD-F | Playground | Note. At 400% zoom, after Run the page opens with the progress bar behind the fixed bars. The run is still announced and Cancel run has focus |

What was checked:

- **Automated rules (axe):** all pages signed out in five languages in dark, and about 40 states in English, signed in, with dialogs, errors, menus and results, at 1440 px in dark and 390 px in light. No contrast failures. What remains comes from Base UI's hidden focus guards and from menus that open outside the page's landmarks, and needs no change.
- **Keyboard:** English at 1440 px, for sign-up, the whole key flow, buying credits, all four run outcomes, cancelling, code tabs and Ask AI. Every control was reachable, dialogs kept focus and returned it, and Escape worked. The Tab order was also walked in both directions at 1440, 720, 390 and 320 px.
- **Announcements:** queued, running, finished, blocked, failed and cancelled runs, a new email code, a copied key and a payment in progress all put text in a live region.
- **Zoom:** 200% (720 by 450) in English and 400% (320 by 256) in all five languages. Nothing scrolled sideways or was cut off.
- **Text spacing:** WCAG spacing at 1280 and 390 px lost no content that isn't already shortened by design.
- **High contrast colors:** every state at 1280 px was measured and nine were viewed.

Not checked: VoiceOver, NVDA or any other screen reader, Safari, Firefox, real phones, offline states, completing sign-up and terms from inside the playground, light theme by eye, and changes made after this commit.

## Design review

For each main screen, provide:

1. Mobile, tablet and desktop, in light and dark.
2. Focus, touch, loading, empty, error and permission states.
3. Reading order, heading levels and names for icon-only controls.
4. A reduced motion note for anything that moves.
5. A French or Portuguese version and a Japanese or Korean version of the template. For R1 and R2, these are layout tests at phone size with draft text marked as draft. Reviewed translations at all sizes are due in R3.

Contrast and layout can be checked from designs. Keyboard, screen reader, zoom and forced colors need the built pages, so passing a design review does not mean WCAG conformance. Before release, test with VoiceOver on Safari and iOS, NVDA on Firefox or Chrome, and TalkBack on Android.

### Pass and fail

Reviews follow the release order in the delivery plan, starting with R1. Each result covers one flow at one screen size, in one named version of the artboards.

- **Pass:** the five items above are present and no blocking finding is open.
- **Fail (blocking):** the design breaks a WCAG 2.2 A or AA criterion, or a requirement in this document, or a required state is missing.
- **Note:** an improvement or house rule that does not block. House rules marked above are notes unless the owning thread adopts them.
- **Not checked:** needs a built page. It is recorded as such, never as a pass.

A changed screen loses its pass and is reviewed again. Fixes are rechecked before the result changes.

### Results

| Flow | Artboards or files, version | Phone | Tablet | Desktop | Findings |
| --- | --- | --- | --- | --- | --- |
| DOC-1 to DOC-8, docs pages, menus, search, copy, releases, languages, feedback and analytics | `DOC-1-*` to `DOC-8-*`, files as of 30 December 2026 02:46 UTC, notes at commit 51848e6 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom are in the built page review |
| DOC-9, Ask AI | `DOC-9-*`, files as of 30 December 2026 02:46 UTC, notes at commit 51848e6 | Pass | Pass | Pass | Design only. The build hasn't been checked against the new notes |
| KEY-1 | `KEY-1-*` and `R3-KEY-1-*`, console round 6, files dated 29 December 2026 23:36 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| BIL-1 | `BIL-1-*` and `R3-BIL-1-*`, console round 6, files dated 29 December 2026 23:36 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-1 | `ACC-1-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-2 | `ACC-2-*`, images from console round 7, notes from round 8 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-9 | `ACC-9-*` and `R3-ACC-9-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-Home | `ACC-Home-*` and `R3-ACC-Home-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PRJ-1 | `PRJ-1-*` and `R3-PRJ-1-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-list | `KEY-list-*` and `R3-KEY-list-*`, console round 6, files dated 29 December 2026 23:36 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-4, KEY-4-detail | `KEY-4-*` and `R3-KEY-4-*`, console round 6, files dated 29 December 2026 23:36 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| BIL-4 | `BIL-4-*` and `R3-BIL-4-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| POL-1 | `POL-1-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-1 | `USE-1-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-3 | `USE-3-*` and `R3-USE-3-*`, console round 8, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-1, export menu | `R3-USE-1-01-*`, files dated 30 December 2026 01:50 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-4 | `R3-USE-4-*`, files dated 30 December 2026 01:50 UTC, offline screen 01:58 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-5 | `R3-USE-5-*`, files dated 30 December 2026 01:58 UTC, with the new `R3-USE-5-19` | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| USE-2 | `USE-2-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| LIM-1 | `LIM-1-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| LIM-2 | `LIM-2-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| LIM-3 | `LIM-3-*`, files dated 30 December 2026 01:26 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-2 | `KEY-2-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-3 | `KEY-3-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-5 | `KEY-5-*`, files dated 30 December 2026 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-6 | `KEY-6-*`, files dated 30 December 2026 01:26 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| KEY-7 | `KEY-7-*`, files dated 30 December 2026 01:26 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| BIL-1-page, BIL-2, BIL-5 | `BIL-1-page-*`, `BIL-2-*`, `BIL-5-*`. BIL-2 files dated 30 December 2026 01:26 UTC, BIL-5-06 and 07 dated 01:00 to 01:02 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| BIL-3 | `BIL-3-*`, files dated 30 December 2026 01:26 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PRJ-2, PRJ-3, PRJ-4 | `PRJ-2-PRJ-3-*`, `PRJ-4-*`, connections screens, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| INT-1, INT-2, INT-3 | `INT-1-*` to `INT-3-*`, connections screens, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ENT-1 to ENT-5 | `ENT-1-*` to `ENT-5-*`, enterprise screens, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-3, ACC-5, ACC-6, ACC-8 | `ACC-3-*`, `ACC-5-*`, `ACC-6-*`, `ACC-8-*`, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-4 | `ACC-4-*` and `R3-ACC-4-*`, files dated 30 December 2026 01:46 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| ACC-7 | `ACC-7-*` and `R3-ACC-7-*`, now called Email settings, files dated 30 December 2026 01:46 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| POL-2, POL-3 | `POL-2-*`, `POL-3-*`, `R3-POL-3-*`, `R4-POL-3-*`, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| Members | `R3-Members-*`, 30 December 2026 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-1 | `start`, `preset-open`, `sign-up`, `check-email`, `first-result`, files dated 30 December 2026 00:45 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-2 | `terms-*`, files dated 30 December 2026 00:45 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-3 | `ready`, `running`, `run-*`, `playing`, `original-shown`, `field-errors`, `outage`, files dated 30 December 2026 00:45 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-4 | `create-key`, `save-key*`, `copied`, `copy-failed`, `close-without-copying`, `menu-languages`, files dated 30 December 2026 00:45 UTC | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-10, and the page for a shared comparison (PLY-7) | `compare-*`, `shared-comparison-*`, files dated 30 December 2026 01:30 to 01:47 UTC, notes at commit 19f722b | Pass | Pass | Pass | Design only. The share dialog is in the next row. Keyboard, screen reader and zoom not checked |
| PLY-7, share menu and share dialog | `menu-share-*`, `share-form-*`, `share-ready-*`, `states-sharing`, files dated 30 December 2026 02:00 to 02:01 UTC, notes at commit bfb00c9 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-8, gifts | `gift-*`, `gifts-*`, `states-gifts`, files dated 30 December 2026 02:09 UTC, notes at commit 4b2ae40 | Pass | Pass | Pass | Design only. Keyboard, screen reader and zoom not checked |
| PLY-9, reports, and appeals (PLY-7) | `report-copyright-*`, `states-sharing`, `states-reports-and-appeals`, files dated 30 December 2026 02:09 UTC, notes at commit 4b2ae40 | Pass | Pass | Pass | Design only. Tablet is not drawn. It uses the same dialog as desktop. Keyboard, screen reader and zoom not checked |
| All emails | 138 emails, 5 languages. 134 built from commit c0fbb88, and ACC-7b, USE-5, USE-5b, USE-5c and USE-5d at 2f699ea. Phone is 390 px, desktop is 640 px, tablet does not apply | Pass | Not applicable | Pass | EM-A to EM-G are fixed. Email clients and screen readers not checked |

Design tokens passed on 29 December 2026, after the requested changes were rechecked. See "Design system tokens".

"In review" means a partial submission. It is not a pass.

#### Docs findings (DOC-1 to DOC-9)

Round 2 covers the drawings and notes named in the results table. I measured contrast on 221 of the 432 images: every main page at three sizes in both themes, the phone states of every flow, Ask AI at every size, and the desktop search, feedback and copy menus. I viewed about 90 of them: Ask AI on phones in both themes and at 768 and 1440 in one, the touch menus, search, copy, code, feedback and video states, and most page types on phones. The "scrolled" and "end" images were not opened.

No text is below 4.5:1, apart from text passing under a fade or behind an open dialog, and sending or turned-off controls. Field and button borders that need it are 3.16:1 or higher in light. The chart lines are 4.24:1 or higher in light.

| ID | Size | Status |
| --- | --- | --- |
| DOC-9-A | All | Fixed at 51848e6. The notes cover focus on opening, closing and after each action, the names of the icon-only buttons, the field and the conversation, and what is announced. Was: blocking |
| DOC-1-I | All | Fixed at 51848e6. A focused item scrolls 40 px clear of the fade |
| DOC-1-J | All | Fixed at 51848e6. Each change is announced, and progress at 25%, 50% and 75% only |
| DOC-1-K | Desktop | Fixed. `DOC-1-code-language-open-1440-dark`, exported 03:02 UTC, shows the keyboard highlight with a focus ring |
| DOC-1-L | All | Fixed in the notes, which now list eleven choices. The menu drawings show ten names |
| DOC-1-M | All | Fixed in the notes. "Ctrl K" shows on Windows and Linux |
| DOC-1-A | Tablet | Fixed. The light tablet version is drawn |
| DOC-1-B | All | Fixed. The clip has a caption that says what it shows, and Play and Pause are labeled buttons |
| DOC-1-C | Desktop | Fixed. More is a menu button beside the language tabs, after a divider |
| DOC-1-D | Phone, tablet | Fixed. The picker is named "Code language", and the code panel has a name, takes focus and shows a scroll bar |
| DOC-1-E | All | Fixed. Each copy button is named by its content |
| DOC-1-F | All | Fixed in the build. The drawing still has no column headers |
| DOC-1-G | All | Fixed at 51848e6. The whole row is one link, and the arrow is a decoration |
| DOC-1-H | All | Fixed. Focus, touch, search, copy failure and menu states are drawn, and the notes cover reading order, headings and reduced motion. French, Portuguese, Japanese and Korean are drawn at phone size |

#### Console findings

Round 2 has 322 images in each theme. I viewed 242 of the 644: all 109 dark phone images, all 106 light desktop images, 15 light tablet and 12 light phone images. I viewed them as contact sheets, and the longest pages were cut at the bottom. Dark desktop and dark tablet were not viewed. The images are rendered from the Paper code, and light is not in Paper yet.

The text and background color pairs these screens rely on measure 4.69:1 or higher in both themes. The lowest is white on the red "Disable key" button. Field borders measure 3.66:1 in light and 5.40:1 in dark.

| ID | Size | Needed before a pass |
| --- | --- | --- |
| CON-D | Phone | Fixed for every flow, including New project at 390 and 320 px |
| CON-E | All | Fixed for every flow. Was: annotations: option chips are radio groups with a group name. Icon-only controls have names, including each icon in the tablet rail. Repeated buttons name their item, such as "Rotate Render worker" and "More actions for Staging". Also focus return, heading levels, reading order and reduced motion |
| CON-F | Phone | Fixed for every flow. The KEY-list drafts cover the USE-3 list, the POL-1 drafts cover a single request, the ACC-1 drafts also cover ACC-2, and the BIL-4 drafts also cover ACC-Home, because they share a layout. One French or Portuguese and one Japanese or Korean layout test, with draft text |
| CON-G | All | Fixed for every flow. Was: annotate what is announced: loading, copied, creating, payment and offline messages. |
| USE-1-A | All | Fixed. Was: the table showed 8 of 30 days, left out Load test, and gave only the total on phones |
| USE-1-B | All | Fixed. Was: Custom dates had no error states |
| ACC-2-B | All | Fixed. Was: Log in, Send reset link and Save password had no busy, failed or too many tries behavior |
| PRJ-1-A | All | Fixed. Was: no rule for Escape, close or a missing answer while a project is being created |
| KEY-1-E | All | Fixed. Was: no way out if creating a key never gets an answer |
| BIL-1-C | All | Fixed. Was: focus would be lost when the bank result replaces the dialog |
| KEY-1-F | Tablet, phone | Fixed. Was: the current page and the chosen theme in the site menu were marked too faintly |
| KEY-list-A | All | Fixed. Was: the phone row link left out the key ending, and the notes did not say what opens a key's page |
| KEY-4-A | All | Fixed. Was: Rename and Disable had no failure states |
| ACC-1-A | All | Fixed. Was: the code boxes needed a note that they act as one labelled field |

Fixed since round 1: CON-A for the images viewed, CON-B (the current page now has a bar, 12.62:1 in light and 17.01:1 in dark), CON-C except the icon names now in CON-E, KEY-1-A, KEY-1-B, KEY-1-C, BIL-1-A except its announcement now in CON-G, ACC-1-B and ACC-2-A.

Light chart colors can stay. Blue against brown is 1.19:1 and brown against purple is 1.00:1, so the colors alone do not separate two touching segments. The white gap between segments does, at 3.7:1 or higher against every chart color, so it must stay at every size. The colors also stay apart in the color-blindness check. Purple segments are very thin, so people need the legend and the table to read them, which is why USE-1-A blocks.

Round 3 redraws KEY-1 and BIL-1 only. I viewed 127 of its 254 images, so that every size was seen once: light phone, dark tablet and dark desktop. I also read `accessibility-notes.md`. The French and Japanese drafts fit at 390 px, KEY-1-D and BIL-1-B are answered, and hiding the dialog while a payment continues is fine because the screen says so.

Round 3 notes that do not block: a message that receives focus should not also be announced, or it is read twice. Say where the payment result appears once the dialog is hidden.

Round 4 passes KEY-1 and BIL-1. I viewed 140 of the 280 images, so that every screen and size was seen once: dark phone, light tablet, light desktop and the four light 320 px screens. After 30 seconds without an answer, a new screen says the key may exist and leads to the key list. Focus moves to the new title when a payment result arrives, and stays put if the dialog was hidden.

One note that does not block: on phones the main button is drawn above Cancel, but the notes put Cancel first in the reading order. Make the order in the code match what is drawn.

Round 5 covers the key list, the page for one key and the new site menu. I viewed 86 of the 172 key list and key page images, so that every screen and size was seen once: light phone, dark tablet and light desktop. I also viewed the site menu at both sizes in both themes, and KEY-1-22 and BIL-1-20 at 390 px in both themes. The key list and key page have no blocking design problem so far, but they can't pass until the language drafts, the Rename sheet at 320 px and with the keyboard open, and the missing failure states are there.

Round 6 passes KEY-1, BIL-1, KEY-list and KEY-4. I viewed 115 of the 230 key list and key page images, 60 of the 120 usage images and 140 of the 280 KEY-1 and BIL-1 images, so that every screen and size was seen once. The menu bar now measures 11.91:1 in light and 17.07:1 in dark at 390 px, and the ring on the chosen theme 9.83:1 or higher. The usage table has every day and every key, and phones compare one key with the total. The French and Japanese drafts fit at 390 px.

Round 6 notes that do not block: in the French usage draft, the scale beside the chart still uses English number format. On phones, name the button that closes the key search, and keep a sign that a search is on after it closes, as the wider sizes do with "Search: billing".

Round 7 passes USE-1, ACC-1, ACC-Home and BIL-4. I viewed 206 images: every ACC, PRJ-1 and BIL-4 screen and size in one theme (191 of 382), and the 15 new or redrawn usage images. No blocking design problem was found in ACC-2, ACC-9 or PRJ-1. They wait for the items above.

Round 7 notes that do not block: the footer button that shows "Device" should be named "Theme, Device". In ACC-1, describe an empty project name and a wrong code that is being checked, as the other forms do.

Round 8 passes ACC-2, ACC-9, PRJ-1, POL-1 and USE-3, so every first release console flow now passes the design review. I viewed 158 of their 316 new images, so that every screen and size was seen once. ACC-1, ACC-Home, BIL-4 and USE-1 were exported again with small wording changes, so I also viewed 157 of their 314 images, and they still pass. Status words measure 6.63:1 or higher in light and dark. New requests don't move the row someone is on, and the list can be paused.

Round 8 notes that do not block: name the Show button "Show what you sent", because "Show" alone says little in a list of buttons. In the signed-out support form, describe a missing or wrong email address. Say what happens when a support message gets no answer after 30 seconds, as other forms do.

Later releases, 30 December. For the console flows exported at 01:00 UTC, I viewed light phone, dark tablet and light desktop images, not every image in both themes. Some LIM-2 images were viewed in the export before this one, which had the same screens. The written notes cover the 30-second rule and focus after a failure. In USE-2, the paused and offline chart lines were faded to 2.1:1 and now measure 4.4:1 or higher in both themes.

| ID | Flow | Status |
| --- | --- | --- |
| KEY-6-A | KEY-6 | Fixed. The notes cover saving, a failed save and 30 seconds with no answer |
| BIL-3-A | BIL-3 | Fixed. Focus goes to Pay with and the message is read as an alert, as BIL-3-10 shows |
| LIM-3-A | LIM-3 | Fixed. Withdraw request asks first in LIM-3-10, and LIM-3-11 shows the result |
| ACC-7-A | Account menu, desktop | Fixed. The chosen theme has an outline of about 3:1 or more against its group, in both themes |
| ACC-7-B | Notifications, all sizes | Fixed. The notes now cover the names, focus, announcements, failed saves, the 30-second rule and the 44 px tap areas |
| USE-4-A | Overview, offline, all sizes | Fixed. The message says the buttons on the page are off, and the notes tie each one to it |
| USE-5-A | Exports, both dialogs, all sizes | Fixed. The notes cover starting, a failure, 30 seconds with no answer, and focus after Turn on, Save and Turn off |
| USE-5-B | New export, starting, all sizes | Fixed. Every choice looks off, and the chosen one keeps its check mark and outline. The same change in KEY-1-15, KEY-3-02 and BIL-1-11 passes too |
| USE-5-C | Exports, all sizes | Fixed. Every button in the list is named with its file, and buttons that are off point to the offline message |

Notes on BIL-2 that do not block: when the screen is short, the fixed footer with the autobilling terms should scroll with the form, because it takes about 40% of the sheet at 320 by 568. Show the same terms in the tablet dialog, where they are missing.

Both notes on ACC-4 are in: buttons that are off point to the offline message or the red notice. The light phone images now all say "Check the box to continue". For ACC-4 and ACC-7 I viewed light phone, dark tablet and light desktop images, plus both 320 px images, not every image in both themes.

For the overview, exports and export menu I viewed light phone, dark tablet and light desktop images, plus the 320 px images, not every image in both themes. In the 01:58 UTC files I viewed the changed screens and a sample of the other export screens. The two largest chart colors measure 4.15:1 or higher in light and 4.85:1 or higher in dark, and the gap between projects is there in both.

#### Playground findings (PLY-1 to PLY-4)

Round 2 covers the finished screens. I viewed 135 of the 171 images: every phone and desktop screen in at least one theme, every tablet screen in one theme, both 320 px screens, the three focus and motion boards, and the state boards for sign-up, terms, ID checks, runs, failed runs, keys and credits. I did not open the boards for sharing, gifts, imports and reports. They belong to later flows, as do the compare, shared, gift and import screens, so those have no result yet.

**Contrast passes in light and dark.** I sampled pixels in 31 of the images. Text measures 5.12:1 or higher, and the lowest is the label on the dark blue Run button. Field borders are 3.63:1 or higher, the chosen side of "Original / Result" 3.66:1, the video track 3.68:1, focus rings 5.61:1, and error text 9.61:1. Disabled buttons also stay above 5:1.

| ID | Size | Status |
| --- | --- | --- |
| PLY-A | All | Fixed for light versions. What is left is in PLY-J and PLY-K |
| PLY-B | Tablet | Fixed. The icon strip opens to show its labels |
| PLY-C | All | Fixed. The chosen side has a border, and the chosen language has an underline |
| PLY-D | All | Fixed. Names are on the focus board |
| PLY-E | All | Fixed. Every result has a text description that starts as its prompt |
| PLY-F | All | Fixed. Queued runs say "Queued. Waiting for a free slot. 84 credits reserved." |
| PLY-G | Phone | Fixed. Run opens the Result tab, focus stays on the button, and the bar does not cover the field with the keyboard open |
| PLY-H | All | Fixed. Focus is drawn on fields, the upload button and a menu item. Tabs and buttons use the same `--focus-ring` from the design system |
| PLY-I | Phone | Fixed. The French and Japanese drafts fit at 390 px |
| PLY-J | Tablet | Fixed. The dialogs, a run in progress and the field errors are drawn at 768 px |
| PLY-K | Phone | Fixed. A queued and a failed run are drawn at 390 px |
| PLY-1-A | All | Fixed on the sign-up state board |
| PLY-3-A | All | Fixed. Focus lands on the first field with a problem |
| PLY-4-A | All | Fixed. The full key is shown, wrapped, at every size, with its failed copy |

Notes that do not block:

- The focus board sends focus to a dialog's title, but sign-up and create key are drawn with focus in the first field. Either works. Pick one and write it down.
- `playground.md` says the progress bar stays still with reduced motion, and the motion board says it grows in steps. Steps are better, because they show progress.
- On phones and tablets "More" is off the edge of the language tabs. Add a fade or a cut-off label so people know the row scrolls. "More" is a menu button with its own Tab stop, not one of the tabs.
- On phones, Create has no visible page title. Keep the level 1 heading for screen readers.
- Some state cards have a disabled Continue or Agree button with no reason. Add "Check the box to continue", as the full terms screen does, and keep the button focusable.

#### Share dialog findings (PLY-7)

I reviewed the share menu, every `share-form` and `share-ready` image, and the share and link-ready drawings on the `states-sharing` board, which is dark only. The report and removal forms on that board were not part of this review. Contrast is fine: checkbox outlines measure 3.5:1 in dark and 3.3:1 in light, and "Create link" while off measures 6.5:1. The menu has no problems.

| ID | Size | Needed before a pass |
| --- | --- | --- |
| PLY-7-A | Phone, tablet | Fixed. The comparison form is drawn at 1440, 768 and 390 px in both themes, and at 320 px. The form scrolls, and the title, Close and the buttons stay in view |
| PLY-7-B | All | Fixed. The link-ready step has Done and Close, and the gift link step has Done |
| PLY-7-C | All | Fixed. The notes and drawings cover creating, a failed link, 30 seconds with no answer and a failed copy. Create link shows its reason beside it |
| PLY-7-D | All | Fixed. The description is optional, and each video is named by its place and model, such as "Video 1 of 2, Gen-4.5" |

#### Gift and report findings (PLY-8, PLY-9)

I viewed every `gift` and `gifts` image and the three boards, which are dark only. Text and field contrast is fine. For the fixes at 4b2ae40 I viewed the new form images, the Gifts, History and Shared lists at 390 px, and both changed boards.

| ID | Size | Needed before a pass |
| --- | --- | --- |
| PLY-8-A | All | Fixed. The chosen filter has a border of 3.66:1 in light and 6.5:1 in dark, measured on Gifts, History and Shared at 390 px. Was: blocking, a fill of 1.12:1 and 1.27:1 only (WCAG 1.4.11) |
| PLY-8-B | All | Fixed. The notes and nine new cards cover creating, taking back and claiming: working, failed, and 30 seconds with no answer. Each message says where the credits are |
| PLY-8-C | All | Fixed. The row menu is named with its gift and date, focus after a gift is taken back is set, and filters announce their result. The form is drawn at 390 and 320 px |
| PLY-9-A | Phone, tablet | Fixed. The copyright form is drawn at 390 px in light and 320 px in dark, top and end. The title, Close and the buttons stay in view, and scroll with the form when zoomed far in |
| PLY-9-B | All | Fixed. The notes cover sending, a failed send and 30 seconds with no answer, and say whether the page is hidden |
| PLY-9-C | All | Fixed. Each field has its own message, focus goes to the first one, no reason is chosen at the start, and contact fields can be filled by the browser |
| PLY-9-D | All | Fixed. The box is cleared when the statement changes, and the change is shown and announced politely |

The three child safety cards for sending, failed and no answer now have the line about emergency services and a visible Close, checked at commit 7b97c99. While a report is sending, Close takes the place of Back.

#### Compare findings (PLY-10)

I viewed every Compare screen at phone size in light and tablet size in dark, three of the seven at desktop size, and the shared comparison page at every size. The share dialog was not reviewed. Every finished result now has its own sound button, and all start muted.

| ID | Size | Status |
| --- | --- | --- |
| PLY-10-A | All | Fixed. The notes name each repeated button and each result with its model |
| PLY-10-B | All | Fixed. The notes have a table of where focus goes and what is announced |
| PLY-10-C | Phone | Fixed. Finished results are drawn in French at 320 px, and choosing models in Japanese at 390 px. Longer words fit |

Contrast passes in the images sampled: small text is 6.26:1 or higher, and the sound icon is 13.83:1 or higher.

Notes that do not block: in dark, the played and unplayed parts of the Play in sync track are 2.75:1 against each other. The time beside it says the same, but a darker unplayed part would reach 3:1. The shared comparison has a fixed bar at the top and the bottom on phones. On a short screen or at 400% zoom, let them scroll with the page.

#### Email findings

Round 7 passes ACC-7b, USE-5b, USE-5c and USE-5d, which are new, and USE-5, which has a new Size row, at commit 2f699ea. I ran 25 HTML files in five languages. Text contrast is 6.12:1 or higher in light and 5.42:1 in dark. Nothing scrolls sideways and no label covers its value with text at 200%, from 320 to 640 px. Each has a title in its own language, the right `lang` and one level 1 heading. I looked at four of them at 390 px. The other emails were not run again.

Round 6 passes the emails at commit 2039cea, and again at 21b4b0f, which changes only sample numbers in BIL-4a, BIL-4b and USE-4. I rebuilt all of them and reran every check both times. With text at 200%, no label covers its value and nothing scrolls sideways at 320, 360, 375, 390, 412, 430 or 640 px. Text contrast is 5.63:1 or higher in light and 5.42:1 in dark. I also looked at KEY-6 in English and USE-4 in Japanese at 390 px, and PLY-7b in Portuguese at 320 px, all with text at 200%.

Round 6 notes that do not block: "Production", "Storyboard" and "Removed" still break inside the word at 200%. At 320 px with text at 200%, the buttons in the Portuguese PLY-7b and PLY-7c run a few pixels past the text column, but nothing is cut off.

Round 5 ran the 660 HTML files again at commit a0b607b. Nothing runs off the side at 320, 360, 375, 390, 412 or 640 px with text at 200%, or at 320 and 390 px without it. The lowest contrast is unchanged. The fix for EM-F caused EM-G. One note: with text at 200%, some labels break inside a word, such as "Reporte" and "d" in KEY-4c. Nothing is lost, so this is not a failure. Stacking the label above its value on all phones, not only below 360 px, would solve it and EM-G together.

Round 4 ran 660 HTML files (132 versions in five languages, commit f717c20) in Chromium, and I looked at ten screenshots, including five of the emails with new text. The lowest contrast is still 5.63:1 in light and 5.42:1 in dark. The buttons in PLY-7b and PLY-7c now hold their text at 320 px with text at 200%. Keeping names on one line caused EM-F, which was not there at b1db126.

Round 3 ran 650 HTML files (130 versions in five languages, commit b1db126) in Chromium, and I looked at five screenshots. The lowest text contrast is 5.63:1 in light and 5.42:1 in dark. Nothing makes the page scroll sideways at 320 px, or at 320, 390 and 640 px with text at 200%. One note: at 320 px with text at 200%, the button text in PLY-7b and PLY-7c in Brazilian Portuguese is slightly wider than its button.

Round 2 ran 565 HTML files (113 versions in five languages, commit 79bfae3) in Chromium. Nothing runs off the side at 320 px, or at 390 and 640 px with text at 200%. At 320 px with text at 200%, detail tables split some words, and one email (PLY-7b in Brazilian Portuguese) is 13 px too wide. This is a note, not a failure.

Round 1 ran 465 HTML files (93 emails) and looked at 11 screenshots. Each file has the right `lang`, a title, one level 1 heading, image alt text, marked layout tables, row headers in detail tables and a plain text version. The lowest text contrast was 5.63:1 in light and 5.42:1 in dark. EM-E is the exception found in round 2. Status is given in words, and the smallest link target is 30 px tall.

| ID | Size | Needed before a pass |
| --- | --- | --- |
| EM-G | Phone | Fixed at 2039cea. Was: Blocks. With text at 200%, a name in the label column covers the start of its value. It happens in KEY-6 ("Production web") and USE-4 ("Storyboard app") in all five languages from 360 to 412 px, by 19 to 44 px. In labels, leave names out of the one-line rule. On a scratch copy that brought every count to zero |
| EM-F | Phone | Fixed. Was: with text at 200%, "Production web" and "Storyboard app" could not break in the detail table, so 24 emails ran off the side at 360 to 390 px |
| EM-E | Phone, desktop | Fixed. Was: In dark mode, the list text in ACC-1b and DOC-4 was 1.51:1 in every language |
| EM-A | Phone, desktop | Fixed. Was: With text at 200%, content runs off the side in 182 of 465 files at 390 px and 9 at 640 px. Without larger text, 6 files are too wide at 320 px, by 2 to 15 px. Adding `table-layout:fixed` to the full-width layout tables brought every count to zero |
| EM-B | All | Fixed. Was: Titles join their last words with non-breaking spaces. At 200%, once EM-A is fixed, this splits a word in the middle, as in "tomo" and "rrow" (KEY-5b). Use normal spaces, or join only short words |
| EM-C | All | Fixed. Was: The three steps in ACC-1b are paragraphs with typed numbers. Use an ordered list. The updates in DOC-4 should be a list too |
| EM-D | All | Fixed. Was: The "Copy gift link" button in PLY-8b is a link, and an email cannot copy. Say what it opens, such as "Get gift link" |

In round 1, the six files too wide at 320 px were BIL-3a, PLY-2b, POL-2a and PRJ-2 in Japanese, and DOC-4 and PLY-2a in Brazilian Portuguese.

Notes that do not block: footer text is 14 px and its links are 30 px tall, against house rules of 16 px and 44 px. Five emails still show placeholders such as `{model}`, so test them with the longest real names. The sign-up code is shown as "4821 9036", so the code field must accept a pasted space.

Not checked: screen readers, and real email clients, including clients that invert colors. Text size was tested by doubling every font and line height in the browser, which clients may do differently.

WCAG references: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [What's new in 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
