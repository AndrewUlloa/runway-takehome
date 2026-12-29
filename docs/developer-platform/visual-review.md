# Visual review

The pass or fail standard for every screen, card, email and built page of the developer platform. The reviewer does not draw. Flow gaps and accessibility are reviewed separately, and a design is done only when all three reviews pass the same version.

**Reference, in this order:** the current `design-system/tokens.json` and icons, then `design-system.md`, then Runway's live product. If a token changes, the new value applies to anything not yet passed, and passed screens are checked again.

## Submitting a screen

1. Export to `/mnt/project-files/developer-platform/{surface}/screens/`, where surface is `docs`, `console`, `playground`, `emails` or `cards`.
2. Name files `{flow}-{screen}-{state}-{width}-{theme}.png`, for example `KEY-1-create-key-default-390-dark.png`.
3. Export at exactly 2x, uncropped, with nothing overlapping the artboard. A 390 px artboard gives a 780 px file.
4. Put the artboard's code or computed styles beside the image if Paper gives them to you. Pixels show that something is off, and styles show the exact value.
5. Send the reviewer the file names. State what is intentionally different from the checklist, and why.

Sizes are 390, 768 and 1440 px wide. Emails are 390 and 640 px. Open Graph images are 1200 × 630 px.

**Themes.** Every distinct screen needs light and dark at 1440 and 390 px. At 768 px, and for a state that changes only part of a screen, one theme is enough if its components already passed in both. Emails need a light and a dark client.

## Checklist

Tolerance is 0 px in code and 1 px when measured from an image. Colors must match exactly in code, or within 2 per channel in an image.

### Blocks a pass

| ID | Check | Passes when |
| --- | --- | --- |
| V1 | Color | Every flat color is a token used for its named role. No untokened hex values. Photos, generated media and card art are exempt |
| V2 | Type | Geist or Geist Mono, with a fallback for Japanese and Korean. Every size and line height is a pair below. Weight is 400, 500 or 600 |
| V3 | Spacing | Padding and gaps are 0, 1, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48 or 64 px. Space left over from centering or filling is exempt |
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

| Component | Size |
| --- | --- |
| Side navigation | 240 px wide, 36 px rows, 48 px when collapsed |
| Docs header | 72 px, and 56 px on phones |
| Dialog, drawer, toast, modal | 360, 400, 480 and 640 px wide |
| Modal | 20 px radius and padding |
| Card | 16 px radius, with 12 px on media inside |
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
| DOC-1 | None yet | Not reviewed | Not reviewed | Not reviewed | |
| KEY-1 | None yet | Not reviewed | Not reviewed | Not reviewed | |
| PLY-1 to PLY-4 | None yet | Not reviewed | Not reviewed | Not reviewed | |

Rows are added as other flows, emails, card art and the demo are submitted.
