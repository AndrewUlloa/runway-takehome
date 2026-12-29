# Card and Open Graph art

Owner: imagery. Status: first samples, waiting for Andrew's reaction. Code is in `imagery/`.

This is independent concept work, not published by Runway. The Runway Dev lockup is Runway's, used unchanged.

## The idea

Runway Dev's own model cards are blurred, grainy color fields with the model name on top. We keep that light and put a simple form in it. Light enters from one side, so each form has one crisp edge and then falls away.

Three rules make any future page match without a designer:

| Input | Decides | Why |
| --- | --- | --- |
| Page type | The form | You learn to recognize a guide or a reference by its shape |
| Docs group | The color | A section holds together as a family |
| Page address | The placement | Siblings differ, and a page keeps the same picture for good |

### Form by page type

| Type | Form | Meaning |
| --- | --- | --- |
| Quickstart | Sweep | One gesture, start to finish |
| Guide | Frames | Steps in sequence |
| Concept | Split | One idea and its parts |
| Model | Field | No form. The name is the subject, as on Runway's cards today |
| Recipe | Overlap | Ingredients becoming one result |
| Reference | Index | Many entries, one edge each |
| Policy | Line | A clear boundary |
| Release | Horizon | Something new coming up |
| Playground | Aperture | A place to look through and try |
| Console | Steps | Measured growth |
| Shared creation | The creation itself | The work is the hero |
| Gift | Horizon, in amber | An arrival |

### Color by group

| Group | Ramp (dark, mid, light, highlight) | Second hue in the ground |
| --- | --- | --- |
| Get started, and gifts | `#3a1b05` `#c9721c` `#fdbd81` `#fff0d2` | `#a83a18` |
| Generate | brand 30, 50, 70, 90 | purple 60 |
| Build | magenta 20, 60, 80, 95 | orange 50 |
| Run in production | green 20, 60, 80, 95 | aqua 40 |
| Manage, and console | aqua 20, 60, 80, 95 | brand 50 |
| Policies | gray 180, 130, 90, 20 | yellow 40 |
| Releases | orange 20, 60, 80, 95 | magenta 40 |
| Playground | purple 20, 60, 80, 95 | brand 50 |

Names refer to the ramps in `design-system/tokens.json`. Amber is the one exception. The yellow ramp renders olive, so this ramp is built around `#fdbd81`, the orange on docs.dev.runwayml.com.

Color is never the only signal. The page type is always written next to the art.

## Cards

- 1280 × 720 px, for display up to 640 px wide at 2x. Crop from the center. Corner radius 12 px, set in CSS.
- No text in the image. The title and type sit below it as real text, so they translate and can be read aloud.
- The image is decoration, so use `alt=""`.
- The same file works on light and dark pages. No border or shadow.

## Open Graph images

1200 × 630 px JPEG. Coordinates are from the top left.

| Element | Position | Style |
| --- | --- | --- |
| Lockup | x 64, y 56, height 36 (208 wide) | White, unchanged artwork |
| Title | x 64, sits on the type line, at most 940 wide | Geist 600, white, tracking -0.035em |
| Type | x 64, bottom margin 56 | Geist 450, 30/39, white at 86% |
| Safe margin | 64 left and right, 56 top and bottom | Forms may bleed. Text and lockup may not |

- **Title size:** the largest of 80, 68 or 56 px that fits two lines. At 56 px it may use three. Line height is 1.04, or 1.18 for Japanese and Korean.
- **Shared creation:** title 52 px, type 26 px, 12 px apart. The creation fills the frame. Any watermark in the creation stays visible.
- **Languages:** `en`, `ja`, `ko`, `fr`, `pt-br`. Japanese and Korean fall back to Noto Sans. Japanese breaks at phrases, Korean between words.
- **Metadata:** set `og:image:alt` to the title and type, `og:locale` to the page language, and `twitter:card` to `summary_large_image`.

The renderer checks every image and exits with an error if one fails: contrast of at least 4.5:1 behind the lockup, title and type, 32 px between lockup and title, and 64 px clear at the right. `pages.long-titles.json` holds a deliberately long title in all five languages.

## Making the images

```sh
npm install --prefix <dir> @fontsource-variable/noto-sans-jp @fontsource-variable/noto-sans-kr
CJK_FONT_DIR=<dir>/node_modules/@fontsource-variable node imagery/render.mjs out
node imagery/render.mjs out --only guides/quickstart
node imagery/render.mjs out --loop guides/quickstart
```

Needs Playwright with Chromium, and ffmpeg for loops. To add a page, add one entry to `imagery/pages.json`. No image model is involved, so new art uses no credits.

## Dynamic images (proposed)

- **Docs and releases:** render at build time from each page's title, type, group and address. A page without a translation uses the English image.
- **Shared creations and gifts:** render on request, then cache by content, language and template version.
- **Privacy:** never put a prompt, email address or key in an image or its URL. Show a creator's name only if they chose to. A private or removed creation gets the plain Playground image.
- **Gifts:** show the amount only while the gift can be claimed. A claimed or expired gift gets a neutral image.

## Loops

Five seconds, 24 frames per second, ending where it starts. Only the light moves. Text stays still.

- The still must work alone. We have not yet verified which apps play `og:video` in a link preview, so treat the loop as an extra.
- On our own pages, show the still by default for people who prefer reduced motion. Anything that loops for more than five seconds beside other content needs a pause control.
- The first sample is 2.9 MB, mostly film grain. Reduce that before using loops on the site.

## Open points

- Translations in the samples were written by Claude and need a native reader.
- Page titles are samples. Final titles come from the docs content.
- The shared creation sample uses a still from Runway's public Aleph 2.0 demo.
- After the direction is agreed: full set, main page loops, on-request endpoint, and a reusable skill.
