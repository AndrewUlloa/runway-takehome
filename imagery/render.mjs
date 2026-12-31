// node imagery/render.mjs <out-dir> [--only slug] [--loop slug] [--loops] [--resume] [--shard 1/3] [--pages file.json] [--langs ja,ko] [--small]
// Draws card (16:9) and Open Graph (1200x630) images for every page in pages.json.
// --langs draws only the Open Graph images, or with --loops the videos, in those languages.
// --small makes images a third of the usual size, and videos a quarter.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? "imagery-out");
const flag = (name) => {
  const i = process.argv.indexOf(name);
  return i < 0 ? null : process.argv[i + 1];
};
const only = flag("--only");
const loop = flag("--loop");
const loops = loop || process.argv.includes("--loops");
const langs = flag("--langs")?.split(",");
const small = process.argv.includes("--small");
const resume = process.argv.includes("--resume");
const [shard, shards] = (flag("--shard") ?? "1/1").split("/").map(Number);
// The drift is slow, so 60 frames are drawn and blended to 24 frames per second.
const DRAWN = 60;
const FPS = 24;
const SECONDS = 5;
const read = (p) => readFileSync(resolve(here, p));
const uri = (p, mime) => `data:${mime};base64,${read(p).toString("base64")}`;
const pages = JSON.parse(read(flag("--pages") ?? "pages.json")).filter(
  (_, i) => loop || only || i % shards === shard - 1,
);
const kinds = JSON.parse(read("kinds.json"));
const fontDir = process.env.CJK_FONT_DIR;
const cjk = fontDir
  ? ["jp", "kr"]
      .map((k) => {
        const css = readFileSync(
          join(fontDir, `noto-sans-${k}`, "index.css"),
          "utf8",
        );
        return css.replace(/url\(\.\/files\/([^)]+)\)/g, (_, f) => {
          const file = join(fontDir, `noto-sans-${k}`, "files", f);
          return `url(data:font/woff2;base64,${readFileSync(file).toString("base64")})`;
        });
      })
      .join("\n")
  : "";

const css = `${cjk}
@font-face{font-family:Geist;src:url(${uri("../cutroom/public/fonts/geist-sans-variable.woff2", "font/woff2")});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{background:#000}
#og{position:relative;width:1200px;height:630px;overflow:hidden;color:#fff;font-family:Geist,"Noto Sans JP Variable","Noto Sans KR Variable",sans-serif}
#og:lang(ko){font-family:Geist,"Noto Sans KR Variable",sans-serif}
#og canvas,#card canvas{position:absolute;inset:0;width:100%;height:100%}
#card{position:relative;width:1280px;height:720px}
.shade{position:absolute;inset:0;background:radial-gradient(ellipse 560px 260px at 14% 8%,rgb(0 0 0/.62),transparent),linear-gradient(to top,rgb(0 0 0/.76),rgb(0 0 0/.56) 42%,transparent 78%)}
.logo{position:absolute;left:64px;top:64px;height:36px}
.text{position:absolute;left:64px;right:64px;bottom:64px}
h1{font-weight:600;font-size:80px;line-height:1.04;letter-spacing:-.035em;max-width:940px;text-wrap:balance}
#og h1:lang(ja),#og h1:lang(ko){letter-spacing:-.01em;line-height:1.18}
#og h1:lang(ja){word-break:auto-phrase;overflow-wrap:anywhere}#og h1:lang(ko){word-break:keep-all;overflow-wrap:anywhere}
.kind{margin-top:22px;font-size:30px;line-height:1.3;font-weight:450;letter-spacing:-.01em;opacity:.86}
.overlay,.overlay #og{background:transparent}.overlay canvas{display:none}`;

