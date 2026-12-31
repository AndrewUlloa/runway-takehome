# Card and Open Graph art

Owner: imagery. Status: direction approved by Andrew on 29 December 2026. Code is in `imagery/`.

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
| Reference | Index | Rows of entries, as in a table |
| Policy | Line | A clear boundary |
| Release | Horizon | Something new coming up |
| Playground | Aperture | A place to look through and try |
| Console | Steps | Measured growth |
| Shared creation | The creation itself | The work is the hero |
| Gift | Handoff | One gives to another |

### Color by group

| Group | Ramp (dark, mid, light, highlight) | Second hue in the ground |
| --- | --- | --- |
| Get started, and gifts | `#3a1f05` `#c97d1c` `#fdc581` `#fff0d2` | `#a83a18` |
| Generate | brand 30, 50, 70, 90 | purple 60. Model pages use one of five cool hues, so they differ |
| Build | magenta 20, 60, 80, 95 | orange 50 |
| Run in production | green 20, 60, 80, 95 | aqua 40 |
| Manage, and console | aqua 20, 60, 80, 95 | brand 50 |
| Policies | gray 180, 130, 90, 20 | yellow 40 |
| Releases | `#3d0a10` `#d9381c` `#ff7a55` `#ffe0cf` | magenta 40 |
| Playground | pink 20, 60, 80, 95 | purple 50 |

Names refer to the ramps in `design-system/tokens.json`. Amber and coral are the exceptions. They are built around `#fdbd81` and `#ff552f` from docs.dev.runwayml.com, because the yellow ramp renders olive and the orange ramp sits too close to amber.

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
| Lockup | x 64, y 64, height 36 (208 wide) | White, unchanged artwork |
| Title | x 64, sits on the type line, at most 940 wide | Geist 600, white, tracking -0.035em |
| Type | x 64, bottom margin 64 | Geist 450, 30/39, white at 86% |
| Safe margin | 64 on every side | Forms may bleed. Text and lockup may not |

- **Title size:** the largest of 80, 68 or 56 px that fits two lines. At 56 px it may use three. Line height is 1.04, or 1.18 for Japanese and Korean.
- **Languages:** `en`, `ja`, `ko`, `fr`, `pt-br`. Japanese and Korean fall back to Noto Sans. Japanese breaks at phrases, Korean between words.
- **Metadata:** set `og:image:alt` to the title and type, `og:locale` to the page language, and `twitter:card` to `summary_large_image`.

The renderer checks every image and exits with an error if one fails: contrast of at least 4.5:1 behind the lockup, title and type, 32 px between lockup and title, and 64 px clear at the right. `pages.long-titles.json` holds a deliberately long title in all five languages.

## Making the images

```sh
cd imagery
npm install
export CJK_FONT_DIR=node_modules/@fontsource-variable
node render.mjs out                          # every page
node render.mjs out --shard 1/3              # a third of them, to run in parallel
node render.mjs out --only guides/quickstart
node render.mjs out --loop guides/quickstart  # its video, in every language
node render.mjs out --loops --resume         # every video, skipping finished ones
npm test
```

Rendering needs Playwright with Chromium, and ffmpeg for videos. To add a page, add one entry to `pages.json` with its address, type, group and title. Don't change a page's address or `zoom` and `tilt` later, because that changes its picture.

No image model is involved, so new art uses no credits. The images are build output, so they are not committed. The latest set is in the project files under `developer-platform/cards/`, with images in `screens/` and videos in `videos/`.

The project folder adds Content Credentials (C2PA) to image copies. The pixels do not change.

A page without a translated title uses the English image.

### The demo site

`imagery/pages.site.json` lists the 182 docs images of the demo site, with each page's own title in five languages. It also has the blog post, in English only. A new blog post needs its own entry there, with the label "Blog", and the site won't build until its image exists. To draw the four translations:

```sh
node imagery/render.mjs out --pages pages.site.json --langs ja,ko,fr,pt-br --small
node imagery/render.mjs out --pages pages.site.json --langs ja,ko,fr,pt-br --small --loops --resume  # their videos
```

