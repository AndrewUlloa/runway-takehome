// One layout for every email. Colors are written into the HTML as hex, because
// support for OKLCH, custom properties and light-dark() varies between email clients.
// They come from design-system/hex.json. Type pairs, spacing and radii follow tokens.json.
import hex from "../design-system/hex.json" with { type: "json" };

const theme = (mode) => ({
  board: mode["bg-base"],
  canvas: mode["bg-primary"],
  ink: mode["text-primary"],
  muted: mode["text-tertiary"],
  line: mode["border-default"],
  panel: mode["bg-secondary"],
  action: mode["action-primary"],
  neutral: mode["text-tertiary"],
  success: mode["text-success"],
  warning: mode["text-warning"],
  danger: mode["text-danger"],
});
const LIGHT = theme(hex.light);
const DARK = theme(hex.dark);

// The bar is dark in both themes.
const BAR = hex.dark["bg-base"];
const ON_BAR = hex.dark["text-tertiary"];
const YEAR = 2027;

const FONTS = {
  ja: "Geist, 'Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', Arial, sans-serif",
  ko: "Geist, 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', Arial, sans-serif",
};
const LATIN = "Geist, Inter, Arial, sans-serif";
const MONO = "'Geist Mono', Menlo, Consolas, 'Courier New', monospace";

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Breaks Japanese between phrases and Korean between words, where supported. */
const wrapRule = (locale) =>
  ({
    ja: "word-break:auto-phrase;",
    ko: "word-break:keep-all;",
  })[locale] ?? "";

/** A day and its month, in each language. */
const DATE = [
  "(?:January|February|March|April|May|June|July|August|September|October|November|December) \\d+",
  "\\d+(?:er)? (?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?!\\p{L})",
  "\\d+º? de (?:janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro)",
  "\\d+월 \\d+일",
  "\\d+月\\d+日",
].join("|");

/** Dates, model, key, project and people's names, key endings and day ranges stay on one line. */
const KEEP = new RegExp(
  `(?:${DATE}|Gen-[\\d.]*\\d|Example Model \\d|(?:[Ee]nding|끝자리|final|par) (?:4f2a|a91c|8c1e|c3b8)|counter-notice|\\d+～\\d+営業日|Production web|Load test|Render worker|Catalog tests|Old test|Storyboard app|Internal tools|Priya Nair|Maya Chen|Dana Wells|Mei Tanaka|Sam Ortiz|Jonas Weber)[,.;:、。]?`,
  "gu",
);
const keepNames = (text) =>
  text.replace(KEEP, '<span style="white-space:nowrap">$&</span>');

const darkRules = (prefix) =>
  [
    ["board", `background-color:${DARK.board}`],
    ["canvas", `background-color:${DARK.canvas}`],
    ["panel", `background-color:${DARK.panel}`],
    ["ink", `color:${DARK.ink}`],
    ["muted", `color:${DARK.muted}`],
    ["line", `border-color:${DARK.line}`],
    ["button", `background-color:${DARK.action}`],
    ...["neutral", "success", "warning", "danger"].map((tone) => [
      `tone-${tone}`,
      `color:${DARK[tone]}`,
    ]),
  ]
    .map(([name, rule]) => `${prefix}.${name}{${rule} !important}`)
    .join("");

const STEP = /^\d+\. /;

