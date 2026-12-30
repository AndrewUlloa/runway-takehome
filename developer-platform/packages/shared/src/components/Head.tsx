// Everything a search engine, link preview or assistant reads about a page.
// Both apps render it, so their tags can't drift apart. In Next.js, React moves
// the tags into the head.

import { LOCALES } from "../content/locales";
import { markdownPath, type Page } from "../content/page";
import { structuredData } from "../content/schema";
import { absolute, HIDDEN } from "../content/site";
import { type Card, socialTags } from "../content/social";
import { translator } from "../content/translate";

interface Props {
  page?: Page;
  /** Only for a page that isn't in the list, or to replace its own. */
  title?: string;
  description?: string;
  /** The link preview of a page that isn't in the list. `built` is for a page
   * that the build makes, which can look for its video. */
  card?: Card & { title: string; built?: boolean };
}

/** Some of these pages share a title with a guide, so theirs say what they are. */
const kindOf = ({ path, type }: Page) => {
  if (path.startsWith("/api/")) return "API reference";
  return type === "model" ? "Model" : undefined;
};

export function Head({ page, card, ...props }: Props) {
  const t = translator(page?.lang ?? "en");
  const kind = page && kindOf(page);
  const name = page?.title ?? "";
  const title =
    props.title ??
    t("{page} · Runway Dev concept", {
      page: kind ? `${name} · ${t(kind)}` : name,
    });
  const description = props.description ?? page?.description ?? "";
  return (
    <>
      {HIDDEN && <meta content="noindex, nofollow" name="robots" />}
      <title>{title}</title>
      {/* Runway's own icon, from runway.com. The docs serve it for both apps. */}
      <link href="/icon.png" rel="icon" sizes="320x320" type="image/png" />
      <link href="/icon.png" rel="apple-touch-icon" />
      <meta content={description} name="description" />
      {card &&
        socialTags(card, {
          title: card.title,
          description,
          // The other pages are made on request, where the docs' files are out
          // of reach. A test checks their images instead, and they have no
          // videos.
          exists: card.built ? undefined : (path) => path.endsWith(".jpg"),
        }).map((tag) => <meta key={Object.values(tag).join()} {...tag} />)}
      {page && (
        <>
          <link href={absolute(page.path)} rel="canonical" />
          <link
            href={markdownPath(page.path)}
            rel="alternate"
            type="text/markdown"
          />
          {page.versions.map(({ lang, path }) => (
            <link
              href={absolute(path)}
              hrefLang={LOCALES[lang].html}
              key={lang}
              rel="alternate"
            />
          ))}
          <link
            href={absolute(page.versions[0].path)}
            hrefLang="x-default"
            rel="alternate"
          />
          {socialTags(page, { title: page.title, description }).map((tag) => (
            <meta key={Object.values(tag).join()} {...tag} />
          ))}
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: our own data, with "<" escaped
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(
                structuredData(page, { description }),
              ).replaceAll("<", "\\u003c"),
            }}
            type="application/ld+json"
          />
        </>
      )}
    </>
  );
}
