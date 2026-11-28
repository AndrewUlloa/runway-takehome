# Runway visual references

## Application structure

The supplied signed-in screenshot shows navigation on the left, a page surface on the right, and an information header above both. Cutroom uses original SVG navigation icons and a dismissible Cyber Week preview header. The local workspace opens directly onto the project list. [Runway app](https://app.runwayml.com/)

The accessible Runway guest shell was measured between 390 and 1512 CSS px. At 767 px it uses a modal navigation drawer, and at 768 px it switches to a persistent left sidebar. The drawer and expanded desktop sidebar measure 256 px, and the collapsed icon rail measures 48 px. Cutroom defines the navigation boundary as `md` and keeps the editor’s split layout and wider surface gutters at `lg` (1024 px). Both are declared with the Tailwind breakpoint tokens in `src/app/globals.css`. The workspace uses dynamic viewport height, and the toolbar padding responds to the width of the workspace surface using its named container.

The workspace follows the floating content surface pattern from the Tavi and Analogue projects. Navigation sits on the outer canvas. The raised page surface uses a 16 px desktop gutter and a 24 px corner radius, with an 8 px gutter and 16 px radius below `lg`. The page scrolls inside the surface beneath its toolbar. Runway’s desktop sidebar wrapper animates width over 250 ms. Its nav backgrounds use a 200 ms transition, and the panel control uses 120 ms. Icons hold their horizontal position while row width changes. Cutroom uses these separate motion tokens and keeps Tavi’s 180 ms easing for the mobile drawer. Reduced motion disables the transitions.

Home uses the signed-in reference’s top-right action group. Credits show a labeled sample balance, Upgrade opens official pricing, Help links to Runway’s Help Center, and More options contains the local appearance setting. [Runway pricing](https://runway.com/pricing) · [Runway Help Center](https://help.runwayml.com/)

## Public site source

| Reference | Observed on the public site | Cutroom |
| --- | --- | --- |
| Typography | ABC Normal Book, Regular and Neutral. The utility scale includes 12/16, 14/20, 16/24, 18/28 and 20/28 px font-size/line-height pairs. | System sans-serif, using the 12/16 and 14/20 pairs for controls. |
| Spacing and shape | 16, 24 and 32 px padding utilities. 6 and 8 px radius utilities. | Matching spacing increments, 6 px controls and 8 px editor panels. |
| Motion | Utilities for 150 and 200 ms, with an ease-out curve of `cubic-bezier(0, 0, 0.2, 1)`. | 150 ms control transitions when reduced motion is off. |
| Color | Off-black and warm off-white in the marketing interface. | Semantic light and dark tokens for surfaces, borders, text and selection. The user can choose System, Light or Dark. |
| Branding | The homepage includes the Runway wordmark and the brand guide describes its sizing and light and dark treatments. | Runway’s wordmark appears in the sidebar at 24 px high. The surface toolbar identifies Cutroom as an independent prototype. |

Sources: [Runway homepage](https://runway.com/) · [Captured public stylesheet](https://runway.com/_next/static/immutable/chunks/3vk5odm3-4ih1.css) · [Brand guidelines](https://runway.com/brand-guidelines) · [Homepage favicon](https://runway.com/icon.png?icon.35ps9bmugbe1e.png) · [Homepage social card](https://d3phaj0sisr2ct.cloudfront.net/site/assets/homepage-og-card-v3.webp)

## Storyboard fixtures

The three watermarked truck stills in `public/stills` are sourced from Runway's public Aleph 2.0 demo, at 1, 2.75 and 4 seconds. They illustrate the starter timeline locally. [Aleph 2.0 demo page](https://runway.com/product/aleph-2) · [Demo media](https://stream.mux.com/02NLG3UKS87yPZdMWdGn1k01sVhIweoCAfSQdkJA2jWsQ.m3u8)
