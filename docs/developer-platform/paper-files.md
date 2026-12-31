# Paper file standard

How the Runway Dev files in Paper are named, ordered and laid out. It follows the Fair Case files, with Runway's type and color.

The [Design system file](https://app.paper.design/file/01MB1TDEFF08Y0Z3KSX42XX553/Pa2) is the working example.

## Files

All files are in the [Runway Dev folder](https://app.paper.design/files/01MB1V03225464TKAN3D6T4AXR).

| File name | Cover title | Cover purpose line | Cover icon |
| --- | --- | --- | --- |
| Runway Dev · Design system | Design / system | Foundations | `swatch-book` |
| Runway Dev · Brand guidelines | Brand / guidelines | Foundations | `badge-check` |
| Runway Dev · Docs site | Docs / site | Developer platform | `book-open` |
| Runway Dev · Console | Console | Developer platform | `layout-dashboard` |
| Runway Dev · Playground | Playground | Developer platform | `play` |
| Runway Dev · Emails | Emails | Developer platform | `mail` |

A slash marks the line break. Use sentence case.

## Pages

Keep pages in this order. A divider separates the three groups.

| Group | Page name | Paper icon |
| --- | --- | --- |
| Start | `00 · Start here · 2026-12-29` | `arrow` |
| Current work | `01 · {Area} · 2026-12-29`, then 02, 03 and so on | `design`, or `swatches` for foundations |
| Archive | `99 · Archive (superseded and alternates)` | `paper` |

- The date is the day the page last changed, as year, month, day.
- Number current pages in the order a person would use the product.
- If one option was chosen from several, name it `01 · {Area} · Selected · {date}` and use the `check` icon. Move the others to the archive.

## Start here page

| Artboard | Position | Size |
| --- | --- | --- |
| `Cover · {File} · File thumbnail` | left -1680, top 0 | 1440 × 900 |
| `Start here · {File}` | left 0, top 0 | 1000 wide, height fits |

The Start here card says what the file is for, then lists each page with one line about it and its Paper link. The archive comes last. The Design system file also links to the other five files, because it is the way in to the whole set. It has 48 padding, 32 between sections, a 16 radius and a `bg-primary` fill. The title is 36 / 44, the text 16 / 26, row names 16 / 26 semibold, row notes 14 / 22 and links 13 / 20.

## Artboard names

`{Flow ID} {Screen} · {state} · {width} · {theme}`

For example, `KEY-1 Create key · default · 390 · dark`.

- Use the flow IDs from the product plan. Leave the ID out if the screen has none.
- Name the state in plain words, such as `default`, `empty`, `loading` or `error`.
- Emails can use `light` and `dark` for the mail app's theme.
- Name group labels `Label · {Group}`.
- Don't leave "Frame 12", "Untitled" or "copy" in a name.

## Layout on the canvas

| What | Value |
| --- | --- |
| First group | Starts at left 0, top 0 |
| Group label | 1440 × 80, white fill so the text reads on Paper's dark canvas, at the left edge of its row |
| Label text | Title 36 / 44 and one line at 16 / 26, in `light-text-primary` and `light-text-secondary` |
| Label top to artboard top | 120 |
| Gap between artboards in a row | 80, so a 1440 artboard steps by 1520, 768 by 848 and 390 by 470 |
| Bottom of the tallest artboard to the next label | 240 |

- One row holds one screen in one state: 1440 dark, 1440 light, 768 dark, 768 light, 390 dark, 390 light. Skip sizes that don't exist.
- Rows follow the flow from top to bottom.
- Align the tops of all artboards in a row.
- Leave no empty artboards, overlaps or loose layers.

## Archive

Move replaced work to page 99 instead of deleting it. Group it by the page it came from. Give each group a label with the date, the reason and a link to what replaced it. If the archive is empty, say so on the page.

## Cover

Use [paper-cover.jsx.txt](paper-cover.jsx.txt) and change only the title, purpose, status, date and icon.

| Part | Size | Position and color |
| --- | --- | --- |
| Artboard | 1440 × 900 | 96 padding, `bg-base` |
| Icon | 72 × 72, 1.5 stroke | Left 96, top 96, `text-accent` |
| Status | 40 / 48, medium, -0.02em | Right 96, top 96, `text-primary` |
| Date | 32 / 40, regular, -0.02em | Right 96, top 144, `text-secondary` |
| Purpose | 32 / 40, medium, -0.02em | Left 96, top 256, `text-accent` |
| Title | 136 / 136, regular, -0.04em | Left 96, top 312, `text-primary`, two lines at most |
| Runway wordmark | 212 × 48 | Left 96, bottom 96, white |
| "Independent concept by Andrew Ulloa" | 24 / 32, regular | Right 96, bottom 96, `text-secondary` |

All text is Geist. The status is `In progress`, `Ready for review` or `Active library`. The date reads `Cover reviewed 29 Dec 2026`.

Add nothing else to the cover. Don't retype or redraw the wordmark, and don't put the Runway symbol beside it.

## Before review

- [ ] The cover matches the template.
- [ ] Pages and artboards follow the names and order above.
- [ ] Gaps match the layout table, with no empty artboards or overlaps.
- [ ] The Start here links open the right pages.
