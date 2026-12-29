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
| V11 | Content | No lorem ipsum, "Label" or "User name". Names, dates, model IDs, prices, totals and charts agree with each other and with Runway's public docs. Proposed features are labeled in the documentation |
| V12 | Text fit | No accidental ellipsis, single-word last line in a heading, or label wrapping inside a button. Long names and 40% longer text still fit |
| V13 | Brand | "Runway", not "RunwayML" or "Runway AI", outside URLs and code. Wordmark at least 24 px high, never beside the symbol |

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
| Touch area on phones | 44 × 44 px, even when the visible control is smaller |

Where accessibility and Runway's own value conflict, accessibility wins. Use `focus-solid` and `control-border-accessible`, not `border-focus` and `control-border`.

## How results are recorded

Each finding names the file, element, check, measured value and expected value: "`KEY-1-create-key-default-390-dark.png`, Create button, V5: 36 px high, expected 40."

- **Pass:** V1 to V13 all pass. Open V14 to V17 notes are listed.
- **Fail:** any of V1 to V13 fails. The owning thread fixes it and sends the new export, and the same check runs again along with its neighbors.
- **Not reviewed:** no export yet, or a size or theme is missing. This is never counted as a pass.

`scripts/visual-audit.mjs` measures V1, V2, V3, V5, V6 and V10 on built pages and HTML exports. The other checks, and all image-only exports, are reviewed by eye and by measuring the image.

## Results

Recorded per flow ID and screen size, in release order. The first-call demo waits on DOC-1, KEY-1 and PLY-1 to PLY-4, so those come first.

| Flow or surface | Files checked | 390 | 768 | 1440 | Open findings |
| --- | --- | --- | --- | --- | --- |
| DOC-1 | 5 files, 29 December 2026: 1440 dark and light, 768 dark, 390 dark and light | **Fail** | **Fail** | **Fail** | 8, listed below. 768 light was not supplied |
| KEY-1 | 10 files, dark only, 29 December 2026 | **Fail** | **Fail** | **Fail** | Console findings 1 to 9 |
| ACC-1 | 9 files, dark only, 29 December 2026 | **Fail** | **Fail** | **Fail** | Console findings 1 and 6 |
| ACC-2 | 7 files, dark only, 29 December 2026 | **Fail** | **Fail** | **Fail** | Console findings 1 and 6 |
| BIL-1 | 12 files, dark only, 29 December 2026 | **Fail** | **Fail** | **Fail** | Console findings 1 to 7, and 9 |
| PLY-1 to PLY-4 | None yet | Not reviewed | Not reviewed | Not reviewed | |

Rows are added as other flows, emails and the demo are submitted.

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

The design system thread settled the shared values the same day. The table above and the component sizes use its answers.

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

### Paper files

| File | Checked | F1 | F2 | F3 | F4 | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Design system | 29 December 2026, from `design-system/file/` | Pass | Pass | Pass | Pass | All 19 flat color swatches in each theme match the tokens within 1 per channel. Page positions come from the thread's own list, not a direct look at Paper |
| Brand guidelines | 29 December 2026, from `brand/file/` | Pass | Pass | Pass | Open | F4 waits on one rule for group labels, below. Shared cover parts sit exactly where they do on the design system cover. Every color swatch matches the tokens within 1 per channel. Positions come from the thread's own list |

### Brand guidelines pages, 29 December 2026

All ten guide pages were viewed. The early art on the Imagery page is a known gap and isn't counted. Open findings:

1. The Color page says one blue button per view. The Layout page says one main button per area. There should be one rule.
2. The Layout page's sizes don't include the values settled today: field, notice and code panel sizes, and 360 px dialogs only for a yes or no question.
3. The Typography page gives page titles as 36 px. Console page titles are 24 px, and the quickstart title is 28 px on phones.
4. Group labels have a white fill, but `paper-files.md` says no fill. The brand file is also missing from that standard's file table.

The Icons page asks for company names in text without logos, so the Google and Apple sign-in buttons are right as drawn.

### Components page, 29 December 2026

Checked from the component and shell images in `design-system/file/`. The page isn't passed yet.

| # | Check | Finding | Expected |
| --- | --- | --- | --- |
| 1 | V4 | In the phone sheet, the close icon sits about 8 px lower than the title. In the modal and drawer they line up | Lined up |
| 2 | V1 | The disabled tab label is about `#a1a1a4` in light, which is `text-disabled`. Disabled buttons, fields and choices use the darker label | `text-tertiary` |
| 3 | V13 | The site header sets "Dev" in gray type beside the wordmark | The Runway Dev lockup |

What passes: 40 px buttons have a 12 px radius and 40 px fields 10 px. The 32 and 28 px sizes have 8 px. The modal, confirmation, drawer and toast widths match. The shell surface has a 16 px radius. The page shell in light and the 390 shell were not exported, so they are not reviewed.

Both suggestions on the design system file were fixed and re-checked the same day: the type sample now shows all 12 sizes, and the standard allows its Start here page to link to every file.
