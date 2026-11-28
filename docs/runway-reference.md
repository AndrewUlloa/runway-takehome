# Runway visual references

## Application structure

The signed-in reference shows navigation on the left, a page surface on the right, and an information header above both. The Creative, Ads and Dev switcher sits above the split start control. In Cutroom, Creative opens Home, Ads opens a local sample workflow, and Dev opens Runway’s developer portal. Recents sits above the pinned referral and profile controls. Cutroom uses shared Lucide navigation icons, including Drafting Compass for Tool, a dismissible Cyber Week preview header, and a local draft composer on Home. [Runway app](https://app.runwayml.com/)

The accessible Runway guest shell was measured between 390 and 1512 CSS px. At 767 px it uses a modal navigation drawer, and at 768 px it switches to a persistent left sidebar. The drawer and expanded desktop sidebar measure 256 px, and the collapsed icon rail measures 48 px. Cutroom defines the navigation boundary as `md` and keeps the editor’s split layout and wider surface gutters at `lg` (1024 px). Both are declared with the Tailwind breakpoint tokens in `src/app/globals.css`. The workspace uses dynamic viewport height, and the toolbar padding responds to the width of the workspace surface using its named container.

The workspace follows the floating content surface pattern from the Tavi and Analogue projects. Navigation sits on the outer canvas. Runway’s signed-in DOM applies the desktop surface inset from 768 px. At 1440 px the surface met the sidebar and left 8 px above, below and on the right, with 16 px corners in both sidebar states. Cutroom uses those desktop measurements and retains its 8 px mobile gutter. The page scrolls inside the surface beneath its toolbar. Runway’s desktop sidebar wrapper animates width over 250 ms. Its nav backgrounds use a 200 ms transition, and the panel control uses 120 ms. Icons hold their horizontal position while row width changes. Cutroom uses these separate motion tokens and keeps Tavi’s 180 ms easing for the mobile drawer. Reduced motion disables the transitions.

A Chrome DevTools trace at 25% playback measured a 250 ms desktop rail resize in both directions on Runway’s guest workspace. The product switcher begins its 160 ms reveal after 60 ms, while its three labels fade in separately over 140 ms after a 140 ms delay. The primary navigation labels begin their 140 ms reveal after 110 ms, and the secondary start control begins its 120 ms reveal after the rail finishes opening. The product fold moves Home 40 px on expansion. The signed-in styles show a 4 px vertical offset in the switcher fade, a 70 ms leftward exit on the New Chat chevron, and an 80 ms fade for Recents content. The wordmark fades and moves left over 70 ms with the content exit curve. Cutroom keeps the switcher and Recents mounted so their height can transition and their local state survives. Signed-in animation rules were inspected in the DOM. The 25% playback reference is from the guest workspace. [Chrome DevTools Animations](https://developer.chrome.com/docs/devtools/css/animations/)

Home uses the signed-in reference’s top-right action group. Credits show a labeled sample balance, Upgrade opens official pricing, and Help links to Runway’s Help Center. More options contains Changelog and System Status in that order. The workspace profile contains the theme setting. [Runway pricing](https://runway.com/pricing) · [Runway Help Center](https://help.runwayml.com/) · [Runway Changelog](https://runway.com/changelog) · [Runway System Status](https://status.runwayml.com/)

The signed-in sidebar leads to several page layouts. Home puts a borderless action row above an independently scrolling body with a top-edge mask. Agent and Tool open workspaces with their own controls. App Studio has a gallery, Workflows and Projects add their own headings beneath the workspace actions, and Brand Kits puts its title alongside those actions. Assets opens a separate library shell with local navigation, search and filters. Plugins and More open menus. Cutroom keeps the floating surface, borderless toolbar and top-only fade in its persistent Next.js layout. Library and catalog routes reuse a page heading and content wrapper. Home supplies its own body. The timeline lives within Agent at `/agent?tab=cut`, and Home’s Edit in Timeline action opens that view. [Runway app](https://app.runwayml.com/)

Cutroom uses Lenis for wheel scrolling in the workspace body, desktop sidebar and mobile navigation drawer. Nested controls retain native scrolling, as do touch gestures and reduced-motion sessions. The top-edge fade tracks the actual scroll position. I found no Lenis markers on the sampled Runway pages, so these are Cutroom’s integration points. [Lenis documentation](https://github.com/darkroomengineering/lenis)

The inspected signed-in sidebar and composer controls exposed React Aria markers. Cutroom uses shadcn-style Base UI primitives for its popovers and appearance options. The appearance control shows System, Light, and Dark directly and applies the selected theme immediately. [shadcn Popover](https://ui.shadcn.com/docs/components/base/popover) · [Base UI](https://base-ui.com/)

The signed-in dark reference renders the page interior in black, with different fills for the outer sidebar, composer panel, and profile popover. Cutroom uses a black inner pane and separate cool charcoal tokens for the other surfaces. [Runway app](https://app.runwayml.com/)

## Public site source

| Reference | Observed on the public site | Cutroom |
| --- | --- | --- |
| Typography | ABC Normal Book, Regular and Neutral. The utility scale includes 12/16, 14/20, 16/24, 18/28 and 20/28 px font-size/line-height pairs. | Locally bundled Geist Sans under the SIL Open Font License, using the 12/16 and 14/20 pairs for controls. |
| Spacing and shape | 16, 24 and 32 px padding utilities. 6 and 8 px radius utilities. | Matching spacing increments, 6 px controls and 8 px editor panels. |
| Motion | Utilities for 150 and 200 ms, with an ease-out curve of `cubic-bezier(0, 0, 0.2, 1)`. | 150 ms control transitions when reduced motion is off. |
| Color | Off-black and warm off-white in the marketing interface. | Semantic light and dark tokens for surfaces, borders, text and selection. The user can choose System, Light or Dark. |
| Branding | The homepage includes the Runway wordmark and the brand guide describes its sizing and light and dark treatments. | Runway’s wordmark appears in the sidebar at 65 × 15 CSS px. The surface toolbar identifies Cutroom as an independent prototype. |

Sources: [Runway homepage](https://runway.com/) · [Captured public stylesheet](https://runway.com/_next/static/immutable/chunks/3vk5odm3-4ih1.css) · [Brand guidelines](https://runway.com/brand-guidelines) · [Homepage favicon](https://runway.com/icon.png?icon.35ps9bmugbe1e.png) · [Homepage social card](https://d3phaj0sisr2ct.cloudfront.net/site/assets/homepage-og-card-v3.webp) · [Geist release](https://github.com/vercel/geist-font/releases/tag/v1.7.2)

## Storyboard fixtures

The three watermarked truck stills in `public/stills` are sourced from Runway's public Aleph 2.0 demo, at 1, 2.75 and 4 seconds. They illustrate the starter timeline locally. [Aleph 2.0 demo page](https://runway.com/product/aleph-2) · [Demo media](https://stream.mux.com/02NLG3UKS87yPZdMWdGn1k01sVhIweoCAfSQdkJA2jWsQ.m3u8)