const browser = await chromium.launch({
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on("pageerror", (e) => {
  throw e;
});
await page.setContent(`<style>${css}</style><div id="root"></div>`);
// The page has no server to import from, so the colours go in with the code.
const art = String(read("art.mjs")).replace(
  /^import (\w+) from "(.+?)".*$/m,
  (_, name, file) => `const ${name} = ${read(file)};`,
);
await page.addScriptTag({
  type: "module",
  content: `${art}\nwindow.art={draw,artFor,breaks};`,
});
await page.waitForFunction(() => window.art);

async function mount(kind, entry, lang) {
  await page.evaluate(
    ({ kind, entry, lang, logo, label }) => {
      const root = document.querySelector("#root");
      const el = document.createElement("div");
      el.id = kind;
      el.lang = lang;
      el.className = entry.type;
      const canvas = document.createElement("canvas");
      canvas.width = kind === "og" ? 1200 : 1280;
      canvas.height = kind === "og" ? 630 : 720;
      el.append(canvas);
      const add = (tag, cls, props, parent = el) => {
        const n = Object.assign(document.createElement(tag), props);
        n.className = cls;
        parent.append(n);
        return n;
      };
      if (kind === "og") {
        add("div", "shade", {});
        add("img", "logo", { src: logo });
        const text = add("div", "text", {});
        const title = entry.title[lang];
        // An English name keeps Latin spacing on Japanese and Korean images.
        const script = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(title);
        add(
          "h1",
          "",
          {
            textContent: window.art.breaks(title, lang),
            lang: script ? lang : "en",
          },
          text,
        );
        add("p", "kind", { textContent: label }, text);
      }
      root.replaceChildren(el);
      window.paint = (t) =>
        window.art.draw(canvas, {
          ...window.art.artFor(entry),
          t,
          shift: kind === "og" ? 0.16 : 0,
        });
      window.paint(0);
    },
    {
      kind,
      entry,
      lang,
      logo: uri("logo-dark.svg", "image/svg+xml"),
      label: entry.kind?.[lang] ?? kinds[entry.type]?.[lang] ?? "",
    },
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode()));
    // The largest title size that fits two lines. The smallest size may use three.
    const h1 = document.querySelector("#og h1");
    if (!h1) return;
    for (const size of [80, 68, 56]) {
      h1.style.fontSize = `${size}px`;
      const lineHeight = Number.parseFloat(getComputedStyle(h1).lineHeight);
      if (Math.round(h1.offsetHeight / lineHeight) <= 2) break;
    }
  });
}

// Every image must pass before it is written: WCAG contrast behind the text, and no collisions.
async function check(name) {
  await page.addStyleTag({
    content: ".probe .logo,.probe .text{visibility:hidden}",
  });
  await page.evaluate(() =>
    document.querySelector("#og").classList.add("probe"),
  );
  const png = (await page.locator("#og").screenshot()).toString("base64");
  const found = await page.evaluate(async (data) => {
    const og = document.querySelector("#og");
    og.classList.remove("probe");
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), {
      width: 1200,
      height: 630,
    });
    const g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    const base = og.getBoundingClientRect();
    const lin = (v) =>
      v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4;
    const boxes = (el) => {
      if (el.tagName === "IMG") return [el.getBoundingClientRect()];
      const range = document.createRange();
      range.selectNodeContents(el);
      return [...range.getClientRects()];
    };
    const worst = (sel) => {
      let min = 21;
      const a = Number(getComputedStyle(og.querySelector(sel)).opacity);
      for (const b of boxes(og.querySelector(sel))) {
        // average 6px tiles, so film grain is judged as tone and not as single pixels
        for (let y = b.top - base.top; y < b.bottom - base.top - 6; y += 6)
          for (
            let x = b.left - base.left;
            x < b.right - base.left - 6;
            x += 6
          ) {
            const d = g.getImageData(x, y, 6, 6).data;
            const rgb = [0, 1, 2].map((k) => {
              let sum = 0;
              for (let i = k; i < d.length; i += 4) sum += d[i];
              return sum / 36;
            });
            const lum = (v) =>
              0.2126 * lin(v[0]) + 0.7152 * lin(v[1]) + 0.0722 * lin(v[2]);
            const fg = lum(rgb.map((v) => 255 * a + v * (1 - a)));
            min = Math.min(min, (fg + 0.05) / (lum(rgb) + 0.05));
          }
      }
      return min;
    };
    const logo = og.querySelector(".logo").getBoundingClientRect();
    const h1 = og.querySelector("h1").getBoundingClientRect();
    return {
      logo: worst(".logo"),
      title: worst("h1"),
      kind: worst(".kind"),
      gap: h1.top - logo.bottom,
      right:
        base.right -
        Math.max(...boxes(og.querySelector("h1")).map((b) => b.right)),
      size: Number.parseFloat(
        getComputedStyle(og.querySelector("h1")).fontSize,
      ),
    };
  }, png);
  console.log(
    name,
    Object.entries(found)
      .map(([k, v]) => `${k} ${v.toFixed(1)}`)
      .join("  "),
  );
  if (
    found.logo < 4.5 ||
    found.title < 4.5 ||
    found.kind < 4.5 ||
    found.gap < 32 ||
    found.right < 64
  ) {
    failures.push(name);
  }
}
const failures = [];