`--small` makes files of about 55 KB, a third of the usual size, with no visible loss. With `--loops` it makes videos of about 180 KB instead of 900 KB, with softer grain. They have no B-frames, because at this size those made the movement step. All 910 videos take about two and a half hours on four cores. `--shard 1/4` to `4/4` splits the work across four runs, and `--resume` continues after a stop. A model's name and version never split across two lines, and neither does a Japanese word after an English name. French and Portuguese lines never end on a short word such as "de".

## Shared creations and gifts

`share.mjs` makes these on request, without a browser or GPU. `createShareHandler({ load })` returns a web-standard handler for `/og/share/{id}?lang=ja`. The caller supplies `load(id)`.

| State | Image |
| --- | --- |
| Shared by link or public | The creation, its title, then "Made with AI" and the model |
| Shared comparison | Two of its stills side by side, its title, then "Made with AI" and every model shown |
| Untitled, or a title in a script we have no font for | The model name as the title |
| Gift that can be claimed | The amount, over the creation if there is one, or the Handoff art |
| Organization only, turned off, removed, under review | The neutral Playground image |
| Gift that is held, claimed, expired or canceled | The neutral Playground image |

- **Layout:** creation title 52 px, two lines, then an ellipsis. Type 26 px, 12 px below. Gifts use the standard sizes.
- **Crop:** wide creations lose height from the top only, so a watermark in the bottom corner stays whole.
- **Comparisons** pass `models` and `stills` in place of `model` and `media`, with only the results that are shown. The title stays inside the first still.
- **Tall creations** sit whole at the right, over a blurred copy.
- **Contrast:** the dark layer gets stronger until the text reaches 4.5:1, even on a white creation.
- **Privacy:** no prompt, email address or key ever appears. A sender's name appears only if they chose to show it.
- **AI label:** the file carries the IPTC "trained algorithmic media" tag. It does not carry a signed C2PA record. That needs Runway's signing key.
- **Caching:** five minutes. The site should also clear the image when a creation is removed or a gift is claimed. Copies held by other apps may remain.

## Videos

Every Open Graph image has a matching video with the same name, ending in `.mp4`. Five seconds, 24 frames per second, no sound, about 1 MB. The light and form drift slowly. The text and the film grain stay still, so the first frame matches the image and the repeat has no jump.

- **Where they play:** [Apple says Messages plays `og:video` files automatically](https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages.md) if the page's images and videos total under 10 MB. [Discord plays them only when `og:type` is a video type](https://docs.discord.com/developers/link-previews/overview.md), and then drops the description. Docs pages stay `website`, so Discord shows their still. We have not tested other apps.
- **The still always works alone.** It is `og:image` on every page.
- **Shared creations** use their own video and `og:type` `video.other`, only while they are shared. Gifts and neutral states have no video.
- On our own pages, show the still by default for people who prefer reduced motion. A video that keeps playing beside other content needs a pause control.

## Link preview tags

`meta.mjs` returns the image, video, locale and X tags as plain objects. The page adds its own `og:title`, `og:description`, `og:url` and `og:site_name`.

```js
pageMeta(entry, { lang: "ja", base: "https://example.com/og" });
shareMeta(record, { id, lang: "ja", origin: "https://example.com" });
```

For a creation with a video, `load(id)` also returns `creation.video` as `{ url, type, width, height }`. The address must be HTTPS and point straight at the file. It must stop working when the creation is no longer shared.

## Open points

- Andrew approved the translations, and any later ones, on 29 December 2026. Titles use the wording in `content/translations/all.json` in the project files. Model Routers, Workflows, Recipes and Characters stay in English. A native speaker should read each language before a public launch.
- New page titles follow the information architecture. Update `pages.json` when the docs titles are final.
- The shared creation sample uses a still from Runway's public Aleph 2.0 demo.
- Titles on shared creations are written by people, so they need the same moderation as the page itself.
