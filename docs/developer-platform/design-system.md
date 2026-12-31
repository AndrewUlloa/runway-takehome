# Runway Dev design system

We build on the design system Runway already uses in its app and developer site. The tokens, 133 icons and a specimen page live in `design-system/`. The same values are loaded in the Paper file [Runway Dev · Design system](https://app.paper.design/file/01MB1TDEFF08Y0Z3KSX42XX553).

Everything here was read from public pages on 29 December 2026, in a guest session. We didn't inspect the signed-in developer console, so check its layouts before claiming an exact match.

## What we chose

**Runway has two sets of tokens in public view.** The app and `dev.runwayml.com` share a system named Arche. The docs site uses an earlier-looking set with a different gray ramp. We use Arche, because the docs, console and playground should feel like one product. That the docs set is older is our inference.

**The Cutroom tokens were only a partial match.** Its sidebar geometry and motion were measured from Runway. Most of its semantic colors, including the green accent, were chosen for Cutroom. They stay in Cutroom and are not used here.

**Runway's docs already run on Astro and Starlight**, so an Astro docs site fits its current stack.

## Use it

### Astro

Import `design-system/tokens.css` once, in the root layout. Dark is the default. Set `data-theme` on `<html>` to `light`, `dark` or `system`.

```css
.button {
  height: var(--size-control-l);
  background: var(--color-action-primary);
  color: var(--color-text-on-accent);
  border-radius: var(--radius-xl);
}
```

Load the font files separately: the token file names Geist Sans, Geist Mono, Noto Sans JP and Noto Sans KR but doesn't include them. Set `lang` on the page so Japanese and Korean pick up the right font.

### Color format

Colors are written in OKLCH, once, in `tokens.mjs`. `tokens.css` and `tokens.json` use the same values: `oklch(47.27% 0.29 269.14)` is lightness, chroma and hue, and `/ 10.2%` after them is opacity.

- **Why OKLCH:** lightness steps look even across hues, so a new step or state can be made by changing one number. Hex hides that.
- **The colors didn't change.** Runway's app publishes hex, and each OKLCH value converts back to exactly the hex we read. If you change a color, change the OKLCH value and rebuild.
- **Hex is only for places that can't be relied on to read OKLCH.** `hex.json` is generated for the emails and the drawn artwork, with translucent colors flattened onto `bg-primary`.
- **The Paper files stay in hex, by choice.** Paper accepts OKLCH but rounds it, which would shift 16 of our 157 colors by up to 3 steps out of 255. `paper-tokens.json` is generated as hex.
- **Don't write a hex color in the site's CSS.** Use a token. If there isn't one, write OKLCH.

### Paper

Names match the CSS. `--color-bg-primary` is the dark value, and `--color-light-bg-primary` is the light one. Sizes such as `--size-control-l` use Paper's spacing type. Paper has no token type for shadows or motion, so components write shadows out. Paper calls the font `Geist`, not `Geist Sans`.

### Change the font

Every text style reads `--font-sans` or `--font-mono`, so a font swap needs no redrawing.

1. In `tokens.mjs`, change `sans` and `mono` for code, and `paperFont` for Paper. Rebuild.
2. In each Paper file, set `--font-sans` and `--font-mono` to the new family.
3. Check that weights 400, 500 and 600 exist, then look for missing characters, wrapped labels and clipped text. Japanese and Korean still need their own fonts.

Keep trial font files out of this repository and the shared project folder.

**Fonts checked on December 29, 2026:** we stay on Geist and Geist Mono.

- **Akkurat and Akkurat Mono trials (Lineto):** quotes, brackets, `=`, `:`, `_`, `$`, `%` and most other punctuation print as dots, and accents are dropped. They can't set code, prices, French or Portuguese. Akkurat also has no 500 or 600 weight.
- **ABC Normal (Dinamo):** not in Dinamo's public list or trial form. Don't load it from Runway's servers.
- **Closest match:** we compared the widths of 62 letters and digits at equal cap height. The root-mean-square difference from ABC Normal was 4.0% of cap height for Riforma, 4.4% for Geist, 4.6% for Allo, 5.1% for Circular Std Book and 5.4% for Akkurat.
- **Allo (Josh Puckett):** free under the Open Font License, with weights 400 to 800. It could be used here, but its rounded stroke ends look less like Runway than Geist does.
- **Circular Std (Lineto):** a commercial font. We found no license for this project, and only Book and Bold.

### Change a token

Edit `design-system/tokens.mjs`, then run:

```sh
node design-system/build.mjs
node design-system/specimen.mjs
pnpm -C developer-platform exec biome check --write ../design-system
```

This rebuilds the CSS, JSON, hex copy, Paper values, contrast report and specimen. Paper doesn't update itself, so change the value there too.

## Component sizes

All sizes are CSS pixels, measured from Runway's stylesheets.

| Component | Size |
| --- | --- |
| Button | 28, 32 or 40 high; 10, 12 or 16 side padding; radius 8, 8 or 12 |
| Field | 28, 32 or 40 high; radius 8, 8 or 10 |
| Side navigation | 240 column with rows that fill it, 48 collapsed; rows 36 high, radius 10 |
| Menus and lists | radius 14, padding 6; rows 36 high (44 on touch), radius 8. See [Menus](#menus) |
| Modal | 640 wide, radius 20, padding 20 |
| Confirmation dialog | 360 wide, radius 16, padding 24 |
| Drawer | 400 wide, radius 20, inset 8 |
| Toast | 480 wide, radius 12 |
| Tooltip | 260 maximum, radius 10, padding 12 by 8 |
| Tab | 32 high, padding 12 |
| Switch | 28 by 16, with a 12 knob |
| Checkbox and radio | 16 |
| Asset card | radius 16, padding 6; media radius 12 |
| Notice, callout or inline alert | radius 10, padding 10 above and below text and 12 at the sides; full-width bar on phones 14 and 16. Below a button, use the side value |
| Phone sheet | radius 20 at the top; padding 16, with 32 at the bottom for the home bar |
| Code panel | radius 12; toolbar padding 8 around controls 32 high; source label 12 after the languages or title, so it stays still when Copy changes width; code padding 12 above and below, 16 at the sides |
| Page shell | surface radius 16, gutter 12; header 72, or 56 on phones. See [Rounded shell](#rounded-shell) |

### Touch sizes

Use these below 1024 pixels wide, and on touch screens of any width (`@media (pointer: coarse)`). They are our choice, not Runway values.

| Component | Touch size |
| --- | --- |
| Field | 44 high, 16 pixel text, radius 10. Smaller text makes iPhones zoom in on focus |
| Button | drawn 40 high, with a 44 pixel tap area |
| Tab, side navigation row and menu row | 44 high, with the usual text size |

In Paper, set `size="touch"` on Button and Field, and `touch` on NavItem, Tab, SelectItem, DropdownMenuItem and Sidebar. For open menus, set `presentation` to `touch` or `sheet`.

- **Dialog widths:** use 640 for anything with a form and 360 for a yes or no question. There is no 480.
- **Disabled controls:** `action-disabled` fill, `text-tertiary` label and a `border-strong` edge. Runway's `text-disabled` is too faint to read. Disabled tabs and menu items use the same label color with no fill.

## Gaps and padding

Space between parts of a page grows smoothly with the window, using `clamp()`. This is the pattern from Andrew's other projects: a few tokens named for their job, each with a phone and a desktop size in rem.

| Token | 390 | 768 | 1440 | Use it for |
| --- | --- | --- | --- | --- |
| `--space-gutter` | 16 | 20 | 24 | Page padding inside the shell, the same on all four sides |
| `--space-gutter-half` | 8 | 10 | 12 | Half the gutter, such as the gap beside the shell on phones |
| `--space-section-gap` | 32 | 36 | 40 | Between sections of a page |
| `--space-stack-gap` | 12 | 14 | 16 | Between a heading, its text and its content |
| `--space-column-gap` | 32 | 48 | 64 | Between columns |
| `--space-panel-padding` | 16 | 18 | 20 | Inside workspace panes and large panels |
| `--text-page-title` | 32 / 40 | 34 / 42 | 36 / 44 | Docs page title size and line height. Console page titles stay at 24 |

- **In code:** use the token by itself, such as `padding: var(--space-gutter)`. Don't change it at a breakpoint. It already moves between 384 and 1152 wide and stops at both ends.
- **In Paper:** there is no `clamp()`, so each token has three fixed values. Use the one for the board: `--spacing-gutter-mobile` on 390, `--spacing-gutter-tablet` on 768 and `--spacing-gutter-desktop` on 1440. These are the code's values rounded to a whole pixel.
- **What stays fixed:** the header, side navigation, footer, the 12 gap around the shell from 768 wide, and the padding inside buttons, fields, menus and dialogs. Use `--space-1` to `--space-64` there. If the value never changes, don't wrap it in `clamp()`.
- **Same space on every side:** a page has the gutter above, below and at both sides. Don't add extra space at the top or bottom. Inside a bar, panel or sheet, the space above and below matches the sides. Measure from what people see: a button counts from its edge, and text from its letters. Line height already adds space above and below text, so its padding is 2 to 4 smaller there. For example, code has 12 above and below and 16 at the sides. Don't make a control taller to reach 44. Keep it 32 and extend its touch area, or the row gets extra space above and below.
- **Between controls:** leave at least 8 beside anything that can gain a fill, such as a copy button that turns green.
- **Off the scale:** 5 in Toast and 14 in the touch side navigation. They center text and line up icons.

To add one, give its phone and desktop sizes in `fluidSpacing` in `tokens.mjs` and rebuild. The build works out the CSS and the Paper values.

## Paper components

The [Components page](https://app.paper.design/file/01MB1TDEFF08Y0Z3KSX42XX553/Pa6) shows every state in dark and light. All components take `theme` (`dark` or `light`), except `Icon`.

| Component | ID | Main props |
| --- | --- | --- |
| Icon | `Ca1` | `name` (Lucide), `size`, `color` |
| Button | `Ca2` | `label`, `variant`, `size`, `icon`, `state`, `disabled`, `focused`, `full` |
| Field | `Ca3` | `label`, `value`, `placeholder`, `help`, `error`, `meta`, `size`, `leading`, `trailing`, `rows`, `mono`, `state`, `disabled`, `focused` |
| Choice | `Ca4` | `kind` (checkbox, radio, switch), `checked`, `label`, `detail`, `trailing`, `boxed`, `disabled`, `focused` |
| Status | `Ca5` | `tone`, `label`, `icon`, `plain` |
| NavItem | `Ca6` | `label`, `icon`, `selected`, `state`, `focused`, `collapsed`, `count`, `touch` |
| Tab | `Ca7` | `label`, `icon`, `selected`, `state`, `focused`, `disabled`, `touch` |
| DropdownMenuItem | `Ca8` | `label`, `icon`, `detail`, `selected`, `variant` (default, destructive), `state`, `disabled`, `focused`, `touch` |
| Meter | `Ca9` | `label`, `value`, `percent`, `tone`, `note` |
| TooltipContent | `CaA` | `text`, `shortcut` |
| Notice | `CaB` | `tone`, `title`, `body`, `action`, `secondary`, `layout`, `compact` |
| Dialog | `CaC` | `title`, `description`, `step`, `layout` (modal, confirm, drawer, sheet), `children`, `footer` |
| Toast | `CaD` | `tone`, `title`, `body`, `action`, `close`, `compact` |
| DropdownMenuContent | `CaE` | `heading`, `presentation` (popover, touch, sheet), `children` |
| CodePanel | `CaF` | `code`, `language`, `languages`, `title`, `tag`, `numbers`, `highlight`, `copy`, `labels`, `focusedTab`, `moreOpen`, `compact`, `columns`, `footer` |
| Wordmark | `CaG` | `height`, `product` (none, dev) |
| Sidebar | `CaH` | `tree`, `current`, `focused`, `hovered`, `touch`, `menu`, `width`, `view`, `scroll`. In `tree`, `#name` adds an icon |
| SiteHeader | `CaI` | `size`, `current`, `signedIn`, `menu` (closed, opening, open), `ask` (auto, off, closed, open), `language`, `labels`, `shortcut`, `focused`, `actions` |
| Shell | `CaJ` | `size`, `section`, `tree`, `current`, `layout` (page, screen, workspace), `scroll`, `sidebarScroll`, `end`, `height`, `sidebar`, `ask`, `footerLinks`, `themeChoice`, `actions`, `children`, `aside`, `bar`, `footer` |
| SiteMenu | `CaR` | `size`, `state` (opening, open), `signedIn`, `section`, `links`, `current`, `tree`, `footerLinks`, `scroll`, `language`, `themeChoice`, `action`, `actionVariant`, `focused`. See [Site menu](#site-menu) |
| ShellExample | `CaK` | `size`, `layout` (screen, page), `scroll`, `end`, `currentHeading`. A sample page for checking `Shell`. Don't copy it |
| SelectItem | `CaL` | `label`, `detail`, `selected`, `highlighted`, `focused`, `disabled`, `touch`. Also used for combobox rows |
| PopoverContent | `CaM` | `title`, `description`, `width`, `presentation` (popover, sheet), `children`, `footer` |
| SelectContent | `CaN` | `options`, `details`, `selected`, `highlighted`, `keyboard`, `disabled`, `heading`, `width`, `view`, `scroll`, `presentation` (popover, touch, sheet) |
| ComboboxContent | `CaO` | `query`, `placeholder`, `options`, `details`, `selected`, `highlighted`, `keyboard`, `heading`, `empty`, `status`, `width`, `view`, `scroll`, `presentation` (popover, touch, sheet) |
| Calendar | `CaQ` | `month`, `offset`, `days`, `selected`, `today`, `firstDay`, `focused`, `weekdays`, `touch` |
| ScrollFade | `CaS` | `view`, `content`, `scroll`, `surface` (base, elevated), `children`. See [Scrolling lists](#scrolling-lists) |
| MenusExample | `CaP` | A sample sheet of open menus. Don't copy it |

Every product page uses `Shell`, with one of three layouts:

- **`page`** shows the full length of a page.
- **`screen`** shows one screen of that page. Set `scroll` for how far it has moved, or `end` for the bottom. Use it for every scrolled board.
- **`workspace`** fills the screen and has no padding, so panes can sit side by side. The playground uses it.

### Rounded shell

The header, side navigation and rounded surface never move. Only the content inside the surface scrolls, and the surface's edges cut it off, so all four corners are always visible.

| | 768 and wider | Phones |
| --- | --- | --- |
| Top and sides | 72 from the top, with a 12 gap on the right | 56 from the top, with half the gutter on each side: 8 at 390 |
| Bottom | a 12 gap, or the 56 high footer row on pages that have one | half the gutter, or the footer row |
| Corners | 16 on all four | 16 on all four |
| Border | 1 pixel on all sides | 1 pixel on all sides |

- **Side navigation:** it scrolls by itself when its list is longer than the screen.
- **Ask AI and Playground in the header:** both have no border or fill, 14 medium text, a 16 icon, radius 8, 12 side padding and a height of 40. Ask AI comes last on desktop, 8 after the main button. Below 1024 it is a 32 icon button between search and the menu button, with a 44 touch area. Translated headers switch to the icon below 1200. While its panel is open, the button is filled with `bg-selected`. Only docs pages show it.
- **Right column:** it stays 24 below the top of the surface.
- **"On this page" bar:** it sits inside the surface, at the top, and the corners cut it off too. It has `--space-gutter` on all four sides: 16 on phones and 20 on tablets.
- **Console:** it uses the same shell with its own side navigation. Pass it as `tree`. It has no footer. Its account menu sits at the foot of the side navigation instead.
- **Log in and sign up:** they use the shell with `sidebar={false}`.
- **Footer links and theme:** where they go depends on the page.
  - **From 1024 wide, with a side navigation:** they stay at its foot, below the scrolling links. Status, Terms and Privacy are on one row, 36 high, with the theme switch under it, 38 high and 8 below. Both start 24 from the edge of the screen. Help is already in the header.
  - **Below 1024, with a menu button:** they are only in the menu, and the surface runs down to the gap.
  - **Without a side navigation:** Releases, log in and sign up have a footer row, 56 high, with links at the start and the theme at the end. Releases has it only from 1024, because below that it has a menu. Its words line up with the header's side padding: 24, or 16 on phones. The gap between links is `clamp(8px, calc(20vw - 56px), 20px)`.
- **Blog post:** it has the header but no surface or footer, so the whole page scrolls. From 1024, its theme switch is in the header.
- **Exceptions:** emails and share images have no shell.

In Paper, pass `footer` to `Shell` on any docs page. With a side navigation, `Shell` draws the foot itself from `footerLinks` and `themeChoice`, and leaves it out on tablets and phones. With `sidebar={false}`, it shows your `footer` as the row at every size, so leave it out on Releases boards below 1024.

The Components page has scrolled and end of page boards at 1440, 768 and 390, in dark and light.

To build it:

- **`.shell`** is a grid with `height: 100dvh` and three rows: the header, the middle and the foot. With a side navigation, the surface spans the last two rows.
- **`.surface`** is the frame, with the border, the corners and `overflow: clip`.
- **`.surface > main`** is the only part of the page that scrolls, with `overflow-y: auto` and `overscroll-behavior: contain`. It has no fade.
- **Sticky parts**, such as the right column and the "On this page" bar, measure from the top of `main`, not from the window.
- **Padding:** the content has `--space-gutter` on all four sides.
- **Headings:** `main` has a `scroll-padding-top` of 24. Below 1024, headings also need a `scroll-margin-top` that clears the "On this page" bar, which is 44 plus twice the gutter.

Browsers only do some things for the window, so the code has to do them for `main`: restore the position on back, forward and reload, start a new page at the top, and send the first scroll key to the content. Printing needs its own styles, or only one screen prints. Phone toolbars will probably stay open, because browsers shrink them only when the window scrolls.

### Menus

Never use the browser's own `<select>` or date picker, on any device. Build every menu with shadcn components on Base UI. Paper and code use the same names.

| Use it for | Opens from | Paper | In code |
| --- | --- | --- | --- |
| Picking one value from a short list | Field or Button with a chevron | `SelectContent`, `SelectItem` | `Select` |
| Actions, or one setting such as the theme | Button | `DropdownMenuContent`, `DropdownMenuItem` | `DropdownMenu` |
| Picking from a long list, with search | Field or Button with a chevron | `ComboboxContent`, `SelectItem` | `Combobox` |
| Short content or a small form | Button | `PopoverContent` | `Popover` |
| Naming an icon button, or a short note | the control itself | `TooltipContent` | `Tooltip` |

- **Position:** 6 from the trigger and at least 12 from the window edges. Flip to the other side when there's no room, and scroll inside the list when it's too tall. Set `alignItemWithTrigger={false}` on the select, so the list doesn't cover its trigger.
- **Width:** a select is at least as wide as its trigger, and grows to fit its options. A dropdown menu is 240 and a combobox or popover is 320.
- **Touch screens:** rows are 44 high with 16 pixel text. That matches the trigger and stops phones zooming in on the search field.
- **Phones:** a short select or menu, such as code language, still opens next to its trigger. A combobox, or a list with more than seven options, opens as a bottom sheet with a title and a close button.
- **Keyboard:** the arrow keys move a highlight with a 2 pixel ring. Enter picks, Escape closes, and focus returns to the trigger. In a combobox, focus stays in the search field.
- **Picked option:** a check and medium weight, never color alone.
- **Destructive items:** they go last, with `variant="destructive"`.
- **Dates:** a typed field with `Calendar` below it. Days are 36 high, or 44 on touch. Days that can't be picked are crossed out, and today is underlined. For usage date ranges, start with a select of presets.
- **Tooltips:** they don't show on touch screens, so never put something there that isn't said elsewhere.
- **Motion:** fade and scale from 0.97 over `--duration-fast`. Reduced motion removes the scale.

In code, write variants with `cva` and merge classes with `cn`. Selects, menus and comboboxes share one set of row styles, so they can't drift apart.

The DS-4 boards show every open state at 1440, and a select and a combobox sheet at 390, in dark and light.

### Site menu

Below 1024, the header's menu button opens one full-screen menu. Docs, console and playground all use `SiteMenu`, each with its own page list.

- **Button:** two bars, 16 wide, 1 thick and 7 apart, in a 44 pixel target. They turn into a cross in the same place, over 200 ms.
- **Panel:** it fills the screen below the header, which stays in view. It starts 56 from the top on phones and 72 on tablets. There is no scrim, because nothing shows behind it.
- **Top links:** phones list every site link. Tablets list only the ones the header leaves out.
- **Page list:** every section is open, under an uppercase 11 pixel heading with 20 above and 6 below. Rows are 44 high with radius 10. Rows with subpages have a chevron. The current row looks the same as in the side navigation: the selected fill, medium weight, and a bar on the left, 2 by 20 in the primary text color. The fill alone is too faint to see.
- **Footer links:** Status, Terms and Privacy come last, under a line and in secondary text, because pages with a menu button have no footer. Help is already in the top links. The playground and console have none. Set `footerLinks` to change them.
- **Alignment:** row text, headings and chevrons line up with the logo and the foot, 16 from the edge on phones and 24 on tablets. Rows have 12 inside, so the list is inset 4 on phones and 12 on tablets.
- **Foot:** it stays in view, with the theme, the language, Log in and the main button. It takes two rows on phones and one on tablets. The main button is Get an API key, or Console when signed in. Set `action` when a product needs another one. The chosen theme has the selected fill and a 1 pixel ring in the primary text color.
- **Edges:** they fade when there is more to scroll to. See [Scrolling lists](#scrolling-lists).
- **Motion:** it opens over 250 ms from 90% opacity, 20 higher and with a 4 pixel blur, using `cubic-bezier(.25, .46, .45, .94)`. It closes over 250 ms to 0% opacity and 20 higher, using `cubic-bezier(.55, .085, .68, .53)`. Reduced motion uses a 150 ms fade.
- **Behavior:** the page behind doesn't scroll. The list opens with the current row in the middle. Focus moves into the menu and Tab stays inside it, header included. Escape, picking a link or pressing the button again closes it, and focus returns to the button.

In Paper, pass your list as `tree` and your top links as `links`. The DS-5 boards show it open at 390 and 768 in dark and light, halfway through opening, and with the console's list.

### Scrolling lists

The side navigation, the site menu, "On this page" and long menus fade at an edge when more of the list lies past it. Page content never fades.

| Position | Top edge | Bottom edge |
| --- | --- | --- |
| At the top | none | 32 pixel fade |
| In the middle | 32 pixel fade | 32 pixel fade |
| At the end | 32 pixel fade | none |
| Everything fits | none | none |

- **Shape:** a straight line from transparent to solid. It grows with scrolling, so 16 pixels past the edge gives a 16 pixel fade, up to 32.
- **Menus and selects:** only the list inside fades. The border and padding of the popup don't.
- **Above the foot:** the side navigation's list ends where its footer links start, so its fade sits just above them.
- **Forced colors:** no fade.
- **In code:** use a `mask-image` gradient on the scrolling element, driven by `animation-timeline: scroll(self)`. The mask works on any background. Browsers without scroll timelines show no fade.
- **Keyboard:** set `scroll-padding-block: 32px`, so a focused row stops clear of the fade.
- **In Paper:** `Shell` fades its side navigation by itself on `screen` and `workspace` boards. Set `sidebarScroll` to move the list. On `Sidebar`, `SelectContent` and `ComboboxContent`, set `view` to the height you can see and `scroll` to how far the list has moved. For any other list, use `ScrollFade`.

The DS-6 boards show every position in dark and light.

### Short text

- **Text that aligns to the start:** use `text-wrap: pretty`, so no word ends up alone on the last line. This is the default for headings, paragraphs, help text, notices, toasts and dialogs.
- **A short note under a button:** center it and use `text-wrap: balance`, so its lines are close to the same length. Use it for up to about three lines, in 13 pixel secondary text. The terms note on sign up is the example.
- **Card titles and descriptions:** keep them at the start and use `text-wrap: balance`.
- **Words that stay together:** links to named documents, such as Terms of Use, and words with a hyphen, such as "five-second". Use `white-space: nowrap`.
- **Japanese:** balanced lines can split a word. Set `lang="ja"` and `word-break: auto-phrase`, which breaks between phrases in Chromium browsers. Others ignore it, so for short centered notes use `word-break: keep-all` with a `<wbr>` between phrases. In Paper, set the breaks by hand.
- **Links that open a new tab:** the words "(opens in a new tab)" are for screen readers only. Don't draw them.

Paper supports `textWrap` in component code, and the shared components already set it.

### Phone boards

Draw the page only, with no status bar or browser bar. These are websites, so the phone draws those itself, and the boards can then be compared with the built pages at the same size.

### Docs page layout

- **1440:** the article is 720 wide, then the column gap (64), then a 240 right column. `Shell` sets the gap. Pass the article as `children` and the right column as `aside`.
- **Right column:** "On this page", a 24 gap, Copy for LLMs, an 8 gap, then the updated date. It stays 24 below the top of the surface. If the list is too tall, only the list scrolls.
- **API reference:** Copy for LLMs and the date sit at the top of the 472 wide examples column.
- **Below 1024:** Copy for LLMs and the date sit under the page title. After scrolling, a 44 high "On this page" bar, with the gutter on all four sides, stays at the top of the surface, names the current heading and has an icon copy button.

### Use them in another Paper file

Paper can't share components or tokens between files yet, so each file holds a copy. This file is the source.

1. Load `design-system/paper-tokens.json` with `create_tokens`, or `set_tokens` for ones that exist.
2. Read the component here with `get_jsx_component`.
3. Remove the `$id` attributes, and change each `paper:components/…` import to that component's ID in the other file.
4. Paste it with `write_jsx_component`. Pass the existing `componentId` to replace an old version and keep the instances already placed.

Copy `Icon` first, then `Button`, `Wordmark` and `Field`, because others import them. Change a component here before copying it again. Components used by only one product, such as email layouts and table rows, stay in that product's file.

In the built version, name each icon button for what it does, such as "Copy key ID" or "Close dialog".

## Behavior

- **Layout:** the main changes are at 640, 768 and 1024. Below 768, side navigation moves into the [site menu](#site-menu).
- **Touch:** put hover styles inside `@media (hover: hover)`. Actions shown on hover must stay visible on touch screens. Give touch controls a 44 pixel target, even when the visible control is smaller. See [Touch sizes](#touch-sizes).
- **Reduced motion:** the duration tokens drop to zero automatically. Animations that don't use those tokens need their own rule.
- **Copy:** every copy button uses the same pop layout animation. See [Copy buttons](#copy-buttons).
- **Focus:** use `--focus-ring`. It leaves a 2 pixel gap, so the ring stays visible around a primary button.
- **Selected rows:** use `text-accent-on-selected` for accent text.
- **Status:** always pair a status dot with text. The success and warning dots are too faint alone on light surfaces.
- **Charts:** use `chart-1` to `chart-5` in order, with a legend and labels. For more than five series, group the rest as Other.

### Copy buttons

The old icon and label shrink and blur out while the new ones come in, and the button's width follows. The pattern is the Install button in Side Glance's header.

| Part | Rule |
| --- | --- |
| Swap | `AnimatePresence` with `mode="popLayout"`, on the icon and label together |
| Hidden state | opacity 0, scale 0.94, blur 2 pixels |
| Timing | the `spring.swap` token (0.22 seconds, bounce 0.12) for both the swap and the width |
| Copied | `check` icon, "Copied", `text-success` on `bg-success-subtle`, for 1.4 seconds |
| Failed | `circle-alert` icon, "Couldn't copy", `text-danger`, for 3 seconds |
| Reduced motion | the label and width change at once |
| Screen readers | a status message says "Copied" or "Couldn't copy. Select the text instead." |

`spring.swap` is in `tokens.json`, because CSS can't express a Motion spring. In Paper, `CodePanel` shows the still states with `copy="copied"` and `copy="failed"`.

## Icons

Runway uses [Lucide](https://lucide.dev). Its class names appear in both the app and developer site, and the app bundle contains about 290 Lucide icon names. The docs site mainly uses Starlight's built-in icons.

`design-system/icons/` has 133 icons from Lucide 0.563.0, at 16 pixels with the 1.5 stroke measured in Runway's navigation. `manifest.json` separates the 117 we matched to Runway from 16 we added for API work, such as keys, webhooks and receipts. The matching was done by eye against the bundle's names, so treat it as a guide. Use `route` for Model Routers.

Every icon draws a 1 pixel line on screen, whatever its size:

- **At 16 pixels:** keep Lucide's 24 viewBox and the 1.5 stroke, which draws at 1 pixel. Use this size unless there is no room.
- **At any other size:** in code, set `absoluteStrokeWidth` and `strokeWidth={1}`. Resizing an icon with CSS alone changes its stroke.
- **Drawn by hand:** the menu button's two bars and the checkbox tick are 1 pixel too.

No icon artwork was copied from Runway.

## Where we differ from Runway

These values are proposals. They use steps from Runway's palette, except where noted.

| Token | Why |
| --- | --- |
| Light `text-placeholder` | Runway's `#727482` misses 4.5:1 on gray surfaces. We use `#5f6170`. |
| `focus-solid` | Runway's translucent focus ring measures 1.53:1 in light and 2.85:1 in dark. Focus needs 3:1. |
| `control-border-accessible` | Runway's field border measures 1.25:1 in light and 1.17:1 in dark. Use this one where the border identifies the control. |
| `text-accent-on-selected` | Keeps dark accent text readable on a selected row. |
| `action-danger-overlay-hover` | Darkens on hover in both themes, which keeps white text readable. This is black at 10%, not a palette step. |
| `chart-1` to `chart-5` | We found no Runway chart colors. |
| `code-*` | Syntax colors matched to the app palette. Runway's docs use the Night Owl theme. |

Runway's original `border-focus` and `control-border` are still in the set for comparison. The full results are in [contrast.md](../../design-system/contrast.md).

The five chart colors pass our color-blindness and 3:1 contrast checks for every pair, in both themes. Neighboring colors also differ in brightness, by at least 1.4 to 1, so stacked bars stay readable. Two light colors are darker than the checker prefers, and two dark colors are paler. That is why labels are required.

## Sources

| Group | Source |
| --- | --- |
| Color, shadow, radius, control sizes, motion | Arche values on [app.runwayml.com](https://app.runwayml.com/) and [dev.runwayml.com](https://dev.runwayml.com/) |
| Docs header, prose width and line height | [docs.dev.runwayml.com](https://docs.dev.runwayml.com/) |
| Large display type | [dev.runwayml.com](https://dev.runwayml.com/), rounded |
| Touch target | Our choice, not a Runway value |
| Japanese and Korean fonts | Our choice |
| Languages | English, Japanese, Korean, French and Brazilian Portuguese, from the project's language notes |

## Licenses

This is a working summary, not legal advice.

| Asset | Rule |
| --- | --- |
| ABC Normal and Akkurat Mono | Commercial fonts used by Runway. Don't copy the files. [Dinamo](https://abcdinamo.com/faq) says the client should own the license. |
| Geist and Noto Sans | Open Font License. Keep the license with any font files we ship. |
| Lucide | [ISC, with some icons under MIT](https://lucide.dev/license). Keep `design-system/icons/LICENSE.txt` with the icons. |
| Runway name and wordmark | Follow the [brand guidelines](https://runway.com/brand-guidelines). Write "Runway". Show the wordmark at least 24 pixels high, in black or white, and never retype it. Site and console headers use the Runway Dev lockup from Runway's docs, 30 pixels high, unchanged. |
| Other companies' logos | Trademarks. None are included, so use names in text. |

Arche is Runway's internal system. These are recorded measurements of its public pages, and Runway hasn't published it for reuse.
