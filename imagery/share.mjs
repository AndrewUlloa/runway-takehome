// Open Graph images made on request, for shared creations and gifts.
// Needs no browser or GPU. The caller supplies load(id), so this file never fetches a URL.
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import sharp from "sharp";
import wawoff2 from "wawoff2";

const require = createRequire(import.meta.url);
const W = 1200;
const H = 630;
const EDGE = 64;
const DIVIDER = 4;
const PANE = (W - DIVIDER) / 2;
const LANGS = ["en", "ja", "ko", "fr", "pt-br"];
const VISIBLE = new Set(["public", "link"]);
const COPY = {
  en: {
    made: "Made with AI",
    gift: "{n} credits are waiting for you",
    from: "A gift from {name}",
    anon: "A gift for you",
  },
  ja: {
    made: "AIで生成",
    gift: "{n}クレジットを\n受け取れます",
    from: "{name}さんからのギフト",
    anon: "ギフトが届いています",
  },
  ko: {
    made: "AI로 제작",
    gift: "{n}크레딧을 받을 수 있습니다",
    from: "{name}님의 선물",
    anon: "선물이 도착했습니다",
  },
  fr: {
    made: "Créé avec l’IA",
    gift: "{n} crédits vous attendent",
    from: "Un cadeau de {name}",
    anon: "Un cadeau pour vous",
  },
  "pt-br": {
    made: "Feito com IA",
    gift: "{n} créditos esperam por você",
    from: "Um presente de {name}",
    anon: "Um presente para você",
  },
};

/** Decides what an image may show. Anything unclear gets the neutral image. */
export function describe(record, lang = "en") {
  const copy = COPY[lang] ?? COPY.en;
  const neutral = { state: "neutral" };
  if (!record) return neutral;
  const { creation, gift } = record;
  const shown = creation && VISIBLE.has(creation.status) ? creation : null;
  if (creation && !shown) return neutral;
  // A comparison has models and stills, for the results that are shown.
  const [still, other] = shown?.stills ?? [shown?.media];
  if (gift?.status === "claimable") {
    // French groups digits with a narrow space that Geist does not have.
    const n = new Intl.NumberFormat(lang)
      .format(gift.credits)
      .replace(/\u202f/g, "\u00a0");
    return {
      state: "gift",
      title: copy.gift.replace("{n}", () => n),
      kind: gift.showSender
        ? copy.from.replace("{name}", () => gift.sender)
        : copy.anon,
      fallback: null,
      media: still ?? null,
    };
  }
  if (!shown) return neutral;
  const model = shown.models
    ? new Intl.ListFormat(lang).format(shown.models)
    : shown.model;
  return {
    state: "creation",
    title: shown.title || model,
    kind: shown.title ? `${copy.made} · ${model}` : copy.made,
    fallback: { title: model, kind: copy.made },
    media: other ? [still, other] : still,
  };
}

let assets;
async function loadAssets() {
  const file = (p) => readFile(new URL(p, import.meta.url));
  const noto = async (k, script, weight) =>
    Buffer.from(
      await wawoff2.decompress(
        await readFile(
          require.resolve(
            `@fontsource/noto-sans-${k}/files/noto-sans-${k}-${script}-${weight}-normal.woff2`,
          ),
        ),
      ),
    );
  const geist = (name) =>
    readFile(
      new URL(
        `./fonts/geist-sans/Geist-${name}.ttf`,
        `file://${require.resolve("geist/font/sans")}`,
      ),
    );
  const [g4, g6, jp4, jp6, kr4, kr6, logo] = await Promise.all([
    geist("Regular"),
    geist("SemiBold"),
    noto("jp", "japanese", 400),
    noto("jp", "japanese", 600),
    noto("kr", "korean", 400),
    noto("kr", "korean", 600),
    file("logo-dark.svg"),
  ]);
  const font = (name, weight, data) => ({
    name,
    weight,
    data,
    style: "normal",
  });
  return {
    logo: `data:image/svg+xml;base64,${logo.toString("base64")}`,
    fonts: [
      font("Geist", 400, g4),
      font("Geist", 600, g6),
      font("Noto JP", 400, jp4),
      font("Noto JP", 600, jp6),
      font("Noto KR", 400, kr4),
      font("Noto KR", 600, kr6),
    ],
  };
}