const ffmpeg = (...args) =>
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...args]);

/** Blends the drawn frames once, for every language of a page. */
function blend(frames, path) {
  ffmpeg(
    ...["-framerate", String(DRAWN / SECONDS), "-i", frames, "-vf"],
    `minterpolate=fps=${FPS}:mi_mode=blend:scd=none,format=gbrp`,
    ...["-frames:v", String(FPS * SECONDS), "-c:v", "ffv1", path],
  );
}

// Small files have no B-frames: at this size those carry no movement, so it would step.
function encode(art, overlay, path) {
  const partial = `${path}.part`;
  ffmpeg(
    ...["-i", art, "-i", overlay, "-filter_complex"],
    "[0][1]overlay=format=gbrp,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
    ...["-frames:v", String(FPS * SECONDS)],
    ...(small ? "-preset slow -crf 29.5 -bf 0" : "-crf 18").split(" "),
    ...`-c:v libx264 -x264-params no-psy=1:deblock=-2,-2:mbtree=0:no-dct-decimate=1${small ? ":ipratio=1.2:qcomp=0.8" : ""} -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart -f mp4`.split(
      " ",
    ),
    partial,
  );
  renameSync(partial, path);
}

const shot = async (id, path) => {
  if (!small)
    return page.locator(id).screenshot({ path, type: "jpeg", quality: 86 });
  const { default: sharp } = await import("sharp");
  await sharp(await page.locator(id).screenshot())
    .jpeg({ quality: 72, mozjpeg: true })
    .toFile(path);
};
for (const entry of pages) {
  if (only && entry.slug !== only) continue;
  // Apps keep a share image by its address, so a new title can take a new file name.
  const name = entry.file ?? entry.slug.replaceAll("/", "-");
  mkdirSync(out, { recursive: true });
  if (loops) {
    if ((loop && loop !== entry.slug) || entry.plain) continue;
    const titled = Object.keys(entry.title).filter(
      (lang) => !langs || langs.includes(lang),
    );
    if (!titled.length) continue;
    const file = (lang) => join(out, `${name}-og-${lang}.mp4`);
    if (resume && titled.every((lang) => existsSync(file(lang)))) continue;
    const frames = join(out, `.${name}-frames`);
    mkdirSync(frames, { recursive: true });
    const frame = (i) => join(frames, `${String(i).padStart(4, "0")}.jpg`);
    await mount("og", entry, titled[0]);
    // Two frames past the end repeat the start, so blending runs across the repeat.
    for (let i = 0; i < DRAWN + 2; i++) {
      const data = await page.evaluate((t) => {
        window.paint(t);
        return document
          .querySelector("#og canvas")
          .toDataURL("image/jpeg", 0.96);
      }, i / DRAWN);
      writeFileSync(frame(i), Buffer.from(data.split(",")[1], "base64"));
    }
    const art = join(frames, "art.mkv");
    blend(join(frames, "%04d.jpg"), art);
    for (const lang of titled) {
      // Text and shade are one still layer. Only the art behind them moves.
      await mount("og", entry, lang);
      const overlay = join(frames, `${lang}.png`);
      await page.evaluate(() => document.body.classList.add("overlay"));
      await page
        .locator("#og")
        .screenshot({ path: overlay, omitBackground: true });
      await page.evaluate(() => document.body.classList.remove("overlay"));
      encode(art, overlay, file(lang));
    }
    rmSync(frames, { recursive: true });
    console.log(name, "loop", titled.join(" "));
    continue;
  }
  if (entry.plain) {
    // Art only, at Open Graph size. share.mjs writes its text on top.
    await mount("og", { ...entry, title: { en: "" } }, "en");
    await page.addStyleTag({
      content: "#og>:not(canvas){visibility:hidden}",
    });
    await shot("#og", join(out, `${name}.jpg`));
    await mount("card", entry, "en");
    await shot("#card", join(out, `${name}-card.jpg`));
    continue;
  }
  if (!langs) {
    await mount("card", entry, "en");
    await shot("#card", join(out, `${name}-card.jpg`));
  }
  for (const lang of Object.keys(entry.title)) {
    if (langs && !langs.includes(lang)) continue;
    await mount("og", entry, lang);
    await check(`${name} ${lang}`);
    await shot("#og", join(out, `${name}-og-${lang}.jpg`));
  }
}
await browser.close();
if (failures.length) {
  console.error(`Failed contrast or fit: ${failures.join(", ")}`);
  process.exitCode = 1;
}
