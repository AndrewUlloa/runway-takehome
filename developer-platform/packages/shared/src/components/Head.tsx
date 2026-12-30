// Everything a search engine, link preview or assistant reads about a page.
// Both apps render it, so their tags can't drift apart. In Next.js, React moves
// the tags into the head.

import { LOCALES } from "../content/locales";
import { markdownPath, type Page } from "../content/page";
import { structuredData } from "../content/schema";
import { absolute, HIDDEN } from "../content/site";
import { socialTags } from "../content/social";
import { translator } from "../content/translate";

interface Props {
  page?: Page;
  /** Only for a page that isn't in the list, or to replace its own. */
  title?: string;
  description?: string;
}

export function Head({ page, ...props }: Props) {
  const title =
    props.title ??
    translator(page?.lang ?? "en")("{page} · Runway Dev concept", {
      page: page?.title ?? "",
    });
  const description = props.description ?? page?.description ?? "";
  return (
    <>
      {HIDDEN && <meta content="noindex, nofollow" name="robots" />}
      <title>{title}</title>
      <meta content={description} name="description" />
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