const el = (type, style, children, props = {}) => ({
  type,
  props: { style, children, ...props },
});

async function drawText({ title, kind, lang, sizes, gap, kindSize, maxWidth }) {
  assets ??= loadAssets();
  const { fonts, logo } = await assets;
  const cjk = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(title);
  const lineHeight = cjk ? 1.18 : 1.04;
  const family =
    lang === "ko" ? "Geist, Noto KR, Noto JP" : "Geist, Noto JP, Noto KR";
  for (const size of sizes) {
    let missing = false;
    let titleHeight = 0;
    const heading = el(
      "div",
      {
        display: "block",
        maxWidth,
        whiteSpace: "pre-wrap",
        fontSize: size,
        fontWeight: 600,
        lineHeight,
        letterSpacing: `${cjk ? -0.01 : -0.035}em`,
        textWrap: "balance",
        wordBreak: lang === "ko" ? "keep-all" : "break-word",
        lineClamp: size === sizes.at(-1) ? 2 : undefined,
      },
      title,
      { id: "title" },
    );
    const svg = await satori(
      el(
        "div",
        {
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: W,
          height: H,
          boxSizing: "border-box",
          padding: EDGE,
          color: "#fff",
          fontFamily: family,
        },
        [
          el("img", { width: 208, height: 36 }, undefined, {
            src: logo,
            width: 208,
            height: 36,
          }),
          el("div", { display: "flex", flexDirection: "column" }, [
            heading,
            el(
              "div",
              {
                marginTop: gap,
                fontSize: kindSize,
                lineHeight: 1.3,
                letterSpacing: "-0.01em",
                opacity: 0.86,
              },
              kind,
            ),
          ]),
        ],
      ),
      {
        width: W,
        height: H,
        fonts,
        loadAdditionalAsset: async () => {
          missing = true;
          return [];
        },
        onNodeDetected: (node) => {
          if (node.props?.id === "title") titleHeight = node.height;
        },
      },
    );
    if (missing) return null;
    const lines = Math.round(titleHeight / (size * lineHeight));
    if (lines <= 2 || size === sizes.at(-1)) {
      const textTop = H - EDGE - kindSize * 1.3 - gap - titleHeight;
      return { png: new Resvg(svg).render().asPng(), textTop };
    }
  }
}

const isTall = ({ width, height }) => width / height < 1.2;

/** Fills the frame. A comparison shows two stills side by side. Tall creations sit whole at the right, over a blurred copy of themselves. */
async function frame(media) {
  if (Array.isArray(media)) {
    const panes = await Promise.all(
      media.map((still) =>
        sharp(still).resize(PANE, H, { fit: "cover" }).png().toBuffer(),
      ),
    );
    return sharp({
      create: { width: W, height: H, channels: 3, background: "#000" },
    })
      .composite(
        panes.map((input, i) => ({
          input,
          left: i * (PANE + DIVIDER),
          top: 0,
        })),
      )
      .png()
      .toBuffer();
  }
  if (!isTall(await sharp(media).metadata()))
    // Crop from the top, so a watermark in the bottom corner stays whole.
    return sharp(media)
      .resize(W, H, { fit: "cover", position: "bottom" })
      .removeAlpha()
      .png()
      .toBuffer();
  const whole = await sharp(media)
    .resize({ height: H })
    .toBuffer({ resolveWithObject: true });
  return sharp(media)
    .resize(W, H, { fit: "cover" })
    .blur(40)
    .modulate({ brightness: 0.6 })
    .removeAlpha()
    .composite([{ input: whole.data, left: W - whole.info.width, top: 0 }])
    .png()
    .toBuffer();
}