export function renderHtml(email, { locale, t, assets }) {
  const font = FONTS[locale] ?? LATIN;
  const isCjk = locale in FONTS;
  const wrap = wrapRule(locale);
  const text = (size, line, color, weight = 400) =>
    `margin:0;font-family:${font};font-size:${size}px;line-height:${line}px;font-weight:${weight};color:${color};overflow-wrap:break-word;${wrap}`;
  const body = text(16, 28, LIGHT.ink);
  const html = (value) => escapeHtml(t(value));
  const rich = (value) => keepNames(html(value));
  // In titles and table cells, a long name may still break when it's wider than the line.
  const soft = (markup) =>
    markup.replaceAll(
      "white-space:nowrap",
      "display:inline-block;max-width:100%",
    );
  const richTitle = (value) => soft(rich(value));
  // Japanese row labels break before a katakana word, not inside it.
  const rowLabel = (value) =>
    soft(rich(value)).replace(
      /(?<![ァ-ヶー])[ァ-ヶー]{2,7}(?![ァ-ヶー])/gu,
      '<span style="display:inline-block;max-width:100%">$&</span>',
    );
  // Korean titles keep a short last word, such as 있습니다, with the one before it.
  const title =
    locale === "ko"
      ? richTitle(email.title).replace(/ ([^ <>]{1,4})$/u, "\u00a0$1")
      : richTitle(email.title);

  const gap = (index) => (index ? "padding-top:16px;" : "");
  const list = (tag, items, first) =>
    `<${tag} class="ink" style="${body}padding-left:24px;${gap(first)}">${items
      .map(
        (item, i) =>
          `<li class="ink" style="${body}${gap(i)}">${keepNames(escapeHtml(item))}</li>`,
      )
      .join("")}</${tag}>`;
  const lines = email.body.map(t);
  const steps = lines.filter((line) => STEP.test(line));
  const firstStep = lines.findIndex((line) => STEP.test(line));
  const paragraphs = email.bullets
    ? list("ul", lines, 0)
    : lines
        .map((line, index) => {
          if (!STEP.test(line)) {
            return `<p class="ink" style="${body}${gap(index)}">${keepNames(escapeHtml(line))}</p>`;
          }
          return index === firstStep
            ? list(
                "ol",
                steps.map((step) => step.replace(STEP, "")),
                index,
              )
            : "";
        })
        .join("\n");

  const code = email.code
    ? `<tr><td style="padding-top:24px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed"><tr><td class="panel ink" style="background-color:${LIGHT.panel};border-radius:12px;padding:20px 24px;font-family:${MONO};font-size:32px;line-height:40px;font-weight:600;color:${LIGHT.ink}">${html(email.code)}</td></tr></table></td></tr>`
    : "";

  const rows = email.rows.length
    ? `<tr><td style="padding-top:24px"><table width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;table-layout:fixed">${email.rows
        .map(
          ([label, value]) =>
            `<tr><th class="muted line stack" scope="row" align="left" valign="top" width="40%" style="box-sizing:border-box;width:40%;padding:12px 16px 12px 0;border-bottom:1px solid ${LIGHT.line};${text(16, 26, LIGHT.muted)}text-align:left">${rowLabel(label)}</th><td class="ink line stack" valign="top" style="padding:12px 0;border-bottom:1px solid ${LIGHT.line};${text(16, 26, LIGHT.ink)}">${soft(rich(value))}</td></tr>`,
        )
        .join("")}</table></td></tr>`
    : "";

  const action = email.action
    ? `<tr><td style="padding-top:32px"><table role="presentation" class="full" cellpadding="0" cellspacing="0" border="0"><tr><td class="button" align="center" bgcolor="${LIGHT.action}" style="background-color:${LIGHT.action};border-radius:12px"><a href="{link}" style="display:block;padding:8px 20px;font-family:${font};font-size:16px;line-height:28px;font-weight:500;color:#ffffff;text-decoration:none;text-align:center">${html(email.action)}</a></td></tr></table></td></tr>`
    : "";

  const note = email.note
    ? `<tr><td style="padding-top:24px"><p class="muted" style="${text(16, 28, LIGHT.muted)}">${rich(email.note)}</p></td></tr>`
    : "";

  const links = email.links
    .map(
      (label, i) =>
        `<a href="{link}" style="display:inline-block;padding:4px ${i < email.links.length - 1 ? 24 : 0}px 4px 0;color:${ON_BAR};text-decoration:underline">${html(label)}</a>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="${locale}" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<title>${html(email.subject)}</title>
<style>
:root{color-scheme:light dark}
@media (max-width:639px){.pad{padding-left:24px !important;padding-right:24px !important}.full{width:100% !important}}
@media (max-width:359px){.stack{display:block;width:100% !important;box-sizing:border-box}th.stack{padding-bottom:0 !important;border-bottom:0 !important}td.stack{padding-top:0 !important}.button a{padding-left:4px !important;padding-right:4px !important}}
@media (prefers-color-scheme:dark){${darkRules("")}}
${darkRules("[data-ogsc] ")}
</style>
</head>
<body class="board" style="margin:0;padding:0;background-color:${LIGHT.board};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden">${html(email.preview)}${"&#847;&zwnj;&nbsp;".repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed"><tr><td align="center">
<table role="presentation" class="canvas" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;max-width:640px;background-color:${LIGHT.canvas}">
<tr><td class="pad" bgcolor="${BAR}" style="background-color:${BAR};padding:20px 64px"><img src="${assets}/runway-wordmark.png" width="106" height="24" alt="Runway" style="display:block;border:0;color:#ffffff;font-family:${LATIN};font-size:16px;line-height:24px"></td></tr>
<tr><td class="pad" style="padding:48px 64px" role="article" aria-label="${html(email.subject)}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed">
<tr><td><p class="tone-${email.tone}" style="${text(14, 22, LIGHT[email.tone], 500)}">${html(email.category)}</p></td></tr>
<tr><td style="padding-top:8px"><h1 class="ink" style="${text(28, 36, LIGHT.ink, 500)}letter-spacing:${isCjk ? "0" : "-0.02em"}">${title}</h1></td></tr>
<tr><td style="padding-top:16px">${paragraphs}</td></tr>
${code}${rows}${action}${note}
</table>
</td></tr>
<tr><td class="pad" bgcolor="${BAR}" style="background-color:${BAR};padding:32px 64px"><p style="${text(14, 22, ON_BAR)}">${html(email.reason)}</p>
<div style="padding:12px 0;font-family:${font};font-size:14px;line-height:22px;color:${ON_BAR}">${links}</div>
<p style="${text(14, 22, ON_BAR)}">© ${YEAR} Runway</p></td></tr>
</table>
</td></tr></table>
</body>
</html>
`;
}

export function renderText(email, { t }) {
  const rows = email.rows.map(([label, value]) => `${t(label)}: ${t(value)}`);
  return `${[
    t(email.title),
    ...email.body.map(t),
    email.code && t(email.code),
    rows.length && rows.join("\n"),
    email.action && `${t(email.action)}:\n{link}`,
    email.note && t(email.note),
    `--\n${t(email.reason)}`,
    email.links.map((label) => `${t(label)}: {link}`).join("\n"),
    `© ${YEAR} Runway`,
  ]
    .filter(Boolean)
    .join("\n\n")}\n`;
}
