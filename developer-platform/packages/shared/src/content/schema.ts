import { LOCALES } from "./locales";
import type { Page } from "./page";
import { AUTHOR, absolute, COMPANY, SITE_NAME } from "./site";
import { translator } from "./translate";

/** Structured data. The docs and releases are Runway's words, so it names Runway
 * as their author. Andrew wrote the platform's pages, and publishes them all. */
export function structuredData(
  page: Page,
  { description }: { description: string },
) {
  const { lang } = page;
  const art = page.art.alt[lang] ? lang : "en";
  const url = absolute(page.path);
  const andrew = { "@type": "Person", name: AUTHOR };
  const author =
    page.type === "platform"
      ? andrew
      : { "@type": "Organization", name: COMPANY.name, url: COMPANY.url };
  const article = page.schema === "TechArticle";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": page.schema,
        "@id": `${url}#page`,
        url,
        name: page.title,
        ...(article && {
          headline: page.title,
          proficiencyLevel: "Beginner",
          mainEntityOfPage: url,
        }),
        description,
        inLanguage: LOCALES[lang].html,
        dateModified: page.updated,
        author,
        publisher: andrew,
        image: absolute(`/og/${page.art.file}-og-${art}.jpg`),
        isPartOf: {
          "@type": "WebSite",
          "@id": `${absolute("/")}#site`,
          name: SITE_NAME,
          url: absolute("/"),
        },
      },
      ...(article
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumbs`,
              itemListElement: [
                {
                  name: page.section?.name ?? translator(lang)("Docs"),
                  item: absolute(page.section?.path ?? "/"),
                },
                { name: page.title, item: url },
              ].map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                ...item,
              })),
            },
          ]
        : []),
    ],
  };
}
