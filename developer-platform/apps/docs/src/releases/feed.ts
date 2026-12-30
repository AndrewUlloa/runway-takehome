// RSS for the release blog and the changelog.

import { type Lang, LOCALES } from "@repo/shared/content/locales";
import { absolute, SITE_NAME } from "@repo/shared/content/site";

interface Item {
  title: string;
  text: string;
  path: string;
  /** YYYY-MM-DD. */
  date: string;
  category: string;
}

const xml = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const rfc822 = (date: string) => new Date(date).toUTCString();

export function feed(
  {
    title,
    text,
    path,
    lang = "en",
  }: Pick<Item, "title" | "text" | "path"> & { lang?: Lang },
  items: readonly Item[],
) {
  const entries = items.map((item) => {
    const url = xml(absolute(item.path));
    // Two changes on one day share an address, so the title tells them apart.
    const id = `${url}${item.path.includes("#") ? `:${encodeURIComponent(item.title)}` : ""}`;
    return `    <item>
      <title>${xml(item.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="false">${id}</guid>
      <pubDate>${rfc822(item.date)}</pubDate>
      <category>${xml(item.category)}</category>
      <description>${xml(item.text)}</description>
    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${title} · ${SITE_NAME}`)}</title>
    <link>${absolute(path)}</link>
    <description>${xml(text)}</description>
    <language>${LOCALES[lang].html}</language>
    <atom:link href="${absolute(`${path}/rss.xml`)}" rel="self" type="application/rss+xml"/>
    <lastBuildDate>${rfc822(items[0].date)}</lastBuildDate>
${entries.join("\n")}
  </channel>
</rss>
`;
}

export const rss = (body: string) =>
  new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
