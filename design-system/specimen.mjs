// Builds specimen.html, one page that shows the tokens and core components in both themes.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import * as t from "./tokens.mjs";

const icon = (name) =>
  readFileSync(new URL(`icons/${name}.svg`, import.meta.url), "utf8").replace(
    "<svg",
    '<svg aria-hidden="true"',
  );
const names = readdirSync(new URL("icons/", import.meta.url))
  .filter((f) => f.endsWith(".svg"))
  .map((f) => f.slice(0, -4));
const groups = Map.groupBy(Object.keys(t.colors), (name) => name.split("-")[0]);

const theme = (mode) => `<main data-theme="${mode}">
<h1>Runway Dev design system, ${mode}</h1>
<section><h2>Color</h2>${[...groups]
  .map(
    ([group, list]) =>
      `<h3>${group}</h3><ul class="swatches">${list
        .map(
          (n) =>
            `<li><i style="background:var(--color-${n})"></i><code>${n}</code></li>`,
        )
        .join("")}</ul>`,
  )
  .join("")}</section>
<section><h2>Type</h2>${Object.entries(t.text)
  .map(
    ([n, [s, l]]) =>
      `<p class="type" style="font-size:var(--text-${n});line-height:var(--text-${n}--line-height)">One API for video <small>${n} ${s}/${l}</small></p>`,
  )
  .join(
    "",
  )}<p lang="ja">動画と画像のためのAPI</p><p lang="ko">영상과 이미지를 위한 API</p></section>
<section><h2>Components</h2>
<div class="row"><button type="button" class="btn primary">${icon("plus")}Create key</button><button type="button" class="btn">${icon("copy")}Copy</button><button type="button" class="btn ghost">Cancel</button><button type="button" class="btn danger">Revoke</button><button type="button" class="btn primary" disabled>Disabled</button></div>
<div class="row"><label class="field">Key name<input placeholder="Production server"></label><nav aria-label="Example ${mode}"><a aria-current="page" href="#keys">${icon("key-round")}API keys</a><a href="#usage">${icon("chart-column")}Usage</a><a href="#billing">${icon("credit-card")}Billing</a></nav></div>
<div class="row">${["success", "warning", "danger", "info"]
  .map(
    (s) =>
      `<p class="notice" style="color:var(--color-text-${s});background:var(--color-bg-${s}-subtle)">${s}</p>`,
  )
  .join("")}</div>
<pre><b class="k">const</b> task = <b class="k">await</b> client.<b class="f">imageToVideo</b>({ duration: <b class="n">5</b>, model: <b class="s">"gen4.5"</b> }); <b class="c">// starts a task</b></pre>
<div class="bars" role="img" aria-label="Chart colors 1 to 5">${[90, 64, 78, 42, 56].map((h, i) => `<i style="height:${h}px;background:var(--color-chart-${i + 1})"></i>`).join("")}</div></section>
<section><h2>Icons</h2><ul class="icons">${names.map((n) => `<li title="${n}">${icon(n)}</li>`).join("")}</ul></section>
</main>`;

writeFileSync(
  new URL("specimen.html", import.meta.url),
  `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Runway Dev design system</title><link rel="stylesheet" href="tokens.css"><style>
@font-face{font-family:"Geist Sans";src:url("../cutroom/public/fonts/geist-sans-variable.woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0}body{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,600px),1fr))}
main{padding:var(--space-32);background:var(--color-bg-primary);color:var(--color-text-primary);font:400 var(--text-primary)/var(--text-primary--line-height) var(--font-sans);display:grid;gap:var(--space-32);align-content:start;min-width:0}
section{display:grid;gap:var(--space-16);min-width:0}h1{font-size:var(--text-heading-4);line-height:var(--text-heading-4--line-height);font-weight:500;letter-spacing:var(--tracking-heading)}h2{font-size:var(--text-heading-5);font-weight:500}h3{font-size:var(--text-tertiary);font-weight:500;color:var(--color-text-tertiary)}
ul{list-style:none;padding:0}.swatches{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:var(--space-8)}.swatches li{display:flex;align-items:center;gap:var(--space-8);min-width:0}.swatches i{flex:none;width:24px;height:24px;border-radius:var(--radius-sm);box-shadow:inset 0 0 0 1px var(--color-border-strong)}code{font:var(--text-caption) var(--font-mono);overflow-wrap:anywhere}
.type{white-space:nowrap;overflow:hidden}small{font-size:var(--text-tertiary);color:var(--color-text-tertiary);letter-spacing:0}.row{display:flex;flex-wrap:wrap;gap:var(--space-12);align-items:start}
.btn{display:inline-flex;align-items:center;gap:6px;height:var(--size-control-m);padding:0 12px;border-radius:var(--radius-md);border:1px solid var(--color-control-border);background:var(--color-control-bg);color:inherit;font:500 var(--text-primary) var(--font-sans);transition:background var(--duration-fast) var(--ease-standard)}.primary{background:var(--color-action-primary);color:var(--color-text-on-accent);border-color:transparent}.danger{background:var(--color-action-danger);color:var(--color-text-on-accent);border-color:transparent}.ghost{background:none;border-color:transparent}.btn:disabled{background:var(--color-action-disabled);color:var(--color-text-disabled)}
.danger:hover{background-image:linear-gradient(var(--color-action-danger-overlay-hover),var(--color-action-danger-overlay-hover))}:focus-visible{outline:2px solid transparent;box-shadow:var(--focus-ring)}.field{display:grid;gap:6px;color:var(--color-text-secondary);font-size:var(--text-secondary)}input{width:260px;height:var(--size-control-m);padding:0 10px;border:1px solid var(--color-control-border-accessible);border-radius:var(--radius-md);background:var(--color-control-bg);color:var(--color-text-primary);font:inherit}input::placeholder{color:var(--color-text-placeholder);opacity:1}
nav{width:240px;display:grid;gap:1px}nav a{display:flex;align-items:center;gap:8px;height:var(--size-nav-item);padding:0 8px;border-radius:var(--radius-lg);color:inherit;text-decoration:none}nav a[aria-current]{background:var(--color-bg-selected)}
.notice{padding:8px 12px;border-radius:var(--radius-lg)}pre{padding:16px;border-radius:var(--radius-xl);background:var(--color-code-bg);color:var(--color-code-text);font:var(--text-secondary)/20px var(--font-mono);white-space:pre-wrap}pre b{font-weight:400}.k{color:var(--color-code-keyword)}.f{color:var(--color-code-function)}.s{color:var(--color-code-string)}.n{color:var(--color-code-number)}.c{color:var(--color-code-comment)}
.bars{display:flex;align-items:end;gap:2px;height:96px}.bars i{width:24px;border-radius:4px 4px 0 0}.icons{display:grid;grid-template-columns:repeat(auto-fill,32px)}.icons li{display:grid;place-items:center;height:32px;color:var(--color-text-secondary)}
</style></head><body>${theme("dark")}${theme("light")}</body></html>
`,
);
