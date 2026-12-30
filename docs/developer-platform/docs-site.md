# Docs site and release blog

The design handoff for the Runway Dev docs, changelog and release blog. The drawings are in Paper: [Runway Dev · Docs site](https://app.paper.design/file/01MB2B2X7J40P1FKWY91Y2SM7D). The [first file](https://app.paper.design/file/01MB1TAJRKHQE8A7NCHFDKB1TJ) stopped answering on December 29, 2026. It is named "old version, kept for reference", and its drawings are out of date.

This file covers how the pages are put together and how they behave. These related files hold the rest:

| Topic | File |
| --- | --- |
| Colors, type, spacing, shared components | `design-system.md` |
| What each page says, code samples, page analytics events, link rules | `docs-content.md` |
| Which pages exist and their addresses | `information-architecture.md` |
| Card art and link images | `imagery.md` |
| Accessibility requirements | `accessibility.md` |

**Live** means Runway's public docs described it on 29 December 2026. **Proposed** means it is our design, and Runway has not said it plans it.

## Where each screen is

437 screens, at 1440, 768 and 390 in dark and light. Page 00 of the file links to the others.

| Page in Paper | Flow | What it holds |
| --- | --- | --- |
| 01 Quickstart | DOC-1 | The first page, by size, code language and account |
| 02 Docs page types | DOC-1 | Guide, concept, recipe, policy, docs home |
| 03 Models and reference | DOC-1, DOC-3 | Model list and filters, model page, API reference |
| 04 Releases and changelog | DOC-4 | Release list, release post, changelog, email sign-up |
| 05 Search and navigation | DOC-1, DOC-5, DOC-6 | Search, phone and tablet menu, open menus |
| 06 Page states | DOC-1 to DOC-7 | Copy, feedback, notices, page not found, code panels, video results |
| 07 Scrolled pages | DOC-1, DOC-3, DOC-4 | Every page type while reading and at the end |
| 08 Page analytics | DOC-8 | Overview, one page, links, searches and their states |
| 09 Languages | DOC-5 | Eleven pages, each drawn in one or more of the four languages |
| 10 Ask AI | DOC-9 | Nine states, the wider panel, and French |

## Page types

This list is stable. Each type has one template, one kind of card art and one share image.

| Type | Example drawn | Parts it must have | Right column from 1024 |
| --- | --- | --- | --- |
| Docs home | Build with Runway | Three ways in, all groups, latest changes | none |
| Quickstart | Make your first video | Before you start, key, install, request, result, failures, next steps | Outline, copy, date |
| Guide | Animate an image | What you need, steps with code, result, failures | Outline, copy, date |
| Concept | Task lifecycle | Definition first, diagram, guides that use it | Outline, copy, date |
| Model | Gen-4.5 | Key facts, input limits, output sizes, price, usage rules, code | Outline, copy, date |
| Model list | Models | Search, filters, price on each row | Copy, date |
| Recipe | Make a product ad | Cost, result, inputs, code | Outline, copy, date |
| Reference | Image to video | Address, parameters, responses, errors | Copy, date, then examples, 472 wide |
| Policy | Content moderation | Rule, consequence, how to ask for a review | Outline, copy, date |
| Release list | Releases | Cards with art, filters, email sign-up, RSS | none |
| Changelog | Changelog | Every change by date, filters | none |
| Release post | Direct Muse Video 2 with clips and sound | What changed, limits and price, who it affects, what to do | Outline, copy, date |

The docs home and the release list have no copy button.

## Layout

| | Phone, below 768 | Tablet, 768 to 1023 | Desktop, from 1024 |
| --- | --- | --- | --- |
| Header | 56 | 72 | 72 |
| Page list | In the menu | In the side nav and the menu | Side nav, 240 wide |
| Article | Full width | Full width, 720 at most | 720 wide |
| Outline, copy and date | Copy and date under the title, "On this page" as a bar | Same as phone | Right column, 240 wide, 64 from the article |

Order in the right column: outline, 24, Copy for LLMs, 8, date. It stays in view 24 below the top of the page surface. Below 1024 the "On this page" bar stays in view and carries a copy button.

### Rounded page surface

The page sits in a surface with 16 px corners. The header, surface and footer links never move, and the side nav scrolls by itself. Only the content inside the surface scrolls, and it is cut off at the edges, so all four corners always show.

| | From 768 | Below 768 |
| --- | --- | --- |
| Top | 72 | 56 |
| Sides | 12 on the right | 8 on both sides. At 390 the surface is 374 wide and its content is 340 |
| Bottom | 12. On desktop pages with no side nav, the footer row, 56 high | 8 |
| Border | 1 px on all sides | 1 px on all sides |

Build it as a grid with `height: 100dvh` and three rows: header, middle and foot. With a side nav, the surface spans the last two rows, and the footer links sit under the nav in the last one. `main` is the only part of the page that scrolls.

```css
.shell {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: 100dvh;
}
.shell.has-side-nav .surface {
  grid-row: 2 / 4;
  margin-bottom: 12px;
}
.surface {
  overflow: clip;
  border-radius: 16px;
}
.surface > main {
  height: 100%;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-padding-top: 24px;
}
```

- **Headings:** below 1024, a link to a heading must land under the "On this page" bar. Give headings a `scroll-margin-top` of 44 px plus twice the page padding.
- **Scroll position:** a new page starts at the top. Back, forward and reload return to the old position.
- **Keyboard:** the first press of a scroll key moves the content, even when nothing has focus.
- **Print:** let the page grow to its full length, or only one screen prints.
- **Phone browser bars:** they will probably stay open, because browsers shrink them only when the window scrolls. Check this on a real phone.

"Default" screens show a page at its full length. "Scrolled" and "end" screens show what people see in the window.

### Spacing

Page gaps grow with the window. Use the shared variables, which hold the `clamp()` values between 384 and 1152.

| Gap | 390 | 768 | 1440 |
| --- | --- | --- | --- |
| Page padding, the same on all four sides | 16 | 20 | 24 |
| Between sections | 32 | 36 | 40 |
| Inside a section | 12 | 14 | 16 |
| Panel padding | 16 | 18 | 20 |
| Page title | 32/40 | 34/42 | 36/44 |

The header, side nav, footer links and the gap around the surface (12 px, or 8 px below 768) stay fixed, and so does the padding inside buttons, fields and menus.

## Navigation

- **Header:** Docs, Models, API reference and Releases, then search, Playground, Get an API key, Ask AI and a globe button for the language. Signed-in people see Console instead of Get an API key. On phones and tablets the globe sits just before the menu button. The first link starts where the rounded surface starts, 264 from the window's left edge. Ask AI has no border or fill, like Playground, and is filled only while its panel is open. Docs analytics is in English only, so its header has no globe and no Ask AI. Log in is in the console, Help is with the footer links, and the old Help menu is on page 99.
- **Header at 768:** only the current tab shows, in every language, and the menu button opens the full list. All four tabs show from 808 in English and from 840 in the other languages. Ask AI is an icon below 1024, the same size as the globe, and is filled the same way while open.
- **Icon lines:** every icon draws a 1 px line at any size. At 16 px, Lucide's 24 box with a 1.5 stroke gives that. At any other size, such as the 18 px globe and the 14 px breadcrumb arrow, set `absoluteStrokeWidth` and `strokeWidth={1}`. The two bars of the menu button are 1 px, and so is the X they turn into.
- **Language menu:** the globe is 32 × 32 with an 18 px icon, and it is filled while the menu is open. The menu opens below it, with its right edge on the globe's right edge. It lists English, 日本語, 한국어, Français and Português (Brasil), with a check after the current one. Rows are 36 high, or 44 on touch.
- **Breadcrumb on phones:** one line with 14 px arrows. A long last name ends in "…".
- **Side nav:** six groups. Get started, Generate and Build start open on the pages drawn here. Nothing goes deeper than group, page, subpage.
- **Edges of a scrolling list:** the side nav and long menus fade over up to 32 px where more of the list lies past the edge. Code panels do the same at their right edge, at every width. Other page content never fades. Forced colors turn the fade off. An item that takes focus scrolls clear of the fade: `scroll-padding-block: 40px` on the list.
- **Group titles**, such as Run in production, are buttons that open and close the group.
- **Rows with an arrow inside a group**, such as Model Routers: the whole row is one link to that section's first page. The arrow is a decoration, and the subpages show once you are in that section. It is never a second button.
- **Footer links and theme:** where they go depends on the page.
  - **Desktop, with a side nav:** at the foot of that column, below the scrolling list. The links are in one row, 36 high and 20 apart, with the theme switch 8 below. Longer translations wrap to a second row.
  - **Desktop, without a side nav:** Releases, Changelog and release posts keep a row across the page, 56 high, with links at the start and the theme switch at the end.
  - **Tablet and phone:** only in the menu. The surface runs down to the gap.
  - **Links:** Status, Help, Terms and Privacy, as for a real launch. Translated pages translate them. `llms.txt` stays on the site for crawlers, but no page links to it.

### Phone and tablet menu

The two bars in the header turn into a cross, and one panel opens below the header with the site links and then every page. On tablets and phones the list ends with the footer links, under a line and in the secondary text color.

| | Value |
| --- | --- |
| Opens | 250 ms, from 90% opacity, 20 higher, blur 4, `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| Closes | 250 ms, to 0% opacity, 20 higher, `cubic-bezier(0.55, 0.085, 0.68, 0.53)` |
| Bars | Turn 45° in 200 ms |
| Reduced motion | 150 ms fade only |

The page behind doesn't scroll. Focus moves into the panel, and the list opens with the current page in the middle. Tab stays inside. Escape, the button and picking a page all close it, and focus returns to the button. The button's name changes between "Open the page list" and "Close the page list".

### Menus

Never use the browser's own `<select>`. Use the shared shadcn components on Base UI, with `cva` and `cn`.

- A menu opens 6 px from its button and stays at least 12 px from the window's edges. It flips when there is no room, and scrolls inside.
- Touch rows are 44 high with 16 px text. On phones, a list of more than seven opens as a sheet from the bottom.
- The picked item has a check and medium weight. The arrow keys move the highlight, Enter picks and Escape closes. The highlight from the keyboard also has the focus ring, drawn in "DOC-1 Code language · open · 1440 · dark".

### Search

The shortcut reads "⌘K" on a Mac and "Ctrl K" on Windows and Linux. The drawings show the Mac. Touch screens show no shortcut.

Search opens a dialog with recent pages before you type. Results are grouped by page type, and the matching words are blue. It is drawn in these states: empty, results, a code term, a misspelled word, no results, loading and failed. On phones it fills the screen.

## Code examples

- **One choice for the whole site.** Picking Python on one page keeps it on the next. The Quickstart also changes its install step and text.
- **Eleven choices.** Runway CLI, Python, TypeScript, JavaScript, cURL and Go come first. Java, PHP, Ruby, JavaScript (fetch) and Python (httpx) sit under "More", on the Quickstart as on every page with code. If the demo's Quickstart still shows six, it is waiting for those five samples. Only Python and Node have official SDKs, so the label beside the picker says "Official SDK", "Runway CLI" or "HTTP example".
- **Every sample is complete** and matches the picked language. Steps that set the key show macOS and Linux first, then Windows.
- **The label stays put.** It sits 12 px after the picker, so only the copy button changes width.
- **Long lines scroll sideways.** The right edge fades and a scroll line shows under the code, at every width. The scroll area can take focus and has a name.
- **Name each control by its content**, such as "Copy Python code". The picker is "Code language".

### Copy

All copy buttons use the same motion. The old label leaves and the new one arrives in the same place, while the button's width follows.

| | Value |
| --- | --- |
| Motion | `AnimatePresence mode="popLayout"`, spring of 0.22 s with 0.12 bounce |
| Hidden label | Opacity 0, scale 0.94, blur 2 |
| Copied | Shows for 1.4 s |
| Failed | Shows for 3 s |
| Reduced motion | Changes at once |
| Screen reader | "Copied", or "Couldn't copy. Select the text instead." |

**Copy for LLMs** copies the page as Markdown. The arrow beside it offers View as Markdown, Open in ChatGPT, Open in Claude and Connect to Cursor. It has a state for when an app isn't installed, with a "Copy address" button that has a copy icon. Keep it on every page that has a body.

### Sample result

The video on the Quickstart and in guides never plays by itself. It has eight states: sample, waiting, throttled, running, ready, playing, failed and canceled. On desktop the box keeps its size in every state, so nothing below it moves. Progress shows as text as well as a bar, and there is always a button to pause. A screen reader hears each change: waiting, running, ready, failed and canceled. It hears progress at 25%, 50% and 75% only.

## Ask AI

The button comes 8 px after Get an API key, and the globe follows it. On phones, and in translated headers at 768, it shows its icon only, before the globe and the menu button.

| Window | How it opens | Size |
| --- | --- | --- |
| From 1200 | A panel beside the page, as tall as the page surface. The page gets narrower. "On this page" becomes the bar | 360 wide, 12 gutter, radius 16 |
| From 1440 | The same panel can get wider | Window minus 840, 720 at most |
| 768 to 1199 | A card over the page, with a scrim | 360 wide, 12 from the edges |
| Below 768 | Full screen | |

The panel beside the page moves in 180 ms, the card and the full screen in 400 ms, all with `cubic-bezier(0.215, 0.61, 0.355, 1)`. With reduced motion, the panel appears at once and the other two fade in 150 ms.

States: empty with four questions, looking, answered, no answer, stopped, failed, a long conversation with "Jump to latest", and an API key in the question. Every answer links to the section it came from. "New conversation" shows once there is a question.

**No answer:** say so, offer the prepared questions, then "Search the docs" and "Get help". Search opens with the question filled in. Get help opens the Help Center in a new tab.

**API key in a question:** check the text in the browser before anything is sent. If part of it looks like a key, don't send it. Keep the text in the field, hide the middle of the key, and show "This looks like an API key. Remove it before you ask." below it. The message clears once the key is gone. Never store or log the text. Page feedback does the same. The demo doesn't have this state yet.

### Keyboard and focus

| When | Focus goes to |
| --- | --- |
| It opens on desktop or with a keyboard | The question field |
| It opens on a touch screen | The title, so the on-screen keyboard stays closed |
| It was already open when a page loads | Focus doesn't move |
| It closes | The Ask AI button |
| New conversation | The question field, or the title on a touch screen |
| Send, a prepared question, Stop or Try again | The question field, or the conversation on a touch screen |
| Jump to latest | The conversation |
| A link in an answer | The section it names. The card and the full screen close first. The panel stays open |

- Tab stays inside the card and the full screen, and the page behind them is off. The panel beside the page lets Tab move on to the page.
- ⌘J opens and closes Ask AI on a Mac, and Ctrl+. on Windows and Linux.
- Escape closes all three. In the panel, it works while focus is inside.
- The conversation is a named scroll area that can take focus, so the arrow keys scroll it.
- Enter sends the question. While an answer is on its way, Send becomes Stop in the same place.

### Names

- **Icon-only buttons:** New conversation, Make wider, Make narrower, Close, Send, Stop, Copy answer. On phones the header button is named Ask AI. Each has the same words as a tooltip on hover and focus.
- **Field:** Your question. **Conversation:** Conversation. The panel, the card and the full screen take their name from the title, Ask AI.

### Announcements

| When | A screen reader hears |
| --- | --- |
| Question sent | "Looking in the Quickstart" |
| Answer finished | The whole answer, once, and not while it appears |
| No answer | The message, once |
| Stopped | "You stopped this answer." |
| Failed | The error at once, as an alert |
| API key in the question | The message at once. It also describes the field, which is marked invalid |
| Copied | "Copied", as on every copy button |

Ask AI is planned for release R3.

## Languages

English, Japanese (`/ja`), Korean (`/ko`), French (`/fr`) and Brazilian Portuguese (`/pt-br`). Andrew approved the translations. A native speaker should read each language before a public launch.

- Code, model IDs, status codes, sample prompts and changelog entries stay in English.
- Korean breaks lines between words only: `word-break: keep-all`. Japanese titles and card text break between phrases: `word-break: auto-phrase` with `lang="ja"`.
- A currency sign and its number stay on one line.
- A page without a translation shows English with a notice. A translation older than the English page shows a notice with a link to the English page.

**First release:** the language menu arrives with translated pages in release R3. Until then, a production build leaves the globe out of the header. The drawings show the finished site, and so does the demo, which already has the translations.

## Text

- Text at the start of the line: `text-wrap: pretty`. Card titles, card descriptions and short centered notes: `text-wrap: balance`.
- Links to named documents stay on one line.
- "(opens in a new tab)" is for screen readers only.
- English dates put the month first, "December 21, 2026", as the console and emails do. The drawings follow this. Translated pages keep their own date format.
- A number and its unit stay on one line, as in "30-second".

## Page states

| State | What the reader sees |
| --- | --- |
| Model retiring | Warning with the replacement |
| Model or page retired | Notice that it no longer works. The address stays. The page keeps What to do, Details, a sample and On this page, on phones too |
| Retired with two replacements | The notice has both links in its text and no button, as for Gen-3 Alpha Turbo |
| Restricted by an admin | Notice on top. The full page stays readable. Release R3 |
| Newer update exists | Link to the latest post |
| Not translated, or translation out of date | Notice with the language kept |
| Page not found | Search, and links to the main pages |
| Feedback | Question, then a short form, sending, sent and failed. While it sends, the button and the fields are off |
| Release email | Empty, wrong address, sending, check your email, subscribed, unsubscribed, link expired |

## Accessibility

- **Reading order:** header, side nav, footer links, page title, copy and date, outline, article, feedback, previous and next. Without a side nav, the footer comes last. The right column comes before the article in the code.
- **Headings:** one `h1` for the title, `h2` for sections, `h3` inside them. "On this page" and side nav groups are not page headings.
- **Touch:** targets are 44 px below 1024. Two controls that can gain a fill sit at least 8 px apart.
- **Hover:** put every hover style inside `@media (hover: hover)`. Nothing appears on hover alone.
- **Focus:** a 2 px ring in the focus color.
- **Card art** is decorative, so its `alt` stays empty.
- **Charts** have a legend, labels and a table with the same numbers.

## Links between pages

Four kinds of links tie the pages together:

1. **Before you start:** up to two pages the reader needs first.
2. **In the text:** where a term is explained elsewhere.
3. **Next step:** one to three pages.
4. **Used by:** up to five pages that link here, worked out at build time.

The build fails on a broken or missing required link, and warns when fewer than two pages link to a page. It also writes `/docs-graph.json`. The required links for each page type are in `docs-content.md`.

## Page analytics

This is an internal tool for the team that runs the docs. Customers never see it. The screens cover an overview with an "All pages" table, one page, links between pages, searches and the empty, loading and failed states.

A page "needs work" when its traffic is in the top quarter for its type and its code copies are in the bottom quarter. The events and the consent rules are in `docs-content.md`. Never record code, prompts or anything that looks like a key.

## The build

The docs are an Astro app in `developer-platform/apps/docs`. The playground, console and sign-up are a Next.js app in `apps/platform`, and `packages/shared` holds what both use. Keep them in this repository, so one change can update the drawings' tokens, the components and both apps.

| Drawing | Built at |
| --- | --- |
| Quickstart and other docs pages | `/guides/quickstart`, with the page list in `apps/docs/src/content/pages.ts` |
| API reference | `/api` and one page for each operation |
| Releases and changelog | `/releases` and `/changelog`, each with an RSS feed |
| Search | The header of every English docs page |
| Ask AI | Opens from the header |
| Page analytics | `/docs-analytics`, with made-up figures |

**Who can open it:** Andrew removed the login on 29 December 2026 and sends the link to people who know it is a concept, so the pages carry no label. Keep `noindex`, and ask Andrew before search engines may list the site or the link is posted publicly.

## Proposed, not live

- Status `402` for an account without credits. In translations it appears as "Not enough credits" without a code.
- `/releases`, the monthly email, page feedback, Task lifecycle as a page of its own, and Ask AI.
- The policy steps shown in Content moderation: a notice, a warning, one model turned off, then a suspension.

The model list says 91 models. That is how many model pages the docs site had on 30 December 2026, so recount them before launch.