// The dark layer reaches just above the text, however many lines it has.
const shade = (k, textTop) => {
  const reach = (H - textTop) / H + 0.03;
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs>
<linearGradient id="a" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="300"><stop offset="0" stop-opacity="${k}"/><stop offset=".36" stop-opacity="${k * 0.86}"/><stop offset=".68" stop-opacity="${k * 0.3}"/><stop offset="1" stop-opacity="0"/></linearGradient>
<linearGradient id="b" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-opacity="${k}"/><stop offset="${reach}" stop-opacity="${k * 0.82}"/><stop offset="${reach + 0.3}" stop-opacity="0"/></linearGradient></defs>
<rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/></svg>`);
};

/** Where the drawn lockup and text really sit, in pixels. */
async function inkBox(png) {
  const { data, info } = await sharp(png)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const box = { left: W, top: H, right: 0, bottom: 0 };
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] < 40) continue;
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x + 1);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y + 1);
    }
  }
  return box;
}

const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
/** Lowest contrast of the 86% white line against 6 px tiles behind the lockup and the text. */
export async function contrast(image, textTop) {
  const { data, info } = await sharp(image)
    .removeAlpha()
    .resize(W / 6, H / 6, { kernel: "cubic", fit: "fill" })
    .raw()
    .toBuffer({ resolveWithObject: true });
  let worst = 21;
  const zones = [
    [EDGE, EDGE, 272, 100],
    [EDGE, textTop, 1004, H - EDGE],
  ];
  const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  for (const [x0, y0, x1, y1] of zones) {
    for (let y = Math.floor(y0 / 6); y < y1 / 6; y++) {
      for (let x = Math.floor(x0 / 6); x < x1 / 6; x++) {
        const i = (y * info.width + x) * info.channels;
        const px = [0, 1, 2].map((c) => data[i + c] / 255);
        const fg = lum(...px.map((v) => 0.86 + v * 0.14));
        worst = Math.min(worst, (fg + 0.05) / (lum(...px) + 0.05));
      }
    }
  }
  return worst;
}

const XMP = `<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"><Iptc4xmpExt:DigitalSourceType>http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia</Iptc4xmpExt:DigitalSourceType></rdf:Description></rdf:RDF></x:xmpmeta>`;

export async function renderShare(record, lang = "en") {
  const locale = LANGS.includes(lang) ? lang : "en";
  const neutral = async () => ({
    state: "neutral",
    image: await readFile(
      new URL(`assets/neutral-${locale}.jpg`, import.meta.url),
    ),
  });
  const view = describe(record, locale);
  if (view.state === "neutral") return neutral();
  const big = view.state === "gift";
  const layout = big
    ? { sizes: [80, 68, 56], gap: 22, kindSize: 30 }
    : { sizes: [52], gap: 12, kindSize: 26 };
  layout.maxWidth = 940;
  if (Array.isArray(view.media)) {
    // Keep the title inside the first still.
    layout.maxWidth = PANE - EDGE - 32;
    layout.sizes = [52, 44];
  } else if (view.media) {
    // Keep the title clear of a tall creation at the right.
    const size = await sharp(view.media).metadata();
    if (isTall(size)) {
      layout.maxWidth = Math.min(
        940,
        Math.max(420, W - (H * size.width) / size.height - EDGE - 32),
      );
    }
  }
  const text =
    (await drawText({ ...view, ...layout, lang: locale })) ??
    (view.fallback &&
      (await drawText({ ...view, ...view.fallback, ...layout, lang: locale })));
  if (!text) return neutral();
  const ground = view.media
    ? await frame(view.media)
    : await readFile(new URL("assets/gift.jpg", import.meta.url));
  for (const strength of [0.5, 0.6, 0.72, 0.84, 0.94]) {
    const shaded = await sharp(ground)
      .composite([{ input: shade(strength, text.textTop) }])
      .png()
      .toBuffer();
    const measured = await contrast(shaded, text.textTop);
    if (measured < 4.5 && strength < 0.94) continue;
    let output = sharp(shaded)
      .composite([{ input: text.png }])
      .jpeg({ quality: 86 });
    if (view.media) output = output.withXmp(XMP);
    return {
      state: view.state,
      contrast: measured,
      box: await inkBox(text.png),
      image: await output.toBuffer(),
    };
  }
}

/** A web-standard handler for GET /og/share/{id}?lang=ja. Works as an Astro endpoint. */
export function createShareHandler({ load }) {
  return async (request) => {
    const url = new URL(request.url);
    const id = url.pathname.split("/").at(-1);
    const lang = url.searchParams.get("lang") ?? "en";
    const record = /^[\w-]{8,64}$/.test(id) ? await load(id) : null;
    const { image } = await renderShare(record, lang);
    return new Response(image, {
      headers: {
        "content-type": "image/jpeg",
        // Short, so a removed creation or claimed gift stops showing. Purge on state change too.
        "cache-control": "public, max-age=300",
      },
    });
  };
}
