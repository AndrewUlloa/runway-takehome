# Runway visual references

## Application structure

The supplied Runway app screenshot shows stable navigation on the left and a page viewport on the right. Cutroom uses a shared workspace layout with the reference sidebar destinations and original SVG icons. Timeline and Media sit in a project navigation group. Below `lg`, the Creative destinations scroll horizontally and the project navigation has its own row. The local workspace opens directly onto the project list. [Runway app](https://app.runwayml.com/)

## Public site source

| Reference | Observed on the public site | Cutroom |
| --- | --- | --- |
| Typography | ABC Normal Book, Regular and Neutral. The utility scale includes 12/16, 14/20, 16/24, 18/28 and 20/28 px font-size/line-height pairs. | System sans-serif, using the 12/16 and 14/20 pairs for controls. |
| Spacing and shape | 16, 24 and 32 px padding utilities. 6 and 8 px radius utilities. | Matching spacing increments, 6 px controls and 8 px editor panels. |
| Motion | Utilities for 150 and 200 ms, with an ease-out curve of `cubic-bezier(0, 0, 0.2, 1)`. | 150 ms control transitions when reduced motion is off. |
| Color | Off-black and warm off-white in the marketing interface. | Semantic light and dark tokens for surfaces, borders, text and selection. The user can choose System, Light or Dark. |
| Branding | The landing page publishes a favicon and social card. The brand guide provides logo rules and a downloadable logo pack. | Independent Cutroom text branding. |

Sources: [Runway homepage](https://runway.com/) · [Captured public stylesheet](https://runway.com/_next/static/immutable/chunks/3vk5odm3-4ih1.css) · [Brand guidelines](https://runway.com/brand-guidelines) · [Homepage favicon](https://runway.com/icon.png?icon.35ps9bmugbe1e.png) · [Homepage social card](https://d3phaj0sisr2ct.cloudfront.net/site/assets/homepage-og-card-v3.webp)

## Storyboard fixtures

The three watermarked truck stills in `public/stills` are sourced from Runway's public Aleph 2.0 demo, at 1, 2.75 and 4 seconds. They illustrate the starter timeline locally. [Aleph 2.0 demo page](https://runway.com/product/aleph-2) · [Demo media](https://stream.mux.com/02NLG3UKS87yPZdMWdGn1k01sVhIweoCAfSQdkJA2jWsQ.m3u8)
